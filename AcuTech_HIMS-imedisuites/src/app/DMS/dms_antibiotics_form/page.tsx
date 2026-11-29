"use client";
import Dms_antibiotics_form_section from "@acutech_modules/DMS/dms_antibiotics_form/dms_antibiotics_form_section";
import { Box } from "@mui/joy";
import { useSearchParams } from "next/navigation";
import * as React from "react";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";

const DMS_AntibioticForm = () => {
  const searchParams = useSearchParams();
  let anti_medicine_list_id: number | string | null = searchParams.get(
    "anti_medicine_list_id",
  );
  if (anti_medicine_list_id) {
    anti_medicine_list_id = Number(anti_medicine_list_id);
  } else {
    anti_medicine_list_id = null;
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
      <Dms_antibiotics_form_section
        userPermission={userPermission}
        anti_medicine_list_id={anti_medicine_list_id}
      ></Dms_antibiotics_form_section>
    </PermissionStateHandler>
  );
};

export default function dms_antibiotic_form() {
  return (
    // <Box

    //   margin={'0 auto'}
    // >

    <React.Suspense>
      <DMS_AntibioticForm></DMS_AntibioticForm>
    </React.Suspense>

    // </Box>
  );
}
