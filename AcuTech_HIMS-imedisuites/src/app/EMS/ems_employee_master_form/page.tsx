"use client";
import * as React from "react";
import Ems_employee_master_form_section from "@acutech_modules/EMS/ems_employee_master_form/ems_employee_master_form_section";
import { useSearchParams } from "next/navigation";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";

const Page = () => {
  const searchParams = useSearchParams();
  var search = searchParams.get("Employee_id");
  const employeeId = Number(search ?? 0);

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
        <Ems_employee_master_form_section
          employeeId={employeeId}
          userPermission={userPermission}
        ></Ems_employee_master_form_section>
      </React.Fragment>
    </PermissionStateHandler>
  );
};
export default Page;
