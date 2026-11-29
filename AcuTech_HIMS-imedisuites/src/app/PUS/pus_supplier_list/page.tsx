"use client";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";
import Pus_supplier_list_section from "@acutech_modules/PUS/pus_supplier_list/pus_supplier_list_section";
import React from "react";

export default function page() {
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
      <Pus_supplier_list_section></Pus_supplier_list_section>
    </PermissionStateHandler>
  );
}
