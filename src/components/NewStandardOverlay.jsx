import React, {useEffect, useState, useRef} from 'react';
import { Html } from "@react-three/drei";
import { Box, Button, IconButton,Typography } from '@mui/material';
import InfoIcon from '@mui/icons-material/Info';
import solution_underline from '../assets/solution_underline.png';

export default function NewStandardOverlay({
    position,
    location,
}) {
    const [showBox, setShowBox] = useState(true);
    const [iconColor, setIconColor] = useState('white');

    useEffect(() => {
        const colors = ['white', '#8dccf1ff'];
        let index = 0;

        const interval = setInterval(() => {
            index = (index + 1)%colors.length;
            setIconColor(colors[index]);
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    const contentMap = {
        Lobby: {
            width: '20vw',
            description1: "Welcome to the Lounge — your space to explore ideas, relax, and reflect. Browse interactive brochures, leadership perspectives, and points of view that inspire innovation and forward thinking. This is where insights meet creativity, offering an easy and engaging way to stay informed.",
            description2: "New personalized content and interactive reading tools are coming soon to enhance your Lounge experience."
        },
        Impact_Wall: {
            width: '20vw',
            description1: "Discover the values that drive meaningful impact across the globe. Use the touchscreen to explore our sustainability initiatives, inclusion programs, and digital transformation stories. Each story showcases how collaboration and innovation create measurable change in communities and industries.",
            description2: "More immersive storytelling and dynamic visual dashboards are on the way — stay tuned for the next evolution of the Impact Wall."
        },
        Engagement_Hub: {
            width: '20vw',
            description1: "Welcome to the Conference Hub — a dynamic space designed for meaningful collaboration. Connect with experts, partners, and teams in real time to exchange ideas, host discussions, and co-create innovative solutions. Whether it's a focused meeting or an interactive workshop, this zone brings people together to drive action and insight.",
            description2: "If you have a meeting scheduled, please enter your access code to join."
        },
        Solution_Experience: {
            width: '20vw',
            description1: "Welcome to the Solution Zone — where ideas transform into real-world outcomes. Discover KPMG's solutions across industries and business functions through interactive demos, visuals, and success stories.Stay tuned as we expand this zone with deeper solution showcases and immersive simulations that bring innovation to life.",
            description2: ""
        },
        Breakout: {
            width: '15vw',
            description1: "Take a moment to connect and unwind in the Breakout Area. Play interactive games, explore our CSR initiatives, and engage with peers in a casual, creative environment. This space brings energy, conversation, and culture together — beyond business as usual.",
            description2: "New networking experiences, gamified challenges, and interactive breakout activities are coming soon."
        },
        AI_In_Action: {
            width: '20vw',
            description1: "Meet your interactive avatar — your intelligent guide through the Virtual Insights Center. Engage in real-time conversations to learn about KPMG's services, explore emerging trends, and get instant answers to your queries.",
            description2: "Whether you're curious about solutions, events, or insights, simply click the avatar to chat."
        }
    }
    const content = contentMap[location];

    useEffect(() => {
        let timer;
        if (showBox) {
            timer = setTimeout(() => {
                setShowBox(false);
            }, 5000);
        }
        return () => clearTimeout(timer);
    }, [showBox]);

    const handleInfoClick = () => {
        setShowBox(true);
    }
    return (
    <Html 
    position={position}
    transform={false}
    occlude={false}
    pointerEvents="auto"
    >
        <Box sx={{
            display: 'flex',
            alignItems: 'flex-start',
            position: 'relative',
        }}>
            {/* Info Button */}
            <IconButton 
            onClick={handleInfoClick}
            sx={{
                zIndex: 2,
                p: 0,
                width: '3.5vw',
                height: '3.5vw',
            }}>
                <InfoIcon sx={{
                    width: '100%',
                    height: '100%',
                    color: iconColor,
                    transition: 'color 0.5s ease',
                    '&:hover': {color: 'rgba(255,255,255,0.7)'}
                }}/>
            </IconButton>

            {/* Info Box */}
            {showBox && (
                <Box sx={{
                    width: content.width,
                    position: (location === 'Solution_Experience' || location ==='Impact_Wall') ? 'absolute' : 'relative',
                    left : (location === 'Solution_Experience' || location ==='Impact_Wall') ? `-${content.width}` : 'auto',
                    marginLeft: (location === 'Solution_Experience' || location ==='Impact_Wall') ? '-3vw' : '0.5vw',
                    color: 'white',
                    backgroundColor: 'rgba(0,102,205,0.31)',
                    border: '0.97px solid rgba(158,199,255)',
                    borderRadius: '10px',
                    padding: '1vw',
                    zIndex: 2000,
                    backdropFilter: 'blur(50px)',
                    boxShadow: '0px 4.24px 10.56px rgba(0,43,255,0.37)',
                    animation: 'fadeIn 0.3s ease',
                }}>
                    <Box display="flex" alignItems="center">
                        <Typography variant="h6" sx={{fontSize: '1.25vw', fontWeight: 'bold', color: "rgba(255,255,255,0.9)"}}>
                            Explore
                        </Typography>
                    </Box>
                    <img src={solution_underline} alt="underline" style={{marginTop: '-0.7812vw', marginLeft: '-0.3125vw', width: '100%'}} />
                    <Box sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.8333vw'
                    }}>
                        <Typography sx={{fontSize: '0.9375vw', color: 'white'}}>
                            {content.description1}
                        </Typography>
                        <Typography sx={{fontSize: '0.9375vw', color: 'white', fontWeight: 'lighter'}}>
                            {content.description2}
                        </Typography>
                    </Box>
                </Box>
            )}
        </Box>      
    </Html>
    )
}