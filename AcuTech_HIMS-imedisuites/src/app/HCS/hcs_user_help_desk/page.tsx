"use client";
import Hcs_user_help_desk_section from "@acutech_modules/HCS/hcs_user_help_desk/hcs_user_help_desk_section";
import React from "react";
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
      <Hcs_user_help_desk_section
        userPermission={userPermission}
      ></Hcs_user_help_desk_section>
    </PermissionStateHandler>
  );
};
const page = () => {
  return (
    <React.Suspense>
      <PageContent />
    </React.Suspense>
  );
};

export default page;
