"use client";
import * as React from "react";
import Ems_service_provider_appointment_setup_sec from "@acutech_modules/EMS/ems_service_provider_appointment_setup/ems_service_provider_appointment_setup_sec";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";

const Page = () => {
  const { userPermission, isAuthLoading, isPermissionError, is_view_allowed } =
    useCheckAuthentication();
  return (
    // <PermissionStateHandler
    //   isLoading={isAuthLoading}
    //   isError={isPermissionError}
    //   isViewAllowed={is_view_allowed}
    // >
    <React.Fragment>
      <Ems_service_provider_appointment_setup_sec
        userPermission={userPermission}
      ></Ems_service_provider_appointment_setup_sec>
    </React.Fragment>
    // </PermissionStateHandler>
  );
};
export default Page;
