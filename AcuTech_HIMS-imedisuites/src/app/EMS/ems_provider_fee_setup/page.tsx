"use client";
import Ems_provider_fee_setup_sec from "@acutech_modules/EMS/ems_provider_fee_setup/ems_provider_fee_setup_sec";
import { Suspense } from "react";
import * as React from "react";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";

const Ems_provider_fee_setup = () => {
  const { userPermission, isAuthLoading, isPermissionError, is_view_allowed } =
    useCheckAuthentication();
  return (
    <PermissionStateHandler
      isLoading={isAuthLoading}
      isError={isPermissionError}
      isViewAllowed={is_view_allowed}
    >
      <Ems_provider_fee_setup_sec userPermission={userPermission} />
    </PermissionStateHandler>
  );
};
const page = () => {
  return (
    <React.Fragment>
      <Suspense>
        <Ems_provider_fee_setup></Ems_provider_fee_setup>
      </Suspense>
    </React.Fragment>
  );
};
export default page;
