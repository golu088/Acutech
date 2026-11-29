"use client";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";
import Emr_patient_research_entry_section from "@acutech_modules/EMR/emr_patient_research_entry/emr_patient_research_entry_section";
import React from "react";

const Page = () => {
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
      <Emr_patient_research_entry_section
        userPermission={userPermission}
      ></Emr_patient_research_entry_section>
    </PermissionStateHandler>
  );
};

export default Page;
