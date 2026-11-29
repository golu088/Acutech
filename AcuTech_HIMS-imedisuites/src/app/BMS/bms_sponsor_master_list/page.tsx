"use client";
import BMS_sponsor_master_list_section from "@acutech_modules/BMS/bms_sponsor_master_list/bms_sponsor_master_list_section";
import React from "react";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";

const BMS_sponsor_master_list = () => {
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
      <BMS_sponsor_master_list_section></BMS_sponsor_master_list_section>
    </PermissionStateHandler>
  );
};
export default BMS_sponsor_master_list;
BMS_sponsor_master_list.displayName = "BMS_sponsor_master_list";
