"use client";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";
import Hcs_ot_process_day_section from "@acutech_modules/HCS/hcs_ot_process_day_form/hcs_ot_process_day_section";
import * as React from "react";

const page = () => {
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
      <React.Suspense>
        <Hcs_ot_process_day_section
          userPermission={userPermission}
        ></Hcs_ot_process_day_section>
      </React.Suspense>
    </PermissionStateHandler>
  );
};
export default page;
