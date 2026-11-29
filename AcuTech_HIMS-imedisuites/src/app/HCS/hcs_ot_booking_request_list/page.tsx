/*
 * @Author: Pradum Kumar
 * @Date: 2023-12-11 15:25:19
 * @Last Modified by: Pradum Kumar
 * @Last Modified time: 2024-04-11 15:34:10
 */
"use client";
import Hcs_ot_booking_list_section from "@acutech_modules/HCS/hcs_ot_booking_request_list/hcs_ot_booking_request_list_section";
import React from "react";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";
const PageContent = () => {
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
      <Hcs_ot_booking_list_section
        userPermission={userPermission}
      ></Hcs_ot_booking_list_section>
    </PermissionStateHandler>
  );
};
const page = () => {
  return (
    <React.Fragment>
      <PageContent></PageContent>
    </React.Fragment>
  );
};

export default page;
