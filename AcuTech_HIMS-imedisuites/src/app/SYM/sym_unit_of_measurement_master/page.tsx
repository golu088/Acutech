"use client";
import Sym_unit_of_measurement_master_section from "@acutech_modules/SYM/sym_unit_of_measurement_master/sym_unit_of_measurement_master_section";
import * as React from "react";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";

const SYM_unit_of_measurement_master = () => {
  const { userPermission, isAuthLoading, isPermissionError, is_view_allowed } =
    useCheckAuthentication();
  return (
    <PermissionStateHandler
      isLoading={isAuthLoading}
      isError={isPermissionError}
      isViewAllowed={is_view_allowed}
    >
      <Sym_unit_of_measurement_master_section />
    </PermissionStateHandler>
  );
};

const page = () => {
  return (
    <React.Fragment>
      <React.Suspense>
        <SYM_unit_of_measurement_master></SYM_unit_of_measurement_master>
      </React.Suspense>
    </React.Fragment>
  );
};
export default page;
