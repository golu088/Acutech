"use client";
import Sym_user_master_section from "@acutech_modules/SYM/sym_user_master/sym_user_master_section";
import { useSearchParams } from "next/navigation";
import React from "react";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";

const Sym_user_master = () => {
  const {
    userPermission,
    isAuthLoading,
    isPermissionError,
    is_view_allowed,
  } = useCheckAuthentication();
  const SearchParams = useSearchParams();
  var search = SearchParams.get("user_id");
  const user_id = Number(search ?? 0);
  return (
    <PermissionStateHandler
      isLoading={isAuthLoading}
      isError={isPermissionError}
      isViewAllowed={is_view_allowed}
    >
      {" "}
      <Sym_user_master_section
        userPermission={userPermission}
        user_id={user_id}
      ></Sym_user_master_section>
    </PermissionStateHandler>
  );
};
const page = () => {
  return (
    <React.Fragment>
      <React.Suspense>
        <Sym_user_master></Sym_user_master>
      </React.Suspense>
    </React.Fragment>
  );
};

export default page;
