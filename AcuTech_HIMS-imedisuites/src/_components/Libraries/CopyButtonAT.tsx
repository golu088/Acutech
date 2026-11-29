"use client";

import * as React from "react";
import IconButton from "@mui/joy/IconButton";
import Tooltip from "@mui/joy/Tooltip";
import { SxProps } from "@mui/joy/styles/types";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import CheckIcon from "@mui/icons-material/Check";

export interface CopyButtonATProps {

  text: string;

  buttonSize?: "sm" | "md" | "lg";

  tooltipTitle?: (text: string, copied: boolean) => React.ReactNode;

  tooltipSize?: "sm" | "md" | "lg";

  tooltipPlacement?: "top" | "bottom" | "left" | "right" | "bottom-end" | "bottom-start" | "left-end" | "left-start" | "right-end" | "right-start" | "top-end" | "top-start" | undefined;

  sx?: SxProps;

  copiedDurationMs?: number;
}


const CopyButtonAT: React.FC<CopyButtonATProps> = ({
  text,
  buttonSize = "sm",
  tooltipTitle,
  tooltipSize = "sm",
  tooltipPlacement = "top",
  sx,
  copiedDurationMs = 1500,
}) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = React.useCallback(async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), copiedDurationMs);
    } catch {
      // Clipboard write not supported
    }
  }, [text, copiedDurationMs]);

  const resolvedTitle = tooltipTitle
    ? tooltipTitle(text, copied)
    : copied
      ? "Copied!"
      : "Copy";

  return (
    <Tooltip
      title={resolvedTitle}
      color={copied ? "success" : "neutral"}
      placement={tooltipPlacement}

      size={tooltipSize}
    >
      <IconButton
        size={buttonSize}
        variant="plain"
        color={copied ? "success" : "neutral"}
        onClick={handleCopy}
        aria-label={`Copy ${text}`}
        sx={{ minWidth: 16, height: 16, "--IconButton-size": "0.85rem", ...sx }}
      >
        {copied ? <CheckIcon sx={{ fontSize: "0.8rem" }} /> : <ContentCopyIcon sx={{ fontSize: "0.8rem" }} />}
      </IconButton>
    </Tooltip>
  );
};

CopyButtonAT.displayName = "CopyButtonAT";

export default React.memo(CopyButtonAT);
