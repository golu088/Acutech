"use client";
import * as React from "react";
import Sym_abdm_data_transfer_section from "@acutech_modules/SYM/sym_abdm_data_transfer/sym_abdm_data_transfer_section";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";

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
      <Sym_abdm_data_transfer_section userPermission={userPermission} />
    </PermissionStateHandler>
  );
};

export default Page;
