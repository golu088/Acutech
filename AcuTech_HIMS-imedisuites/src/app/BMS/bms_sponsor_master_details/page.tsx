"use client";
import BMS_sponsor_master_section from "@acutech_modules/BMS/bms_sponsor_master_details/bms_sponsor_master_section";
import { useSearchParams } from "next/navigation";
import React from "react";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";

const BMS_sponsor_master_form = () => {
  const SearchParams = useSearchParams();

  var search = SearchParams.get("sponsor_id");
  const sponsor_id = Number(search ?? 0);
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
      <BMS_sponsor_master_section
        userPermission={userPermission}
        sponsor_id={sponsor_id}
      ></BMS_sponsor_master_section>
    </PermissionStateHandler>
  );
};
const page = () => {
  return (
    <React.Suspense>
      <BMS_sponsor_master_form></BMS_sponsor_master_form>
    </React.Suspense>
  );
};

export default page;
