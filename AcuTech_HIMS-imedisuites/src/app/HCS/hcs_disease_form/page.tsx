"use client";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";
import Hcs_disease_form_section from "@acutech_modules/HCS/hcs_disease_form/hcs_disease_form_section";
import { useSearchParams } from "next/navigation";
import * as React from "react";

const HCS_Disease_form = () => {
  const searchParams = useSearchParams();

  let disease_id: number | string | null = searchParams.get("disease_id");
  if (disease_id) {
    disease_id = Number(disease_id);
  } else {
    disease_id = null;
  }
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
      <Hcs_disease_form_section
        userPermission={userPermission}
        disease_id={disease_id}
      ></Hcs_disease_form_section>
    </PermissionStateHandler>
  );
};

const page = () => {
  return (
    <React.Fragment>
      <React.Suspense>
        <HCS_Disease_form></HCS_Disease_form>
      </React.Suspense>
    </React.Fragment>
  );
};
export default page;
