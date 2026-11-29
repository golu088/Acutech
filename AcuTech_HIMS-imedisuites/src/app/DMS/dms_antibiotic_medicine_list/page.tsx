"use client";
import DMS_antibiotic_medicine_list_section from "@acutech_modules/DMS/dms_antibiotic_medicine_list/dms_antibiotic_medicine_list_section";
import * as React from "react";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";

export default function dms_antibiotic_medicine_list() {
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
      <DMS_antibiotic_medicine_list_section></DMS_antibiotic_medicine_list_section>
    </PermissionStateHandler>
  );
}
