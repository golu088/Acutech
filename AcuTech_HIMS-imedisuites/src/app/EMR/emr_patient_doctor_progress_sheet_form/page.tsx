"use client";
import Emr_patient_doctor_progress_sheet_form_section from "@acutech_modules/EMR/emr_patient_doctor_progress_sheet_form/emr_patient_doctor_progress_sheet_form_section";

import * as React from "react";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";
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
      <React.Suspense>
        <Emr_patient_doctor_progress_sheet_form_section></Emr_patient_doctor_progress_sheet_form_section>
      </React.Suspense>
    </PermissionStateHandler>
  );
};
export default page;
