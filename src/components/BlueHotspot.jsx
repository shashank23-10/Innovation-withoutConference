import React, {useState} from "react";
import { Html } from "@react-three/drei";

export function BlueHotspot({
    id,
    position = [0, 0.02, 0],
    color = "#2563eb",   // default: blue
    size = '1.62vw',           
    label,
    onClick,
    zIndexRange = [20, 0],
}) {
    const [hovered, setHovered] = useState(false);

    return (
    <Html
        position={position}
        transform={false}
        occlude={false}
        zIndexRange={zIndexRange}
        pointerEvents="auto"
        >
            <div style={{position: 'relative', display: 'inline-block'}}>
                {id === "HS_N" ? (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onClick?.();
                      }}
                      onMouseEnter={() => setHovered(true)}
                      onMouseLeave={() => setHovered(false)}
                      style={{
                        width: '8vw',
                        height: '8vw',
                        borderRadius: '50%',
                        border: '0.63px solid white',
                        backgroundColor: hovered
                        ? 'rgba(0,63,145,0.7)'
                        : 'rgba(0, 63, 145, 0.6)',
                        color: 'white',
                        fontSize: '0.8vw',
                        fontWeight: 600,
                        boxShadow: `
                            0 2.52px 2.52px rgba(0,0,0,0.25),
                            inset 0 2.52px 2.52px rgba(0,0,0,0.25)
                        `,
                        backdropFilter: 'blur(315px)',
                        cursor: 'pointer',
                        transition: 'all 0.25s ease',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transform: hovered ? 'scale(1.15)' : 'scale(1)',
                      }}
                    >
                        Enter
                    </button>
                ) : (
                    <button
                        className="wp2d"                 // re-use same CSS look
                        //title={label}
                        aria-label={label}
                        onClick={(e) => { e.stopPropagation(); onClick?.(); }}
                        onMouseEnter={() => setHovered(true)}
                        onMouseLeave={() => setHovered(false)}
                        style={{
                        ["--wp-color"]: hovered ? '#1d0849ff' : color,         // blue by default
                        width: size,
                        height: size,
                        transition: "background-color 0.2s ease, transform 0.2s ease",
                        transform: hovered ? "scale(1.2)" : "scale(1)", 
                        }}
                    />
                )}
                {id === 'HS_A' && (
                    <div style={{
                        position: 'absolute',
                        bottom: '6vw',
                        right: '-7vw',
                        width: '20vw',
                        padding: '0.8333vw',
                        background: `
                        linear-gradient(to bottom right, rgba(255,255,255,0.15), rgba(2,42,64,0.09)),
                        #002759 50%
                        `,
                        color: "white",
                        borderRadius: '10px',
                        boxShadow: "0 4.38px 10.95px rgba(0,43,255,0.37)",
                        boxSizing: 'border-box',
                        backdropFilter: "blur(8px)",
                        fontSize: '0.9375vw',
                        textAlign: 'center',
                    }}>
                        Hello, welcome to the Insights Center.
                        Click the hotspot to ask me anything.
                    </div>
                )}
            </div>
        </Html>
    );
}

export default BlueHotspot;
