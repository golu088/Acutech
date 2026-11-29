"use client";
import Dms_components_master_section from "@acutech_modules/DMS/dms_component_master/dms_components_master_section";
import { useSearchParams } from "next/navigation";
import * as React from "react";
import { Suspense } from "react";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";

const DMS_component_master = () => {
  const searchParams = useSearchParams();
  const flag: string | null = searchParams.get("flag");
  let test_component_id: number | string | null = searchParams.get(
    "test_component_id",
  );
  let culture_test_header_id: number | string | null = searchParams.get(
    "header_id",
  );

  if (
    (test_component_id && Number(test_component_id) > 0) ||
    (culture_test_header_id && Number(culture_test_header_id) > 0)
  ) {
    test_component_id = Number(test_component_id);
    culture_test_header_id = Number(culture_test_header_id);
  } else {
    test_component_id = 0;
    culture_test_header_id = 0;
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
      <Dms_components_master_section
        test_component_id={test_component_id}
        userPermission={userPermission}
        flag={flag}
        // culture_test_header_id={culture_test_header_id}
      ></Dms_components_master_section>
    </PermissionStateHandler>
  );
};

const page = () => {
  return (
    <React.Fragment>
      <Suspense>
        <DMS_component_master></DMS_component_master>
      </Suspense>
    </React.Fragment>
  );
};
export default page;
