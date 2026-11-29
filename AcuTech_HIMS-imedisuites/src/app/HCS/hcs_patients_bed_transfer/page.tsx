"use client";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";
import Hcs_patients_bed_transfer_section from "@acutech_modules/HCS/hcs_patients_bed_transfer/hcs_patients_bed_transfer_section";
import React, { Suspense } from "react";

const Hcs_patients_bed_transfer = () => {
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
      <Hcs_patients_bed_transfer_section></Hcs_patients_bed_transfer_section>
    </PermissionStateHandler>
  );
};
const page = () => {
  return (
    <React.Fragment>
      <Suspense>
        <Hcs_patients_bed_transfer></Hcs_patients_bed_transfer>
      </Suspense>
    </React.Fragment>
  );
};

export default page;
