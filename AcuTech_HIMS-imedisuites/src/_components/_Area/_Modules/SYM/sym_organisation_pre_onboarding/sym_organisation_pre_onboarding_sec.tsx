"use client";

import * as React from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import Grid from "@mui/joy/Grid";
import Stack from "@mui/joy/Stack";
import Button from "@mui/joy/Button";
import RefreshIcon from "@mui/icons-material/Refresh";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import DashboardIcon from "@mui/icons-material/Dashboard";
import LayoutSet1 from "@acutech_LAYOUTS/LayoutSet1";
import ConfirmDialog from "@acutech_LAYOUTS/ConfirmDialog";
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import ButtonContainer from "@acutech_CONTAINTER/ButtonContainer";
import { headerStackFluid1CSS } from "@acutech_appearance/customStyle";
import { GetDiagnosticsDetailEP } from "@acutech_WEP/Auth/SYM/sym_organisation_pre_onboardingWEB/sym_organisation_pre_onboardingWEB";
import { symOrganisationPreOnboardingQueryKeys } from "@acutech_utils/QueryKeys/SYM/sym_organisation_pre_onboarding";
import type { IDiagnosticsResponse } from "@acutech_WEP/Auth/SYM/sym_organisation_pre_onboardingWEB/Isym_organisation_pre_onboardingWEB";
import Sym_organisation_pre_onboarding_client_seg from "./Sym_organisation_pre_onboarding_client_seg";
import Sym_organisation_pre_onboarding_machine_diagnostic_seg from "./Sym_organisation_pre_onboarding_machine_diagnostic_seg";
import Sym_organisation_pre_onboarding_license_seg from "./Sym_organisation_pre_onboarding_license_seg";
import Sym_organisation_pre_onboarding_database_seg from "./Sym_organisation_pre_onboarding_database_seg";
import Sym_organisation_pre_onboarding_services_check_seg from "./Sym_organisation_pre_onboarding_services_check_seg";

// ── Constants ────────────────────────────────────────────────────────────────

const STALE_TIME = 30_000; // 30s
const GC_TIME = 300_000; // 5min
// ── Diagnostics query ────────────────────────────────────────────────────────

const useDiagnosticsQuery = () =>
  useQuery<IDiagnosticsResponse>({
    queryKey: symOrganisationPreOnboardingQueryKeys.diagnostics,
    queryFn: GetDiagnosticsDetailEP,
    staleTime: STALE_TIME,
    gcTime: GC_TIME,
    retry: 1,
  });

// ── Layout Component ─────────────────────────────────────────────────────────

