import React, { useEffect, useRef, useState, useMemo } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { useProgress } from "@react-three/drei";

import { Experience } from "./components/Experience";
import { WaypointRing2D } from "./components/WaypointRing";
import { BlueHotspot } from "./components/BlueHotspot";
import LoadingScreen from "./components/LoadingScreen";
// REMOVED RoomsLobby / VideoRoom imports
// import RoomsLobby from "./components/RoomsLobby";
// import { VideoRoom } from "./components/VideoRoom";
import MiniMap from "./components/MiniMap";
import Cards from "./components/Cards";
import VideoPopup from "./components/VideoPopup";
import ImageInfoPopup from "./components/ImageInfoPopup";
import navigate_1 from "./assets/navigate_1.png";
import navigate_2 from "./assets/navigate_2.png";
import navigate_3 from "./assets/navigate_3.png";
import TrendingFlatIcon from "@mui/icons-material/TrendingFlat";
import HomeFilledIcon from "@mui/icons-material/HomeFilled";
import CloseIcon from "@mui/icons-material/Close";

import headerline from "./assets/header-line.png";
import WASD from "./assets/WASD.png";
import Joystick from "./assets/Joystick.png";
import LeftRightArrow from "./assets/LeftRightArrow.png";
import JoystickBG from "./assets/Joystick-BG.png";

import { useLocation, useNavigate } from "react-router-dom";
import {
  SPAWN_POS,
  SPAWN_LOOK_AT,
  HOTSPOTS,
  WAYPOINTS_WORLD,
  HOTSPOT_SPAWN_OVERRIDES,
  SPAWN_OVERRIDES,
  LOOK_AT_OVERRIDES,
  PRE_F_SPAWN,
  PRE_F_LOOK_AT,
  LobbyOverlay,
  ImpactWallOverlay,
  BreakoutOverlay,
  SolutionZoneOverlay,
  AIOverlay,
  EngagementHubOverlay,
  OVERLAY_POSITIONS,
  AiOptions_Pos,
  CAMERA_FLIP_POINTS,
} from "./components/DynamicPoints";

import MapIcon from "@mui/icons-material/Map";
import SettingsIcon from "@mui/icons-material/Settings";
// import CameraswitchIcon from "@mui/icons-material/Cameraswitch";
import {
  Box,
  Button,
  Typography,
  Slider,
  IconButton,
} from "@mui/material";
import RightPopup from "./components/RightPopup";
import Solution_Popup1 from "./components/Solution_Popup1";
import Solution_Popup2 from "./components/Solution_Popup2";
import Standard_Overlay from "./components/StandardOverlay";
import NewStandardOverlay from "./components/NewStandardOverlay";
import FAQ from "./components/FAQ";
import AiOptions from "./components/AiOptions";

function FovSetter({ fov }) {
  const { camera, invalidate } = useThree();
  useEffect(() => {
    if (camera && "fov" in camera) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
      invalidate();
    }
  }, [fov, camera, invalidate]);
  return null;
}

function AssetMonitor({ onDone }) {
  const { active } = useProgress();
  useEffect(() => {
    if (!active) onDone?.();
  }, [active, onDone]);
  return null;
}

