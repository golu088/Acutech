"use client";
import * as React from "react";
import Dms_test_components_culture_list_section from "@acutech_modules/DMS/dms_test_components_culture_list/dms_test_components_culture_list_section";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";

const dms_test_components_list = () => {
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
      <Dms_test_components_culture_list_section />
    </PermissionStateHandler>
  );
};
export default dms_test_components_list;
