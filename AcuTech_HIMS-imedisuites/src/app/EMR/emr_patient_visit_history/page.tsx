"use client";
import * as React from "react";
import { useSearchParams } from "next/navigation";
import Emr_patient_visit_history_form_section from "@acutech_modules/EMR/emr_patient_visit_history/emr_patient_visit_history_form_section";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";
const Emr_PatientVisitHistory = () => {
  const {
    userPermission,
    isAuthLoading,
    isPermissionError,
    is_view_allowed,
  } = useCheckAuthentication();
  const searchParams = useSearchParams();
  const RegistrationNo = searchParams.get("Registration_no");
  const flag = searchParams.get("flag");

  const vregNum =
    RegistrationNo && RegistrationNo ? unescape(RegistrationNo) : "";

  return (
    <PermissionStateHandler
      isLoading={isAuthLoading}
      isError={isPermissionError}
      isViewAllowed={is_view_allowed}
    >
      <Emr_patient_visit_history_form_section
        reg_number={vregNum ?? ""}
        flag={flag as string}
        userPermission={userPermission}
      ></Emr_patient_visit_history_form_section>
    </PermissionStateHandler>
  );
};

const Page = () => {
  return (
    <React.Suspense>
      <Emr_PatientVisitHistory></Emr_PatientVisitHistory>
    </React.Suspense>
  );
};
export default Page;
