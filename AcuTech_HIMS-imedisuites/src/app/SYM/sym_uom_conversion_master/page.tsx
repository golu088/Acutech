"use client";
import Sym_uom_conversion_master_section from "@acutech_modules/SYM/sym_uom_conversion_master/sym_uom_conversion_master_section";
import * as React from "react";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";

const SYM_uom_conversion_master = () => {
  const { userPermission, isAuthLoading, isPermissionError, is_view_allowed } =
    useCheckAuthentication();
  return (
    <PermissionStateHandler
      isLoading={isAuthLoading}
      isError={isPermissionError}
      isViewAllowed={is_view_allowed}
    >
      <Sym_uom_conversion_master_section userPermission={userPermission} />
    </PermissionStateHandler>
  );
};

const page = () => {
  return (
    <React.Fragment>
      <React.Suspense>
        <SYM_uom_conversion_master></SYM_uom_conversion_master>
      </React.Suspense>
    </React.Fragment>
  );
};
export default page;
