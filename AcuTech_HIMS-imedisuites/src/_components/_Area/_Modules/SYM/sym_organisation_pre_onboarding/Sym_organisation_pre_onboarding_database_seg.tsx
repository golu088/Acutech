"use client";

import * as React from "react";
import Typography from "@mui/joy/Typography";
import Stack from "@mui/joy/Stack";
import Skeleton from "@mui/joy/Skeleton";
import Chip from "@mui/joy/Chip";
import LayoutSet1 from "@acutech_LAYOUTS/LayoutSet1";
import CopyButtonAT from "@acutech_lib/CopyButtonAT";
import StorageIcon from "@mui/icons-material/Storage";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import type { IDiagnosticsDatabase } from "@acutech_WEP/Auth/SYM/sym_organisation_pre_onboardingWEB/Isym_organisation_pre_onboardingWEB";

interface IProps {
  database: IDiagnosticsDatabase | null;
  isLoading?: boolean;
  isError?: boolean;
  errorMessage?: string;
}

/** Resolve health chip color/icon. */
const getHealthConfig = (health: string) => {
  switch (health?.toLowerCase()) {
    case "good":
      return { color: "success" as const, icon: <CheckCircleIcon /> };
    case "warning":
      return { color: "warning" as const, icon: <WarningAmberIcon /> };
    case "poor":
      return { color: "danger" as const, icon: <ErrorOutlineIcon /> };
    default:
      return { color: "neutral" as const, icon: <WarningAmberIcon /> };
  }
};

/** Skeleton row with static label and skeleton value. */
const RowSkeleton: React.FC<{ label: string }> = React.memo(({ label }) => (
  <Stack
    direction="row"
    justifyContent="space-between"
    alignItems="center"
    sx={{ flexWrap: "wrap", gap: 0.25 }}
  >
    <Typography level="body-sm" fontWeight={600} color="neutral">
      {label}
    </Typography>
    <Skeleton variant="text" width={120} />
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
      <Typography level="body-sm" fontWeight={500}>{value}</Typography>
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
    <StorageIcon sx={{ color: "neutral.plainColor", fontSize: 32, opacity: 0.5 }} />
    <Typography level="body-sm" color="neutral">
      No database data available
    </Typography>
  </Stack>
));
EmptyState.displayName = "EmptyState";

/** Error state content */
const ErrorState: React.FC<{ errorMessage?: string }> = React.memo(({ errorMessage }) => (
  <Stack spacing={1} alignItems="center" sx={{ py: 2 }}>
    <ErrorOutlineIcon sx={{ color: "danger.plainColor", fontSize: 32 }} />
    <Typography level="body-sm" color="danger">
      {errorMessage ?? "Failed to load database information"}
    </Typography>
  </Stack>
));
ErrorState.displayName = "ErrorState";

/** Loading state content */
const LoadingState: React.FC = React.memo(() => (
  <Stack spacing={.75}>
    <RowSkeleton label="Server" />
    <RowSkeleton label="Database Name" />
    <RowSkeleton label="Status" />
    <RowSkeleton label="Response Time" />
    <RowSkeleton label="Connections" />
    <RowSkeleton label="Last Backup" />
    <RowSkeleton label="Database Size" />
  </Stack>
));
LoadingState.displayName = "LoadingState";

/** Data state content */
const DataState: React.FC<{ database: IDiagnosticsDatabase }> = React.memo(({ database }) => {
  const rows: { label: string; value: string }[] = [
    { label: "Server", value: database.server },
    { label: "Database Name", value: database.name },
    { label: "Status", value: database.status },
    { label: "Response Time", value: `${database.responseTimeMs} ms` },
    { label: "Connections", value: `${database.activeConnections}` },
    { label: "Last Backup", value: database.lastBackupTime ?? "N/A" },
    { label: "Database Size", value: `${database.sizeMb.toFixed(2)} MB` },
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

const Sym_organisation_pre_onboarding_database_seg: React.FC<IProps> = ({
  database,
  isLoading = false,
  isError = false,
  errorMessage,
}) => {
  const healthCfg = React.useMemo(
    () => (database ? getHealthConfig(database.health) : null),
    [database]
  );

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
    if (!database) {
      return { borderStyle: "dashed", borderColor: "neutral.outlinedBorder" };
    }
    return undefined;
  };

  // Determine what content to render
  const renderContent = () => {
    if (isLoading) return <LoadingState />;
    if (isError) return <ErrorState errorMessage={errorMessage} />;
    if (!database) return <EmptyState />;
    return <DataState database={database} />;
  };

  // Health chip only shown in data state
  const healthChip =
    !isLoading && !isError && database && healthCfg ? (
      <Chip
        size="sm"
        variant="soft"
        color={healthCfg.color}
        startDecorator={healthCfg.icon}
      >
        {database.health}
      </Chip>
    ) : null;

  return (
    <LayoutSet1
      title="Database"
      widgetIcon={
        <StorageIcon
          color={isError ? "error" : "primary"}
          sx={{ color: isError ? "danger.plainColor" : undefined }}
        />
      }
      toolbar={healthChip}
      showDivider
      sx={{ height: "100%", ...getSheetSx() }}
      titleSx={isError ? { color: "danger" } : undefined}
      containerSx={{ pb: 1 }}
    >
      <Stack spacing={1}>{renderContent()}</Stack>
    </LayoutSet1>
  );
};

export default React.memo(Sym_organisation_pre_onboarding_database_seg);