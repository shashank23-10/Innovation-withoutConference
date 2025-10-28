import React, {useEffect, useState, useRef} from 'react'
import { Box, Button, IconButton,Typography } from '@mui/material'
import { Close } from "@mui/icons-material";
//import KPMG_Video from '../assets/KPMG_Video.mp4';
const KPMG_Video = "https://dfa6lpn2gurde.cloudfront.net/assets/KPMG_Video.mp4";
import solution_underline from '../assets/solution_underline.png';
import solution_underline_2 from '../assets/solution_underline_2.png';
import solution_img from '../assets/solution_img.png';
import solution_img_2 from '../assets/solution_img_2.png';
import solution_img_3 from '../assets/solution_img_3.png';
import solution_img_4 from '../assets/solution_img_4.png';
import solution_img_5 from '../assets/solution_img_5.png';
import solution_img_6 from '../assets/solution_img_6.png';
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import PauseIcon from "@mui/icons-material/Pause";
import EastIcon from '@mui/icons-material/East';

export default function Solution_Popup1({onClose}) {
    const [visible, setVisible] = useState(false);
    const [videoOpen, setVideoOpen] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const [hovered, setHovered] = useState(false);
    const videoRef = useRef(null);
    const [showDetails, setShowDetails] = useState(false);

    useEffect(() => {
        setVisible(true);
    }, []);

    const handlePlayPause = () => {
        if (videoRef.current) {
        if (!isPlaying) {
            videoRef.current.play();
            setIsPlaying(true);
        } else {
            videoRef.current.pause();
            setIsPlaying(false);
        }
        }
    };

  return (
    <>
    {videoOpen && (
        <Box sx={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "rgba(0,0,0,0.5)",
            zIndex: 1500,
        }}
        />
    )}
    <Box sx={{
        position: 'fixed',
        top: '0',
        right: '0',
        width: '80%',
        height: '100%',
        overflow: 'hidden',
        background: 'linear-gradient(to left, rgba(0, 55, 89, 1), rgba(0,55,89,0))',
        //boxShadow: '0 4px 8px rgba(0, 0, 0, 0.25)',
        zIndex: 2000,
        transform: visible ? 'translateX(0%)' : 'translateX(100%)',
        transition: 'transform 0.5s ease-in-out',
    }}>
        {/* Background Video */}
        {/* <video
          autoPlay
          loop
          muted
          playsInline
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            top: 0,
            left: 0,
          }}
          src={backgroundvideo}
        /> */}
        <Box sx={{
            position: 'absolute', 
            top: 0, 
            right: 0,
            zIndex: 1,
            //backgroundColor: 'rgba(2,42,64,0.7)',
            backdropFilter: 'blur(6px)',
            width: '33.85vw',
            height: '100%',
            color: 'white',
            display: 'flex',
            flexDirection: 'column', 
            boxSizing: 'border-box',
            gap: '0.5208vw', px: '1.302vw', py: '1.0417vw'
            //gap: '0.4167vw', px: '1.0417vw', py: '0.8333vw',
          }}>
            <Box display="flex" justifyContent="space-between" alignItems="center">
              <Typography variant="h6" sx={{fontSize: '1.1458vw', fontWeight: 'bold', color: "rgba(255,255,255,0.9)"}}>
                Client Solution
              </Typography>
              <IconButton
              onClick={() => {
                setVisible(false);
                setTimeout(() => {
                  onClose();
                }, 500);
              }}>
                <Close sx={{fontSize: '1.25vw', color: 'rgba(255,255,255,0.9)'}}/>
              </IconButton>
            </Box>
            <img src={solution_underline} alt="underline" style={{marginTop: '-0.7812vw', marginLeft: '-0.3125vw', width: '11.068vw'}} />

            {/* 3 boxes */}
            <Box sx={{
              display: 'flex',
              gap: '0.5208vw',
              justifyContent: 'space-between',
              my: '0.5208vw',
            }}>
                <Box sx={{
                    flex: 1,
                    aspectRatio: "1 / 1",
                    borderRadius: 2,
                    background: 'linear-gradient(to right, rgba(255,255,255,0.1), rgba(2,42,64,0.1))',
                    boxSizing: 'border-box',
                    padding: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 2,
                    justifyContent: 'flex-start',
                    position: 'relative'
                }}>
                    <Box
                      component="img"
                      src={solution_img_6}
                      alt="icon"
                      sx={{
                        width: '1.4vw',
                      }} 
                    />
                    <Typography sx={{fontSize: '0.8333vw'}}>
                      Lorem ipsum dolor sit amet.
                    </Typography>
                    <Typography sx={{fontWeight: 600, fontSize: '1.25vw'}}>
                      20,000
                    </Typography>
                </Box>
                <Box sx={{
                    flex: 1,
                    aspectRatio: "1 / 1",
                    borderRadius: 2,
                    background: 'linear-gradient(to right, rgba(255,255,255,0.1), rgba(2,42,64,0.1))',
                    boxSizing: 'border-box',
                    padding: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 2,
                    justifyContent: 'flex-start',
                    position: 'relative'
                }}>
                    <Box
                      component="img"
                      src={solution_img_5}
                      alt="icon"
                      sx={{
                        width: '1.4vw',
                      }} 
                    />
                    <Typography sx={{fontSize: '0.8333vw'}}>
                      Lorem ipsum dolor sit amet.
                    </Typography>
                    <Typography sx={{fontWeight: 600, fontSize: '1.25vw'}}>
                      20,000
                    </Typography>
                </Box>
                <Box sx={{
                    flex: 1,
                    aspectRatio: "1 / 1",
                    borderRadius: 2,
                    background: 'linear-gradient(to right, rgba(255,255,255,0.1), rgba(2,42,64,0.1))',
                    boxSizing: 'border-box',
                    padding: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 2,
                    justifyContent: 'flex-start',
                    position: 'relative'
                }}>
                    <Box
                      component="img"
                      src={solution_img_4}
                      alt="icon"
                      sx={{
                        width: '1.4vw',
                      }} 
                    />
                    <Typography sx={{fontSize: '0.8333vw'}}>
                      Lorem ipsum dolor sit amet.
                    </Typography>
                    <Typography sx={{fontWeight: 600, fontSize: '1.25vw'}}>
                      20,000
                    </Typography>
                </Box>
            </Box>
            <Typography variant="subtitle1" sx={{fontSize: '0.8333vw', fontWeight: 'bold', color: "rgba(255,255,255,0.9)",}}>
                Objectives
            </Typography>
            <img src={solution_underline_2} alt="underline_2" style={{marginTop: '-0.2604vw'}} />
            <Typography variant="body2" sx={{fontSize: '0.7812vw', color: 'white'}}>
                To design and implement an AI-powered urban management platform aimed at optimizing city infrastructure, improving citizen safety, and enhancing environmental sustainability. The solution integrates multi-source data into a single control hub for predictive decision-making, efficient resource allocation, and real-time public service delivery.
            </Typography>
            {!showDetails && (
              <Box
                onClick={() => setShowDetails(true)}
                sx={{
                  color: 'white',
                  cursor: 'pointer',
                  textDecoration: 'underline',
                  marginLeft: 'auto',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5vw'
                }}
              >
                <Typography sx={{fontSize: '0.7812vw'}}>
                  Learn More
                </Typography>
                <EastIcon sx={{fontSize: '1vw'}} />
              </Box>
            )}
            {showDetails && (
              <>
                <Box sx={{overflow: 'hidden', borderRadius: 2}}>
                    <Box 
                      component="img"
                      src={solution_img}
                      alt="solution img"
                      sx={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        cursor: 'pointer',
                        transition: 'transform 0.3s ease',
                        '&:hover': {
                          transform: 'scale(1.1)',
                        },
                      }}
                    />
                </Box>
                <Box sx={{display: 'flex', gap: '0.4167vw', width: '100%',mt: '0.4167vw'}}>
                    <Box sx={{overflow: 'hidden', borderRadius: 2, flex: 0.5}}>
                        <Box 
                        component="img"
                        src={solution_img_2}
                        alt="solution img_2"
                        sx={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'contain',
                            cursor: 'pointer',
                            transition: 'transform 0.3s ease',
                            '&:hover': {
                              transform: 'scale(1.1)',
                            },
                        }}
                        />
                    </Box>
                    <Box sx={{overflow: 'hidden', borderRadius: 2, flex: 0.5}}>
                        <Box
                          onClick={() => setVideoOpen(true)}
                          component="img"
                          src={solution_img_3}
                          alt="solution img_3"
                          sx={{
                              cursor: 'pointer',
                              width: '100%',
                              height: '100%',
                              objectFit: 'contain',
                              transition: 'transform 0.3s ease',
                              '&:hover': {
                                transform: 'scale(1.1)',
                              },
                          }}
                        />
                    </Box>
                </Box>
              </>
            )}
        </Box>
    </Box>

    {/* Video Popup */}
    {videoOpen && (
    <Box
        sx={{
        position: "fixed",
        top: "50%",
        left: "calc(50% - 47.52vw)", // left side of current popup
        transform: "translateY(-50%) scale(0.8)",
        width: '61.84vw',
        height: '63vh',
        bgcolor: 'black',
        borderRadius: 2,
        zIndex: 2500,
        overflow: "hidden",
        boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
    >
        <IconButton
        onClick={() => {
            setVideoOpen(false);
            setIsPlaying(false);
        }}
        sx={{
            position: "absolute",
            top: '0.4167vw',
            right: '0.4167vw',
            color: "white",
            zIndex: 10,
        }}>
        <Close sx={{fontSize: '1.25vw'}}/>
        </IconButton>
        <video
        ref={videoRef}
        src={KPMG_Video}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
        controls={false}
        playsInline
        />
        {!isPlaying && (
            <IconButton
              onClick={handlePlayPause}
              sx={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                color: "white",
                fontSize: "4.16vw",
                backgroundColor: "rgba(0,0,0,0.4)",
                "&:hover": { backgroundColor: "rgba(0,0,0,0.6)" },
              }}
            >
              <PlayArrowIcon sx={{ fontSize: "4.16vw" }} />
            </IconButton>
          )}

          {/* Pause icon on hover */}
          {isPlaying && hovered && (
            <IconButton
              onClick={handlePlayPause}
              sx={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                color: "white",
                fontSize: "4.16vw",
                backgroundColor: "rgba(0,0,0,0.4)",
                "&:hover": { backgroundColor: "rgba(0,0,0,0.6)" },
              }}
            >
              <PauseIcon sx={{ fontSize: "4.16vw" }} />
            </IconButton>
          )}
    </Box>
    )}
    </>
  )
}
