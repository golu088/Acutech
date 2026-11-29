"use client";

import * as React from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import Typography from "@mui/joy/Typography";
import Stack from "@mui/joy/Stack";
import List from "@mui/joy/List";
import ListItem from "@mui/joy/ListItem";
import ListItemDecorator from "@mui/joy/ListItemDecorator";
import Divider from "@mui/joy/Divider";
import CircularProgress from "@mui/joy/CircularProgress";
import Button from "@mui/joy/Button";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import RefreshIcon from "@mui/icons-material/Refresh";
import WifiIcon from "@mui/icons-material/Wifi";
import LockIcon from "@mui/icons-material/Lock";
import LanguageIcon from "@mui/icons-material/Language";
import DashboardIcon from "@mui/icons-material/Dashboard";
import LayoutSet1 from "@acutech_LAYOUTS/LayoutSet1";
import { GHeartbeatEP } from "@acutech_WEP/Global/SYM/sym_systemWEB/sym_systemWEB";
import type { IGHeartbeatResponse } from "@acutech_WEP/Global/SYM/sym_systemWEB/Isym_systemWEB";
import { GetDateTimeDiffEP } from "@acutech_WEP/Global/SYM/sym_configurationWEB/sym_configurationWEB";
import { GetUserTypeEP } from "@acutech_WEP/Forms/SYM/sym_user_typesWEB/sym_user_typesWEB";
import { symOrganisationPreOnboardingQueryKeys } from "@acutech_utils/QueryKeys/SYM/sym_organisation_pre_onboarding";
import type { IServiceConnectivityItem } from "./types";


const STALE_TIME = 4_000;
const GC_TIME = 100_000;


interface IQueryResult {
  isSuccess?: boolean;
  isError?: boolean;
  isLoading?: boolean;
  isFetching?: boolean;
  error?: Error | null;
  data?: unknown;
}

const buildServiceItem = (
  id: IServiceConnectivityItem["id"],
  result: IQueryResult | undefined,
  title: string,
  description: string
): IServiceConnectivityItem => {
  if (id === "internet") {
    const online = typeof navigator !== "undefined" ? navigator.onLine : true;
    return {
      id,
      title,
      description: online
        ? "Internet connection available"
        : "No internet connection",
      status: online ? "connected" : "disconnected",
    };
  }

  if (result?.isLoading || result?.isFetching) {
    return { id, title, description: "Checking...", status: "loading" };
  }

  if (result?.isError) {
    const errMsg =
      result.error instanceof Error
        ? result.error.message
        : "Service unreachable";
    return {
      id,
      title,
      description: errMsg,
      status: "disconnected",
      errorMessage: errMsg,
    };
  }

  // ── Success: show GHeartbeat response title for the auth service ──
  if (id === "auth" && result?.isSuccess && result.data) {
    const hbResponse = result.data as IGHeartbeatResponse | undefined;
    const hbTitle = hbResponse?.title;
    if (hbTitle) {
      return {
        id,
        title,
        description: hbTitle,
        status: "connected",
        action: hbResponse?.action,
      };
    }
  }

  return {
    id,
    title,
    description: `${title} is reachable`,
    status: "connected",
  };
};

/** Icon map for each service ID. */
const iconMap: Record<string, React.ReactNode> = {
  internet: <WifiIcon />,
  auth: <LockIcon />,
  global: <LanguageIcon />,
  form: <DashboardIcon />,
};

/** Displays service connectivity status as a Joy UI List. */
const Sym_organisation_pre_onboarding_services_check_seg: React.FC = () => {
  const queryClient = useQueryClient();

  // ── Service connectivity using separate useQuery hooks ────────────────
  // Each service gets its own query with independent loading / fetching state.
  const authResult = useQuery({
    queryKey: symOrganisationPreOnboardingQueryKeys.authService,
    queryFn: async () => {
      return await GHeartbeatEP();
    },
    staleTime: STALE_TIME,
    gcTime: GC_TIME,
    retry: false,
  });

  const globalResult = useQuery({
    queryKey: symOrganisationPreOnboardingQueryKeys.globalService,
    queryFn: async () => {
      await GetDateTimeDiffEP();
      return "connected" as const;
    },
    staleTime: STALE_TIME,
    gcTime: GC_TIME,
    retry: false,
  });

  const formResult = useQuery({
    queryKey: symOrganisationPreOnboardingQueryKeys.formService,
    queryFn: async () => {
      await GetUserTypeEP();
      return "connected" as const;
    },
    staleTime: STALE_TIME,
    gcTime: GC_TIME,
    retry: false,
  });

  const handleRefresh = React.useCallback(() => {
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

  // ── Build service connectivity items ───────────────────────────────────
  const serviceItems: IServiceConnectivityItem[] = [
    buildServiceItem("internet", undefined, "Internet", "Internet connection"),
    buildServiceItem("auth", authResult, "Auth Service", "Authentication service"),
    buildServiceItem("global", globalResult, "Global Service", "Global configuration service"),
    buildServiceItem("form", formResult, "Form Service", "Form management service"),
  ];

  const toolbar = React.useMemo(
    () => (
      <Button
        size="sm"
        variant="outlined"
        color="neutral"
        startDecorator={<RefreshIcon />}
        onClick={handleRefresh}
        aria-label="Refresh service connectivity"
      >
        Refresh
      </Button>
    ),
    [handleRefresh]
  );

  return (
    <LayoutSet1
      title="Service Connectivity"
      widgetIcon={<WifiIcon color="primary" />}
      toolbar={toolbar}
      showDivider
      sx={{ width: "100%" }}
      containerSx={{ pb: 1 }}
    >
      <List
        aria-label="Service connectivity status"
        sx={{
          "--ListItem-paddingY": "0.5rem",
        }}
      >
        {serviceItems.map((item) => {
          let statusIcon: React.ReactNode;
          if (item.status === "loading") {
            statusIcon = (
              <CircularProgress size="sm" thickness={2} />
            );
          } else if (item.status === "connected") {
            statusIcon = (
              <CheckCircleIcon sx={{ color: "success.plainColor" }} />
            );
          } else {
            statusIcon = (
              <ErrorOutlineIcon sx={{ color: "danger.plainColor" }} />
            );
          }

          const descriptionColor =
            item.status === "connected"
              ? item.action === "info"
                ? "warning.plainColor"
                : "success.plainColor"
              : item.status === "loading"
                ? "neutral.plainColor"
                : "danger.plainColor";

          return (
            <React.Fragment key={item.id}>
              <ListItem>
                <ListItemDecorator >
                  {iconMap[item.id] ?? <LanguageIcon />}
                </ListItemDecorator>
                <Stack sx={{ flex: 1 }}>
                  <Typography level="body-sm" fontWeight={600}>
                    {item.title}
                  </Typography>
                  <Typography
                    level="body-xs"
                    sx={{ color: descriptionColor }}
                  >
                    {item.description}
                  </Typography>
                </Stack>
                <ListItemDecorator>{statusIcon}</ListItemDecorator>
              </ListItem>
              <Divider component="li" />
            </React.Fragment>
          );
        })}
      </List>
    </LayoutSet1>
  );
};

export default React.memo(Sym_organisation_pre_onboarding_services_check_seg);
