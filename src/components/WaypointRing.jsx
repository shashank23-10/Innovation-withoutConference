import React, { useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Billboard, useCursor, Html } from "@react-three/drei";
import solution_underline from '../assets/solution_underline.png';

export function WaypointRing2D({
    position = [0, 0.02, 0],
    color = "#17a589",
    size,            // pixels (2D)
    label,
    desc,
    onClick,
    zIndexRange = [200, 0], // keep above most Html UI
}) {
    const [hovered, setHovered] = useState(false);

    return (
        <Html
        position={position}
        transform={false}
        occlude={false}
        zIndexRange={hovered ? [10000000, 9990000] : zIndexRange}
        pointerEvents="auto"
        >
            <div style={{position: 'relative', display: 'inline-block'}}>
                <button
                    className="wp2d"
                    //title={label}
                    aria-label={label}
                    onClick={(e) => { e.stopPropagation(); onClick?.(); }}
                    onMouseEnter={() => setHovered(true)}
                    onMouseLeave={() => setHovered(false)}
                    style={{
                        // CSS vars let us theme via inline style
                        ["--wp-color"]: hovered ? '#0d5267ff' : color,
                        width: size,
                        height: size,
                        transition: "background-color 0.2s ease, transform 0.2s ease",
                        transform: hovered ? "scale(1.2)" : "scale(1)", 
                    }}
                />
                {/* Custom tooltip */}
                {hovered && (
                    <div style={{
                        position: 'absolute',
                        bottom: '2.95vw',
                        left: '50%',
                        transform: "translateX(-50%)",
                        width: '11.458vw',
                        padding: "0.65vw",
                        //background: 'linear-gradient(to right, rgba(13,35,48,1), rgba(0,83,119,1))',
                        //backgroundColor: 'rgba(0,39,89,0.5)',
                        background: `
                        linear-gradient(to bottom right, rgba(255,255,255,0.15), rgba(2,42,64,0.09)),
                        #002759 50%
                        `,
                        color: "white",
                        borderRadius: "10px",
                        boxShadow: "0 4.38px 10.95px rgba(0,43,255,0.37)",
                        backdropFilter: 'blur(8px)',
                        zIndex: 20,
                    }}>
                        <div style={{fontWeight: 600, fontSize: '0.9375vw', marginBottom: '-0.2083vw'}}>
                            {label}
                        </div>
                        <img src={solution_underline} alt="underline" style={{  width: '100%'}} />
                        <div style={{fontSize: '0.8333vw', opacity: 0.9}}>
                            {desc}
                        </div>
                    </div>
                )}
            </div>
        </Html>
    );
}