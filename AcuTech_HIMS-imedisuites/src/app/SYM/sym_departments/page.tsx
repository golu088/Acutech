"use client";
import Sym_deparments_section from "@acutech_modules/SYM/sym_departments/sym_deparments_section";
import { useSearchParams } from "next/navigation";
import React from "react";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";

const Sym_departments = () => {
  const SearchParams = useSearchParams();
  var search = SearchParams.get("department_id");
  const department_id = Number(search ?? 0);
  const { userPermission, isAuthLoading, isPermissionError, is_view_allowed } =
    useCheckAuthentication();
  return (
    <PermissionStateHandler
      isLoading={isAuthLoading}
      isError={isPermissionError}
      isViewAllowed={is_view_allowed}
    >
      <Sym_deparments_section
        userPermission={userPermission}
        department_id={department_id}
      ></Sym_deparments_section>
    </PermissionStateHandler>
  );
};
const page = () => {
  return (
    <React.Fragment>
      <React.Suspense>
        <Sym_departments></Sym_departments>
      </React.Suspense>
    </React.Fragment>
  );
};

export default page;
