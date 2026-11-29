"use client";
import Dms_test_components_tabular_form_section from "@acutech_modules/DMS/dms_test_components_tabular/dms_test_components_tabular_form_section";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";

const DMS_test_component = () => {
  const searchParams = useSearchParams();
  const tabularHeaderId = searchParams.get("tabular_header_id");
  const testComponentId = searchParams.get("test_component_id");

  const vTestComponentId = testComponentId ? Number(testComponentId) : null;
  const vTabularHeaderId = tabularHeaderId ? Number(tabularHeaderId) : null;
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
      <Dms_test_components_tabular_form_section
        testComponentId={vTestComponentId}
        tabularHeaderId={vTabularHeaderId}
      ></Dms_test_components_tabular_form_section>
    </PermissionStateHandler>
  );
};

const page = () => {
  return (
    <Suspense>
      <DMS_test_component></DMS_test_component>
    </Suspense>
  );
};
export default page;
