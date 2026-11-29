"use client";
import Dms_components_master_list_section from "@acutech_modules/DMS/dms_component_master_list/dms_component_master_list_section";
import { Suspense } from "react";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";

const Dms_components_master_list = () => {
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
      <Dms_components_master_list_section />
    </PermissionStateHandler>
  );
};
const page = () => {
  return (
    <>
      <Suspense>
        <Dms_components_master_list></Dms_components_master_list>
      </Suspense>
    </>
  );
};
export default page;
