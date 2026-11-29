"use client";
/*
 * @Author: Sandeep Kumar
 * @Date: 2025-04-08
 * @Last Modified by: Sandeep Kumar
 * @Last Modified time: 2026-05-23 17:52:08
 */

import { motion } from "framer-motion";
import Avatar from "@mui/joy/Avatar";
import Image from "next/image";
import React, { useEffect, useMemo, useState, startTransition } from "react";
import randomColorNumber from "./AvatarRandom";
import { BACKGROUND_COLORS, TEXT_COLORS } from "./AvatarColors";
import { getImageFormat, getInitials } from "@acutech_utils/appConstants";
import { Badge, badgeClasses, Tooltip } from "@mui/joy";

interface Size {
  width: number;
  height: number;
}

const SizeMap: Record<"xs" | "sm" | "md" | "lg", Size> = {
  xs: { width: 24, height: 24 },
  sm: { width: 32, height: 32 },
  md: { width: 40, height: 40 },
  lg: { width: 48, height: 48 },
};

type MUIBadgeColor =
  | "default"
  | "primary"
  | "secondary"
  | "error"
  | "info"
  | "success"
  | "warning";

interface IAvatarProps {
  uniqueKey: string;
  size: "xs" | "sm" | "md" | "lg";
  color?: string;
  value?: string;
  displayValue?: string;
  width?: string;
  height?: string;
  flag?: string;
  reference_id?: string | number;

  // New Props for Badge
  badgeColor?: MUIBadgeColor;
  badgeContent?: React.ReactNode;
  tooltipText?: string;
}

const AvatarAT = ({
  uniqueKey,
  size,
  color,
  value,
  displayValue,
  width,
  height,
  flag,
  reference_id,
  badgeColor = "default",
  badgeContent = null,
  tooltipText = "",
}: IAvatarProps) => {
  const sizeVal = SizeMap[size] || SizeMap.sm;

  const dimensions = useMemo(
    () => ({
      width: parseInt(width as string) || sizeVal.width,
      height: parseInt(height as string) || sizeVal.height,
    }),
    [width, height, size],
  );

  const initials = useMemo(
    () => getInitials(displayValue || value),
    [displayValue, value],
  );

  const [nameProperty, setNameProperty] = useState({
    name: initials,
    showImage: false,
    isLoading: true,
    hasError: false,
  });

  const colorKey = useMemo(
    () =>
      randomColorNumber({
        value: (uniqueKey || value) as string,
        min: 0,
        max: 19,
      }),
    [uniqueKey, value],
  );

  const vUrl = useMemo(
    () =>
      getImageFormat(
        flag as string,
        reference_id as unknown as number,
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
        0,
      ),
    [flag, reference_id],
  );
  console.log("vUrl", vUrl, flag, reference_id);
  useEffect(() => {
    startTransition(() => {
      setNameProperty({
        name: initials,
        showImage: false,
        isLoading: true,
        hasError: false,
      });
    });
  }, [initials, flag, reference_id]);
  console.log("nameProperty", nameProperty);
  return (
    <motion.div
      key={`${uniqueKey}-${flag}-${reference_id}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, ease: "easeOut" }}
    >
      <div style={{ position: "relative", display: "inline-block" }}>
        <Tooltip title={tooltipText}>
          <Badge
            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            badgeContent={badgeContent}
            color={badgeColor as any}
            badgeInset="10%"
            sx={{
              [`& .${badgeClasses.badge}`]: {
                width: 12,
                height: 12,
                minWidth: 0,
                borderRadius: "50%",
                margin: 0,
                padding: 0,
                background: "transparent",
                borderColor: "transparent",
                boxShadow: "none",
              },
            }}
          >
            <Avatar
              size={size === "xs" ? "sm" : size}
              sx={{
                width: dimensions.width,
                height: dimensions.height,
                backgroundColor: `#${BACKGROUND_COLORS[colorKey]}`,
                color: `#${TEXT_COLORS[colorKey]}`,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                borderRadius: "50%",
              }}
            >
              {!nameProperty.hasError && (
                <Image
                  src={vUrl}
                  alt={nameProperty.name as string}
                  width={dimensions.width}
                  height={dimensions.height}
                  style={{ position: "relative" }}
                  onError={() =>
                    setNameProperty((prev) => ({
                      ...prev,
                      hasError: true,
                      isLoading: false,
                    }))
                  }
                  onLoad={() =>
                    setNameProperty((prev) => ({
                      ...prev,
                      showImage: true,
                      isLoading: false,
                    }))
                  }
                />
              )}
              {!nameProperty.showImage && (
                <p style={{ position: "absolute", zIndex: 1 }}>
                  {nameProperty.name}
                </p>
              )}
            </Avatar>
          </Badge>
        </Tooltip>

        {nameProperty.isLoading && (
          <motion.div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              borderRadius: "50%",
              border: "2px solid transparent",
              borderTop: `2px solid #${TEXT_COLORS[colorKey]}`,
              boxSizing: "border-box",
            }}
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 0.9, ease: "linear" }}
          />
        )}
      </div>
    </motion.div>
  );
};

export default AvatarAT;
