"use client";
import React, { useTransition, useEffect, useState } from "react";
import ClearIcon from "@mui/icons-material/Clear";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import { IconButton, Avatar, Box, Badge, badgeClasses } from "@mui/joy";
import { motion, AnimatePresence } from "framer-motion";
import { SxProps } from "@mui/joy/styles/types";
import randomColorNumber from "./AvatarAT/AvatarRandom";
import { BACKGROUND_COLORS, TEXT_COLORS } from "./AvatarAT/AvatarColors";
import { getImageFormat, getInitials } from "@acutech_utils/appConstants";
import Image from "next/image";
import { styled } from "@mui/joy";
import type { ICaption } from "./AvatarUploaderPreviewer";
import dynamic from "next/dynamic";
import Loader2 from "@acutech_LAYOUTS/Loader2";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import { iconSize_15px } from "@acutech_appearance/iconSize";

const AvatarUploaderPreviewer = dynamic(
  () => import("./AvatarUploaderPreviewer"),
  {
    ssr: false,
    loading: () => (
      <Loader2
        size="small" layout="center"
        msg="Loading preview..."

      />
    ),
  }
);

const AvatarUploaderExtension = dynamic(
  () => import("./AvatarUploaderExtension"),
  {
    ssr: false,
    loading: () => (

      <Loader2
        size="small"
        layout="center"
        msg="Loading..."

      />
    ),
  }
);

// Framer-wrapped next/image
const MotionImage = motion(Image);

// Interfaces
export interface IAvatarBox {
  avatar?: string | null;
  file?: File | null;
  placeholder?: string;
  hasImage?: boolean;
  handleOnImageSelect?: (data: object) => void;
  eventType?: "REMOVE" | "SELECT";
  isDisabled?: boolean;
  height?: string;
  width?: string;
  id?: string;
  isABHAVerified?: boolean;
}

export interface IAvatarUploader {
  uniqueKey?: string;
  reference_id?: string;
  displayValue?: string;
  value?: string;
  flag?: string;
  avatar?: string | null;
  placeholder?: string;

  id?: string;
  height?: string;
  width?: string;
  isDisabled?: boolean;
  handleOnImageSelect: (data: IAvatarBox) => void;
  sx?: SxProps;
  variant?: string;
  caption?: ICaption;

  getCapations?: () => Promise<ICaption | null | undefined>;
  isABHAVerified?: boolean;
}



// Styled components
const StyledUploader = styled(IconButton)(({ theme }) => ({
  width: 28,
  height: 28,
  backgroundColor: "transparent",

  "&:hover": {
    backgroundColor: theme.palette.neutral.softHoverBg,
    boxShadow: theme.shadow.sm,
  },
}));

const StyledRemover = styled(IconButton)(({ theme }) => ({
  width: 24,
  height: 24,
  backgroundColor: "transparent",

  "&:hover": {
    backgroundColor: theme.palette.danger.softHoverBg,
    boxShadow: theme.shadow.sm,
  },
}));

