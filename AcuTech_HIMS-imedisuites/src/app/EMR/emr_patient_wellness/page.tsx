"use client";

import Emr_patient_wellness_record_section from "@acutech_modules/EMR/emr_patient_wellness_record/emr_patient_wellness_record_section";
import { Suspense } from "react";
import * as React from "react";
import { useSearchParams } from "next/navigation";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";

const Emr_patient_wellness_record = () => {
  const searchParams = useSearchParams();
  const {
    userPermission,
    isAuthLoading,
    isPermissionError,
    is_view_allowed,
  } = useCheckAuthentication();

  const bill_type = searchParams?.get("bill_type") ?? null;
  const ref_number = searchParams?.get("ref_number") ?? null;
  const patient_encounter_id = searchParams?.get("patient_encounter_id") ?? null;
  const booking_id = searchParams?.get("booking_id") ?? null;
  return (
    <PermissionStateHandler
      isLoading={isAuthLoading}
      isError={isPermissionError}
      isViewAllowed={is_view_allowed}
    >
      <Emr_patient_wellness_record_section
        userPermission={userPermission}
        bill_type={bill_type as "IPD" | "OPD" | undefined}
        ref_number={ref_number || undefined}
        booking_id={Number(booking_id)}
        patient_encounter_id={Number(patient_encounter_id)}
      />

    </PermissionStateHandler>
  );
};
const page = () => {
  return (
    <React.Fragment>
      <Suspense>
        <Emr_patient_wellness_record></Emr_patient_wellness_record>
      </Suspense>
    </React.Fragment>
  );
};
export default page;
