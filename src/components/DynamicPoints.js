
export const SPAWN_POS = { x: -26, y: 0, z: 24.5 };
export const SPAWN_LOOK_AT = {x: -25.5, y: 1.8, z: 0 };

export const BUSINESSWOMAN_POS = {x: -17.8, y: 0.2, z: 2.7, rotationY: -75};

export const HOTSPOTS = [
    { id: "HS_A", label: "Hotspot A", position: [-17.8, 1.4, 2.7], lookAt: { x: 0, y: 1.5, z: -1.7 }, waypoint: 'D' }, //AI hotspots (D)
    //{ id: "HS_B", label: "Hotspot B", position: [-32.52, 1.43, 2], lookAt: { x: -33.8, y: 1.8, z: 4.0 }, waypoint: 'D' }, //desk hotspots (D)
    //{ id: "HS_C", label: "Hotspot C", position: [-31.95, 1.46, 2], lookAt: { x: -33.0, y: 1.8, z: 3.0 }, waypoint: 'D' }, //desk hotspots (D)
    { id: "HS_D", label: "Hotspot D", position: [-18, 0.4, 8.3], lookAt: { x: 0, y: 0, z: 13 }, waypoint: 'C' }, //Lobby hotspots (C)
    //{ id: "HS_E", label: "Hotspot E", position: [-17.5, 0.5, 9], lookAt: { x: 0, y: 0, z: 13 }, waypoint: 'C' }, //Lobby hotspots (C)
    { id: "HS_F", label: "Hotspot F", position: [-326, -50, -275], lookAt: { x: -50, y: 1.5, z: -80 }, waypoint: 'A' }, //Solution hotspots (A) [solution_popup2]
    // { id: "HS_G", label: "Hotspot G", position: [-250, -30, -150], lookAt: { x: -25, y: 1.5, z: -8.5 }, waypoint: 'A' }, //Solution hotspots (A)
    // { id: "HS_H", label: "Hotspot H", position: [-125, -19, -175], lookAt: { x: -15, y: 1.5, z: 50 }, waypoint: 'A' }, //Solution hotspots (A)
    //{ id: "HS_I", label: "Hotspot I", position: [-121, -28, -185], lookAt: { x: -25, y: 1.5, z: -8.5 }, waypoint: 'A' }, //Solution hotspots (A) [solution_popup1]
    { id: "HS_J", label: "Hotspot J", position: [-38, 3, 16], lookAt: { x: -90, y: 2, z: 5 }, waypoint: 'B' }, //Impact Wall hotspots (B)
    { id: "HS_K", label: "Hotspot K", position: [-38, 3.3, 6], lookAt: { x: -90, y: 1.8, z: 5 }, waypoint: 'B' }, //Impact Wall hotspots (B)
    { id: "HS_L", label: "Hotspot L", position: [-38, 0.5, 16], lookAt: { x: -90, y: 1.8, z: 5 }, waypoint: 'B' }, //Impact Wall hotspots (B)
    { id: "HS_M", label: "Hotspot M", position: [-38, 0.4, 6], lookAt: { x: -90, y: 1.8, z: 5 }, waypoint: 'B' }, //Impact Wall hotspots (B)
    { id: "HS_N", label: "Hotspot N", position: [-74, 3, -5.9], lookAt: { x: -51, y: 1.8, z: -2.0 }, waypoint: 'F' }, //Engagement hotspots (F)
];

export const HOTSPOT_SPAWN_OVERRIDES = {
    HS_A: {x: -21, y: 0, z: 4.5},
    HS_B: {x: -27, y: 0, z: 7.5},
    HS_C: {x: -27, y: 0, z: 7.5},
    HS_D: {x: -23.5, y: -0.2, z: 10},
    HS_E: {x: -23.5, y: -0.2, z: 10},
    HS_F: {x: -27, y: 0, z: 0 },
    HS_G: {x: -31, y: 0, z: -1.5 },
    HS_H: {x: -28, y: 0, z: -8 },
    HS_I: {x: -26, y: 0, z: -2 },
    HS_J: {x: -28.3, y: 0.5, z: 12.4 },
    HS_K: {x: -28.3, y: 0.5, z: 12.4 },
    HS_L: {x: -28.3, y: 0.5, z: 12.4 },
    HS_M: {x: -28.3, y: 0.5, z: 12.4 },
    HS_N: {x: -27, y: 0, z: 5.25},
};

