"use client";
import Ems_emp_prov_mont_attendance_section from "@acutech_modules/EMS/ems_employee_provisional_monthly_attendance/ems_emp_prov_mont_attendance_section";
import React from "react";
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
      <Ems_emp_prov_mont_attendance_section></Ems_emp_prov_mont_attendance_section>
    </PermissionStateHandler>
  );
};
export default Page;
