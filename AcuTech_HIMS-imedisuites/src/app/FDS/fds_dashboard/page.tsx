"use client";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";
import Fds_dashboard_section from "@acutech_modules/FDS/fds_dashboard/fds_dashboard_section";
import * as React from "react";

const Page = () => {
  const {
    userPermission,
    isAuthLoading,
    isPermissionError,
    is_view_allowed,
  } = useCheckAuthentication();
  return (
    <PermissionStateHandler
      isLoading={isAuthLoading}
      isError={isPermissionError}
      isViewAllowed={is_view_allowed}
    >
      <React.Suspense fallback={<div>Loading dashboard...</div>}>
        <Fds_dashboard_section userPermission={userPermission} />
      </React.Suspense>
    </PermissionStateHandler>
  );
};

export default Page;