export const WAYPOINTS_WORLD = [
    { id: "A", label: "Solution Zone", desc: "Experience KPMG's solutions by industry and function through immersive demos.", wx: -29.65, wy: 1.5,  wz: -5, lookAt: { x: -22,  y: 1.8, z: -6   }  },//Solution
    { id: "B", label: "Impact Wall", desc: "Discover case studies, metrics, and impact stories from our global initiatives.", wx: -30.6, wy: 1.75, wz: 14 },// Impact Wall
    { id: "C", label: "Lounge", desc: "Explore brochures, thought-leadership pieces, and POVs that spark new ideas.", wx: -16.5, wy: 0.5,  wz: 9, lookAt: { x: -22,  y: 1.8, z: -6 } },// Lobby
    { id: "D", label: "AI Zone", desc: "Chat with the AI assistant to explore services, trends, and emerging technologies.", wx: -17, wy: 2,  wz: 4 , lookAt: { x: -22,  y: 1.8, z: -6 } },// AI
    { id: "E", label: "Breakout Zone", desc: "Network, collaborate, and unwind in spaces designed for creative exchange.", wx: -19, wy: 1.8,  wz: -8 , lookAt: { x: -22,  y: 1.8, z: -6 } },// Breakout
    // { id: "F", label: "Conference", desc: "Host discussions, share ideas, and co-create impactful outcomes.", wx: -31, wy: 2,  wz: 5 , lookAt: { x: -22,  y: 1.8, z: -6 } },// Engagement
    //{ id: "G", label: "Waypoint G", wx: -25.5, wy: 1.6,  wz: 30 , lookAt: { x: -22,  y: 1.8, z: -6 } }, // back
];

export const SPAWN_OVERRIDES = {
    A: { x: -23.5, y: 0, z: 0 },   // Solution
    B: { x: -28.3, y: 0.5, z: 12.4 }, // Impact Wall
    C: { x: -23.5, y: -0.2, z: 10 }, // Lobby
    D: { x: -24, y: 0, z: 3.5 },// AI
    E: { x: -22.5, y: 0, z: -1 },// Breakout
    F: { x: -32,  y: 0, z: 3.2 },// Engagement
    G: { x: -23.5, y: 0, z: 0  },// back
};

export const PRE_F_SPAWN = { x: -27, y: 0, z: 5.25 };
export const PRE_F_LOOK_AT = {x: -50, y: 1.8, z: -2.0};

export const LOOK_AT_OVERRIDES = {
    A: { x: -31, y: 1.5, z: -8.5 },// Solution
    B: { x: -90, y: 1.8, z: 5 },// Impact Wall
    C: { x: 0, y: 0, z: 13 }, // Lobby
    D: {x: -6, y: 0, z: -1 },// AI
    E: { x: -15, y: 1.5, z: -17 },// Breakout
    F: {x: -50, y: 1.8, z: -2.0},// Engagement
    G: { x: -31, y: 1.5, z: -8.5 },//back
};

export const CAMERA_FLIP_POINTS = [
    { x: -41, y: 0, z: 1, lookAt: {x: -50, y: 1.8, z: -2.0}},
    { ...SPAWN_OVERRIDES.F, lookAt: LOOK_AT_OVERRIDES.F },
];


// --- Whiteboard  ---
export const WHITEBOARD_SCREENS = [
    {
        id: "WB1",
        position: [-25, 2, -18],
        size: [4.4, 2.5],
        rotationY: 0
    }
];

export const VIDEO_SCREENS = [
    {
        id: "VR1",
        position: [-26.9, 1.88, -10.1], 
        radius: 1.9,       
        height: 1.71,       
        arcDeg: 80,        
        rotationY: 225       
    }
];

export const SCREENSHARE_SCREENS = [
    {
        id: "SS1",
        position: [-24.15, 1.88, -9.9], 
        radius: 1.91,
        height: 1.71,
        arcDeg: -80,
        rotationY: -50       
    }
];

