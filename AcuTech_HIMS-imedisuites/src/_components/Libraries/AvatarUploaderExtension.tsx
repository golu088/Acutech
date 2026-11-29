"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Cropper, { Area } from "react-easy-crop";
import {
    Alert,
    Modal,
    ModalDialog,
    ModalClose,
    Typography,
    Radio,
    RadioGroup,
    Box,
    Button,
    Sheet,
    AspectRatio,
    FormLabel,
    radioClasses,
    CircularProgress,
} from "@mui/joy";


import Webcam from "react-webcam";
import { AnimatePresence, motion } from "framer-motion";
import VideocamIcon from "@mui/icons-material/Videocam";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import NoPhotographyIcon from "@mui/icons-material/NoPhotography";

import ReplayIcon from "@mui/icons-material/Replay";
import SaveAltIcon from "@mui/icons-material/SaveAlt";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import { IAvatarBox } from "./AvatarUploader";
import { getCroppedImg } from "@acutech_utils/cropImage";
import LayoutSet1 from "@acutech_LAYOUTS/LayoutSet1";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";

// ---------- Types ----------
export interface IAvatarUploaderConfig {
    open: boolean;
    onClose: () => void;
    handleOnImageSelect: (data: IAvatarBox) => void;
}

type CaptureMode = "WEBCAM" | "FILE";

// ---------- Motion wrappers ----------
const radioItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i: number) => ({
        opacity: 1,
        x: 0,
        transition: { delay: i * 0.08, duration: 0.25 },
    }),
};

const previewVariants = {
    hidden: { opacity: 0, scale: 0.85 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
    exit: { opacity: 0, scale: 0.85, transition: { duration: 0.2 } },
};

const buttonVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.2 } },
};

