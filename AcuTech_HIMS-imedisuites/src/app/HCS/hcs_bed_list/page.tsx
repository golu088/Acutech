"use client";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";
import Hcs_bed_list_section from "@acutech_modules/HCS/common/hcs_bed_list/hcs_bed_list_section";

import React from "react";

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
        <Hcs_bed_list_section></Hcs_bed_list_section>
      </React.Suspense>
    </PermissionStateHandler>
  );
};

export default page;
