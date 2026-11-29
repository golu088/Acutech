"use client";
import Sym_abdm_consent_report_sec from "@acutech_modules/SYM/sym_abdm_consent_report/sym_abdm_consent_report_sec";
import * as React from "react";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";
const PageContent = () => {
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
      <Sym_abdm_consent_report_sec />
    </PermissionStateHandler>
  );
};
const Page = () => {
  return (
    <React.Suspense>
      <PageContent />
    </React.Suspense>
  );
};
export default Page;
