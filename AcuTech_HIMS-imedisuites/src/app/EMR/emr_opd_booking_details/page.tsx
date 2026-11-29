"use client";
import * as React from "react";
import Emr_opd_booking_section from "@acutech_modules/EMR/emr_opd_booking_details/emr_opd_booking_section";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";
const PageConsent = () => {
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
      <Emr_opd_booking_section
        userPermission={userPermission}
      ></Emr_opd_booking_section>
    </PermissionStateHandler>
  );
};

const page = () => {
  return (
    <React.Suspense>
      <PageConsent />
    </React.Suspense>
  );
};

export default page;