function App() {
  const expRef = useRef(null);

  // Scene step
  const [step] = useState("space");

  // Loader
  const [assetsReady, setAssetsReady] = useState(false);
  const showLoader = !assetsReady;
  const [hasEntered, setHasEntered] = useState(false);

  // UI state
  const [overlay, setOverlay] = useState(null); // null || "cards" || etc.
  const [standardOverlay, setStandardOverlay] = useState(null);
  const [showMiniMap, setShowMiniMap] = useState(false);
  const [hiddenWpId, setHiddenWpId] = useState(null);
  const [showHotspots, setShowHotspots] = useState(false);
  const [hiddenHotspotId, setHiddenHotspotId] = useState(null);

  // Nav state
  const [navTarget, setNavTarget] = useState(null);
  const [viewMode] = useState("FPP"); // "FPP" | "TPP"
  const [cameraFov, setCameraFov] = useState(50);

  const location = useLocation();
  const navigate = useNavigate();

  // meeting / lobby / video states REMOVED from logic but keeping state where harmless
  const [activeRoom, setActiveRoom] = useState(null);

  const [showLandingPopup, setShowLandingPopup] = useState(true);
  const [activeNav, setActiveNav] = useState("Entrance");

  const [hideUI, setHideUI] = useState(false); // hide minimap / settings
  const [hideTopBar, setHideTopBar] = useState(false); // hide top bar in engagement hub
  const [pointerEnabled, setPointerEnabled] = useState(true);

  const [showSettings, setShowSettings] = useState(false);
  const [mouseSensitivity, setMouseSensitivity] = useState(0.5);
  const [cameraFlipIdx, setCameraFlipIdx] = useState(0);
  const [cameraFlipState, setCameraFlipState] = useState(0);
  const [moveInput, setMoveInput] = useState({ x: 0, y: 0 });

  // completely removing participant / in-call state usage from UI
  const [participantCount, setParticipantCount] = useState(0);
  const [participantNames, setParticipantNames] = useState([]);

  const [iwScreenActive, setIwScreenActive] = useState(true);
  const [cardsBgColor, setCardsBgColor] = useState(null);
  const [videoBgColor, setVideoBgColor] = useState(null);
  const [faqMode, setFaqMode] = useState(null);
  const [faqOverlay, setFaqOverlay] = useState(null);

  // leave popups removed from render but keeping state no-op
  const [showEmpLeavePopup, setShowEmpLeavePopup] = useState(null);
  const [showClientLeavePopup, setShowClientLeavePopup] = useState(null);
  const [leftUserName, setLeftUserName] = useState("");

  const shouldBlockPointer = useMemo(() => {
    return overlay === "aioptions" || faqOverlay === "faq";
  }, [overlay, faqOverlay]);

  // inMeetingLobby was used to hide joystick. We'll just return false now.
  const isInMeetingLobby = false;

  // hide welcome popup on first input
  useEffect(() => {
    const handleKeyDown = (event) => {
      const keys = ["w", "a", "s", "d", "ArrowLeft", "ArrowRight", "Enter"];
      if (keys.includes(event.key)) {
        setShowLandingPopup(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // hard redirect on reload if not root (kept)
  useEffect(() => {
    const navEntries = performance.getEntriesByType("navigation");
    const isReload = navEntries.length && navEntries[0].type === "reload";

    if (isReload && location.pathname !== "/") {
      navigate("/", { replace: true });
    }
  }, []);

  const handleOpenFAQ = (mode) => {
    setFaqMode(mode);
    setFaqOverlay("faq");
    setHideUI(true);
    setPointerEnabled(false);
  };

  // ⛔ REMOVED: handleJoinAMeeting logic that teleported to F / opened lobbies
  const handleJoinAMeeting = () => {
    // For testing without Engagement Hub / RoomsLobby:
    // just dismiss landing popup and don't move camera.
    setShowLandingPopup(false);
    setPointerEnabled(true);
    setHideUI(false);
    setOverlay(null);
    setStandardOverlay(null);
  };

  const overlayMap = {
    Lobby: LobbyOverlay,
    Impact_Wall: ImpactWallOverlay,
    Breakout: BreakoutOverlay,
    Solution_Experience: SolutionZoneOverlay,
    AI_In_Action: AIOverlay,
    // Engagement_Hub: EngagementHubOverlay, // not used anymore
  };

  const GLIDE = 0.5;
  const HIDE_ALL_WP = "__ALL__";

  // still usable for cameraFlip if needed elsewhere; Engagement Hub removed but keeping util
  const handleCameraFlip = () => {
    if (!expRef.current || !CAMERA_FLIP_POINTS?.length) return;
    const idx = cameraFlipIdx % CAMERA_FLIP_POINTS.length;
    const target = CAMERA_FLIP_POINTS[idx];
    expRef.current?.teleportTo({
      x: target.x,
      y: target.y ?? 0,
      z: target.z,
      duration: GLIDE,
      ...(target.lookAt ? { lookAt: target.lookAt } : {}),
    });
    setCameraFlipIdx((i) => (i + 1) % CAMERA_FLIP_POINTS.length);
    setCameraFlipState((v) => (v === 0 ? 1 : 0));
  };

  // auto-hide headers logic unchanged
  function useAutoHide(timeout = 3000) {
    const [hidden, setHidden] = useState(false);
    const timerRef = useRef(null);

    const resetTimer = () => {
      setHidden(false);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setHidden(true), timeout);
    };

    useEffect(() => {
      resetTimer();
      const handleMouseMove = () => resetTimer();
      const handleTouchStart = () => resetTimer();
      const handleScroll = () => resetTimer();
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("touchstart", handleTouchStart);
      window.addEventListener("scroll", handleScroll);

      return () => {
        window.removeEventListener("mousemove", handleMouseMove);
        window.removeEventListener("touchstart", handleTouchStart);
        window.removeEventListener("scroll", handleScroll);
        if (timerRef.current) clearTimeout(timerRef.current);
      };
    }, []);

    return hidden;
  }

  const headersHidden = useAutoHide(3000);

  useEffect(() => {
    if (activeRoom) setShowSettings(false);
  }, [activeRoom]);

  // helper to teleport to any waypoint except F
  const teleportTo = (spawn, aim = null, wpId = null) => {
    expRef.current?.teleportTo({
      x: spawn.x,
      y: spawn.y ?? 0,
      z: spawn.z,
      duration: GLIDE,
      ...(aim ? { lookAt: aim } : {}),
    });

    setHiddenWpId(wpId);

    // only show hotspots for allowed waypoints (exclude F now)
    setShowHotspots(
      wpId === "C" || wpId === "D" || wpId === "A" || wpId === "B"
    );
    setHiddenHotspotId(null);

    // pointer rules: Engagement Hub / F is gone, so always enable pointer
    setPointerEnabled(false);
  };

  const goToLobby = () => {
    expRef.current?.teleportTo({
      x: SPAWN_POS.x,
      y: SPAWN_POS.y,
      z: SPAWN_POS.z,
      duration: GLIDE,
      lookAt: SPAWN_LOOK_AT,
    });
    // restore HUD/FOV/state
    setHiddenWpId(null);
    setNavTarget(null);
    setOverlay(null);
    setShowHotspots(false);
    setHiddenHotspotId(null);
    setActiveNav("Entrance");
    setPointerEnabled(true);
    setStandardOverlay(null);
    setCameraFlipState(0);
  };

  // REMOVED goToWaypointF / backToWaypointF / goToWaypointA? (A is still fine)
  const goToWaypointA = () => {
    const wp = markers.waypointsWorld.find((w) => w.id === "A");
    if (wp) {
      const spawn = wp.spawnAt ?? { x: wp.wx, y: wp.wy ?? 0, z: wp.wz };
      const aim = wp.aimAt ?? wp.lookAt ?? null;

      expRef.current?.teleportTo({
        x: spawn.x,
        y: spawn.y ?? 0,
        z: spawn.z,
        duration: GLIDE,
        ...(aim ? { lookAt: aim } : {}),
      });

      setHiddenWpId(wp.id);
      setShowHotspots(wp.id === "C" || wp.id === "D" || wp.id === "A");
      setHiddenHotspotId(null);
      setOverlay(null);
      setPointerEnabled(false);
    }
  };

  const goToWaypointD = () => {
    const wp = markers.waypointsWorld.find((w) => w.id === "D");
    if (wp) {
      const spawn = wp.spawnAt ?? { x: wp.wx, y: wp.wy ?? 0, z: wp.wz };
      const aim = wp.aimAt ?? wp.lookAt ?? null;

      expRef.current?.teleportTo({
        x: spawn.x,
        y: spawn.y ?? 0,
        z: spawn.z,
        duration: GLIDE,
        ...(aim ? { lookAt: aim } : {}),
      });

      setHiddenWpId(wp.id);
      setShowHotspots(wp.id === "C" || wp.id === "D" || wp.id === "A");
      setHiddenHotspotId(null);

      setOverlay(null);
      setHiddenHotspotId(null);
      setPointerEnabled(false);
    }
  };

  //Initial spawn
  useEffect(() => {
    if (assetsReady && expRef.current) {
      expRef.current.teleportTo({
        x: SPAWN_POS.x,
        y: SPAWN_POS.y,
        z: SPAWN_POS.z,
        duration: 0,
        lookAt: SPAWN_LOOK_AT,
      });
    }
  }, [assetsReady]);

  // Active room from URL (we won't render meeting UIs anyway)
  useEffect(() => {
    if (location.pathname !== "/" && location.pathname.length > 1) {
      setActiveRoom(location.pathname.slice(1));
    } else {
      setActiveRoom(null);
    }
  }, [location.pathname]);

  // Waypoint & minimap data
  const markers = useMemo(() => {
    const X_MIN = -25,
      X_MAX = 25;
    const Z_MIN = -25,
      Z_MAX = 25;

    const toPercent = (v, min, max) => {
      const c = Math.min(Math.max(v, min), max);
      return ((c - min) / (max - min)) * 100;
    };

    const waypointsWorld = WAYPOINTS_WORLD.map((wp) => ({
      ...wp,
      spawnAt: SPAWN_OVERRIDES[wp.id] || null,
      aimAt: LOOK_AT_OVERRIDES[wp.id] || wp.lookAt || null,
    }));

    const waypointsForMini = waypointsWorld.map((wp) => {
      const xPct = toPercent(wp.wx, X_MIN, X_MAX);
      const yPct = 100 - toPercent(wp.wz, Z_MIN, Z_MAX); // invert so +Z is up
      return { ...wp, x: xPct, y: yPct, badge: wp.id };
    });

    const playerMarkers = [];

    return {
      playerMarkers,
      waypointsForMini,
      waypointsWorld,
    };
  }, []);

  // these useEffects used to hide waypoints when lobby overlays open; keep harmless
  useEffect(() => {
    if (overlay === "roomslobby" && activeRoom) {
      setStandardOverlay(null);
      setHiddenWpId(HIDE_ALL_WP);
    }
  }, [overlay, activeRoom]);

  useEffect(() => {
    if (overlay === "clientroomslobby" && activeRoom) {
      setStandardOverlay(null);
      setHiddenWpId(HIDE_ALL_WP);
    }
  }, [overlay, activeRoom]);

  return (
    <>
      <Canvas shadows camera={{ position: [8, 8, 8], fov: cameraFov }}>
        <color attach="background" args={["#ececec"]} />
        <FovSetter fov={cameraFov} />

        <Experience
          ref={expRef}
          viewMode={viewMode}
          navTarget={navTarget}
          setNavTarget={setNavTarget}
          allowManualMove={true}
          participantCount={participantCount}
          participantNames={participantNames}
          pointerEnabled={pointerEnabled}
          iwScreenActive={iwScreenActive}
          mouseSensitivity={mouseSensitivity}
          moveInput={moveInput}
          disableArrowSpin={!pointerEnabled}
        />

        <AssetMonitor onDone={() => setAssetsReady(true)} />

        {/* HUD Waypoints (DOM overlay) */}
        {markers.waypointsWorld
          .filter((wp) =>
            hiddenWpId === HIDE_ALL_WP ? false : wp.id !== hiddenWpId
          )
          .map((wp) => (
            <WaypointRing2D
              key={wp.id || `${wp.wx},${wp.wz}`}
              position={[wp.wx, wp.wy ?? wp.y ?? 0.9, wp.wz]}
              color={wp.color || "#00FFFF"}
              label={wp.label}
              desc={wp.desc}
              size={"1.95vw"}
              onClick={() => {
                setOverlay(false);
                const spawn =
                  wp.spawnAt ?? { x: wp.wx, y: wp.wy ?? 0, z: wp.wz };
                const aim = wp.aimAt ?? wp.lookAt ?? null;

                // Teleport + optional lookAt
                expRef.current?.teleportTo({
                  x: spawn.x,
                  y: spawn.y ?? 0,
                  z: spawn.z,
                  duration: GLIDE,
                  ...(aim ? { lookAt: aim } : {}),
                });

                setHiddenWpId(wp.id);

                // don't include F anymore
                setShowHotspots(
                  wp.id === "C" ||
                    wp.id === "D" ||
                    wp.id === "A" ||
                    wp.id === "B"
                );
                setHiddenHotspotId(null);

                // we completely skip wp.id === "F" branch
                if (wp.id === "A") {
                  setActiveNav("Solution_Experience");
                  setStandardOverlay("newstandardoverlay");
                  setHideUI(false);
                  setIwScreenActive(true);
                  setPointerEnabled(false);
                }
                if (wp.id === "B") {
                  setActiveNav("Impact_Wall");
                  setStandardOverlay("newstandardoverlay");
                  setHideUI(false);
                  setIwScreenActive(false);
                  setPointerEnabled(false);
                }
                if (wp.id === "C") {
                  setActiveNav("Lobby");
                  setStandardOverlay("newstandardoverlay");
                  setHideUI(false);
                  setIwScreenActive(true);
                  setPointerEnabled(false);
                }
                if (wp.id === "D") {
                  setActiveNav("AI_In_Action");
                  setStandardOverlay("newstandardoverlay");
                  setHideUI(false);
                  setIwScreenActive(true);
                  setPointerEnabled(false);
                }
                if (wp.id === "E") {
                  setActiveNav("Breakout");
                  setStandardOverlay("newstandardoverlay");
                  setHideUI(false);
                  setIwScreenActive(true);
                  setPointerEnabled(false);
                }
              }}
            />
          ))}

        {/* Hotspots */}
        {showHotspots &&
          HOTSPOTS.filter(
            (hs) =>
              hs.waypoint === hiddenWpId && hs.id !== hiddenHotspotId
          ).map((hs) => (
            <BlueHotspot
              key={hs.id}
              id={hs.id}
              position={hs.position}
              label={hs.label}
              onClick={() => {
                setPointerEnabled(false);

                const spawn =
                  HOTSPOT_SPAWN_OVERRIDES[hs.id] ?? {
                    x: hs.position[0],
                    y: hs.position[1] ?? 0,
                    z: hs.position[2],
                  };
                const aim =
                  hs.lookAt ?? {
                    x: hs.position[0],
                    y: hs.position[1] ?? 1.5,
                    z: hs.position[2],
                  };

                const opens2DOverlay = [
                  "HS_A",
                  "HS_B",
                  "HS_C",
                  "HS_D",
                  "HS_E",
                  "HS_F",
                  "HS_G",
                  "HS_H",
                  "HS_I",
                  "HS_J",
                  "HS_K",
                  "HS_L",
                  "HS_M",
                  "HS_N",
                ].includes(hs.id);
                if (opens2DOverlay) {
                  expRef.current?.lookAtOnly({
                    lookAt: aim,
                    duration: 0,
                  });
                } else {
                  expRef.current?.teleportTo({
                    x: spawn.x,
                    y: spawn.y ?? 0,
                    z: spawn.z,
                    duration: GLIDE,
                    lookAt: aim,
                  });
                }
                expRef.current?.teleportTo({
                  x: spawn.x,
                  y: spawn.y ?? 0,
                  z: spawn.z,
                  duration: GLIDE,
                  lookAt: aim,
                });

                setHiddenHotspotId(hs.id);
                if (
                  ["HS_F", "HS_G", "HS_H", "HS_I"].includes(hs.id)
                ) {
                  setShowHotspots(false); // hides all except this one
                }

                if (hs.id === "HS_A") {
                  setOverlay("aioptions");
                  setStandardOverlay(null);
                }
                if (hs.id === "HS_C") {
                  setOverlay("rightpopup");
                }
                if (hs.id === "HS_D") {
                  setOverlay("cards");
                  setStandardOverlay(null);
                  setCardsBgColor("rgba(8, 26, 51, 0.67)");
                }
                if (hs.id === "HS_F") {
                  setOverlay("solution_popup1");
                  setHideUI(true);
                  setStandardOverlay(null);
                }
                if (hs.id === "HS_G") {
                  setOverlay("solution_popup2");
                  setHideUI(true);
                }
                if (hs.id === "HS_H") {
                  setOverlay("solution_popup1");
                  setHideUI(true);
                }
                if (hs.id === "HS_I") {
                  setOverlay("solution_popup1");
                  setHideUI(true);
                  setStandardOverlay(null);
                }
                if (hs.id === "HS_J") {
                  setOverlay("cards");
                  setStandardOverlay(null);
                  setCardsBgColor("rgba(26,84,93,0.67)");
                }
                if (hs.id === "HS_K") {
                  setOverlay("video_popup");
                  setStandardOverlay(null);
                  setVideoBgColor("rgba(41, 103, 157, 0.67)");
                }
                if (hs.id === "HS_L") {
                  setOverlay("video_popup");
                  setStandardOverlay(null);
                  setVideoBgColor("rgba(58, 53, 150, 0.67)");
                }
                if (hs.id === "HS_M") {
                  setOverlay("video_popup"); //image_info_popup
                  setStandardOverlay(null);
                  setVideoBgColor("rgba(97, 62, 153, 0.67)");
                }
                if (hs.id === "HS_N") {
                  // formerly opened "roomslobby"/Engagement Hub.
                  // Now: do nothing special, just close hotspot UI.
                  setOverlay(null);
                  setStandardOverlay(null);
                }
              }}
            />
          ))}

        {standardOverlay === "newstandardoverlay" && (
          <NewStandardOverlay
            position={OVERLAY_POSITIONS[activeNav]}
            location={activeNav}
          />
        )}

        {overlay === "aioptions" && (
          <AiOptions
            position={AiOptions_Pos}
            openFAQ={handleOpenFAQ}
            onClose={() => {
              setOverlay(null);
              setFaqOverlay(null);
              setFaqMode(null);
              goToWaypointD();
              setHiddenHotspotId(null);
              setHideUI(false);
              setPointerEnabled(false);
            }}
          />
        )}
      </Canvas>

      {shouldBlockPointer && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            zIndex: 800,
            background: "transparent",
            cursor: "default",
          }}
        />
      )}

      {(!assetsReady || !hasEntered) && (
        <LoadingScreen
          onEnter={() => setHasEntered(true)}
          onJoinAMeeting={handleJoinAMeeting}
        />
      )}

      {hasEntered && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            width: "fit-content",
            display: "flex",
            alignItems: "center",
            zIndex: 1002,
          }}
        >
          <div
            style={{
              background:
                "linear-gradient(to right, rgba(13,35,48,1), rgba(0,83,119,1))",
              color: "white",
              padding: "0.7812vw 5.208vw 0.7812vw 1.5625vw",
              borderRadius: "0px 0px 100px 0px",
            }}
          >
            <Typography
              variant="h6"
              sx={{
                fontWeight: "bold",
                fontSize: "1.25vw",
              }}
            >
              KPMG Virtual Insights Center
            </Typography>
          </div>
        </div>
      )}

      {hasEntered && !showLandingPopup && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "3.5624vw",
            display: "flex",
            alignItems: "center",
            zIndex: 1001,
            backgroundColor: "rgba(0,0,0,0.2)",
            paddingLeft: "25.5625vw",
            gap: "1.5625vw",
            color: "white",
            transform:
              headersHidden || hideUI || hideTopBar
                ? "translateY(-150%)"
                : "translateY(0)",
            transition: "transform 0.5s ease",
          }}
        >
          {/* Entrance */}
          <Typography
            variant="h6"
            sx={{
              fontSize: "1.0417vw",
              cursor: "pointer",
              fontWeight: activeNav === "Entrance" ? "bold" : "thin",
              borderBottom:
                activeNav === "Entrance"
                  ? "2px solid rgba(0, 247, 255, 1)"
                  : "none",
              transition: "transform 0.2s ease",
            }}
            onClick={() => {
              setActiveNav("Entrance");
              setOverlay(null);
              setHiddenHotspotId(null);
              setHideUI(false);
              setPointerEnabled(true);
              setStandardOverlay(null);
              goToLobby();
              setIwScreenActive(true);
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "scale(1.1)";
              e.currentTarget.style.color = "rgba(0, 247, 255, 1)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.color = "white";
            }}
          >
            Entrance
          </Typography>

          {/* Lounge (Waypoint C) */}
          <Typography
            variant="h6"
            sx={{
              fontSize: "1.0417vw",
              cursor: "pointer",
              fontWeight: activeNav === "Lobby" ? "bold" : "thin",
              borderBottom:
                activeNav === "Lobby"
                  ? "2px solid rgba(0, 247, 255, 1)"
                  : "none",
              transition: "transform 0.2s ease",
            }}
            onClick={() => {
              setActiveNav("Lobby");
              setOverlay(null);
              setHiddenHotspotId(null);
              setHideUI(false);
              const wp = markers.waypointsWorld.find(
                (w) => w.id === "C"
              );
              if (wp) {
                const spawn =
                  wp.spawnAt ?? {
                    x: wp.wx,
                    y: wp.wy ?? 0,
                    z: wp.wz,
                  };
                teleportTo(spawn, wp.aimAt, wp.id);
                setStandardOverlay("newstandardoverlay");
              }
              setIwScreenActive(true);
              setPointerEnabled(false);
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "scale(1.1)";
              e.currentTarget.style.color = "rgba(0, 247, 255, 1)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.color = "white";
            }}
          >
            Lounge
          </Typography>

          {/* Conference / Engagement Hub TAB REMOVED */}

          {/* Solution Zone (Waypoint A) */}
          <Typography
            variant="h6"
            sx={{
              fontSize: "1.0417vw",
              cursor: "pointer",
              fontWeight:
                activeNav === "Solution_Experience" ? "bold" : "thin",
              borderBottom:
                activeNav === "Solution_Experience"
                  ? "2px solid rgba(0, 247, 255, 1)"
                  : "none",
              transition: "transform 0.2s ease",
            }}
            onClick={() => {
              setActiveNav("Solution_Experience");
              setOverlay(null);
              setHiddenHotspotId(null);
              setHideUI(false);
              const wp = markers.waypointsWorld.find(
                (w) => w.id === "A"
              );
              if (wp) {
                const spawn =
                  wp.spawnAt ?? {
                    x: wp.wx,
                    y: wp.wy ?? 0,
                    z: wp.wz,
                  };
                teleportTo(spawn, wp.aimAt, wp.id);
                setStandardOverlay("newstandardoverlay");
              }
              setIwScreenActive(true);
              setPointerEnabled(false);
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "scale(1.1)";
              e.currentTarget.style.color = "rgba(0, 247, 255, 1)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.color = "white";
            }}
          >
            Solution Zone
          </Typography>

          {/* Impact Wall (Waypoint B) */}
          <Typography
            variant="h6"
            sx={{
              fontSize: "1.0417vw",
              cursor: "pointer",
              fontWeight: activeNav === "Impact_Wall" ? "bold" : "thin",
              borderBottom:
                activeNav === "Impact_Wall"
                  ? "2px solid rgba(0, 247, 255, 1)"
                  : "none",
              transition: "transform 0.2s ease",
            }}
            onClick={() => {
              setActiveNav("Impact_Wall");
              setOverlay(null);
              setHiddenHotspotId(null);
              setHideUI(false);
              const wp = markers.waypointsWorld.find(
                (w) => w.id === "B"
              );
              if (wp) {
                const spawn =
                  wp.spawnAt ?? {
                    x: wp.wx,
                    y: wp.wy ?? 0,
                    z: wp.wz,
                  };
                teleportTo(spawn, wp.aimAt, wp.id);
                setStandardOverlay("newstandardoverlay");
              }
              setIwScreenActive(false);
              setPointerEnabled(false);
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "scale(1.1)";
              e.currentTarget.style.color = "rgba(0, 247, 255, 1)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.color = "white";
            }}
          >
            Impact Wall
          </Typography>

          {/* AI Zone (Waypoint D) */}
          <Typography
            variant="h6"
            sx={{
              fontSize: "1.0417vw",
              cursor: "pointer",
              fontWeight:
                activeNav === "AI_In_Action" ? "bold" : "thin",
              borderBottom:
                activeNav === "AI_In_Action"
                  ? "2px solid rgba(0, 247, 255, 1)"
                  : "none",
              transition: "transform 0.2s ease",
            }}
            onClick={() => {
              setActiveNav("AI_In_Action");
              setOverlay(null);
              setHiddenHotspotId(null);
              setHideUI(false);
              setPointerEnabled(true);
              const wp = markers.waypointsWorld.find(
                (w) => w.id === "D"
              );
              if (wp) {
                const spawn =
                  wp.spawnAt ?? {
                    x: wp.wx,
                    y: wp.wy ?? 0,
                    z: wp.wz,
                  };
                teleportTo(spawn, wp.aimAt, wp.id);
                setStandardOverlay("newstandardoverlay");
              }
              setIwScreenActive(true);
              setPointerEnabled(false);
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "scale(1.1)";
              e.currentTarget.style.color = "rgba(0, 247, 255, 1)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.color = "white";
            }}
          >
            AI Zone
          </Typography>

          {/* Breakout Zone (Waypoint E) */}
          <Typography
            variant="h6"
            sx={{
              fontSize: "1.0417vw",
              cursor: "pointer",
              fontWeight: activeNav === "Breakout" ? "bold" : "thin",
              borderBottom:
                activeNav === "Breakout"
                  ? "2px solid rgba(0, 247, 255, 1)"
                  : "none",
              transition: "transform 0.2s ease",
            }}
            onClick={() => {
              setActiveNav("Breakout");
              setOverlay(null);
              setHiddenHotspotId(null);
              setHideUI(false);
              setPointerEnabled(true);
              const wp = markers.waypointsWorld.find(
                (w) => w.id === "E"
              );
              if (wp) {
                const spawn =
                  wp.spawnAt ?? {
                    x: wp.wx,
                    y: wp.wy ?? 0,
                    z: wp.wz,
                  };
                teleportTo(spawn, wp.aimAt, wp.id);
                setStandardOverlay("newstandardoverlay");
              }
              setIwScreenActive(true);
              setPointerEnabled(false);
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "scale(1.1)";
              e.currentTarget.style.color = "rgba(0, 247, 255, 1)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.color = "white";
            }}
          >
            Breakout Zone
          </Typography>
        </div>
      )}

      {hasEntered && showLandingPopup && (
        <div
          onClick={() => setShowLandingPopup(false)}
          style={{
            position: "fixed",
            top: "0rem",
            width: "100%",
            height: "100%",
            padding: "1.25vw",
            backgroundColor: "rgba(0,0,0,0.43)",
            zIndex: 1000,
            cursor: "pointer",
          }}
        >
          <Box
            sx={{
              position: "fixed",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              backgroundColor: "rgba(0,63,145,0.31)",
              border: "1px solid rgba(158,199,255,0.6)",
              borderRadius: "8px",
              backdropFilter: "blur(23px)",
              boxShadow: ` 0 1.84px 1.84px rgba(0,0,0,0.25),
              inset 0 1.84px 1.84px rgba(74,74,74,0.25)`,
              boxSizing: "border-box",
              padding: "1.0417vw",
            }}
          >
            <IconButton
              onClick={() => setShowLandingPopup(false)}
              sx={{
                position: "absolute",
                top: 0,
                right: 0,
                color: "white",
                "&:hover": { bgcolor: "rgba(255,255,255,0.1)" },
              }}
            >
              <CloseIcon sx={{ fontSize: "1.25vw" }} />
            </IconButton>
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "0.4167vw",
              }}
            >
              <img src={headerline} style={{ width: "8.5vw" }} />
              <Typography
                sx={{
                  color: "white",
                  fontSize: "1.25vw",
                  fontWeight: "bold",
                  textAlign: "center",
                }}
              >
                Welcome to the Insights Center
              </Typography>
              <img
                src={headerline}
                style={{ transform: "scaleX(-1)", width: "8.5vw" }}
              />
            </Box>
            <Box sx={{ mt: "0.4167vw" }}>
              <Typography
                sx={{
                  color: "white",
                  fontSize: "1.0417vw",
                  fontWeight: "lighter",
                  textAlign: "center",
                }}
              >
                Step into a dynamic collaboration space where you can explore
                our experience zones and interactive hotspots. Select a zone or
                hotspot to begin exploring.
              </Typography>
            </Box>
            <Box
              sx={{
                mt: "0.8333vw",
                backgroundColor: "rgba(0,0,0,0.10)",
                backdropFilter: "blur(40px)",
                borderRadius: "8px",
                display: "flex",
                flexDirection: "column",
                boxSizing: "border-box",
                gap: "0.8333vw",
                padding: "0.8333vw",
                alignItems: "flex-start",
              }}
            >
              <Box sx={{ width: "fit-content" }}>
                <Typography
                  sx={{
                    color: "white",
                    fontSize: "1.1458vw",
                    fontWeight: "bold",
                  }}
                >
                  Instructions
                </Typography>
                <hr
                  style={{
                    width: "7vw",
                    border: "none",
                    height: "0.1302vw",
                    background:
                      "linear-gradient(to right, rgba(0,148,153,0), rgba(0,246,255,1), rgba(0,204,211,0))",
                  }}
                />
              </Box>
              <Box
                sx={{
                  width: "100%",
                  boxSizing: "border-box",
                  display: "flex",
                  justifyContent: "space-between",
                }}
              >
                {/* Box 1 */}
                <Box
                  sx={{
                    width: "32%",
                    boxSizing: "border-box",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.8333vw",
                  }}
                >
                  <Box
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.8333vw",
                    }}
                  >
                    <img
                      src={navigate_1}
                      alt="navigate 1"
                      style={{
                        width: "1.7188vw",
                        height: "1.7188vw",
                      }}
                    />
                    <Typography
                      style={{
                        color: "white",
                        fontSize: "0.8333vw",
                        fontWeight: "lighter",
                      }}
                    >
                      Drag left or right to explore the space.
                    </Typography>
                  </Box>

                  <Box
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.8333vw",
                    }}
                  >
                    <img
                      src={navigate_2}
                      alt="navigate 2"
                      style={{
                        width: "1.5625vw",
                        height: "1.5625vw",
                      }}
                    />
                    <Typography
                      style={{
                        color: "white",
                        fontSize: "0.8333vw",
                        fontWeight: "lighter",
                      }}
                    >
                      Click any hotspot to discover more.
                    </Typography>
                  </Box>

                  <Box
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.8333vw",
                    }}
                  >
                    <HomeFilledIcon
                      sx={{
                        fontSize: "1.4583vw",
                        color: "#a3eeff",
                      }}
                    />
                    <Typography
                      style={{
                        color: "white",
                        fontSize: "0.8333vw",
                        fontWeight: "lighter",
                      }}
                    >
                      Use the top menu to teleport to a specific zone.
                    </Typography>
                  </Box>
                </Box>

                {/* Box 2 */}
                <Box
                  sx={{
                    width: "32%",
                    borderLeft: "1px solid rgba(255,255,255,0.25)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    boxSizing: "border-box",
                    gap: "0.5208vw",
                  }}
                >
                  <Typography
                    sx={{
                      color: "white",
                      fontSize: "0.8333vw",
                      fontWeight: 300,
                      textDecoration: "underline",
                      textUnderlineOffset: "0.1042vw",
                    }}
                  >
                    Keyboard Controls
                  </Typography>
                  <img
                    src={WASD}
                    alt="navigate keys"
                    style={{ width: "10vw" }}
                  />
                </Box>

                {/* Box 3 */}
                <Box
                  sx={{
                    width: "32%",
                    borderLeft: "1px solid rgba(255,255,255,0.25)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    boxSizing: "border-box",
                    gap: "0.4167vw",
                  }}
                >
                  <Typography
                    sx={{
                      color: "white",
                      fontSize: "0.8333vw",
                      fontWeight: 300,
                      textDecoration: "underline",
                      textUnderlineOffset: "0.1042vw",
                    }}
                  >
                    Touch Controls
                  </Typography>
                  <img
                    src={Joystick}
                    alt="touch joystick"
                    style={{ width: "8vw" }}
                  />
                </Box>
              </Box>
            </Box>
          </Box>
        </div>
      )}

      {/* Settings FAB */}
      {hasEntered && !showLandingPopup && !hideUI && !activeRoom && (
        <Button
          onClick={() => {
            if (activeRoom) {
              handleCameraFlip();
              return;
            }
            setShowSettings((s) => !s);
          }}
          style={{
            position: "fixed",
            bottom: activeRoom ? "2.0833vw" : "0.8333vw",
            right: "0.8333vw",
            minWidth: 0,
            width: "2.6042vw",
            height: "2.6042vw",
            borderRadius: "50%",
            border: "1px solid #00F7FF",
            cursor: "pointer",
            zIndex: 1000,
            background: "rgba(1,0,37,0.5)",
          }}
          title={"Settings"}
        >
          <SettingsIcon style={{ color: "white", fontSize: "1.5vw" }} />
        </Button>
      )}

      {/* Joystick (we keep it, same condition except we no longer care about meeting lobby) */}
      {hasEntered &&
        !showLandingPopup &&
        !hideUI &&
        !isInMeetingLobby &&
        pointerEnabled && (
          <FixedJoystick
            bgSrc={JoystickBG}
            onChange={(vec) => setMoveInput(vec)}
            onEnd={() => setMoveInput({ x: 0, y: 0 })}
          />
        )}

      {/* Settings Panel */}
      {hasEntered && !showLandingPopup && !hideUI && showSettings && (
        <Box
          sx={{
            position: "fixed",
            right: "0.8333vw",
            bottom: activeRoom ? "5.5vw" : "3.5vw",
            width: "16.5vw",
            p: "1vw",
            borderRadius: "0.8vw",
            bgcolor: "rgba(1,0,37,0.85)",
            color: "white",
            border: "1px solid rgba(0,247,255,0.6)",
            boxShadow: "0 8px 24px rgba(0,0,0,0.35)",
            zIndex: 1100,
            backdropFilter: "blur(6px)",
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              mb: "0.5vw",
            }}
          >
            <Typography
              sx={{ fontSize: "1.0417vw", fontWeight: "bold" }}
            >
              Settings
            </Typography>
            <IconButton
              size="small"
              onClick={() => setShowSettings(false)}
              sx={{ color: "white" }}
            >
              ✕
            </IconButton>
          </Box>
          <Box sx={{ mt: "0.5vw" }}>
            <Typography sx={{ fontSize: "0.9375vw", mb: "0.4vw" }}>
              Mouse drag sensitivity:{" "}
              <b>{mouseSensitivity.toFixed(2)}</b>
            </Typography>
            <Slider
              min={0.2}
              max={0.9}
              step={0.05}
              value={mouseSensitivity}
              onChange={(_, v) => {
                if (Array.isArray(v)) return;
                setMouseSensitivity(v);
              }}
              sx={{
                width: "16vw",
                mx: "auto",
                color: "#00F7FF",
                "& .MuiSlider-thumb": {
                  boxShadow:
                    "0 0 0 6px rgba(0,247,255,0.2)",
                },
              }}
            />
          </Box>
        </Box>
      )}

      {/* MiniMap code is still commented out in your original, leaving it as-is */}

      {/* REMOVED: RoomsLobby overlays, VideoRoom and leave popups */}

      {overlay === "cards" && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "rgba(10,10,10,0.4)",
            zIndex: 999,
          }}
        >
          <Cards
            backgroundColor={cardsBgColor}
            onClose={() => {
              setOverlay(null);
              setHiddenHotspotId(null);
              setPointerEnabled(false);
            }}
          />
        </div>
      )}

      {overlay === "rightpopup" && (
        <RightPopup
          onClose={() => {
            setOverlay(null);
            setPointerEnabled(false);
          }}
          onGoToG={goToWaypointA}
        />
      )}

      {overlay === "solution_popup1" && (
        <Solution_Popup1
          onClose={() => {
            goToWaypointA();
            setHideUI(false);
            setPointerEnabled(false);
          }}
        />
      )}

      {overlay === "solution_popup2" && (
        <Solution_Popup2
          onClose={() => {
            goToWaypointA();
            setHideUI(false);
            setPointerEnabled(false);
          }}
        />
      )}

      {overlay === "video_popup" && (
        <VideoPopup
          backgroundColor={videoBgColor}
          onClose={() => {
            setOverlay(null);
            setHiddenHotspotId(null);
            setPointerEnabled(false);
          }}
        />
      )}

      {overlay === "image_info_popup" && (
        <ImageInfoPopup
          onClose={() => {
            setOverlay(null);
            setHiddenHotspotId(null);
            setPointerEnabled(false);
          }}
        />
      )}

      {overlay === "standard_overlay" && (
        <Standard_Overlay
          onClose={() => {
            setOverlay(null);
            setHideUI(false);
            setPointerEnabled(false);
          }}
          onSelectOverlay={(overlayName) => setOverlay(overlayName)}
          content={overlayMap[activeNav]}
        />
      )}

      {faqOverlay === "faq" && (
        <FAQ
          onClose={() => {
            // previously jumped back to F / aioptions, now just close
            setFaqOverlay(null);
            setHideUI(false);
            setPointerEnabled(false);
          }}
          mode={faqMode}
        />
      )}
    </>
  );
}

