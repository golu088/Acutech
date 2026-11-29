"use client";
import Emr_intravenous_infusion_sheet_form_section from "@acutech_modules/EMR/emr_intravenous_infusion_sheet/emr_intravenous_infusion_sheet_form_section";

import * as React from "react";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";

const page = () => {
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
      <React.Suspense>
        <Emr_intravenous_infusion_sheet_form_section
          userPermission={userPermission}
        ></Emr_intravenous_infusion_sheet_form_section>
      </React.Suspense>
    </PermissionStateHandler>
  );
};
export default page;
