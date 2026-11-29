"use client";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";
import Hcs_requisition_internal_section from "@acutech_modules/HCS/hcs_requisition_internal/hcs_requisition_internal_section";
import { useSearchParams } from "next/navigation";
import React, { Suspense } from "react";

const HCS_requisition_internal = () => {
  const searchParams = useSearchParams();
  var search = searchParams.get("requisition_header_id");
  var flag = searchParams.get("flag");
  const requisition_header_id = search;
  const vflag = flag;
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
      <Hcs_requisition_internal_section
        requisition_header_id={Number(requisition_header_id) ?? 0}
        flag={vflag ?? ""}
      ></Hcs_requisition_internal_section>
    </PermissionStateHandler>
  );
};
const page = () => {
  return (
    <React.Fragment>
      <Suspense>
        <HCS_requisition_internal></HCS_requisition_internal>
      </Suspense>
    </React.Fragment>
  );
};

export default page;
