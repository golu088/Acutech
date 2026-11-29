"use client";
import * as React from "react";

import { useSearchParams } from "next/navigation";
import Emr_patient_immunizations_section from "@acutech_modules/EMR/emr_patient_immunizations/emr_patient_immunizations_section";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";
const Emr_immunizations = () => {
  const {
    userPermission,
    isAuthLoading,
    isPermissionError,
    is_view_allowed,
  } = useCheckAuthentication();
  const searchParams = useSearchParams();
  const patientAdmissionNo = searchParams.get("patient_immunizations_id");
  const flag = searchParams.get("flag");
  const refrenceNumber = searchParams.get("ref_number");

  const vAdmNum =
    patientAdmissionNo && patientAdmissionNo
      ? unescape(patientAdmissionNo)
      : "";

  return (
    <PermissionStateHandler
      isLoading={isAuthLoading}
      isError={isPermissionError}
      isViewAllowed={is_view_allowed}
    >
      <Emr_patient_immunizations_section
        patient_immunizations_id={0}
        userPermission={userPermission}
        flag={flag as string}
        refrenceNumber={refrenceNumber as string}
      ></Emr_patient_immunizations_section>
    </PermissionStateHandler>
  );
};

const Page = () => {
  return (
    <React.Suspense>
      <Emr_immunizations></Emr_immunizations>
    </React.Suspense>
  );
};
export default Page;
