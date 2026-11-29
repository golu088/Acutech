"use client";
import Dms_test_components_tabular_list_section from "@acutech_modules/DMS/dms_test_components_tabular_list/dms_test_components_tabular_list_section";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";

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
      <Dms_test_components_tabular_list_section></Dms_test_components_tabular_list_section>
    </PermissionStateHandler>
  );
};
export default Page;
