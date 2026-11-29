"use client";
import * as React from "react";
import Hcs_disease_form_group_section from "@acutech_modules/HCS/hcs_disease_group_form/hcs_disease_form_group_section";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";

const Hcs_disease_group = () => {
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
      {" "}
      <Hcs_disease_form_group_section></Hcs_disease_form_group_section>;
    </PermissionStateHandler>
  );
};
export default Hcs_disease_group;