const AvatarUploader: React.FC<IAvatarUploader> = (propsObj) => {
  const startTransition = useTransition()[1];
  const [avatarURL, setAvatarURL] = useState<string | null>(null);
  const [fileBlob, setFileBlob] = useState<string | null>(null);
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const [hasLoadError, setHasLoadError] = useState(false);
  const [isExtensionOpen, setIsExtensionOpen] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxCaption, setLightboxCaption] = useState<ICaption | undefined>(
    propsObj.caption
  );

  const [name, setName] = useState(
    getInitials(propsObj.displayValue || propsObj.value)?.toUpperCase()
  );

  const getCapations = async (): Promise<ICaption | undefined> => {
    try {
      if (!propsObj?.getCapations) return propsObj.caption;

      const caption = await propsObj.getCapations();

      const isBlank =
        caption === null ||
        caption === undefined;

      if (isBlank) return propsObj.caption;
      return caption as ICaption;
    } catch {
      return propsObj.caption;
    }
  };


  const key = randomColorNumber({
    value: (propsObj.uniqueKey as string) ?? propsObj.value,
    min: 0,
    max: 19,
  });

  const avatarSize = {
    width: parseInt(propsObj.width ?? "116"),
    height: parseInt(propsObj.height ?? "116"),
  };

  useEffect(() => {
    return () => {
      if (fileBlob?.startsWith("blob:")) URL.revokeObjectURL(fileBlob);
    };
  }, [fileBlob]);

  useEffect(() => {
    startTransition(() => {
      const newName = getInitials(
        propsObj.displayValue || propsObj.value
      )?.toUpperCase();
      setName(newName);
      setIsImageLoaded(false);
      setHasLoadError(false);
      propsObj?.avatar
        ? setAvatarURL(propsObj?.avatar)
        : setAvatarURL(
          getImageFormat(
            propsObj.flag as string,
            (propsObj.reference_id as unknown) as number,
            "PRIMARY",
            1,
            256,
            256,
            "",
            100,
            "",
            true,
            "",
            0,
            0,
            5,
            0

          )
        );
      setFileBlob(null);
    });
  }, [
    propsObj.flag,
    propsObj.reference_id,
    propsObj.uniqueKey,
    propsObj.value,
    propsObj.displayValue,
    propsObj?.avatar,
  ]);


  const handleUploadChange = (selectorFiles: FileList | null) => {
    const file = selectorFiles?.[0];
    if (!file) return;

    const objectUrl = URL.createObjectURL(file);
    if (fileBlob?.startsWith("blob:")) URL.revokeObjectURL(fileBlob);

    setFileBlob(objectUrl);
    setIsImageLoaded(false);
    setHasLoadError(false);

    propsObj.handleOnImageSelect({
      avatar: objectUrl,
      hasImage: true,
      file,
      eventType: "SELECT",
      isDisabled: false,
    });
  };

  const handleOnRemoveChange = () => {
    if (fileBlob?.startsWith("blob:")) URL.revokeObjectURL(fileBlob);
    setFileBlob(null);
    setAvatarURL(null);
    setIsImageLoaded(false);
    setHasLoadError(false);

    propsObj.handleOnImageSelect({
      avatar: null,
      hasImage: false,
      file: null,
      eventType: "REMOVE",
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.code === "Space") {
      setIsExtensionOpen(true);
    }
  };

  const displayImage = fileBlob || avatarURL;

  // Full-size image URL for lightbox (original quality)
  const lightboxImageUrl =
    fileBlob ||
    (propsObj.flag && propsObj.reference_id
      ? getImageFormat(
        propsObj.flag as string,
        (propsObj.reference_id as unknown) as number,
        "PRIMARY",
        1,
        0,
        0,
        "",
        0,
        "original",
        true,
        "",
        0,
        0,
        5,
        0
      )
      : avatarURL);

  const renderImage = (src: string) => (
    <AnimatePresence>
      <MotionImage
        key={src}
        src={src}
        alt="Avatar"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ duration: 0.4 }}
        onLoad={() => {
          setIsImageLoaded(true);
          setHasLoadError(false);
        }}
        onError={() => {
          setIsImageLoaded(true);
          setHasLoadError(true);
        }}
        fill
        unoptimized
        style={{
          objectFit: "contain",
          position: "absolute",
          borderRadius: "inherit",
        }}
      />
    </AnimatePresence>
  );

  const showRemoveBtn =
    displayImage && isImageLoaded && !hasLoadError && !propsObj.isDisabled;


  console.log("WITHOUT_REG-", propsObj.displayValue);
  console.log("WITHOUT_REG-", propsObj.value);
  console.log("WITHOUT_REG-", getInitials(propsObj.displayValue || propsObj.value), '--', propsObj.displayValue, propsObj.value);

  // Bridge extension selection back into local state so renderImage shows the captured image
  const handleExtensionSelect = (data: IAvatarBox) => {
    // Revoke previous blob URL if any
    if (fileBlob?.startsWith("blob:")) URL.revokeObjectURL(fileBlob);

    // Use the avatar URL from the extension (base64 data URL)
    const imageUrl = data.avatar ?? null;
    setFileBlob(imageUrl);
    setAvatarURL(null);
    setIsImageLoaded(false);
    setHasLoadError(false);

    // Let the parent know
    propsObj.handleOnImageSelect(data);

    // Close the modal
    setIsExtensionOpen(false);
  };

  return (
    <Box
      sx={{
        position: "relative",
        width: avatarSize.width,
        height: avatarSize.height,
        ...propsObj?.sx,
      }}
    >
      <Avatar
        sx={{
          width: "100%",
          height: "100%",
          overflow: "hidden",
          p: 0,
          fontWeight: 600,
          fontSize: 24,
          backgroundColor: `#${BACKGROUND_COLORS[key]}`,
          color: `#${TEXT_COLORS[key]}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          cursor: displayImage && !hasLoadError ? "pointer" : "default",
        }}
        onClick={() => {
          if (displayImage && !hasLoadError) {
            void getCapations().then((cap) => {
              setLightboxCaption(cap ?? propsObj.caption);
              setIsLightboxOpen(true);
            });
          }
        }}
      >

        {displayImage && !hasLoadError ? (
          <>
            {!isImageLoaded && (
              <>
                <motion.div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    borderRadius: "50%",
                    border: "2px solid transparent",
                    borderTop: `2px solid #${TEXT_COLORS[key]}`,
                    boxSizing: "border-box",
                    zIndex: 1,
                  }}
                  animate={{ rotate: 360 }}
                  transition={{
                    repeat: Infinity,
                    duration: 0.9,
                    ease: "linear",
                  }}
                />
                <span style={{ zIndex: 2 }}>{name}</span>
              </>
            )}
            {renderImage(displayImage)}
          </>
        ) : (
          name
        )}
      </Avatar>


      {!propsObj.isDisabled && (
        <StyledUploader
          variant="plain"
          size="sm"
          onKeyDown={handleKeyDown}
          onClick={() => setIsExtensionOpen(true)}
          sx={{
            position: "absolute",
            bottom: 0,
            right: 3,
            zIndex: 3,
          }}
        >
          <CameraAltIcon fontSize="small" color="primary" />
        </StyledUploader>
      )}

      {showRemoveBtn && (
        <StyledRemover
          variant="plain"
          size="sm"
          onClick={handleOnRemoveChange}
          style={{
            position: "absolute",
            top: 1,
            right: 6,
            zIndex: 3,
          }}
        >
          <ClearIcon fontSize="small" color="error" />
        </StyledRemover>
      )}

      {isExtensionOpen && (
        <AvatarUploaderExtension
          open={isExtensionOpen}
          onClose={() => setIsExtensionOpen(false)}
          handleOnImageSelect={handleExtensionSelect}
        />)}

      {/* Lightbox for full-size image preview */}
      {(lightboxImageUrl && isLightboxOpen) && (
        <AvatarUploaderPreviewer
          open={isLightboxOpen}
          imageUrl={lightboxImageUrl}
          onClose={() => setIsLightboxOpen(false)}
          caption={lightboxCaption ?? propsObj.caption}
        />
      )}
      {propsObj?.isABHAVerified && (
        <Box
          sx={{
            position: "absolute",
            top: 65,
            left: 0,
            width: "100%",
            height: "100%",
            borderRadius: "50%",
            content: '""',
          }}
        >
          <VerifiedUserIcon color="success" sx={iconSize_15px} />
        </Box>
      )}

    </Box>
  );
};

export default React.memo(AvatarUploader);