export const AVATAR_POINTS = [
    { id: "Av01", position: [-38.6, -0.5, 4.2],  rotationY:  150 },
    { id: "Av02", position: [-39.5, -0.5, 3.9],  rotationY:  150 },
    { id: "Av03", position: [-40.5, -0.5, 3.5],  rotationY:  150 },
    { id: "Av04", position: [-41.6, -0.5, 3.3],  rotationY:  150 },
    { id: "Av05", position: [-42.5, -0.5, 3], rotationY:  150 },
    { id: "Av06", position: [-36.9, -0.5, -1.2], rotationY:  310 },
    { id: "Av07", position: [-38, -0.5, -1.4], rotationY:  310 },
    { id: "Av08", position: [-39, -0.5, -1.7], rotationY:  310 },
    { id: "Av09", position: [-39.9, -0.5, -1.9],  rotationY:  310 },
    { id: "Av10", position: [-40.8, -0.5, -2],  rotationY:  310 },
];

export const LobbyOverlay = {
    header: "Lobby",
    subtitle: "Explore",
    description: "Welcome to the Virtual Insights Center — your gateway to innovation, ideas, and interaction. Explore upcoming events, download brochures, or connect instantly through e-meetings.",
    listItems: [
        {label: "Interactive Brochures"},
        { label: "Event Carousel", onClick: () => console.log("Event Carousel clicked")},
        { label: "Digital Concierge", onClick: () => console.log("Digital Concierge clicked")},
    ]
};
export const ImpactWallOverlay = {
    header: "Impact Wall",
    subtitle: "Discover",
    description: "Uncover the values shaping our global impact — from sustainability and inclusion to digital transformation. Explore stories and data that reflect who we are and what we stand for.",
    listItems: [
        {label: "Global Impact", onClick: () => console.log("Global Impact clicked")},
        { label: "Value Stories", onClick: () => console.log("Value Stories clicked")},
        { label: "Interactive Data Dashboard", onClick: () => console.log("Interactive Data Dashboard clicked")},
    ]
}
export const BreakoutOverlay = {
    header: "Breakout Zone",
    subtitle: "Connect",
    description: "Unwind and connect beyond business. Network with peers, explore CSR initiatives, play interactive games, or browse curated merchandise from our innovation journey.",
    listItems: [
        {label: "Networking Pods", onClick: () => console.log("Networking Pods clicked")},
        { label: "Interactive Games", onClick: () => console.log("Interactive Games clicked")},
        { label: "CSR Explorer", onClick: () => console.log("CSR Explorer clicked")},
    ]
}
export const SolutionZoneOverlay = {
    header: "Solution Zone",
    subtitle: "Explore",
    description: "Experience client success stories through an interactive globe and dynamic value-chain journeys. Discover how our solutions transform industries, empower people, and drive sustainable growth.",
    listItems: [
        {label: "Interactive Solution Globe", onClick: () => console.log("Interactive Solution Globe clicked")},
        { label: "Value-Chain Explorer", onClick: () => console.log("Value-Chain Explorer clicked")},
    ]
}
export const AIOverlay = {
    header: "AI In Action",
    subtitle: "Engage",
    description: "Meet your virtual guide — an AI-powered avatar designed to help you navigate the Virtual Insights Center. Ask questions, explore insights, or get instant assistance on solutions, meetings, or organizational information.",
    listItems: [
        {label: "Chat with the Avatar ", onClick: () => console.log("Chat with the Avatar clicked")},
    ]
}
export const EngagementHubOverlay = {
    header: "Engagement Zone",
    subtitle: "Collaborate",
    description: "Engage with our experts and partners in real time. Schedule meetings, brainstorm in shared digital spaces, and experience meaningful collaboration.",
    listItems: [
        {label: "Join a Meeting", onClick: () => console.log("Join a Meeting clicked")},
        {label: "Meeting Scheduler", onClick: () => console.log("Meeting Scheduler clicked")},
    ]
}

export const OVERLAY_POSITIONS = {
    Lobby: [-5, 4.5, 19.5],
    Solution_Experience: [-52, 29, -180],
    Impact_Wall: [-37.5, 5, 3],
    AI_In_Action: [4, 7, 7],
    Breakout: [-29, 6.5, -25],
    Engagement_Hub: [-45, 4.2, -6.6],
}

export const AiOptions_Pos = [20, 5, -15] ;