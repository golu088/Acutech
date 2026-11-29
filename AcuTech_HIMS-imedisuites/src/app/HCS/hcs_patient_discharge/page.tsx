"use client";
import React from "react";
import { useSearchParams } from "next/navigation";
import Hcs_patient_discharge_section from "@acutech_modules/HCS/hcs_patient_discharge/hcs_patient_discharge_section";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";

const Hcs_patient_discharge = () => {
  const SearchParams = useSearchParams();
  const GlayoutParam = SearchParams.get("Glayout");
  const billingHeaderId = SearchParams.get("billing_header_id");
  const PatientencounterId = SearchParams.get("patient_encounter_id");
  const Type = SearchParams.get("type");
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
      <Hcs_patient_discharge_section
        layout={GlayoutParam}
        patient_encounter_id={Number(PatientencounterId)}
        billing_header_id={Number(billingHeaderId)}
        type={Type ?? ""}
        userPermission={userPermission}
      ></Hcs_patient_discharge_section>
    </PermissionStateHandler>
  );
};
const page = () => {
  return (
    <React.Fragment>
      <React.Suspense>
        <Hcs_patient_discharge></Hcs_patient_discharge>
      </React.Suspense>
    </React.Fragment>
  );
};
export default page;
