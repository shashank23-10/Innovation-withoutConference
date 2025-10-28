import React from 'react';
import { Box, Typography, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
//import KPMG_Video from '../assets/KPMG_Video.mp4';
const KPMG_Video = "https://dfa6lpn2gurde.cloudfront.net/assets/KPMG_Video.mp4";

export default function VideoPopup({onClose, backgroundColor}) {
  return (
    <Box
      sx={{
        position: 'fixed',
        top: 0, left: 0,
        width: '100vw',
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        // backdropFilter: 'blur(2px)',
        // backgroundColor: 'rgba(0,0,0,0.5)',
        zIndex: 2000,
      }}
    >
        <Box
            sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            width: '50vw',
            // borderRadius: 3,
            // bgcolor: backgroundColor,
            // backdropFilter: 'blur(12px)',
            // border: '1px solid rgba(255, 255, 255, 0.2)',
            // boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
            py: '0.8333vw',
            px: '1.6667vw',
            position: 'relative',
            }}
        >
            <IconButton
            onClick={onClose}
            sx={{
                position: 'absolute',
                top: '0vw',
                right: '0.4167vw',
                zIndex: 2500,
                bgcolor: "rgba(1,0,37,0.85)",
                color: "white",
                border: "1px solid rgba(0,247,255,0.6)",
                boxShadow: "0 8px 24px rgba(0,0,0,0.35)",
                '&:hover': { bgcolor: 'rgba(0,0,0,0.55)' },
                width: '2vw',
                height: '2vw',
                '& .MuiSvgIcon-root': { fontSize: '1.5vw' }
                }}
            >
            <CloseIcon sx={{fontSize: '1.45vw'}}/>
            </IconButton>

            {/* <Typography
            variant="h6"
            sx={{
                color: 'white',
                fontWeight: 'bold',
                mb: '1vw',
                textAlign: 'center',
                fontSize: '1.0417vw'
            }}
            >
            Sample Video Experience
            </Typography> */}

            <video
            src={KPMG_Video}
            controls
            muted
            autoPlay
            style={{
                width: '100%',
                height: 'auto',
                borderRadius: '12px',
                outline: 'none',
            }}
            />
        </Box>
    </Box>
  )
}