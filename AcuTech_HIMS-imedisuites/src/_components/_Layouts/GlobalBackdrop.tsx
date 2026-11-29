import React from 'react';
import { Box, CircularProgress, Typography } from '@mui/joy';
import { AnimatePresence, motion } from 'framer-motion';
import { useBackdrop } from './BackdropProvider';


export const GlobalBackdrop = React.memo(() => {
    const { open, message } = useBackdrop();

    return (
        <AnimatePresence>
            {open && (
                <Box
                    component={motion.div}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    sx={{
                        position: 'fixed',
                        inset: 0,
                        bgcolor: 'rgba(0,0,0,0.5)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 9999,
                    }}
                >
                    <motion.div
                        initial={{ scale: 0.85, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.85, opacity: 0 }}
                        transition={{
                            type: 'spring',
                            stiffness: 300,
                            damping: 25,
                        }}
                    >
                        <Box
                            sx={{
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                gap: 2,
                                p: 3,
                                minWidth: 250,
                            }}
                        >
                            <CircularProgress size="lg" />

                            {!!message && (
                                <Typography level="body-md" textColor="common.white">
                                    {message}
                                </Typography>
                            )}
                        </Box>
                    </motion.div>
                </Box>
            )}
        </AnimatePresence>
    );
});

GlobalBackdrop.displayName = 'GlobalBackdrop';