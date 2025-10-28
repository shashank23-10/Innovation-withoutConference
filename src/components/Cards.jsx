import React, { useState } from "react";
import { Box, Typography, IconButton } from "@mui/material";
import { ArrowBack, ArrowForward, Close } from "@mui/icons-material";

const cardsData = [
  { id: 1, title: "Brochure 1", text: "Lorem ipsum dolor sit amet.", img: "https://picsum.photos/id/1015/600/400" },
  { id: 2, title: "Brochure 2", text: "Proin interdum purus ut tempor.", img: "https://picsum.photos/id/1016/600/400" },
  { id: 3, title: "Brochure 3", text: "Risus arcu imperdiet felis.", img: "https://picsum.photos/id/1018/600/400" },
  { id: 4, title: "Brochure 4", text: "Ut auctor lectus purus non turpis.", img: "https://picsum.photos/id/1020/600/400" },
  { id: 5, title: "Brochure 5", text: "Sed at risus venenatis lectus.", img: "https://picsum.photos/id/1021/600/400" },
  { id: 6, title: "Brochure 6", text: "Donec sit amet magna non nisi.", img: "https://picsum.photos/id/1024/600/400" },
  { id: 7, title: "Brochure 7", text: "Aenean commodo magna sed nunc.", img: "https://picsum.photos/id/1025/600/400" }
];

export default function Cards({onClose, backgroundColor}) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextCard = () => {
    setCurrentIndex((prev) => (prev + 1) % cardsData.length);
  };

  const prevCard = () => {
    setCurrentIndex((prev) => (prev - 1 + cardsData.length) % cardsData.length);
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        margin: 'auto',
        py: '0.8333vw', px: '1.6667vw',
        borderRadius: 3,
        bgcolor: backgroundColor,
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
      }}
    >
      {/* Title  + Close Button */}
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Typography variant="h6" sx={{fontSize: '1.0417vw', color: "rgba(255,255,255,0.9)", px: '0.2083vw'}}>
          Brochures and Thought Leaderships
        </Typography>
        <IconButton
          onClick={onClose}
        >
          <Close sx={{fontSize: '1.45vw', color: 'rgba(255,255,255,0.9)'}}/>
        </IconButton>
      </Box>

      {/* Horizontal Line */}
      <Box
        sx={{
          height: '0.1042vw',
          width: "100%",
          bgcolor: "rgba(255,255,255,0.25)",
          mt: '0.4167vw',
          mb: '0.8333vw'
        }}
      />

      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          margin: 'auto',
        }}
      >
        {/* Carousel with arrows */}
        <Box display="flex" alignItems="center" justifyContent="center">
          {/* <IconButton onClick={prevCard}>
            <ArrowBackIos sx={{color: 'white'}}/>
          </IconButton> */}

          <Box
            sx={{
              position: "relative",
              width: '48.82vw',
              height: '19.53vw',
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              overflow: "hidden"
            }}
          >
            {cardsData.map((card, index) => {
              let position = index - currentIndex;
              if (position < 0) position += cardsData.length;

              let cardStyle = {
                position: "absolute",
                width: '26.04vw',
                height: '16vw',
                borderRadius: 2,
                bgcolor: "background.paper",
                boxShadow: 4,
                display: "flex",
                flexDirection: "column",
                transition: "all 0.6s ease",
                backgroundImage: `url(${card.img})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                justifyContent: 'flex-end',
              };

              if (position === 0) {
                cardStyle = {
                  ...cardStyle,
                  transform: "scale(1) translateX(0px)",
                  opacity: 1,
                  zIndex: 2
                };
              } else if (position === 1) {
                cardStyle = {
                  ...cardStyle,
                  transform: "scale(0.85) translateX(220px)",
                  opacity: 0.6,
                  zIndex: 0
                };
              } else if (position === cardsData.length - 1) {
                cardStyle = {
                  ...cardStyle,
                  transform: "scale(0.85) translateX(-220px)",
                  opacity: 0.6,
                  zIndex: 0
                };
              } else {
                cardStyle = {
                  ...cardStyle,
                  opacity: 0,
                  transform: "scale(0.5)"
                };
              }

              return (
                <Box key={card.id} sx={cardStyle}>
                  {/* Overlay text box */}
                  <Box sx={{
                    bgcolor: "rgba(0,0,0,0.6)",
                    color: "white",
                    p: '0.8333vw',
                    textAlign: "center"
                  }}>
                    <Typography variant="h6" sx={{fontSize: '0.8333vw', fontWeight: 'bold'}}>
                      {card.title}
                    </Typography>
                    <Typography
                      variant="body1"
                      sx={{mt: '0.4167vw', px: '1.25vw',fontSize: '0.7292vw', color: 'white', textAlign: 'center'}}
                    >
                      {card.text}
                    </Typography>
                  </Box>
                </Box>
              );
            })}
          </Box>

          {/* <IconButton onClick={nextCard}>
            <ArrowForwardIos sx={{color: 'white'}}/>
          </IconButton> */}
        </Box>

        {/* Bottom Controls (Arrows + Dots) */}
        <Box display="flex" alignItems="center" justifyContent="center" sx={{mt: '1.25vw', gap: '0.8333vw'}}>
          {/* Left Arrow */}
          <IconButton onClick={prevCard} sx={{ p: 0 }}>
            <ArrowBack sx={{ fontSize: '1.25vw', color: 'white' }} />
          </IconButton>

          <Box display="flex" justifyContent="center"sx={{gap: '0.625vw'}}>
            {cardsData.map((_, index) => (
              <Box
                key={index}
                onClick={() => setCurrentIndex(index)}
                sx={{
                  width: '0.5208vw',
                  height: '0.5208vw',
                  borderRadius: "50%",
                  bgcolor: index === currentIndex ? "#38D39F" : "#B0B9C2",
                  cursor: "pointer",
                  transition: "background 0.3s ease"
                }}
              />
            ))}
          </Box>
          
          {/* Right Arrow */}
          <IconButton onClick={nextCard} sx={{ p: 0 }}>
            <ArrowForward sx={{ fontSize: '1.25vw', color: 'white' }} />
          </IconButton>
        </Box>
      </Box>
    </Box>
  );
}
