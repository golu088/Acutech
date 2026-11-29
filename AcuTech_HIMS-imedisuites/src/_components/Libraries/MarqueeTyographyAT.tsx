import React from 'react'
import { Box, Typography } from "@mui/joy";
import { motion } from 'framer-motion';
type MarqueeProps = {
    userData: string;
};

const MarqueeTyographyAT: React.FC<MarqueeProps> = ({ userData }) => {
    return (
        <Box
            sx={{
                height: '20px',
                overflow: 'hidden',
                whiteSpace: 'nowrap',
                width: '200px',
                background: 'linear-gradient(to right, rgba(255, 255, 255, 0.7), rgba(224, 255, 255, 0.8))',
                border: '1px solid rgba(0, 128, 128, 0.3)',
                borderRadius: '4px',
                boxShadow: '0 8px 20px rgba(0, 128, 128, 0.15)',
                backdropFilter: 'blur(6px)',
                WebkitBackdropFilter: 'blur(6px)',
                display: 'flex',
                alignItems: 'center',
                position: 'relative',
                paddingX: 2,
                color: '#006d77',
                fontSize: '1.05rem',
                padding: "2px",

            }}
        >
            <motion.div
                style={{
                    display: 'inline-block',
                    whiteSpace: 'nowrap',
                }}
                animate={{ x: ['0%', '-50%'] }}
                transition={{
                    repeat: Infinity,
                    duration: 30,
                    ease: 'linear',
                }}
            >
                <Typography sx={{ display: 'inline', px: 1, color: "#006d77", fontSize: 12 }}>
                    {userData}
                </Typography>
            </motion.div>
        </Box>

    );
};
export default React.memo(MarqueeTyographyAT);
MarqueeTyographyAT.displayName = "MarqueeTyographyAT";