// ---------- Component ----------
const AvatarUploaderExtension: React.FC<IAvatarUploaderConfig> = ({
    open,
    onClose,
    handleOnImageSelect,
}) => {
    const webcamRef = useRef<Webcam>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // State
    const [captureMode, setCaptureMode] = useState<CaptureMode>("WEBCAM");
    const [capturedImage, setCapturedImage] = useState<string | null>(null);
    const [capturedFile, setCapturedFile] = useState<File | null>(null);
    const [isCameraReady, setIsCameraReady] = useState(false);
    const [webcamKey, setWebcamKey] = useState(0); // to reset webcam
    const [previewKey, setPreviewKey] = useState(0); // for animation key

    const [webcamAlert, setWebcamAlert] = useState<{
        color: "danger" | "warning" | "neutral" | "success";
        message: string;
    } | null>(null);


    // Reset everything when modal opens/closes or mode changes
    const resetState = useCallback(() => {
        setCapturedImage(null);
        setCapturedFile(null);
        setIsCameraReady(false);

        // keep webcamAlert unless camera permissions/devices improve
        // (we'll clear it when camera becomes ready)
    }, []);


    useEffect(() => {
        if (!open) {
            resetState();
        }
    }, [open, resetState]);

    // Webcam permission/device handling
    useEffect(() => {
        if (!open) return;

        let permissionStatus: PermissionStatus | null = null;
        let mounted = true;

        const clearAlertWhenReady = () => {
            if (!mounted) return;
            if (isCameraReady) setWebcamAlert(null);
        };

        const setAlert = (color: "danger" | "warning" | "neutral" | "success", message: string) => {
            if (!mounted) return;
            setWebcamAlert({ color, message });
        };

        const reloadWebcamSection = () => {
            if (!mounted) return;
            setIsCameraReady(false);
            setWebcamKey((k) => k + 1);
        };

        const checkPermissionState = async () => {
            // navigator.permissions may not be available in all browsers
            try {
                if (!navigator.permissions?.query) return;

                permissionStatus = await navigator.permissions.query({
                    name: "camera" as PermissionName,
                });

                const applyState = () => {
                    const state = permissionStatus?.state;
                    if (state === "granted") {
                        // Try to see if there are devices; also clear alert once stream is ready.
                        setWebcamAlert(null);
                        return;
                    }

                    if (state === "denied") {
                        setAlert("danger", "Camera permission denied. Please allow camera access in your browser settings.");
                        return;
                    }

                    if (state === "prompt") {
                        setAlert("warning", "Camera permission not granted yet. Please allow camera access when prompted.");
                        return;
                    }

                    // fallback
                    setAlert("neutral", "Camera permission status is unavailable.");
                };

                applyState();

                const handlePermissionChange = () => {
                    applyState();
                    if (permissionStatus?.state === "granted") {
                        // Give webcam a fresh start
                        reloadWebcamSection();
                    }
                };

                permissionStatus.addEventListener("change", handlePermissionChange);

                return () => {
                    permissionStatus?.removeEventListener("change", handlePermissionChange);
                };
            } catch {
                // ignore
            }
        };

        const checkDevices = async () => {
            try {
                if (!navigator.mediaDevices?.enumerateDevices) return;

                const devices = await navigator.mediaDevices.enumerateDevices();
                const videoInputs = devices.filter((d) => d.kind === "videoinput");

                if (videoInputs.length === 0) {
                    setAlert("warning", "No camera devices found.");
                } else {
                    // devices exist; don't keep stale alert if permission is granted
                    if (permissionStatus?.state === "granted") setWebcamAlert(null);
                }
            } catch {
                // ignore
            }
        };

        const handleDeviceChange = async () => {
            // requirement: reload webcam section on device change
            reloadWebcamSection();
            await checkDevices();
        };

        // Set initial alerts
        checkPermissionState();
        checkDevices();

        // device change listener
        if (navigator.mediaDevices) {
            navigator.mediaDevices.ondevicechange = handleDeviceChange;
        }

        // When camera becomes ready, clear alert
        // (kept as small polling via effect dependency)
        const unmountedCleanup = () => {
            mounted = false;
            if (navigator.mediaDevices) {
                navigator.mediaDevices.ondevicechange = null;
            }
        };

        // also clear immediately if already ready
        clearAlertWhenReady();

        return unmountedCleanup;
    }, [open, isCameraReady]);


    // Handle mode change (radio)
    const handleModeChange: React.ChangeEventHandler<HTMLInputElement> = (event) => {
        const value = event.target.value;
        if (!value) return;
        resetState();
        setCaptureMode(value as CaptureMode);
        setPreviewKey((k) => k + 1);
        if (value === "WEBCAM") {
            setWebcamKey((k) => k + 1);
        }
    };

    // Capture from webcam
    const handleCapture = useCallback(() => {
        if (!webcamRef.current) return;
        const imageSrc = webcamRef.current.getScreenshot();
        if (imageSrc) {
            setCapturedImage(imageSrc);
            // Convert base64 to blob/file
            const byteString = atob(imageSrc.split(",")[1]);
            const mimeString = imageSrc.split(",")[0].split(":")[1].split(";")[0];
            const ab = new ArrayBuffer(byteString.length);
            const ia = new Uint8Array(ab);
            for (let i = 0; i < byteString.length; i++) {
                ia[i] = byteString.charCodeAt(i);
            }
            const blob = new Blob([ab], { type: mimeString });
            const file = new File([blob], `webcam_${Date.now()}.png`, {
                type: "image/png",
            });
            setCapturedFile(file);
        }
    }, []);

    // Save captured (webcam or file)
    const handleSave = () => {
        if (!capturedImage || !capturedFile) return;
        handleOnImageSelect({
            avatar: capturedImage,
            hasImage: true,
            file: capturedFile,
            eventType: "SELECT",
            isDisabled: false,
        });
        onClose();
    };

    // Recapture / reupload
    const handleRecapture = () => {
        setCapturedImage(null);
        setCapturedFile(null);
        setIsCameraReady(false);
        if (captureMode === "WEBCAM") {
            setWebcamKey((k) => k + 1);
        } else {
            // Trigger file picker again
            fileInputRef.current?.click();
        }
    };



    // File selected via file input
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const objectUrl = URL.createObjectURL(file);
        setCapturedImage(objectUrl);
        setCapturedFile(file);
        // Reset input so same file can be re-selected
        e.target.value = "";
    };

    const hasCaptured = !!capturedImage;

    // ---------- Cropper state ----------
    const [isCropMode, setIsCropMode] = useState(false);
    const [crop, setCrop] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
    const [zoom, setZoom] = useState(1);
    const [aspect] = useState<number>(1);
    const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);

    const [croppedPreviewUrl, setCroppedPreviewUrl] = useState<string | null>(null);
    const [isCropping, setIsCropping] = useState(false);

    const resetCrop = useCallback(() => {
        setIsCropMode(false);
        setCrop({ x: 0, y: 0 });
        setZoom(1);
        setCroppedAreaPixels(null);
        setCroppedPreviewUrl(null);
        setIsCropping(false);
    }, []);

    const openCropper = useCallback(() => {
        // enter crop mode whenever we have a fresh image
        setIsCropMode(true);
        setCrop({ x: 0, y: 0 });
        setZoom(1);
        setCroppedAreaPixels(null);
        setCroppedPreviewUrl(null);
        setIsCropping(false);
    }, []);

    const cleanupObjectUrl = useCallback((url: string | null) => {
        try {
            if (!url) return;
            if (url.startsWith("blob:")) URL.revokeObjectURL(url);
        } catch {
            // ignore
        }
    }, []);

    useEffect(() => {
        // whenever we get a new captured image, we should open cropper
        if (capturedImage) {
            openCropper();
        } else {
            resetCrop();
        }
    }, [capturedImage, openCropper, resetCrop]);

    const base64ToFile = useCallback((dataUrl: string, fileName: string) => {
        // Converts dataURL -> Blob -> File
        const [meta, b64] = dataUrl.split(",");
        const mime = meta.split(":")[1].split(";")[0] || "image/png";
        const binStr = atob(b64);
        const len = binStr.length;
        const bytes = new Uint8Array(len);
        for (let i = 0; i < len; i++) bytes[i] = binStr.charCodeAt(i);
        const blob = new Blob([bytes], { type: mime });
        return new File([blob], fileName, { type: mime });
    }, []);

    const handleUseOriginal = useCallback(async () => {
        if (!capturedImage || !capturedFile) return;
        handleOnImageSelect({
            avatar: capturedImage,
            hasImage: true,
            file: capturedFile,
            eventType: "SELECT",
            isDisabled: false,
        });
        onClose();
    }, [capturedFile, capturedImage, handleOnImageSelect, onClose]);

    const handleCropUse = useCallback(async () => {
        if (!capturedImage) return;
        if (!croppedAreaPixels) return;
        if (!capturedFile) return;

        setIsCropping(true);
        try {
            // crop returns dataURL
            const croppedDataUrl = await getCroppedImg(
                capturedImage,
                croppedAreaPixels as any,
                capturedFile.type || "image/jpeg"
            );

            // convert to File and pass back
            const croppedFileName = capturedFile.name || `avatar_${Date.now()}.png`;
            const newFile = base64ToFile(croppedDataUrl, croppedFileName);

            setCroppedPreviewUrl(croppedDataUrl);

            handleOnImageSelect({
                avatar: croppedDataUrl,
                hasImage: true,
                file: newFile,
                eventType: "SELECT",
                isDisabled: false,
            });
            onClose();
        } catch {
            // keep UI responsive even on failure
        } finally {
            setIsCropping(false);
        }
    }, [base64ToFile, capturedFile, capturedImage, croppedAreaPixels, handleOnImageSelect, onClose]);

    return (
        <Modal open={open} onClose={onClose} sx={{ zIndex: 1300 }}>


            <ModalDialog
                layout="center"
                size="md"
                sx={{
                    maxWidth: 720,
                    width: "90vw",

                }}
            >
                <ModalClose size="sm" color="danger" sx={{ mt: -.7, }} />

                <LayoutSet1 title="Upload Avatar">



                    <Box
                        sx={{
                            display: "flex",
                            gap: 1,
                            flexDirection: { xs: "column", sm: "row" },
                            minHeight: 340,
                        }}
                    >
                        {/* ---------- LEFT: Radio options ---------- */}
                        <Sheet
                            variant="outlined"
                            sx={{
                                borderRadius: "md",
                                p: 2,
                                minWidth: { xs: "auto", sm: 150 },
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: "center",
                            }}
                        >
                            <RadioGroup
                                variant="soft"
                                value={captureMode}
                                onChange={handleModeChange}
                                overlay
                                sx={{
                                    flexDirection: "column-reverse",
                                    gap: 2,
                                    [`& .${radioClasses.checked}`]: {
                                        [`& .${radioClasses.action}`]: {
                                            inset: -1,
                                            border: "3px solid",
                                            borderColor: "primary.500",
                                        },
                                    },
                                    [`& .${radioClasses.radio}`]: {
                                        display: "contents",
                                        "& > svg": {
                                            zIndex: 2,
                                            position: "absolute",
                                            top: "-8px",
                                            right: "-8px",
                                            bgcolor: "background.surface",
                                            borderRadius: "50%",
                                        },
                                    },
                                }}
                            >
                                {[
                                    {
                                        value: "WEBCAM" as CaptureMode,
                                        icon: <VideocamIcon fontSize="medium" />,
                                        label: "Webcam",
                                    },
                                    {
                                        value: "FILE" as CaptureMode,
                                        icon: <CloudUploadIcon fontSize="medium" />,
                                        label: "File Upload",
                                    },
                                ].map((item, i) => (
                                    <motion.div
                                        key={item.value}
                                        custom={i}
                                        variants={radioItemVariants}
                                        initial="hidden"
                                        animate="visible"
                                        style={{ flex: 1 }}
                                    >
                                        <Sheet
                                            variant="soft"
                                            sx={{
                                                position: "relative",
                                                borderRadius: "md",
                                                boxShadow: "sm",
                                                display: "flex",
                                                flexDirection: "column",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                gap: 1,
                                                p: 1,
                                                minHeight: 80,
                                                cursor: "pointer",
                                            }}
                                        >
                                            <Radio
                                                value={item.value}
                                                checkedIcon={<CheckCircleRoundedIcon />}
                                            />

                                            <Box
                                                sx={{
                                                    color: "primary.500",
                                                    display: "flex",
                                                    alignItems: "center",
                                                    justifyContent: "center",
                                                }}
                                            >
                                                {item.icon}
                                            </Box>

                                            <FormLabel>
                                                <Typography level="title-sm" fontWeight="lg">
                                                    {item.label}
                                                </Typography>
                                            </FormLabel>
                                        </Sheet>
                                    </motion.div>
                                ))}
                            </RadioGroup>
                        </Sheet>

                        {/* ---------- RIGHT: Preview ---------- */}
                        <Sheet
                            variant="soft"
                            sx={{
                                flex: 1,
                                borderRadius: "md",
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                justifyContent: "center",
                                gap: 2,
                                p: 2,
                                minHeight: 280,
                                position: "relative",
                                overflow: "hidden",
                            }}
                        >
                            <AnimatePresence mode="wait">
                                {captureMode === "WEBCAM" && !hasCaptured && (
                                    <motion.div
                                        key={`webcam-${webcamKey}`}
                                        variants={previewVariants}
                                        initial="hidden"
                                        animate="visible"
                                        exit="exit"
                                        style={{
                                            display: "flex",
                                            flexDirection: "column",
                                            alignItems: "center",
                                            gap: 16,
                                            width: "100%",
                                        }}
                                    >
                                        <AspectRatio
                                            ratio="1"
                                            sx={{
                                                width: "100%",
                                                maxWidth: 260,
                                                borderRadius: "md",
                                                overflow: "hidden",
                                                bgcolor: "neutral.softBg",
                                            }}
                                        >
                                            <Webcam
                                                key={webcamKey}
                                                ref={webcamRef}
                                                audio={false}
                                                screenshotFormat="image/png"
                                                videoConstraints={{ facingMode: "user" }}
                                                onUserMedia={() => setIsCameraReady(true)}
                                                onUserMediaError={() => setIsCameraReady(false)}
                                                style={{
                                                    width: "100%",
                                                    height: "100%",
                                                    objectFit: "cover",
                                                }}
                                            />

                                            {!isCameraReady && webcamAlert && (
                                                <Box
                                                    sx={{
                                                        position: "absolute",
                                                        inset: 0,
                                                        display: "flex",
                                                        alignItems: "center",
                                                        justifyContent: "center",
                                                        bgcolor: "rgba(0,0,0,0.35)",
                                                        color: "common.white",
                                                        fontSize: 52,
                                                    }}
                                                >
                                                    <NoPhotographyIcon sx={{ fontSize: 56 }} />
                                                </Box>
                                            )}
                                        </AspectRatio>


                                        {isCameraReady && (
                                            <motion.div
                                                variants={buttonVariants}
                                                initial="hidden"
                                                animate="visible"
                                            >
                                                <Button
                                                    variant="solid"
                                                    color="primary"
                                                    startDecorator={<CameraAltIcon />}
                                                    onClick={handleCapture}
                                                >
                                                    Capture
                                                </Button>
                                            </motion.div>
                                        )}

                                        {!isCameraReady && (
                                            <>
                                                {webcamAlert ? (
                                                    <Alert
                                                        variant="soft"
                                                        color={webcamAlert.color}
                                                        sx={{ width: "100%" }}
                                                    >
                                                        {webcamAlert.message}
                                                    </Alert>
                                                ) : (
                                                    <Typography level="body-sm" color="neutral">
                                                        Waiting for camera...
                                                    </Typography>
                                                )}
                                            </>
                                        )}

                                    </motion.div>
                                )}

                                {captureMode === "FILE" && !hasCaptured && (
                                    <motion.div
                                        key={`file-${previewKey}`}
                                        variants={previewVariants}
                                        initial="hidden"
                                        animate="visible"
                                        exit="exit"
                                        style={{
                                            display: "flex",
                                            flexDirection: "column",
                                            alignItems: "center",
                                            gap: 16,
                                            width: "100%",
                                        }}
                                    >
                                        <CloudUploadIcon
                                            sx={{ fontSize: 72, color: "neutral.500" }}
                                        />
                                        <Typography level="body-sm" color="neutral">
                                            Click to browse files
                                        </Typography>
                                        <Button
                                            variant="outlined"
                                            color="primary"
                                            startDecorator={<CloudUploadIcon />}
                                            onClick={() => fileInputRef.current?.click()}
                                        >
                                            Choose File
                                        </Button>
                                        <input
                                            ref={fileInputRef}
                                            type="file"
                                            accept="image/*"
                                            style={{ display: "none" }}
                                            onChange={handleFileChange}
                                        />
                                    </motion.div>
                                )}

                                {hasCaptured && !isCropMode && (
                                    <motion.div
                                        key={`preview-${previewKey}`}
                                        variants={previewVariants}
                                        initial="hidden"
                                        animate="visible"
                                        exit="exit"
                                        style={{
                                            display: "flex",
                                            flexDirection: "column",
                                            alignItems: "center",
                                            gap: 16,
                                            width: "100%",
                                        }}
                                    >
                                        <AspectRatio
                                            ratio="1"
                                            sx={{
                                                width: "100%",
                                                maxWidth: 260,
                                                borderRadius: "md",
                                                overflow: "hidden",
                                                bgcolor: "neutral.softBg",
                                            }}
                                        >
                                            <img
                                                src={capturedImage!}
                                                alt="Captured preview"
                                                style={{
                                                    width: "100%",
                                                    height: "100%",
                                                    objectFit: "contain",
                                                }}
                                            />
                                        </AspectRatio>

                                        <Box sx={{ display: "flex", gap: 2 }}>
                                            <Button
                                                variant="outlined"
                                                color="neutral"
                                                startDecorator={
                                                    captureMode === "WEBCAM" ? (
                                                        <ReplayIcon />
                                                    ) : (
                                                        <RestartAltIcon />
                                                    )
                                                }
                                                onClick={handleRecapture}
                                            >
                                                {captureMode === "WEBCAM" ? "Recapture" : "Reupload"}
                                            </Button>
                                            <Button
                                                variant="solid"
                                                color="primary"
                                                startDecorator={<SaveAltIcon />}
                                                onClick={() => setIsCropMode(true)}
                                            >
                                                Crop & Save
                                            </Button>
                                        </Box>
                                    </motion.div>
                                )}

                                {hasCaptured && isCropMode && capturedImage && (
                                    <motion.div
                                        key={`crop-${previewKey}`}
                                        variants={previewVariants}
                                        initial="hidden"
                                        animate="visible"
                                        exit="exit"
                                        style={{
                                            display: "flex",
                                            flexDirection: "column",
                                            alignItems: "center",
                                            gap: 16,
                                            width: "100%",
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                width: "100%",
                                                maxWidth: 360,
                                                height: 320,
                                                position: "relative",
                                                borderRadius: "md",
                                                overflow: "hidden",
                                                bgcolor: "neutral.softBg",
                                            }}
                                        >
                                            <Cropper
                                                image={capturedImage}
                                                crop={crop}
                                                zoom={zoom}
                                                aspect={aspect}
                                                onCropChange={setCrop}
                                                onZoomChange={setZoom}
                                                onCropComplete={(c, pixels) => setCroppedAreaPixels(pixels)}
                                            />
                                        </Box>

                                        <Box sx={{ width: "100%", maxWidth: 360, display: "flex", flexDirection: "column", gap: 2 }}>
                                            <Typography level="body-sm" color="neutral">
                                                Zoom: {zoom.toFixed(2)}
                                            </Typography>
                                            <input
                                                type="range"
                                                min={1}
                                                max={3}
                                                step={0.01}
                                                value={zoom}
                                                onChange={(e) => setZoom(Number(e.target.value))}
                                                style={{ width: "100%" }}
                                            />
                                        </Box>

                                        <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", justifyContent: "center" }}>
                                            <Button
                                                variant="outlined"
                                                color="neutral"
                                                onClick={() => setIsCropMode(false)}
                                            >
                                                Undo
                                            </Button>

                                            <Button
                                                variant="solid"
                                                color="primary"
                                                onClick={handleUseOriginal}
                                                startDecorator={<RestartAltIcon />}
                                            >
                                                Use Original
                                            </Button>

                                            <Button
                                                variant="solid"
                                                color="primary"
                                                startDecorator={isCropping ? <CircularProgress size="sm" /> : <SaveAltIcon />}
                                                onClick={handleCropUse}
                                                disabled={!croppedAreaPixels || isCropping}
                                            >
                                                {isCropping ? "Cropping..." : "Crop & Save"}
                                            </Button>
                                        </Box>
                                    </motion.div>
                                )}

                            </AnimatePresence>
                        </Sheet>
                    </Box>
                </LayoutSet1>
            </ModalDialog>
        </Modal>
    );
};

export default React.memo(AvatarUploaderExtension);
