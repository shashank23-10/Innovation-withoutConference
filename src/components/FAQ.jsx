import React, {useEffect, useState, useRef} from 'react';
import {
    Box,
    Typography,
    IconButton,
    InputBase,
    TextField,
    InputAdornment,
    List,
    ListItemButton,
    ListItemText,
    Chip,
    Divider,
    Stack,
    Collapse,
    Tooltip
} from '@mui/material'
import { Close } from "@mui/icons-material";
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import solution_underline_2 from '../assets/solution_underline_2.png';
import MicIcon from '@mui/icons-material/Mic';
import SendIcon from '@mui/icons-material/Send';

export default function FAQ({onClose, mode}) {
    const [visible, setVisible] = useState(false);

    const initialFaqs = [
        {
            question: "What is the Virtual Insights Center?",
            answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
            isExpanded: false,
        },
        {
            question: "How do your solutions create impact for clients?",
            answer: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
            isExpanded: false,
        },
        {
            question: "What initiatives support environmental and social impact?",
            answer: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
            isExpanded: false,
        },
        {
            question: "How does the company foster innovation internally?",
            answer: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
            isExpanded: false,
        },
        {
            question: "What are the key focus areas or business sectors?",
            answer: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
            isExpanded: false,
        },
    ]

    const [faqs, setFaqs] = useState(initialFaqs);
    const handleToggle = (index) => {
        setFaqs(prev => prev.map((faq, i) => ({
            ...faq,
            isExpanded: i === index ? !faq.isExpanded : false,
        })
        ))
    };

    useEffect(() => {
        setVisible(true);
    }, []);

    return (
        <Box sx={{
            position: 'fixed',
            top: '0',
            right: '0',
            width: '80%',
            height: '100%',
            overflow: 'hidden',
            background: 'linear-gradient(to left, rgba(0, 55, 89, 0.85), rgba(0,55,89,0))',
            //boxShadow: '0 4px 8px rgba(0, 0, 0, 0.25)',
            zIndex: 2000,
            transform: visible ? 'translateX(0%)' : 'translateX(100%)',
            transition: 'transform 0.5s ease-in-out',
        }}>
            <Box sx={{
                position: 'absolute', 
                top: 0, 
                right: 0,
                zIndex: 1,
                width: '34.89vw',
                height: '100%',
                color: 'white',
                display: 'flex',
                justifyContent: 'center',
                boxSizing: 'border-box',
                gap: '0.5208vw', px: '1.302vw', py: '1.0417vw'
            }}>
                {mode === "faq" ? (
                    <Box sx={{
                        width: '100%',
                        height: 'fit-content',
                        background: 'linear-gradient(to bottom right, rgba(255,255,255,0.15), rgba(2,42,64,0.09))',
                        borderRadius: '12px',
                        backdropFilter: 'blur(46.46px)',
                        padding: '0.8333vw', gap: '0.4167vw',
                        display: 'flex', flexDirection: 'column',
                        position: 'relative'
                    }}>
                        <Box sx={{
                            display: 'flex', justifyContent: 'space-between',
                             marginBottom: '-0.3vw'
                        }}>
                            <Typography sx={{ fontSize: '1.0417vw', fontWeight: 'bold', color: "rgba(255,255,255,0.9)", alignSelf: 'center'}}>
                                FAQs
                            </Typography>
                            <IconButton 
                            onClick={() => {
                            setVisible(false);
                            setTimeout(() => {
                                onClose();
                            }, 500);
                            }}
                            sx={{
                                color: 'white', alignSelf: 'center', p: 0, mr: '0.4vw'
                            }}>
                                <Close sx={{ fontSize: '1.25vw' }} />
                            </IconButton>
                        </Box>
                        <img src={solution_underline_2} alt="underline_2" style={{width: '100%'}} />
                        <List sx={{ 
                            flexGrow: 1, px: '0.8333vw', py: '0.4167vw',
                            overflowY: 'auto',
                            '&::-webkit-scrollbar': { width: '0.2083vw' },
                            '&::-webkit-scrollbar-track': { background: 'transparent' },
                            '&::-webkit-scrollbar-thumb': { borderRadius: '3px' },
                            scrollbarWidth: 'thin',
                            scrollbarColor: '#5fb2e2ff transparent'
                        }}>
                            {faqs.map((faq, index) => (
                                <Box key={index} sx={{ mb: '0.8333vw', borderRadius: '15px', overflow: 'hidden' }}>
                                    <ListItemButton
                                        onClick={() => handleToggle(index)}
                                        sx={{
                                            bgcolor: 'rgba(0,45,103,0.6)',
                                            '&:hover': { bgcolor: 'rgba(1, 65, 149, 0.6)' },
                                        }}
                                    >
                                        <ListItemText
                                            primary={faq.question}
                                            primaryTypographyProps={{
                                                variant: 'body2',
                                                sx: { color: 'white', fontWeight: 600, fontSize: '0.9375vw'},
                                            }}
                                        />
                                        <KeyboardArrowRightIcon
                                            sx={{
                                                color: 'white',
                                                transform: faq.isExpanded ? 'rotate(90deg)' : 'rotate(0deg)',
                                                transition: 'transform 0.2s ease',
                                                fontSize: '1.667vw'
                                            }}
                                        />
                                    </ListItemButton>
                                    <Collapse in={faq.isExpanded} timeout="auto" unmountOnExit>
                                        <Box sx={{ p: '0.8333vw', bgcolor: '#ffffff' }}>
                                            <Typography variant="body2" sx={{ color: 'rgba(0,45,103,1)', fontSize: '0.8333vw' }}>
                                                {faq.answer}
                                            </Typography>
                                        </Box>
                                    </Collapse>
                                </Box>
                            ))}
                        </List>
                    </Box>
                ) : (
                    <Box sx={{
                        width: '100%',
                        height: '77.778vh',
                        background: 'linear-gradient(to bottom right, rgba(255,255,255,0.15), rgba(2,42,64,0.09))',
                        border: '0.5px solid rgb(255,255,255)',
                        borderRadius: '12px',
                        backdropFilter: 'blur(46.46px)',
                        padding: '0.8333vw', gap: '0.4167vw',
                        display: 'flex', flexDirection: 'column', alignSelf: 'center'
                    }}>
                        <Box sx={{
                            display: 'flex', justifyContent: 'space-between',
                             marginBottom: '-0.3vw'
                        }}>
                            <Typography sx={{ fontSize: '1.0417vw', fontWeight: 'bold', color: "rgba(255,255,255,0.9)", alignSelf: 'center'}}>
                                Chat
                            </Typography>
                            <IconButton 
                            onClick={() => {
                            setVisible(false);
                            setTimeout(() => {
                                onClose();
                            }, 500);
                            }}
                            sx={{
                                color: 'white', alignSelf: 'center', p: 0, mr: '0.4vw'
                            }}>
                                <Close sx={{ fontSize: '1.25vw' }} />
                            </IconButton>
                        </Box>
                        <img src={solution_underline_2} alt="underline_2" style={{width: '100%'}} />
                        <Box sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '0.8333vw',
                            flex: 1,
                        }}>
                            <Box sx={{
                                marginTop: 'auto',
                                backgroundColor: 'rgba(164,191,255,0.08)',
                                border: '0.5px solid white',
                                borderRadius: '15px',
                                height: '3.75vw',
                                boxSizing: 'border-box',
                                padding: '0.4167vw',
                                backdropFilter: 'blur(60px)',
                                display: 'flex',
                                alignItems: 'center'
                            }}>
                                <IconButton sx={{
                                    borderRadius: '50%',
                                    width: '2.6042vw', height: '2.6042vw',
                                    backgroundColor: 'rgba(74,144,226,0.14)',
                                    boxShadow: '0px 4px 8px rgba(73,73,73,0.25)'
                                }}>
                                    <MicIcon sx={{color: 'white', fontSize: '1.25vw'}}/>
                                </IconButton>
                                <InputBase
                                placeholder='Ask or search anything...'
                                sx={{
                                    flex: 1,
                                    fontSize: '0.9375vw',
                                    height: '100%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    marginX: '0.8333vw',
                                    color: 'white',
                                    '& .MuiInputBase-input::placeholder': {
                                        color: '#D3D3D3',
                                        opacity: 1,
                                    }
                                }}/>
                                <IconButton sx={{
                                    borderRadius: '50%',
                                    marginLeft: 'auto',
                                    width: '2.6042vw', height: '2.6042vw',
                                    backgroundColor: 'rgba(74,144,226,1)',
                                    boxShadow: '0px 4px 8px rgba(73,73,73,0.25)'
                                }}>
                                    <SendIcon sx={{color: 'white', fontSize: '1.25vw'}}/>
                                </IconButton>
                            </Box>
                        </Box>
                    </Box>
                )}
            </Box>
        </Box>
    )
}