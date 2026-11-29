"use client";

import * as React from "react";
import Typography from "@mui/joy/Typography";
import Stack from "@mui/joy/Stack";
import Skeleton from "@mui/joy/Skeleton";
import Chip from "@mui/joy/Chip";
import LayoutSet1 from "@acutech_LAYOUTS/LayoutSet1";
import CopyButtonAT from "@acutech_lib/CopyButtonAT";
import VerifiedIcon from "@mui/icons-material/Verified";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import parse from "html-react-parser";
import type { IDiagnosticsLicense } from "@acutech_WEP/Auth/SYM/sym_organisation_pre_onboardingWEB/Isym_organisation_pre_onboardingWEB";

interface IProps {
  license: IDiagnosticsLicense | null;
  isLoading?: boolean;
  isError?: boolean;
  errorMessage?: string;
}

/** Resolve status chip color and icon based on license status. */
const getStatusConfig = (status: string) => {
  switch (status?.toLowerCase()) {
    case "valid":
      return { color: "success" as const, icon: <VerifiedIcon /> };
    case "expired":
      return { color: "danger" as const, icon: <ErrorOutlineIcon /> };
    default:
      return { color: "warning" as const, icon: <WarningAmberIcon /> };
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
    <VerifiedIcon sx={{ color: "neutral.plainColor", fontSize: 32, opacity: 0.5 }} />
    <Typography level="body-sm" color="neutral">
      No license data available
    </Typography>
  </Stack>
));
EmptyState.displayName = "EmptyState";

/** Error state content */
const ErrorState: React.FC<{ errorMessage?: string }> = React.memo(({ errorMessage }) => (
  <Stack spacing={1} alignItems="center" sx={{ py: 2 }}>
    <ErrorOutlineIcon sx={{ color: "danger.plainColor", fontSize: 32 }} />
    <Typography level="body-sm" color="danger">
      {errorMessage ?? "Failed to load license information"}
    </Typography>
  </Stack>
));
ErrorState.displayName = "ErrorState";

/** Loading state content */
const LoadingState: React.FC = React.memo(() => (
  <Stack spacing={.75}>
    <RowSkeleton label="License Type" />
    <RowSkeleton label="Issued To" />
    <RowSkeleton label="Expiry Date" />
    <RowSkeleton label="Days Remaining" />
    <RowSkeleton label="Hours Remaining" />
  </Stack>
));
LoadingState.displayName = "LoadingState";

/** Data state content */
const DataState: React.FC<{ license: IDiagnosticsLicense }> = React.memo(({ license }) => {
  const rows: { label: string; value: string }[] = [
    { label: "License Type", value: license.type },
    { label: "Issued To", value: license.issuedTo },
    { label: "Expiry Date", value: license.expiryDate },
    { label: "Days Remaining", value: `${license.daysRemaining} days` },
    { label: "Hours Remaining", value: `${license.hoursRemaining} hours` },
  ];

  return (
    <Stack spacing={.75}>
      {rows.map((row) => (
        <DataRow key={row.label} label={row.label} value={row.value} />
      ))}
      {license.title && (
        <Typography level="body-sm" fontWeight={600} color="neutral">
          {license.title}
        </Typography>
      )}
      {license.message && (
        <Typography
          level="body-sm"
          color="neutral"
          sx={{ "& b": { fontWeight: 600 } }}
        >
          {parse(license.message)}
        </Typography>
      )}
    </Stack>
  );
});
DataState.displayName = "DataState";

const Sym_organisation_pre_onboarding_license_seg: React.FC<IProps> = ({
  license,
  isLoading = false,
  isError = false,
  errorMessage,
}) => {
  const statusCfg = React.useMemo(
    () => (license ? getStatusConfig(license.status) : null),
    [license]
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
    if (!license) {
      return { borderStyle: "dashed", borderColor: "neutral.outlinedBorder" };
    }
    return undefined;
  };

  // Determine what content to render
  const renderContent = () => {
    if (isLoading) return <LoadingState />;
    if (isError) return <ErrorState errorMessage={errorMessage} />;
    if (!license) return <EmptyState />;
    return <DataState license={license} />;
  };

  // Status chip only shown in data state
  const statusChip =
    !isLoading && !isError && license && statusCfg ? (
      <Chip
        size="sm"
        variant="soft"
        color={statusCfg.color}
        startDecorator={statusCfg.icon}
      >
        {license.status}
      </Chip>
    ) : null;

  return (
    <LayoutSet1
      title="License"
      widgetIcon={
        <VerifiedIcon
          color={isError ? "error" : "primary"}
          sx={{ color: isError ? "danger.plainColor" : undefined }}
        />
      }
      toolbar={statusChip}
      showDivider
      sx={{ height: "100%", ...getSheetSx() }}
      titleSx={isError ? { color: "danger" } : undefined}
      containerSx={{ pb: 1 }}
    >
      <Stack spacing={1}>{renderContent()}</Stack>
    </LayoutSet1>
  );
};

export default React.memo(Sym_organisation_pre_onboarding_license_seg);
