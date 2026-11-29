"use client";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";
import Emr_patient_health_record_document_sec from "@acutech_modules/EMR/emr_patient_health_record_document/emr_patient_health_record_document_sec";
import { Suspense } from "react";
import * as React from "react";

const Emr_patient_health_record_document = () => {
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
      {" "}
      <Emr_patient_health_record_document_sec />
    </PermissionStateHandler>
  );
};
const page = () => {
  return (
    <React.Fragment>
      <Suspense>
        <Emr_patient_health_record_document></Emr_patient_health_record_document>
      </Suspense>
    </React.Fragment>
  );
};
export default page;
