// components/InternetStatusSnackbar.tsx
'use client';

import { useEffect, useState, useCallback, useRef } from 'react';
import Snackbar from '@mui/joy/Snackbar';
import Typography from '@mui/joy/Typography';
import Stack from '@mui/joy/Stack';
import IconButton from '@mui/joy/IconButton';
import Button from '@mui/joy/Button';
import Backdrop from '@mui/material/Backdrop';
import { styled } from '@mui/material/styles';
import CloseIcon from '@mui/icons-material/Close';
import RefreshIcon from '@mui/icons-material/Refresh';
import WifiOffIcon from '@mui/icons-material/WifiOff';
import SignalWifiStatusbar4BarIcon from '@mui/icons-material/SignalWifiStatusbar4Bar';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CircularProgress from '@mui/joy/CircularProgress';
import WifiTetheringErrorIcon from '@mui/icons-material/WifiTetheringError';
const SLOW_THRESHOLD_MS = 2000;
const CHECK_INTERVAL_MS = 5000;

// Backdrop for offline only
const StyledBackdrop = styled(Backdrop)({
    zIndex: 9998,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    backdropFilter: 'blur(4px)',
});


type SnackbarType = 'offline' | 'slow' | 'success' | null;

export default function InternetStatusSnackbar() {
    const [open, setOpen] = useState(false);
    const [type, setType] = useState<SnackbarType>(null);
    const [message, setMessage] = useState('');
    const [description, setDescription] = useState('');
    const [isRechecking, setIsRechecking] = useState(false);

    const lastSlowDetectionTime = useRef(0);
    const isCheckingRef = useRef(false);
    const timers = useRef<{ [key: string]: NodeJS.Timeout | null }>({});

    const vInterval = useRef(null as unknown as NodeJS.Timeout);

    const showSnackbar = (type: SnackbarType, msg: string, desc: string) => {
        setType(type);
        setMessage(msg);
        setDescription(desc);
        setOpen(true);
    };

    const hideSnackbar = () => {
        setOpen(false);
        setType(null);
        setMessage('');
        setDescription('');
        Object.values(timers.current).forEach(t => t && clearTimeout(t));
        timers.current = {};
    };

    const checkInternetSpeed = useCallback(async () => {
        if (isCheckingRef.current) return;
        isCheckingRef.current = true;

        try {
            const startTime = performance.now();
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 10000);

            await fetch('https://www.google.com/images/phd/px.gif', {
                mode: 'no-cors',
                signal: controller.signal,
                cache: 'no-store',
            });

            clearTimeout(timeoutId);
            const loadTime = performance.now() - startTime;

            // ---- SUCCESS ----
            if (type === 'offline') {
                showSnackbar('success', 'Reconnected', 'Your internet connection has been restored.');
                timers.current.success = setTimeout(hideSnackbar, 2000);
                return;
            }
            // ---- SLOW ----
            if (loadTime > SLOW_THRESHOLD_MS) {
                const now = Date.now();
                if (now - lastSlowDetectionTime.current > 30000) {
                    lastSlowDetectionTime.current = now;
                    showSnackbar('slow', 'Internet Connection Slow', `Load time: ${Math.round(loadTime)}ms`);
                    //   timers.current.slow = setTimeout(hideSnackbar, 8000);
                }
            }
            else {
                if (open) hideSnackbar();
            }
        } catch (error) {
            // ---- OFFLINE ----
            if (type !== 'offline') {
                showSnackbar(
                    'offline',
                    'Lost connection',
                    'Please verify your network connection and try again.'
                );
            }
        } finally {
            isCheckingRef.current = false;
            setIsRechecking(false);
        }
    }, [type, open]);

    const handleRecheck = useCallback(() => {
        setIsRechecking(true);
        checkInternetSpeed();
    }, [checkInternetSpeed]);

    // Initial setup
    useEffect(() => {
        const handleOnline = () => checkInternetSpeed();
        const handleOffline = () => {
            if (type !== 'offline') {
                showSnackbar(
                    'offline',
                    'Lost connection',
                    'Please verify your network connection and try again.'
                );
            }
        };

        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);

        if (!navigator.onLine) {
            showSnackbar(
                'offline',
                'Lost connection',
                'Please verify your network connection and try again.'
            );
        } else {
            timers.current.initial = setTimeout(checkInternetSpeed, 1000);
        }

        const scheduleCheck = () => {

            if ('requestIdleCallback' in window) {
                requestIdleCallback(() => {
                    if (navigator.onLine) checkInternetSpeed();
                }, { timeout: 2000 });
            } else {
                setTimeout(() => {
                    if (navigator.onLine) checkInternetSpeed();
                }, CHECK_INTERVAL_MS);
            }
        };
        vInterval.current = setInterval(scheduleCheck, CHECK_INTERVAL_MS) as unknown as NodeJS.Timeout;

        return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
            Object.values(timers.current).forEach(t => t && clearTimeout(t));
            if (vInterval.current) {
                clearInterval(vInterval.current);
            }
        };
    }, [checkInternetSpeed]);

    // ---- RENDER ----
    if (!open) return null;

    // ---- SLOW (separate) ----
    if (type === 'slow') {
        return (
            <Snackbar
                open={true}
                variant='soft'
                color="warning"
                size="sm"
                autoHideDuration={null}
                onClose={hideSnackbar}
                sx={{
                    "--Snackbar-inset": "0.1rem",
                    "fontWeight": "600",
                    minWidth: 350, borderRadius: '12px', padding: '6px', boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1)'
                }}
                anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
                startDecorator={<WifiTetheringErrorIcon />}
                endDecorator={
                    <Button
                        onClick={hideSnackbar}
                        size="sm"
                        variant="soft"
                        color="warning"
                    >
                        Dismiss
                    </Button>
                }
            >
                {message}
            </Snackbar>
        );
    }


    const isOffline = type === 'offline';
    const color = isOffline ? 'danger' : 'success';
    const backgroundColor = isOffline ? '#d32f2f' : '#2e7d32';


    return (
        <>

            {isOffline && (
                <StyledBackdrop open={true} onClick={(e) => e.stopPropagation()} />
            )}

            <Snackbar
                // key={type}
                open={true}
                autoHideDuration={isOffline ? null : 1500}
                onClose={hideSnackbar}
                variant="solid"
                color={color}
                invertedColors
                anchorOrigin={{ vertical: "top", horizontal: 'center' }}

                sx={{
                    zIndex: 9999,

                    backgroundColor: backgroundColor,
                    color: '#fff',
                    padding: '16px',
                    borderRadius: isOffline ? '24px' : '12px',
                    minWidth: isOffline ? 400 : 350,

                }}
            >
                <Stack spacing={isOffline ? 2 : 1.5}>
                    <Stack direction="row" alignItems="center" justifyContent="space-between">
                        <Stack direction="row" spacing={1.5} alignItems="center">
                            {isOffline ? (<CircularProgress sx={{
                                "--_track-thickness": "4px",
                                "--_progress-thickness": "4px",
                                "--CircularProgress-size": "48px"
                            }} size="lg" color="danger">
                                <WifiOffIcon sx={{ fontSize: '1.4rem' }} />
                            </CircularProgress>) : (
                                <CheckCircleIcon sx={{ fontSize: '1.2rem' }} />
                            )
                            }


                            <Typography
                                level={isOffline ? 'h4' : 'title-md'}
                                fontWeight="bold"
                                sx={{ color: '#fff' }}
                            >
                                {message}
                            </Typography>
                        </Stack>
                        <IconButton
                            variant="plain"
                            onClick={hideSnackbar}
                            sx={{ color: 'rgba(255,255,255,0.8)', '&:hover': { bgcolor: 'rgba(255,255,255,0.15)' } }}
                        >
                            <CloseIcon />
                        </IconButton>
                    </Stack>

                    {description && (
                        <Typography

                            level={'body-md'}
                            sx={{ color: '#fff', whiteSpace: 'pre-line', mt: '8px !important' }}
                        >
                            {description}
                        </Typography>
                    )}

                    {isOffline && (
                        <Button
                            variant="soft"
                            color="danger"
                            size="lg"
                            onClick={handleRecheck}
                            disabled={isRechecking}
                            startDecorator={isRechecking ? <CircularProgress size="sm" variant="plain" color="neutral" /> : <RefreshIcon />}
                            sx={{

                                alignSelf: 'center',
                                minWidth: 160,
                            }}
                        >
                            {isRechecking ? 'Checking…' : 'Try again'}
                        </Button>
                    )}
                </Stack>
            </Snackbar>
        </>
    );
}