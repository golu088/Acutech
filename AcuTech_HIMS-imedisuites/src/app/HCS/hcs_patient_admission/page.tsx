"use client";
import HCS_patient_admission_form_section from "@acutech_modules/HCS/hcs_patient_admission_form/hcs_patient_admission_form_section";
import { useSearchParams } from "next/navigation";
import * as React from "react";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";

const HCS_patient_admission_form = () => {
  const {
    userPermission,
    isAuthLoading,
    isPermissionError,
    is_view_allowed,
  } = useCheckAuthentication();

  const SearchParams = useSearchParams();

  var search = SearchParams.get("patient_encounter_id");
  const patient_encounter_id = Number(search ?? 0);

  return (
    <PermissionStateHandler
      isLoading={isAuthLoading}
      isError={isPermissionError}
      isViewAllowed={is_view_allowed}
    >
      <HCS_patient_admission_form_section
        userPermission={userPermission}
        patient_encounter_id={patient_encounter_id}
      ></HCS_patient_admission_form_section>
    </PermissionStateHandler>
  );
};
const page = () => {
  return (
    <React.Fragment>
      <React.Suspense>
        <HCS_patient_admission_form></HCS_patient_admission_form>
      </React.Suspense>
    </React.Fragment>
  );
};

export default page;
