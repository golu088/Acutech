"use client";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";
import Bms_finalize_bill_sec from "@acutech_modules/BMS/bms_finalize_bill_entry_form/bms_finalize_bill_sec";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import * as React from "react";
const Bms_finalize_bill = () => {
  const SearchParams = useSearchParams();

  var billingHeaderId = SearchParams.get("billing_header_id");
  const billing_header_id = Number(billingHeaderId ?? 0);
  var patientEncounterId = SearchParams.get("patient_encounter_id");
  const patient_encounter_id = Number(patientEncounterId ?? 0);
  var admissionNumber = SearchParams.get("admission_number");
  const admission_number = admissionNumber ?? '';
  var billtype = SearchParams.get("bill_type");
  const bill_type = billtype ?? ''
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
      <Bms_finalize_bill_sec
        userPermission={userPermission}
        billing_header_id={billing_header_id}
        patient_encounter_id={patient_encounter_id}
        admission_number={admission_number}
        bill_type={bill_type}
      ></Bms_finalize_bill_sec>

    </PermissionStateHandler>
  );
};
const page = () => {
  return (
    <React.Fragment>
      <Suspense>
        <Bms_finalize_bill></Bms_finalize_bill>
      </Suspense>
    </React.Fragment>
  );
};
export default page;
