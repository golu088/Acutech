"use client";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";
import Hcs_patient_sponsor_details_section from "@acutech_modules/HCS/hcs_patient_sponsor_details/hcs_patient_sponsor_details_section";
import { useSearchParams } from "next/navigation";
import * as React from "react";

const HCS_patient_sponsor_details = () => {
  const SearchParams = useSearchParams();
  var search = SearchParams.get("patient_encounter_id");
  const patient_encounter_id = Number(search ?? 0);
  var billtype = SearchParams.get("bill_type");
  const bill_type = billtype ?? '';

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
      <Hcs_patient_sponsor_details_section
        userPermission={userPermission}
        patient_encounter_id={patient_encounter_id}
        bill_type={bill_type}
      ></Hcs_patient_sponsor_details_section>
    </PermissionStateHandler>
  );
};
const page = () => {
  return (
    <React.Fragment>
      <React.Suspense>
        <HCS_patient_sponsor_details></HCS_patient_sponsor_details>
      </React.Suspense>
    </React.Fragment>
  );
};
export default page;
