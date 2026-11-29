import React from "react";
import Alert from "@mui/joy/Alert";
import Tooltip from "@mui/joy/Tooltip";
import Typography from "@mui/joy/Typography";
import Box from "@mui/joy/Box";
import type { ColorPaletteProp, VariantProp } from "@mui/joy/styles/types";

import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import CancelRoundedIcon from "@mui/icons-material/CancelRounded";
import AcUnitRoundedIcon from "@mui/icons-material/AcUnitRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import BlockRoundedIcon from "@mui/icons-material/BlockRounded";
import LockRoundedIcon from "@mui/icons-material/LockRounded";
import ReceiptLongRoundedIcon from "@mui/icons-material/ReceiptLongRounded";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import { iconSize_15px } from "@acutech_appearance/iconSize";

export type IATAlertStatus =
  | "Cancel"
  | "Cancelled"
  | "Final"
  | "Released"
  | "Freeze"
  | "Locked"
  | "REJECTED"
  | "CANCELLED"
  | "BILLED";

type StatusConfig = {
  label: string;
  color: ColorPaletteProp;
  variant: VariantProp;
  tooltipTitle: React.ReactNode;
  message: string;
  icon: React.ReactNode;
};

const STATUS_CONFIG: Record<IATAlertStatus, StatusConfig> = {
  Cancel: {
    label: "Cancelled",
    color: "danger",
    variant: "soft",
    tooltipTitle: "This bill has been cancelled",
    message: "Bill has been cancelled.",
    icon: <CancelRoundedIcon fontSize="small" />,
  },
  Cancelled: {
    label: "Cancelled",
    color: "danger",
    variant: "soft",
    tooltipTitle: "This bill has been cancelled",
    message: "Bill has been cancelled.",
    icon: <CancelRoundedIcon fontSize="small" />,
  },
  CANCELLED: {
    label: "Cancelled",
    color: "danger",
    variant: "soft",
    tooltipTitle: "This bill has been cancelled",
    message: "Bill has been cancelled.",
    icon: <CancelRoundedIcon fontSize="small" />,
  },
  Final: {
    label: "Finalized",
    color: "danger",
    variant: "soft",
    tooltipTitle: "Bill is finalized and locked",
    message: "Bill is finalized and locked for editing.",
    icon: <CheckCircleRoundedIcon fontSize="small" />,
  },
  Released: {
    label: "Discharged",
    color: "warning",
    variant: "soft",
    tooltipTitle: "Patient has been discharged",
    message: "Patient has been discharged successfully.",
    icon: <LogoutRoundedIcon fontSize="small" />,
  },
  Freeze: {
    label: "Frozen",
    color: "danger",
    variant: "soft",
    tooltipTitle: "Bill is frozen — no further edits allowed",
    message: "Bill is frozen — no further edits allowed.",
    icon: <AcUnitRoundedIcon fontSize="small" />,
  },
  Locked: {
    label: "Locked",
    color: "neutral",
    variant: "soft",
    tooltipTitle: "Bill is locked by the system",
    message: "Bill is locked and cannot be modified.",
    icon: <LockRoundedIcon fontSize="small" />,
  },
  REJECTED: {
    label: "Rejected",
    color: "danger",
    variant: "solid",
    tooltipTitle: "Request has been rejected",
    message: "This request has been rejected.",
    icon: <BlockRoundedIcon fontSize="small" />,
  },
  BILLED: {
    label: "Billed",
    color: "success",
    variant: "soft",
    tooltipTitle: "Billing has been completed",
    message: "Bill has been generated successfully.",
    icon: <ReceiptLongRoundedIcon fontSize="small" />,
  },
};

export interface IATAlertStatusItem {
  status: IATAlertStatus;
  tooltip?: React.ReactNode;
  color?: ColorPaletteProp;
  message?: string | null;
}

export interface ATAlertProps {
  status?: IATAlertStatusItem[];
  variant?: VariantProp;
  size?: "sm" | "md" | "lg";
  sx?: object;
}

const chunkStatuses = <T,>(arr: T[], size: number): T[][] => {
  const result: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
};

const MAX_PER_ROW = 2;

const ATAlert: React.FC<ATAlertProps> = ({ status, variant, size = "sm", sx }) => {
  const statuses = status ?? [];

  if (statuses.length === 0) return null;

  const rows = chunkStatuses(statuses, MAX_PER_ROW);

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5, ...sx }}>
      {rows.map((row, rowIdx) => (
        <Box
          key={`row-${rowIdx}`}
          sx={{
            display: "flex",
            alignItems: "stretch",
            borderRadius: "sm",
            overflow: "hidden",
            flexDirection: { xs: "column", sm: "row" },
          }}
        >
          {row.map((item, idx) => {
            const preset = STATUS_CONFIG[item.status];
            const resolvedColor: ColorPaletteProp = item.color ?? preset?.color ?? "neutral";
            const resolvedVariant: VariantProp = variant ?? preset?.variant ?? "soft";
            const resolvedLabel = preset?.label ?? item.status ?? "Unknown";
            const resolvedMessage =
              item.message === undefined ? (preset?.message ?? null) : item.message;
            const resolvedTooltip = item.tooltip ; //?? preset?.tooltipTitle

            return (
              <Alert
                key={item.status}
                size={size}
                color={resolvedColor}
                variant={resolvedVariant}
                sx={{
                  justifyContent: "center",
                  alignItems: "center",
                  borderRadius: row.length === 1 ? "sm" : 0,
                  padding: "3px 10px",
                  borderRight: idx < row.length - 1 ? "1px solid" : "none",
                  borderColor: "divider",
                  flex: 1,
                }}
                endDecorator={
                  resolvedTooltip && (
                    <Tooltip
                      title={resolvedTooltip}
                      arrow
                      placement="top"
                      variant="outlined"
                      size="sm"
                    >
                      <InfoOutlinedIcon
                        fontSize="small"
                        sx={{
                          cursor: "pointer",
                          flexShrink: 0,
                          ...iconSize_15px
                        }}
                      />
                    </Tooltip>
                  )
                }
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "100%",
                    gap: 0.5,
                    textAlign: "center",
                  }}
                >
                  {/* {preset?.icon} */}

                  <Typography
                    level="title-sm"
                    sx={{
                      color: "inherit",
                      fontWeight: 700,
                      minWidth: { xs: "66px", sm: undefined },
                    }}
                  >
                    {resolvedLabel}
                  </Typography>

                  {resolvedMessage && (
                    <>
                      <Typography
                        level="body-sm"
                        sx={{
                          color: "inherit",
                          opacity: 0.55,
                          mx: 0.5,
                        }}
                      >
                        |
                      </Typography>

                      <Typography
                        level="body-sm"
                        sx={{
                          color: "inherit",
                          opacity: 0.85,
                        }}
                      >
                        {resolvedMessage}
                      </Typography>
                    </>
                  )}


                </Box>
              </Alert>
            );
          })}
        </Box>
      ))}
    </Box>
  );
};

export default React.memo(ATAlert);
ATAlert.displayName = "ATAlert";