"use client";
import * as React from "react";

import FDS_patient_address_list_section from "@acutech_modules/FDS/fds_patient_address_list/fds_patient_address_list_section";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";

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
      <FDS_patient_address_list_section></FDS_patient_address_list_section>
    </PermissionStateHandler>
  );
};

export default page;
