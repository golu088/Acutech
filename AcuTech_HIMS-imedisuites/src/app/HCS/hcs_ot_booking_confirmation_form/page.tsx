"use client";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";
import Hcs_ot_booking_confirmation_form_section from "@acutech_modules/HCS/hcs_ot_booking_confirmation_form/hcs_ot_booking_confirmation_form_section";
import * as React from "react";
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
        <Hcs_ot_booking_confirmation_form_section
          userPermission={userPermission}
          request_number={""}
          ot_request_id={0}
        ></Hcs_ot_booking_confirmation_form_section>
      </React.Fragment>
    </PermissionStateHandler>
  );
};
export default page;
