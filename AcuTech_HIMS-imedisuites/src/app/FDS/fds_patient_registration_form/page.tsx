/*
 * @Author: Pradum Kumar
 * @Date: 2024-04-11 15:46:10
 * @Last Modified by: Pradum Kumar
 * @Last Modified time: 2024-04-11 15:54:23
 */
"use client";
import FDS_patient_registration_form_section from "@acutech_modules/FDS/fds_patient_registration_form/fds_patient_registration_form_section";
import * as React from "react";
import { useSearchParams } from "next/navigation";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";
const Fds_patient_reg_form = () => {
  const { userPermission, isAuthLoading, isPermissionError, is_view_allowed } =
    useCheckAuthentication();

  const SearchParams = useSearchParams();
  let patient_id: number | string | null = SearchParams.get("patient_id");
  let registration_id: string | null = SearchParams.get("registration_id");
  let patient_encounter_id: number | string | null = SearchParams.get(
    "patient_encounter_id",
  );
  let type: string | null = SearchParams.get("type");
  if (patient_id) {
    patient_id = Number(patient_id);
  } else {
    patient_id = 0;
  }
  if (registration_id) {
    registration_id = registration_id ?? "";
  } else {
    registration_id = "";
  }
  if (patient_encounter_id) {
    patient_encounter_id = Number(patient_encounter_id);
  } else {
    patient_encounter_id = 0;
  }
  if (type) {
    type = type;
  } else {
    type = "";
  }
  return (
    <PermissionStateHandler
      isLoading={isAuthLoading}
      isError={isPermissionError}
      isViewAllowed={is_view_allowed}
    >
      <FDS_patient_registration_form_section
        patient_id={patient_id}
        registration_id={registration_id}
        userPermission={userPermission}
        type={type}
        patient_encounter_id={patient_encounter_id}
      ></FDS_patient_registration_form_section>
    </PermissionStateHandler>
  );
};
const page = () => {
  return (
    <React.Suspense>
      <Fds_patient_reg_form />
    </React.Suspense>
  );
};
export default page;
