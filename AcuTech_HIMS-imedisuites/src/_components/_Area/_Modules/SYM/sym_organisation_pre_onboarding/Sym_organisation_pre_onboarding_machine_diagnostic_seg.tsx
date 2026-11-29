"use client";

import * as React from "react";
import Typography from "@mui/joy/Typography";
import Stack from "@mui/joy/Stack";
import Skeleton from "@mui/joy/Skeleton";
import LayoutSet1 from "@acutech_LAYOUTS/LayoutSet1";
import CopyButtonAT from "@acutech_lib/CopyButtonAT";
import DnsIcon from "@mui/icons-material/Dns";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import type { IDiagnosticsMachine } from "@acutech_WEP/Auth/SYM/sym_organisation_pre_onboardingWEB/Isym_organisation_pre_onboardingWEB";
import { SxProps } from "@mui/joy/styles/types";

interface IProps {
  machine: IDiagnosticsMachine | null;
  isLoading?: boolean;
  isError?: boolean;
  errorMessage?: string;
}

/** Helper: convert bytes to GB string. */
const bytesToGB = (bytes: number): string =>
  `${(bytes / (1024 * 1024 * 1024)).toFixed(1)} GB`;

/** Skeleton row with static label and skeleton value. */
const RowSkeleton: React.FC<{ label: string, sx?: SxProps, sxSkeleton?: SxProps }> = React.memo(({ label, sx, sxSkeleton }) => (
  <Stack
    direction="row"
    justifyContent="space-between"
    alignItems="center"
    sx={{ flexWrap: "wrap", gap: 0.25, ...sxSkeleton }}
  >
    <Typography level="body-sm" fontWeight={600} color="neutral" >
      {label}
    </Typography>
    <Skeleton variant="text" width={120} sx={{ "wordBreak": "break-all", ...sx }} />
  </Stack>
));
RowSkeleton.displayName = "RowSkeleton";

/** Content row with label, value, and copy button */
const DataRow: React.FC<{ label: string; value: string }> = React.memo(({ label, value }) => (
  <Stack
    direction="row"
    justifyContent="space-between"
    alignItems="center"
    sx={{ flexWrap: "wrap", gap: 0.25 }}
  >
    <Typography level="body-sm" fontWeight={600} >
      {label}
    </Typography>
    <Stack direction="row" spacing={0.5} alignItems="center">
      <Typography level="body-sm" sx={{ "wordBreak": "break-all" }} fontWeight={500}>{value}</Typography>
      <CopyButtonAT
        text={value}

        tooltipTitle={(text, copied) =>
          copied ? `Copied: ${text}` : "Copy"
        }
        tooltipSize="md"

      />
    </Stack>
  </Stack>
));
DataRow.displayName = "DataRow";

/** Empty state content */
const EmptyState: React.FC = React.memo(() => (
  <Stack spacing={1} alignItems="center" sx={{ py: 2 }}>
    <DnsIcon sx={{ color: "neutral.plainColor", fontSize: 32, opacity: 0.5 }} />
    <Typography level="body-sm" color="neutral">
      No machine data available
    </Typography>
  </Stack>
));
EmptyState.displayName = "EmptyState";

/** Error state content */
const ErrorState: React.FC<{ errorMessage?: string }> = React.memo(({ errorMessage }) => (
  <Stack spacing={1} alignItems="center" sx={{ py: 2 }}>
    <ErrorOutlineIcon sx={{ color: "danger.plainColor", fontSize: 32 }} />
    <Typography level="body-sm" color="danger" >
      {errorMessage ?? "Failed to load machine diagnostics"}
    </Typography>
  </Stack>
));
ErrorState.displayName = "ErrorState";

/** Loading state content */
const LoadingState: React.FC = React.memo(() => (
  <Stack spacing={.75}>
    <RowSkeleton label="Server Name" />
    <RowSkeleton label="Machine IP" />
    <RowSkeleton label="Operating System" />
    <RowSkeleton label="CPU Usage" />
    <RowSkeleton label="Memory Usage" />
    <RowSkeleton label="Total Memory" />
    <RowSkeleton label="Machine ID" sxSkeleton={{ minHeight: "48px" }} />
  </Stack>
));
LoadingState.displayName = "LoadingState";

/** Data state content */
const DataState: React.FC<{ machine: IDiagnosticsMachine }> = React.memo(({ machine }) => {
  const rows: { label: string; value: string }[] = [
    { label: "Server Name", value: machine.serverName },
    { label: "Machine IP", value: machine.ipAddress },
    { label: "Operating System", value: machine.osVersion },
    { label: "CPU Usage", value: `${machine.cpuUsagePercent}%` },
    { label: "Memory Usage", value: `${machine.memoryUsagePercent}%` },
    { label: "Total Memory", value: bytesToGB(machine.totalAvailableMemory) },
    { label: "Machine ID", value: machine.currentMachineId },
  ];

  return (
    <Stack spacing={.75}>
      {rows.map((row) => (
        <DataRow key={row.label} label={row.label} value={row.value} />
      ))}
    </Stack>
  );
});
DataState.displayName = "DataState";

const Sym_organisation_pre_onboarding_machine_diagnostic_seg: React.FC<IProps> = ({
  machine,
  isLoading = false,
  isError = false,
  errorMessage,
}) => {
  // Determine sheet styling based on state
  const getSheetSx = () => {
    if (isError) {
      return {
        borderColor: "danger.outlinedBorder",
        backgroundColor: "danger.softBg",
      };
    }
    if (isLoading) {
      return { opacity: 0.7 };
    }
    if (!machine) {
      return { borderStyle: "dashed", borderColor: "neutral.outlinedBorder" };
    }
    return undefined;
  };

  // Determine what content to render
  const renderContent = () => {
    if (isLoading) return <LoadingState />;
    if (isError) return <ErrorState errorMessage={errorMessage} />;
    if (!machine) return <EmptyState />;
    return <DataState machine={machine} />;
  };

  return (
    <LayoutSet1
      title="Machine Diagnostics"
      widgetIcon={
        <DnsIcon
          color={isError ? "error" : "primary"}
          sx={{ color: isError ? "danger.plainColor" : undefined }}
        />
      }
      showDivider
      sx={{ height: "100%", ...getSheetSx() }}
      titleSx={isError ? { color: "danger" } : undefined}
      containerSx={{ pb: 1 }}
    >
      <Stack spacing={1}>{renderContent()}</Stack>
    </LayoutSet1>
  );
};

export default React.memo(Sym_organisation_pre_onboarding_machine_diagnostic_seg);
