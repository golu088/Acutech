"use client";
import * as React from "react";
import Ems_employee_list_section from "@acutech_modules/EMS/ems_employee_list/ems_employee_list_section";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";

const Page = () => {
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
      <React.Fragment>
        <Ems_employee_list_section></Ems_employee_list_section>
      </React.Fragment>
    </PermissionStateHandler>
  );
};
export default Page;