export default App;

function FixedJoystick({
  size = 120,
  knobSize = 28,
  onChange,
  onEnd,
  bgSrc = JoystickBG,
}) {
  const offsetX = -22;
  const offsetY = -22;
  const wrapRef = useRef(null);
  const knobRef = useRef(null);
  const activeRef = useRef(false);
  const radius = size / 2 - 6; // padding inside ring

  const setKnob = (dx, dy) => {
    const mag = Math.hypot(dx, dy);
    const cl = mag > radius ? radius / mag : 1;
    const kx = dx * cl;
    const ky = dy * cl;
    if (knobRef.current) {
      knobRef.current.style.transform = `translate(${kx}px, ${ky}px)`;
    }
    const nx = kx / radius;
    const ny = -ky / radius;
    onChange?.({ x: nx, y: ny });
  };

  const getLocal = (e) => {
    const rect = wrapRef.current.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    return { dx: clientX - cx, dy: clientY - cy };
  };

  const start = (e) => {
    e.preventDefault();
    activeRef.current = true;
    const { dx, dy } = getLocal(e);
    setKnob(dx, dy);
  };
  const move = (e) => {
    if (!activeRef.current) return;
    e.preventDefault();
    const { dx, dy } = getLocal(e);
    setKnob(dx, dy);
  };
  const end = () => {
    activeRef.current = false;
    if (knobRef.current) {
      knobRef.current.style.transform = `translate(0px, 0px)`;
    }
    onEnd?.();
  };

  return (
    <div
      ref={wrapRef}
      style={{
        position: "fixed",
        bottom: "1vh",
        left: "1.5vw",
        width: size,
        height: size,
        borderRadius: "50%",
        background: "transparent",
        border: "none",
        boxShadow: "none",
        zIndex: 1100,
        touchAction: "none",
        userSelect: "none",
        backdropFilter: "blur(2px)",
      }}
      onMouseDown={start}
      onMouseMove={move}
      onMouseUp={end}
      onMouseLeave={end}
      onTouchStart={start}
      onTouchMove={move}
      onTouchEnd={end}
      onTouchCancel={end}
    >
      <img
        src={bgSrc}
        alt="Joystick background"
        style={{
          position: "absolute",
          inset: 0,
          width: size,
          height: size,
          borderRadius: "50%",
          objectFit: "cover",
          pointerEvents: "none",
          filter:
            "drop-shadow(0 2px 10px rgba(0,0,0,0.35))",
        }}
        aria-hidden
      />

      <div
        ref={knobRef}
        style={{
          position: "absolute",
          left: `calc(50% + -22px)`,
          top: `calc(50% + -22px)`,
          width: knobSize,
          height: knobSize,
          borderRadius: "50%",
          transform: "translate(-50%,-50%)",
          background: "rgba(34,230,255,0.40)",
          border: "2px solid rgba(34,230,255,0.75)",
          boxShadow:
            "0 6px 18px rgba(0,0,0,0.35), 0 0 10px rgba(34,230,255,0.6)",
          willChange: "transform",
          pointerEvents: "none",
        }}
      />
    </div>
  );
}
