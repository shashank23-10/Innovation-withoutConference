import React, {useEffect, useState, useRef} from 'react';
import { Html } from "@react-three/drei";
import { Box, Button, IconButton,Typography } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import admin_icon from '../assets/admin_icon.png';

export default function AiOptions ({position, openFAQ, onClose}) {
    return (
        <Html
            position={position}
            transform={false}
            occlude={false}
            pointerEvents="auto"
        >
            <Box sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.625vw'
            }}>
                <Box
                sx={{
                    width: '16.667vw',
                    bgcolor: 'rgba(0,63,145,0.65)',
                    border: '0.8px solid rgba(158,199,255,0.6)',
                    borderRadius: '5px',
                    backdropFilter: 'blur(28.51px)',
                    boxShadow: `
                        0px 2.28px 2.28px rgba(0,0,0,0.25),
                        inset 0px 2.28px 2.28px rgba(74,74,74,0.25)
                    `,
                    fontSize: '1.0417vw',
                    color: 'white',
                    //paddingY: '0.8333vw',
                    padding: '1.0417vw',
                    position: 'relative'
                }}>
                    <IconButton
                    onClick={onClose}
                    sx={{
                        position: 'absolute',
                        top: '-0.4167vw',
                        right: '-0.4167vw',
                        borderRadius: '50%',
                        bgcolor: 'rgba(10,30,80,0.9)',
                        '&:hover': { bgcolor: 'rgba(22, 61, 114, 0.8)' },
                        p: '0.2083vw',
                    }}>
                    <CloseIcon sx={{fontSize: '1.25vw', color: 'white'}}/>
                    </IconButton>
                    Here are a few options you may choose from.
                </Box>
                <Box
                onClick={() => openFAQ("faq")}
                sx={{
                    width: '15vw', 
                    height: '6vh',
                    borderRadius: '30px 8px 8px 30px',
                    backgroundColor: 'rgba(0,45,103,0.6)',
                    backdropFilter: 'blur(43.86px)',
                    boxShadow: '0px 3.51px 3.51px rgba(0,0,0,0.25)',
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    cursor: 'pointer',
                    transition: 'transform 0.2s ease',
                    '&:hover': {
                        transform: 'scale(1.05)',
                    },
                }}>
                    <Box sx={{
                        width: '6vh',
                        height: '6vh',
                        border: '0.89px solid #66E4FF',
                        background: 'rgba(0,72,179,0.49)',
                        borderRadius: '50%',
                        zIndex: 1,
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center'
                    }}>
                        <img src={admin_icon} alt="Admin" style={{ width: '1.25vw', height: '1.25vw' }} />
                    </Box>
                    <Box sx={{flex: 1}}>
                        <Typography sx={{textAlign: 'center', color: 'white', fontSize: '1.0417vw'}}>
                            FAQs
                        </Typography>
                    </Box>
                </Box>
                <Box
                onClick={() => openFAQ("chat")}
                sx={{
                    width: '15vw',
                    height: '6vh',
                    borderRadius: '30px 8px 8px 30px',
                    backgroundColor: 'rgba(0,45,103,0.6)',
                    backdropFilter: 'blur(43.86px)',
                    boxShadow: '0px 3.51px 3.51px rgba(0,0,0,0.25)',
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    cursor: 'pointer',
                    transition: 'transform 0.2s ease',
                    '&:hover': {
                        transform: 'scale(1.05)',
                    },
                }}>
                    <Box sx={{
                        width: '6vh',
                        height: '6vh',
                        border: '0.89px solid #66E4FF',
                        background: 'rgba(0,72,179,0.49)',
                        borderRadius: '50%',
                        zIndex: 1,
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center'
                    }}>
                        <img src={admin_icon} alt="Admin" style={{ width: '1.25vw', height: '1.25vw' }} />
                    </Box>
                    <Box sx={{flex: 1}}>
                    <Typography sx={{textAlign: 'center', color: 'white', fontSize: '1.0417vw'}}>
                        AI Assistant
                    </Typography>
                    </Box>
                </Box>
                <Box
                sx={{
                    width: '15vw', 
                    height: '6vh',
                    borderRadius: '30px 8px 8px 30px',
                    backgroundColor: 'rgba(0,45,103,0.6)',
                    backdropFilter: 'blur(43.86px)',
                    boxShadow: '0px 3.51px 3.51px rgba(0,0,0,0.25)',
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    cursor: 'pointer',
                    transition: 'transform 0.2s ease',
                    '&:hover': {
                        transform: 'scale(1.05)',
                    },
                }}>
                    <Box sx={{
                        width: '6vh',
                        height: '6vh',
                        border: '0.89px solid #66E4FF',
                        background: 'rgba(0,72,179,0.49)',
                        borderRadius: '50%',
                        zIndex: 1,
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center'
                    }}>
                        <img src={admin_icon} alt="Admin" style={{ width: '1.25vw', height: '1.25vw' }} />
                    </Box>
                    <Box sx={{flex: 1,}}>
                    <Typography sx={{textAlign: 'center', color: 'white', fontSize: '1.0417vw'}}>
                        Meeting Details
                    </Typography>
                    </Box>
                </Box>
            </Box>
        </Html>
    )
}