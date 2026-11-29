"use client";
import Emr_patient_casualty_section from "@acutech_modules/EMR/emr_patient_casualty_form/emr_patient_casualty_section";
import * as React from "react";
import { useSearchParams } from "next/navigation";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";

const Page = () => {
  const SearchParams = useSearchParams();
  let casualty_patient_detail_id: number | string | null = SearchParams.get(
    "casualty_patient_detail_id",
  );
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
      <React.Fragment>
        <Emr_patient_casualty_section
          casualty_patient_detail_id={casualty_patient_detail_id}
          userPermission={userPermission}
        />
      </React.Fragment>
    </PermissionStateHandler>
  );
};
export default Page;
