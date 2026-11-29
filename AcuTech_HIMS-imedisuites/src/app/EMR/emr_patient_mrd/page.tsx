"use client";
import * as React from "react";
import Emr_patient_mrd_section from "@acutech_modules/EMR/emr_patient_mrd/emr_patient_mrd_section";
import { useSearchParams } from "next/navigation";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";
const Emr_PatientMrd = () => {
  const {
    userPermission,
    isAuthLoading,
    isPermissionError,
    is_view_allowed,
  } = useCheckAuthentication();
  const searchParams = useSearchParams();
  const patientAdmissionNo = searchParams.get("patient_admission_no");

  const flag = searchParams.get("flag");
  const patient_encounter_id = searchParams.get('patient_encounter_id') ?? null
  const patientId = searchParams.get('patient_id') ?? null;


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
      <Emr_patient_mrd_section
        admission_number={vAdmNum ?? ""}
        flag={flag as string}
        userPermission={userPermission}
        param_patient_encounter_id={
          patient_encounter_id ? Number(patient_encounter_id) : undefined
        }
        param_patient_id={
          patientId ? Number(patientId) : undefined
        }
      ></Emr_patient_mrd_section>
    </PermissionStateHandler>
  );
};

const Page = () => {
  return (
    <React.Suspense>
      <Emr_PatientMrd></Emr_PatientMrd>
    </React.Suspense>
  );
};
export default Page;
