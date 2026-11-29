"use client";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";
import Fds_patient_flow_status_activity_section from "@acutech_modules/FDS/fds_patient_flow_status_activity/fds_patient_flow_status_activity_section";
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
      <React.Suspense fallback={<div>Loading...</div>}>
        <Fds_patient_flow_status_activity_section userPermission={userPermission} />
      </React.Suspense>
     </PermissionStateHandler>
  );
};

export default Page;
