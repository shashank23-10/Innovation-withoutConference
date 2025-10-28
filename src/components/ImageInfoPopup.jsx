import React from "react";
import { Box, Typography, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import solution_img_2 from "../assets/solution_img_2.png";

export default function ImageInfoPopup ({onClose}) {
    return (
        <Box
        sx={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backdropFilter: "blur(2px)",
            backgroundColor: "rgba(0,0,0,0.5)",
            zIndex: 2000,
        }}
        >
        <Box
            sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            width: "45vw",
            borderRadius: 3,
            bgcolor: "rgba(8, 26, 51, 0.67)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(255, 255, 255, 0.2)",
            boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
            py: "1vw",
            px: "1.5vw",
            position: "relative",
            }}
        >
            {/* close button */}
            <IconButton
            onClick={onClose}
            sx={{
                position: "absolute",
                top: "0.4167vw",
                right: "0.4167vw",
                color: "white",
            }}
            >
            <CloseIcon sx={{fontSize: '1.45vw',}}/>
            </IconButton>

            {/* image */}
            <Box
            component="img"
            src={solution_img_2}
            alt="Information"
            sx={{
                width: "100%",
                height: "auto",
                borderRadius: "12px",
                mt: '1.2vw',
                mb: "1vw",
            }}
            />

            {/* heading */}
            <Typography
            variant="h6"
            sx={{
                color: "white",
                fontWeight: "bold",
                mb: "0.5vw",
                textAlign: "center",
                fontSize: "1.0417vw",
            }}
            >
            Sample Image With Description
            </Typography>

            {/* description */}
            <Typography
            variant="body1"
            sx={{
                color: "rgba(255,255,255,0.8)",
                textAlign: "center",
                fontSize: "0.8333vw",
                lineHeight: 1.5,
                px: "1vw",
            }}
            >
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Eos perspiciatis eius distinctio ex porro, molestiae corporis asperiores sunt magnam minima labore optio fugit temporibus velit dignissimos sed saepe tempora ab sequi accusamus nesciunt! Illo, exercitationem?
            </Typography>
        </Box>
        </Box>
    );
}