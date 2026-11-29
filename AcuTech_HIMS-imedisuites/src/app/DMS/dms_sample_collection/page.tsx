"use client";
import Dms_sample_collection_sec from "@acutech_modules/DMS/dms_sample_collection/dms_sample_collection_sec";
import React from "react";
// Pus_supplier_form
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";

const Dms_sample_collection = () => {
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
      <Dms_sample_collection_sec
        userPermission={userPermission}
      ></Dms_sample_collection_sec>
    </PermissionStateHandler>
  );
};
const page = () => {
  return (
    <React.Fragment>
      <React.Suspense>
        <Dms_sample_collection></Dms_sample_collection>
      </React.Suspense>
    </React.Fragment>
  );
};
export default page;
