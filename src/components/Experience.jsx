import * as THREE from "three";
import React, {
  useEffect,
  useRef,
  useState,
  useMemo,
  forwardRef,
  useImperativeHandle,
} from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useGLTF, Environment, Billboard, Text, RoundedBox } from "@react-three/drei";
import { SkeletonUtils } from "three-stdlib";

import { VideoSurface } from "./VideoSurface";
import WhiteboardScreen from "./WhiteboardScreen";
import CurvedVideoScreen from "./CurvedVideoScreen";
import CurvedScreenShare from "./CurvedScreenShare";
import { WHITEBOARD_SCREENS, VIDEO_SCREENS, SCREENSHARE_SCREENS, AVATAR_POINTS, BUSINESSWOMAN_POS } from "./DynamicPoints";

// WASD to move; hold Shift to run. Click canvas to enable mouse-look.
export const Experience = forwardRef(
  (
    {
      viewMode = "FPP", // "FPP" | "TPP"
      navTarget,
      setNavTarget,
      allowManualMove = true,
      participantCount = 0,
      participantNames = [],
      pointerEnabled = true,
      iwScreenActive,
      disableArrowSpin = false,
      mouseSensitivity = 0.5,
      moveInput = { x: 0, y: 0 },
    },
    ref
  ) => {
    const isFPP = viewMode === "FPP";
    const { scene , animations: globeAnims } = useGLTF("/models/Innovation_Center_V05Compressed.glb");

    const globeMixerRef = useRef(null);
    const doorMixerRef = useRef(null);
    useEffect(() => {
      if (!scene || !globeAnims || globeAnims.length === 0) return;
      const clip = THREE.AnimationClip.findByName(globeAnims, "Globe");
      if (!clip) return; // "Globe" not found; no-op
      const mixer = new THREE.AnimationMixer(scene);
      globeMixerRef.current = mixer;
      const action = mixer.clipAction(clip);
      action.setLoop(THREE.LoopRepeat, Infinity);
      action.clampWhenFinished = false;
      action.play();
      return () => {
        mixer.stopAllAction();
        mixer.uncacheRoot(scene);
        globeMixerRef.current = null;
      };
    }, [scene, globeAnims]);

    const playDoorOnce = React.useCallback(() => {
      if (!scene || !globeAnims || globeAnims.length === 0) return;
      const clip = THREE.AnimationClip.findByName(globeAnims, "Door");
      if (!clip) return;
      const mixer = doorMixerRef.current ?? new THREE.AnimationMixer(scene);
      doorMixerRef.current = mixer;

      // Clear any prior listeners to avoid duplicates
      mixer.removeEventListener?.("finished");

      const action = mixer.clipAction(clip);
      action.reset();
      action.setLoop(THREE.LoopOnce, 1);
      action.clampWhenFinished = false; // we'll handle closing manually
      action.timeScale = 1;
      action.play();

      let reversed = false;
      const onFinished = () => {
        if (!reversed) {
          // Play backwards to close
          reversed = true;
          action.reset();
          action.setLoop(THREE.LoopOnce, 1);
          action.timeScale = -1;
          action.play();
          // Start from end when reversing
          action.time = clip.duration;
        } else {
          // fully done: stop and ensure back to initial pose
          action.stop();
          action.timeScale = 1;
          action.time = 0;
        }
      };
      mixer.addEventListener("finished", onFinished);
    }, [scene, globeAnims]);

    useEffect(() => {
      const handler = () => playDoorOnce();
      window.addEventListener("ic:door", handler);
      return () => window.removeEventListener("ic:door", handler);
    }, [playDoorOnce]);

    const businessMan = useGLTF("/models/SeatedAvatar.glb");
    const businessWoman = useGLTF("/models/AI.glb");
    const { camera, gl } = useThree();

    // ---- Tunables ----
    const WALK_SPEED = 1.6;
    const RUN_SPEED = 3.8;
    const ACCEL = 8.0; // m/s^2 when pressing move keys
    const DECEL = 10.0; // m/s^2 when releasing
    const TURN_SMOOTH = 12.0; // higher = snappier turn
    const CAM_HEIGHT = 1.8;
    const CAM_DISTANCE = 3.5;
    const CAM_SMOOTH = 10.0; // higher = snappier follow
    const LOCAL_FORWARD = new THREE.Vector3(0, 0, 1);
    const AUTO_STOP_DIST = 0.25;
    const YAW_SPEED = 1.8;

    // Label tunables
   const LABEL_OFFSET_Y = 1.85;   // how high above the avatar the name sits
   const LABEL_FONT_SIZE = 0.08; // meters

    const LABEL_PAD_X = 0.04;     
    const LABEL_PAD_Y = 0.02;     
    const LABEL_DEPTH = 0.01;     

    const estimateTextWidth = (str, fontSize) => {
     const avg = 0.6 * fontSize;
     return Math.max(fontSize * 1.6, str.length * avg); // min width for short names
    };

    // --- Simple collision tunables ---
    const COLLISION_RADIUS = 0.35;
    const EYE_HEIGHT = 0.9;
    const BLOCK_MARGIN = 0.15;

    // Spawn
    const SPAWN_POS = { x: -26, y: 0, z: 20 };
    const SPAWN_LOOK_AT = { x: -25, y: 0, z: -25 };
    const SPAWN_YAW_DEG = 0;

    // ---- State & refs ----
    const manual = !!allowManualMove && !!pointerEnabled;
    const avatarRef = useRef(); // transform root for the local avatar
    const keys = useRef({
      w: false, a: false, s: false, d: false, shift: false,
      leftArrow: false, rightArrow: false
    });

    const vel = useRef(new THREE.Vector3());
    const [anim, setAnim] = useState("idle"); // "idle" | "walk" | "run"

    const glide = useRef({
      active: false,
      start: 0,
      durationMs: 0,
      from: new THREE.Vector3(),
      to: new THREE.Vector3(),
      qFrom: new THREE.Quaternion(),
      qTo: new THREE.Quaternion(),
      customLook: false,
      camTargetFrom: new THREE.Vector3(),
      camTargetTo: new THREE.Vector3(),
    });

    // --- Collision data ---
    const collidersRef = useRef([]);
    const raycasterRef = useRef(new THREE.Raycaster());


    // ---- Drag-to-look (FPP) ----
    const dragRef = useRef({ active: false, x: 0, y: 0 });
    const anglesRef = useRef({ yaw: 0, pitch: 0 }); // radians
    const SENSITIVITY = useMemo(() => {
      const v = THREE.MathUtils.clamp(mouseSensitivity ?? 0.5, 0.2, 0.9);
      const t = (v - 0.2) / 0.7; // 0..1
      return THREE.MathUtils.lerp(0.001, 0.004, t);
    }, [mouseSensitivity]);
    const PITCH_LIMIT = Math.PI / 2 - 0.01; // avoid gimbal flip

   // Initialize angles from current camera once
    useEffect(() => {
      // nice grab cursor by default
      if (gl?.domElement) {
        gl.domElement.style.cursor = "grab";
        gl.domElement.style.userSelect = "none";
        gl.domElement.style.touchAction = "none";
      }
      const e = new THREE.Euler().setFromQuaternion(camera.quaternion, "YXZ");
      anglesRef.current.yaw = e.y;
      anglesRef.current.pitch = e.x;
    }, [camera, gl]);

    useEffect(() => {
      if (!gl?.domElement) return;
      const el = gl.domElement;
      const onDown = (e) => {
        if (!isFPP || !pointerEnabled) return; // respect pointer gating
        syncAnglesFromCamera();
        dragRef.current.active = true;
        dragRef.current.x = e.clientX;
        dragRef.current.y = e.clientY;
        el.style.cursor = "grabbing";
      };
      const onMove = (e) => {
        if (!dragRef.current.active || !isFPP) return;
        const dx = e.clientX - dragRef.current.x;
        const dy = e.clientY - dragRef.current.y;
        dragRef.current.x = e.clientX;
        dragRef.current.y = e.clientY;
        anglesRef.current.yaw -= dx * SENSITIVITY;
        anglesRef.current.pitch -= dy * SENSITIVITY;
        // clamp pitch
        anglesRef.current.pitch = Math.max(
          -PITCH_LIMIT,
          Math.min(PITCH_LIMIT, anglesRef.current.pitch)
        );
        camera.rotation.set(
          anglesRef.current.pitch,
          anglesRef.current.yaw,
          0,
          "YXZ"
        );
      };
      const onUp = () => {
        if (!dragRef.current.active) return;
        dragRef.current.active = false;
        el.style.cursor = "grab";
      };
      el.addEventListener("mousedown", onDown);
      window.addEventListener("mousemove", onMove);
      window.addEventListener("mouseup", onUp);
      return () => {
        el.removeEventListener("mousedown", onDown);
        window.removeEventListener("mousemove", onMove);
        window.removeEventListener("mouseup", onUp);
      };
    }, [gl, isFPP, camera]);

    const visibleNames = useMemo(
      () =>
        (participantNames || []).filter(
          (n) => typeof n === "string" && !/^screen-/i.test(n)
        ),
      [participantNames]
    );

    // Keep anglesRef in sync with the camera's current orientation
  const syncAnglesFromCamera = React.useCallback(() => {
    const e = new THREE.Euler().setFromQuaternion(camera.quaternion, "YXZ");
    anglesRef.current.yaw = e.y;
    anglesRef.current.pitch = e.x;
  }, [camera]);


    // Touch support: drag-to-look on touch screens
    useEffect(() => {
      if (!gl?.domElement) return;
      const el = gl.domElement;

      const getTouchPoint = (e) => {
        const t = e.touches?.[0] || e.changedTouches?.[0];
        return t ? { x: t.clientX, y: t.clientY } : null;
      };

      const onTouchStart = (e) => {
        if (!isFPP || !pointerEnabled) return;
        const p = getTouchPoint(e);
        if (!p) return;
        syncAnglesFromCamera();
        dragRef.current.active = true;
        dragRef.current.x = p.x;
        dragRef.current.y = p.y;
        el.style.cursor = "grabbing";
        // prevent page scroll/zoom while dragging
        e.preventDefault();
      };

      const onTouchMove = (e) => {
        if (!dragRef.current.active || !isFPP) return;
        const p = getTouchPoint(e);
        if (!p) return;
        const dx = p.x - dragRef.current.x;
        const dy = p.y - dragRef.current.y;
        dragRef.current.x = p.x;
        dragRef.current.y = p.y;
        anglesRef.current.yaw -= dx * SENSITIVITY;
        anglesRef.current.pitch -= dy * SENSITIVITY;
        anglesRef.current.pitch = Math.max(
          -PITCH_LIMIT,
          Math.min(PITCH_LIMIT, anglesRef.current.pitch)
        );
        camera.rotation.set(
          anglesRef.current.pitch,
          anglesRef.current.yaw,
          0,
          "YXZ"
        );
        e.preventDefault();
      };

      const onTouchEnd = () => {
        if (!dragRef.current.active) return;
        dragRef.current.active = false;
        el.style.cursor = "grab";
      };

      // passive:false is required so preventDefault works on touchmove
      el.addEventListener("touchstart", onTouchStart, { passive: false });
      window.addEventListener("touchmove", onTouchMove, { passive: false });
      window.addEventListener("touchend", onTouchEnd);
      window.addEventListener("touchcancel", onTouchEnd);

      return () => {
        el.removeEventListener("touchstart", onTouchStart);
        window.removeEventListener("touchmove", onTouchMove);
        window.removeEventListener("touchend", onTouchEnd);
        window.removeEventListener("touchcancel", onTouchEnd);
      };
    }, [gl, isFPP, camera]);

    // Build a list of collidable meshes (world height > 0.5 m) once the scene is ready
    useEffect(() => {
      if (!scene) return;
      const colliders = [];
      scene.updateMatrixWorld(true);
      scene.traverse((obj) => {
        if (!obj.isMesh || !obj.geometry) return;
        obj.geometry.computeBoundingBox?.();
        const bb = obj.geometry.boundingBox?.clone();
        if (!bb) return;
        bb.applyMatrix4(obj.matrixWorld);
        const size = new THREE.Vector3();
        bb.getSize(size);
        if (size.y > 0.5) colliders.push(obj); // ignore floor/low props
      });
      collidersRef.current = colliders;
    }, [scene]);

    // Keyboard input
    useEffect(() => {
      if (!manual) return;
      const down = (e) => {
        if (e.code === "KeyW") { keys.current.w = true; e.preventDefault(); }
        else if (e.code === "KeyA") { keys.current.a = true; e.preventDefault(); }
        else if (e.code === "KeyS") { keys.current.s = true; e.preventDefault(); }
        else if (e.code === "KeyD") { keys.current.d = true; e.preventDefault(); }
        else if (e.code === "ShiftLeft" || e.code === "ShiftRight")
          keys.current.shift = true;
        else if (e.code === "ArrowLeft" && !disableArrowSpin) {
          keys.current.leftArrow = true;
          e.preventDefault();
        }
        else if (e.code === "ArrowRight") {
          keys.current.rightArrow = true;
          e.preventDefault();
        }
        if (navTarget) setNavTarget?.(null);
      };
      const up = (e) => {
        if (e.code === "KeyW") keys.current.w = false;
        else if (e.code === "KeyA") keys.current.a = false;
        else if (e.code === "KeyS") keys.current.s = false;
        else if (e.code === "KeyD") keys.current.d = false;
        else if (e.code === "ShiftLeft" || e.code === "ShiftRight")
          keys.current.shift = false;
        else if (e.code === "ArrowLeft") {
          keys.current.leftArrow = false;
          e.preventDefault();
        }
        else if (e.code === "ArrowRight") {
          keys.current.rightArrow = false;
          e.preventDefault();
        }
      };
      window.addEventListener("keydown", down);
      window.addEventListener("keyup", up);
      return () => {
        window.removeEventListener("keydown", down);
        window.removeEventListener("keyup", up);
      };
    }, [manual, navTarget, setNavTarget]);

    useEffect(() => {
      if (!pointerEnabled) {
        keys.current = {
          w: false, a: false, s: false, d: false, shift: false,
          leftArrow: false, rightArrow: false
        };
        vel.current.set(0, 0, 0);
        setNavTarget?.(null);
      }
    }, [pointerEnabled, setNavTarget]);

    // Initial placement (run once)
    const spawnedOnce = useRef(false);
    useEffect(() => {
      if (!avatarRef.current || spawnedOnce.current) return;
      spawnedOnce.current = true;

      // spawn position
      avatarRef.current.position.set(SPAWN_POS.x, SPAWN_POS.y, SPAWN_POS.z);

      // initial facing
      let yaw = THREE.MathUtils.degToRad(SPAWN_YAW_DEG);
      if (SPAWN_LOOK_AT) {
        const from = avatarRef.current.position.clone();
        const to = new THREE.Vector3(
          SPAWN_LOOK_AT.x,
          SPAWN_LOOK_AT.y ?? 0,
          SPAWN_LOOK_AT.z
        );
        const dir = to.sub(from).setY(0);
        if (dir.lengthSq() > 1e-6) yaw = Math.atan2(dir.x, dir.z);
      }
      avatarRef.current.quaternion.setFromEuler(new THREE.Euler(0, yaw, 0));

      // camera
      const forward = LOCAL_FORWARD.clone()
        .applyQuaternion(avatarRef.current.quaternion)
        .normalize();
      if (isFPP) {
        const camPos = avatarRef.current.position
          .clone()
          .add(new THREE.Vector3(0, CAM_HEIGHT * 0.9, 0))
          .add(forward.clone().multiplyScalar(0.1));
        camera.position.copy(camPos);
        if (SPAWN_LOOK_AT) {
          camera.lookAt(
            SPAWN_LOOK_AT.x,
            SPAWN_LOOK_AT.y ?? CAM_HEIGHT,
            SPAWN_LOOK_AT.z
          );
        }
        syncAnglesFromCamera();
      } else {
        const camPos = avatarRef.current.position
          .clone()
          .add(new THREE.Vector3(0, CAM_HEIGHT, 0))
          .add(forward.clone().multiplyScalar(-CAM_DISTANCE));
        camera.position.copy(camPos);
        if (SPAWN_LOOK_AT) {
          camera.lookAt(
            SPAWN_LOOK_AT.x,
            SPAWN_LOOK_AT.y ?? CAM_HEIGHT * 0.85,
            SPAWN_LOOK_AT.z
          );
        } else {
          const lookTarget = avatarRef.current.position
            .clone()
            .add(new THREE.Vector3(0, CAM_HEIGHT * 0.85, 0))
            .add(forward.clone().multiplyScalar(3));
          camera.lookAt(lookTarget);
        }
        syncAnglesFromCamera();
      }
    }, [camera, isFPP, LOCAL_FORWARD, CAM_HEIGHT, CAM_DISTANCE, SPAWN_POS, SPAWN_LOOK_AT, syncAnglesFromCamera]);

    // If we exit FPP, release pointer lock so the cursor returns.
    useEffect(() => {
      if (typeof document === "undefined") return;
      if ((!isFPP || !pointerEnabled) && document.pointerLockElement) {
        document.exitPointerLock?.();
      }
    }, [isFPP, pointerEnabled]);

    // ---------- Teleport / Look API (imperative) ----------
    useImperativeHandle(ref, () => ({
      teleportTo: ({ x, z, y = 0, duration = 0, lookAt } = {}) => {
        if (!avatarRef.current) return;

        // stop movement and clear autopilot
        vel.current.set(0, 0, 0);
        setNavTarget?.(null);

        const fromNow = avatarRef.current.position.clone();
        const toNow = new THREE.Vector3(x, y, z);
        const distNow = fromNow.distanceTo(toNow);
        const NEAR_EPS = 0.2; // meters
        const shouldGlide = duration && duration > 0 && distNow > NEAR_EPS;


        // Timed glide
        if (shouldGlide) {
          const from = avatarRef.current.position.clone();
          const to = new THREE.Vector3(x, y, z);
          const dir = to.clone().sub(from);
          dir.y = 0;
          dir.normalize();
          const yaw = Math.atan2(dir.x, dir.z);

          glide.current.active = true;
          glide.current.start = performance.now();
          glide.current.durationMs = duration * 1000;
          glide.current.from.copy(from);
          glide.current.to.copy(to);
          glide.current.qFrom.copy(avatarRef.current.quaternion);
          glide.current.qTo.setFromEuler(new THREE.Euler(0, yaw, 0));

          if (lookAt) {
            const dirNow = new THREE.Vector3();
            camera.getWorldDirection(dirNow);
            glide.current.camTargetFrom
              .copy(camera.position)
              .add(dirNow.multiplyScalar(5));

            const lx = Array.isArray(lookAt) ? lookAt[0] : lookAt.x ?? 0;
            const ly = Array.isArray(lookAt) ? lookAt[1] : lookAt.y ?? CAM_HEIGHT;
            const lz = Array.isArray(lookAt) ? lookAt[2] : lookAt.z ?? 0;
            glide.current.camTargetTo.set(lx, ly, lz);
            glide.current.customLook = true;
          } else {
            glide.current.customLook = false;
          }
          setAnim("walk");
          return;
        }

        // Instant snap
        avatarRef.current.position.set(x, y, z);
        avatarRef.current.updateMatrixWorld(true);

        const forward = LOCAL_FORWARD.clone()
          .applyQuaternion(avatarRef.current.quaternion)
          .normalize();

        if (isFPP) {
          const camPos = avatarRef.current.position
            .clone()
            .add(new THREE.Vector3(0, CAM_HEIGHT * 0.9, 0))
            .add(forward.clone().multiplyScalar(0.1));
          camera.position.copy(camPos);
          if (lookAt) {
            const lx = Array.isArray(lookAt) ? lookAt[0] : lookAt.x ?? 0;
            const ly = Array.isArray(lookAt) ? lookAt[1] : lookAt.y ?? CAM_HEIGHT;
            const lz = Array.isArray(lookAt) ? lookAt[2] : lookAt.z ?? 0;
            camera.lookAt(lx, ly, lz);
          }
        } else {
          const camPos = avatarRef.current.position
            .clone()
            .add(new THREE.Vector3(0, CAM_HEIGHT, 0))
            .add(forward.clone().multiplyScalar(-CAM_DISTANCE));
          camera.position.copy(camPos);
          if (lookAt) {
            const lx = Array.isArray(lookAt) ? lookAt[0] : lookAt.x ?? 0;
            const ly = Array.isArray(lookAt) ? lookAt[1] : lookAt.y ?? CAM_HEIGHT;
            const lz = Array.isArray(lookAt) ? lookAt[2] : lookAt.z ?? 0;
            camera.lookAt(lx, ly, lz);
          } else {
            const lookTarget = avatarRef.current.position
              .clone()
              .add(new THREE.Vector3(0, CAM_HEIGHT * 0.85, 0))
              .add(forward.clone().multiplyScalar(3));
            camera.lookAt(lookTarget);
          }
        }
      },

      // Rotate camera to a point without moving the avatar
      lookAtOnly: ({ lookAt, duration = 0 } = {}) => {
        if (!avatarRef.current || !lookAt) return;
        setNavTarget?.(null);

        if (duration > 0) {
          const from = avatarRef.current.position.clone();

          glide.current.active = true;
          glide.current.start = performance.now();
          glide.current.durationMs = duration * 1000;
          glide.current.from.copy(from);
          glide.current.to.copy(from); // no motion
          glide.current.qFrom.copy(avatarRef.current.quaternion);
          glide.current.qTo.copy(avatarRef.current.quaternion);

          const dirNow = new THREE.Vector3();
          camera.getWorldDirection(dirNow);
          glide.current.camTargetFrom
            .copy(camera.position)
            .add(dirNow.multiplyScalar(5));

          const lx = Array.isArray(lookAt) ? lookAt[0] : lookAt.x ?? 0;
          const ly = Array.isArray(lookAt) ? lookAt[1] : lookAt.y ?? CAM_HEIGHT;
          const lz = Array.isArray(lookAt) ? lookAt[2] : lookAt.z ?? 0;
          glide.current.camTargetTo.set(lx, ly, lz);
          glide.current.customLook = true;
          setAnim("idle");
          return;
        }

        const lx = Array.isArray(lookAt) ? lookAt[0] : lookAt.x ?? 0;
        const ly = Array.isArray(lookAt) ? lookAt[1] : lookAt.y ?? CAM_HEIGHT;
        const lz = Array.isArray(lookAt) ? lookAt[2] : lookAt.z ?? 0;
        camera.lookAt(lx, ly, lz);
      },

      getAvatarPosition: () =>
        avatarRef.current ? avatarRef.current.position.clone() : null,
        playDoor: () => playDoorOnce(),
    }));

    // Per-frame update
    useFrame((_, delta) => {
      if (globeMixerRef.current) globeMixerRef.current.update(delta);
      if (doorMixerRef.current) doorMixerRef.current.update(delta);
      if (!avatarRef.current) return;

      const now = performance.now();

      // --- Arrow key spin (camera/heading) ---
      if (keys.current.leftArrow || keys.current.rightArrow) {
        const dir = keys.current.leftArrow ? 1 : -1;
        const yawDelta = dir * YAW_SPEED * delta;
        if (isFPP) {
          // Spin camera yaw directly in FPP
          anglesRef.current.yaw += yawDelta;
          camera.rotation.set(anglesRef.current.pitch, anglesRef.current.yaw, 0, "YXZ");
        } else {
          // Rotate avatar heading in TPP; camera will follow
          const q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0), yawDelta);
          avatarRef.current.quaternion.multiply(q);
        }
      }

      // GLIDE OVERRIDE
      if (glide.current.active) {
        const t = Math.min(
          1,
          (now - glide.current.start) / glide.current.durationMs
        );
        const k = t * t * (3 - 2 * t); // smoothstep

        avatarRef.current.position.lerpVectors(
          glide.current.from,
          glide.current.to,
          k
        );
        avatarRef.current.quaternion.slerpQuaternions(
          glide.current.qFrom,
          glide.current.qTo,
          k
        );
        vel.current.set(0, 0, 0);

        // Camera follow while gliding
        const avatarPos = avatarRef.current.position;
        const camLerp = 1 - Math.exp(-CAM_SMOOTH * delta);
        const avatarForward = LOCAL_FORWARD.clone()
          .applyQuaternion(avatarRef.current.quaternion)
          .normalize();

        if (isFPP) {
          const camTargetPos = avatarPos
            .clone()
            .add(new THREE.Vector3(0, CAM_HEIGHT * 0.9, 0))
            .add(avatarForward.clone().multiplyScalar(0.1));
          camera.position.lerp(camTargetPos, camLerp);
          if (glide.current.customLook) {
            const look = new THREE.Vector3().lerpVectors(
              glide.current.camTargetFrom,
              glide.current.camTargetTo,
              k
            );
            camera.lookAt(look);
          }
        } else {
          const camTargetPos = avatarPos
            .clone()
            .add(new THREE.Vector3(0, CAM_HEIGHT, 0))
            .add(avatarForward.clone().multiplyScalar(-CAM_DISTANCE));
          camera.position.lerp(camTargetPos, camLerp);
          if (glide.current.customLook) {
            const look = new THREE.Vector3().lerpVectors(
              glide.current.camTargetFrom,
              glide.current.camTargetTo,
              k
            );
            camera.lookAt(look);
          } else {
            const lookTarget = avatarPos
              .clone()
              .add(new THREE.Vector3(0, CAM_HEIGHT * 0.85, 0))
              .add(avatarForward.clone().multiplyScalar(3));
            camera.lookAt(lookTarget);
          }
        }

        if (t >= 1) {
          glide.current.active = false;
          setAnim("idle");
        }
        return; // skip normal movement while gliding
      }

      // Input → desired direction (relative to camera)
      const fwd = new THREE.Vector3();
      camera.getWorldDirection(fwd);
      fwd.y = 0;
      fwd.normalize();

      const right = new THREE.Vector3()
        .crossVectors(fwd, new THREE.Vector3(0, 1, 0))
        .normalize();

      const dir = new THREE.Vector3();
      if (keys.current.w) dir.add(fwd);
      if (keys.current.s) dir.sub(fwd);
      if (keys.current.a) dir.sub(right);
      if (keys.current.d) dir.add(right);

      const joyVec = new THREE.Vector2(
        manual ? (moveInput?.x ?? 0) : 0,
        manual ? (moveInput?.y ?? 0) : 0
      );
      const joyMag = Math.min(1, joyVec.length());
      const hasJoystick = joyMag > 0.08; // deadzone
      if (hasJoystick) {
        dir.addScaledVector(right, joyVec.x);
        dir.addScaledVector(fwd,   joyVec.y);
      }

      let hasInput = dir.lengthSq() > 0;
      if (hasInput) dir.normalize();

      // Autopilot when no manual input and navTarget set
      let aiDriving = false;
      if (!hasInput && navTarget) {
        const avatarPos = avatarRef.current.position.clone();
        const dest = new THREE.Vector3(navTarget.x ?? 0, 0, navTarget.z ?? 0);
        const toTarget = dest
          .clone()
          .sub(new THREE.Vector3(avatarPos.x, 0, avatarPos.z));
        const dist = toTarget.length();
        if (dist > AUTO_STOP_DIST) {
          dir.copy(toTarget.normalize());
          hasInput = true;
          aiDriving = true;
        } else {
          setNavTarget?.(null); // arrived
        }
      }

      // Backpedal only (S only)
      const currForward = LOCAL_FORWARD.clone()
        .applyQuaternion(avatarRef.current.quaternion)
        .normalize();
      const isBackwardOnly =
        !aiDriving &&
        keys.current.s &&
        !keys.current.w &&
        !keys.current.a &&
        !keys.current.d;
      if (isBackwardOnly) {
        if (isFPP) {
          dir.copy(fwd).multiplyScalar(-1);
        } else {
          dir.copy(currForward).multiplyScalar(-1);
        }
        hasInput = true;
      }

      let targetSpeed = 0;
      if (hasInput) {
        if (aiDriving) {
          targetSpeed = RUN_SPEED;
        } else if (!hasJoystick) {
          targetSpeed = keys.current.shift ? RUN_SPEED : WALK_SPEED;
        } else {
          // Scale between WALK and RUN by joystick magnitude
          const t = joyMag; // 0..1
          targetSpeed = THREE.MathUtils.lerp(WALK_SPEED, RUN_SPEED, t);
        }
      }

      const desired = dir.clone().multiplyScalar(targetSpeed);
      const rate = hasInput ? ACCEL : DECEL;
      const lerpAlpha = 1 - Math.exp(-rate * delta);
      vel.current.lerp(desired, lerpAlpha);

      // Step with simple collision
      const step = vel.current.clone().multiplyScalar(delta);
      if (step.lengthSq() > 0) {
        const dirNorm = step.clone().normalize();
        const up = new THREE.Vector3(0, 1, 0);
        const side = new THREE.Vector3().crossVectors(dirNorm, up).normalize();
        const baseOrigin = avatarRef.current.position
          .clone()
          .add(new THREE.Vector3(0, EYE_HEIGHT, 0));
        const origins = [
          baseOrigin, // center
          baseOrigin.clone().add(side.clone().multiplyScalar(COLLISION_RADIUS)), // right shoulder
          baseOrigin.clone().add(side.clone().multiplyScalar(-COLLISION_RADIUS)), // left shoulder
        ];
        const rc = raycasterRef.current;
        let blocked = false;
        const maxDist = step.length() + BLOCK_MARGIN;
        for (let i = 0; i < origins.length && !blocked; i++) {
          rc.set(origins[i], dirNorm);
          rc.near = 0;
          rc.far = maxDist;
          const hits = rc.intersectObjects(collidersRef.current, false);
          if (hits.length > 0) blocked = true;
        }
        if (!blocked) {
          avatarRef.current.position.add(step);
          avatarRef.current.position.y = 0; // stay grounded
        }
      }

      // Facing
      if (isFPP) {
        const e = new THREE.Euler().setFromQuaternion(camera.quaternion, "YXZ");
        const yawQuat = new THREE.Quaternion().setFromEuler(
          new THREE.Euler(0, e.y, 0)
        );
        const slerpAlpha = 1 - Math.exp(-TURN_SMOOTH * delta);
        avatarRef.current.quaternion.slerp(yawQuat, slerpAlpha);
      } else {
        if (hasInput && !isBackwardOnly) {
          const yaw = Math.atan2(dir.x, dir.z);
          const targetQuat = new THREE.Quaternion().setFromEuler(
            new THREE.Euler(0, yaw, 0)
          );
          const slerpAlpha = 1 - Math.exp(-TURN_SMOOTH * delta);
          avatarRef.current.quaternion.slerp(targetQuat, slerpAlpha);
        }
      }

      // Camera follow
      const avatarPos = avatarRef.current.position;
      const camLerp = 1 - Math.exp(-CAM_SMOOTH * delta);
      if (isFPP) {
        const avatarForward = LOCAL_FORWARD.clone()
          .applyQuaternion(avatarRef.current.quaternion)
          .normalize();
        const camTargetPos = avatarPos
          .clone()
          .add(new THREE.Vector3(0, CAM_HEIGHT * 0.9, 0))
          .add(avatarForward.clone().multiplyScalar(0.1));
        camera.position.lerp(camTargetPos, camLerp);
      } else {
        const avatarForward = LOCAL_FORWARD.clone()
          .applyQuaternion(avatarRef.current.quaternion)
          .normalize();
        const camTargetPos = avatarPos
          .clone()
          .add(new THREE.Vector3(0, CAM_HEIGHT, 0))
          .add(avatarForward.clone().multiplyScalar(-CAM_DISTANCE));
        camera.position.lerp(camTargetPos, camLerp);
        const lookTarget = avatarPos
          .clone()
          .add(new THREE.Vector3(0, CAM_HEIGHT * 0.85, 0))
          .add(avatarForward.clone().multiplyScalar(3));
        camera.lookAt(lookTarget);
      }

      // Animation state
      const speedNow = vel.current.length();
      const nextAnim =
        speedNow < 0.05
          ? "idle"
          : (keys.current.shift || (hasJoystick && joyMag > 0.8)) && speedNow > WALK_SPEED * 0.9
          ? "run"
          : "walk";
      if (nextAnim !== anim) setAnim(nextAnim);
    });


    const businessmanClones = useMemo(() => {
      if (!businessMan?.scene) return [];
      const count = Math.max(0, Math.min(visibleNames.length, AVATAR_POINTS.length));
      return Array.from({ length: count }, (_, i) => {
        const clone = SkeletonUtils.clone(businessMan.scene);
        // clean scene graph / rendering hints
        clone.traverse((o) => {
          if (o.isMesh) {
            o.frustumCulled = false;
            o.castShadow = true;
            o.receiveShadow = true;
          }
        });
        clone.scale.setScalar(1); // adjust if your GLB scale differs
       // tag with ID for debugging/selection
        clone.name = AVATAR_POINTS[i]?.id ?? `Av${String(i + 1).padStart(2, "0")}`;
        return clone;
      });
    }, [businessMan, visibleNames]);

    const disposeObject = React.useCallback((obj) => {
    if (!obj) return;
    obj.traverse((child) => {
      if (child.isMesh) {
        child.geometry?.dispose?.();
        if (Array.isArray(child.material)) {
          child.material.forEach((m) => m?.dispose?.());
        } else {
          child.material?.dispose?.();
        }
      }
    });
    obj.parent?.remove?.(obj);
  }, []);

  // Keep track of last rendered clones; dispose them whenever the set changes
  const prevClonesRef = useRef([]);
  useEffect(() => {
    // dispose previously rendered clones
    prevClonesRef.current.forEach(disposeObject);
    // remember current set (they will be disposed on next change/unmount)
    prevClonesRef.current = businessmanClones;
    return () => {
      // final cleanup on unmount
      prevClonesRef.current.forEach(disposeObject);
     prevClonesRef.current = [];
    };
  }, [businessmanClones, disposeObject]);

  // Force-remount the avatars group when the participant list changes,
  // ensuring React fully unmounts prior nodes when list becomes empty.
  const avatarsKey = useMemo(
    () => `avatars-${visibleNames.join("|")}-${visibleNames.length}`,
    [visibleNames]
  );

  // Group to contain all remote avatars so we can brutally clear it
  const avatarsGroupRef = useRef();

  // When participant list becomes empty, nuke everything inside the group
  useEffect(() => {
    if (!avatarsGroupRef.current) return;
    if (visibleNames.length === 0) {
      const g = avatarsGroupRef.current;
      // copy to avoid mutating while iterating
      [...g.children].forEach((child) => {
        g.remove(child);
        disposeObject(child);
      });
    }
  }, [visibleNames, disposeObject]);

  // Also clear on unmount just in case
  useEffect(() => {
    return () => {
      if (!avatarsGroupRef.current) return;
      const g = avatarsGroupRef.current;
      [...g.children].forEach((child) => {
        g.remove(child);
        disposeObject(child);
      });
    };
  }, [disposeObject]);

    return (
      <>
        {/* Lighting */}
        <Environment preset="sunset" />
        <ambientLight intensity={0.4} />

        {/* Mouse-look (click canvas to lock pointer) in FPP */}
        {/* <PointerLockControls enabled={isFPP && pointerEnabled} /> */}

        {/* Scene */}
        <primitive object={scene} position={[-25, 0, 25]} />

        <primitive
          object={businessWoman.scene}
          position={[BUSINESSWOMAN_POS.x, BUSINESSWOMAN_POS.y, BUSINESSWOMAN_POS.z]}
          rotation={[0, THREE.MathUtils.degToRad(BUSINESSWOMAN_POS.rotationY), 0]}
        />

        {/* Poster video surface */}
        {scene && scene.getObjectByName("polySurface96") && (
          <VideoSurface
            mesh={scene.getObjectByName("polySurface96")}
            videoId="KPMG_Video"
            loop={true}
            autoplay={true}
            isActive={iwScreenActive}
            fallbackImage="/images/Impact_Wall_img.png"
          />
        )}

        {(participantCount > 0 && visibleNames.length > 0) && (
          <group ref={avatarsGroupRef} key={avatarsKey}>
          {businessmanClones.map((obj, i) => {
          const pt = AVATAR_POINTS[i];
          // Apply per-avatar yaw if provided (degrees → radians)
          if (pt?.rotationY !== undefined) {
            obj.rotation.set(0, THREE.MathUtils.degToRad(pt.rotationY), 0);
          }
          const pos = pt?.position ?? [0, 0, 0];
          const labelText = visibleNames?.[i] ?? pt?.name ?? pt?.label ?? `User ${i + 1}`;
          const boxW = estimateTextWidth(labelText, LABEL_FONT_SIZE) + LABEL_PAD_X * 2;
          const boxH = LABEL_FONT_SIZE * 1.2 + LABEL_PAD_Y; // little vertical padding
          return (
            <group key={pt?.id ?? i} position={pos}>
              <primitive object={obj} />
              <Billboard position={[0, LABEL_OFFSET_Y, 0]}>
                <RoundedBox
                  args={[boxW, boxH, LABEL_DEPTH]}
                  radius={boxH / 2}
                  smoothness={8}
                  position={[0, boxH / 2, -0.005]} 
                >
                  <meshBasicMaterial color="#5f9ec4" transparent opacity={0.9} />
                </RoundedBox>
                <Text
                  fontSize={LABEL_FONT_SIZE}
                  anchorX="center"
                  anchorY="bottom"
                  depthTest={false}   // keep readable through geometry
                >
                  {labelText}
                </Text>
              </Billboard>
            </group>
          );
        })}
        </group>
      )}
        {/* Curved Video screen(s) */}
        {/* {VIDEO_SCREENS.map((vs) => (
          <CurvedVideoScreen
            key={vs.id}
            position={vs.position}
            radius={vs.radius}
            height={vs.height}
            arcDeg={vs.arcDeg ?? 80}
            rotationY={vs.rotationY ?? 0}
            segments={vs.segments ?? 64}
            thetaStartDeg={vs.thetaStartDeg}
          />
        ))} */}

        {/* Whiteboard screen(s) */}
        {/* {WHITEBOARD_SCREENS.map((scr) => (
          <WhiteboardScreen
            key={scr.id}
            position={scr.position}
            size={scr.size}
            rotationY={scr.rotationY ?? 0}
          />
        ))} */}

        {/* {SCREENSHARE_SCREENS.map((ss) => (
          <CurvedScreenShare
            key={ss.id}
            position={ss.position}
            radius={ss.radius}
            height={ss.height}
            arcDeg={ss.arcDeg ?? 80}
            rotationY={ss.rotationY ?? 0}
            segments={ss.segments ?? 64}
            thetaStartDeg={ss.thetaStartDeg}
          />
        ))} */}

        {/* Local avatar (simple capsule). Hidden in FPP, visible in TPP. */}
        <group ref={avatarRef}>
          <mesh visible={!isFPP} castShadow position={[0, 0.9, 0]}>
            {/* Capsule: radius=0.25, length=1.2 */}
            <capsuleGeometry args={[0.25, 1.2, 8, 16]} />
            <meshStandardMaterial metalness={0.1} roughness={0.8} />
          </mesh>
          {!isFPP && (
            <Billboard position={[0, LABEL_OFFSET_Y, 0]}>
              {(() => {
                const youText = "You";
                const boxW = estimateTextWidth(youText, LABEL_FONT_SIZE) + LABEL_PAD_X * 2;
                const boxH = LABEL_FONT_SIZE * 1.2 + LABEL_PAD_Y;
                return (
                  <RoundedBox
                    args={[boxW, boxH, LABEL_DEPTH]}
                    radius={boxH / 2}
                    smoothness={8}
                    position={[0, boxH / 2, -0.005]}
                  >
                    <meshBasicMaterial color="#5f9ec4" transparent opacity={0.9} />
                  </RoundedBox>
                );
              })()}
              <Text
                fontSize={LABEL_FONT_SIZE}
                anchorX="center"
                anchorY="bottom"
                depthTest={false}
              >
                You
              </Text>
            </Billboard>
          )}
        </group>
      </>
    );
  }
);

useGLTF.preload("/models/Innovation_Center_V05Compressed.glb");
useGLTF.preload("/models/SeatedAvatar.glb");
useGLTF.preload("/models/AI.glb");