const SymOrganisationPreOnboardingSec = () => {
  const queryClient = useQueryClient();

  const {
    data: diagnostics,
    isLoading: isDiagnosticsLoading,
    isFetching: isDiagnosticsFetching,
    isError: isDiagnosticsError,
    error: diagnosticsError,
  } = useDiagnosticsQuery();

  const [restartDialogOpen, setRestartDialogOpen] = React.useState(false);

  // Combine isLoading (initial load, no cache) and isFetching (any fetch including background refetch)
  // so skeletons appear during both the first load and when Refresh is clicked.
  const showDiagnosticsSkeleton = isDiagnosticsLoading || isDiagnosticsFetching;

  const handleRefresh = React.useCallback(() => {
    queryClient.invalidateQueries({
      queryKey: symOrganisationPreOnboardingQueryKeys.diagnostics,
    });
    queryClient.invalidateQueries({
      queryKey: symOrganisationPreOnboardingQueryKeys.authService,
    });
    queryClient.invalidateQueries({
      queryKey: symOrganisationPreOnboardingQueryKeys.globalService,
    });
    queryClient.invalidateQueries({
      queryKey: symOrganisationPreOnboardingQueryKeys.formService,
    });
  }, [queryClient]);

  const handleRestartClick = React.useCallback(() => {
    setRestartDialogOpen(true);
  }, []);

  const handleRestartConfirm = React.useCallback(() => {
    // TODO: Replace with actual restart endpoint call
    console.log("Restart");
    setRestartDialogOpen(false);
  }, []);

  const handleRestartCancel = React.useCallback(() => {
    setRestartDialogOpen(false);
  }, []);

  // ── Action bar (Refresh + Restart) via ActionContainer / ButtonContainer ───
  const actionBar = React.useMemo(
    () => (
      <ActionContainer renderFilters={undefined} renderMain={undefined}>
        <Stack about="actionstack" sx={headerStackFluid1CSS}>
          <ButtonContainer P_ButtonSet={{}}>
            <Button
              size="sm"
              variant="outlined"
              color="neutral"
              startDecorator={<RefreshIcon />}
              onClick={handleRefresh}
              aria-label="Refresh diagnostics data"
            >
              Refresh
            </Button>
            <Button
              size="sm"
              variant="outlined"
              color="danger"
              startDecorator={<RestartAltIcon />}
              onClick={handleRestartClick}
              aria-label="Restart organisation pre-onboarding"
            >
              Restart
            </Button>
          </ButtonContainer>
        </Stack>
      </ActionContainer>
    ),
    [handleRefresh, handleRestartClick]
  );

  return (
    <React.Fragment>
      <LayoutSet1
        title="Organisation Pre Onboarding"
        widgetIcon={<DashboardIcon />}
      >
        <Stack sx={{ flexDirection: "column", gap: "12px", width: "100%" }}>
          {actionBar}
          <Grid container spacing={2} sx={{ width: "100%" }}>
            {/* Row 1: Client + Machine */}
            <Grid xs={12} md={6}>
              <Sym_organisation_pre_onboarding_client_seg
                isLoading={showDiagnosticsSkeleton}
                isError={isDiagnosticsError}
                errorMessage={
                  diagnosticsError instanceof Error
                    ? diagnosticsError.message
                    : undefined
                }
                client={diagnostics?.client ?? null}
              />
            </Grid>
            <Grid xs={12} md={6}>
              <Sym_organisation_pre_onboarding_machine_diagnostic_seg
                isLoading={showDiagnosticsSkeleton}
                isError={isDiagnosticsError}
                errorMessage={
                  diagnosticsError instanceof Error
                    ? diagnosticsError.message
                    : undefined
                }
                machine={diagnostics?.machine ?? null}
              />
            </Grid>

            {/* Row 2: License + Database */}
            <Grid xs={12} md={6}>
              <Sym_organisation_pre_onboarding_license_seg
                isLoading={showDiagnosticsSkeleton}
                isError={isDiagnosticsError}
                errorMessage={
                  diagnosticsError instanceof Error
                    ? diagnosticsError.message
                    : undefined
                }
                license={diagnostics?.license ?? null}
              />
            </Grid>
            <Grid xs={12} md={6}>
              <Sym_organisation_pre_onboarding_database_seg
                isLoading={showDiagnosticsSkeleton}
                isError={isDiagnosticsError}
                errorMessage={
                  diagnosticsError instanceof Error
                    ? diagnosticsError.message
                    : undefined
                }
                database={diagnostics?.database ?? null}
              />
            </Grid>

            {/* Row 3: Connectivity Status (full width) */}
            <Grid xs={12}>
              <Sym_organisation_pre_onboarding_services_check_seg />
            </Grid>
          </Grid>
        </Stack>
      </LayoutSet1>

      <ConfirmDialog
        open={restartDialogOpen}
        onClose={handleRestartCancel}
        type="warning"
        title="Restart Pre-Onboarding"
        description="Are you sure you want to restart the organisation pre-onboarding process? This will reset all progress."
        actions={[
          {
            label: "Cancel",
            color: "neutral",
            variant: "outlined",
            onClick: handleRestartCancel,
          },
          {
            label: "Restart",
            color: "danger",
            variant: "solid",
            onClick: handleRestartConfirm,
          },
        ]}
      />
    </React.Fragment>
  );
};

export default React.memo(SymOrganisationPreOnboardingSec);