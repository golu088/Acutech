"use client";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";
import Emr_display_monitor_section from "@acutech_modules/EMR/emr_display_monitor/emr_display_monitor_section";
import React from "react";

const Page = () => {
  // const {
  //   userPermission,
  //   isAuthLoading,
  //   isPermissionError,
  //   is_view_allowed,
  // } = useCheckAuthentication();
  return (
    // <PermissionStateHandler
    //   isLoading={isAuthLoading}
    //   isError={isPermissionError}
    //   isViewAllowed={is_view_allowed}
    // >
    <Emr_display_monitor_section
      userPermission={null}
    ></Emr_display_monitor_section>
    // </PermissionStateHandler>
  );
};

export default Page;