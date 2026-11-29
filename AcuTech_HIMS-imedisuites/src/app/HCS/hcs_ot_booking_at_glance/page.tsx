"use client";
import * as React from "react";
import Hcs_ot_booking_at_glance_section from "@acutech_modules/HCS/hcs_ot_booking_at_glance/hcs_ot_booking_at_glance_section";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
const page = () => {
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
        <Hcs_ot_booking_at_glance_section></Hcs_ot_booking_at_glance_section>
      </React.Fragment>
    </PermissionStateHandler>
  );
};
export default page;
