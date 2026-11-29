"use client";
import Sym_referred_by_master_section from "@acutech_modules/SYM/sym_referred_by_master_form/sym_referred_by_master_section";
import * as React from "react";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";

const SYM_referred_by_master_form = () => {
  //   const searchParams = useSearchParams()

  //   let disease_id: number | string | null = searchParams.get('disease_id');
  //   if (disease_id) {
  //     disease_id = Number(disease_id)
  //   }
  //   else {
  //     disease_id = null
  //   }
  const { userPermission, isAuthLoading, isPermissionError, is_view_allowed } =
    useCheckAuthentication();
  return (
    <PermissionStateHandler
      isLoading={isAuthLoading}
      isError={isPermissionError}
      isViewAllowed={is_view_allowed}
    >
      <Sym_referred_by_master_section />
    </PermissionStateHandler>
  );
};

const page = () => {
  return (
    <React.Fragment>
      <React.Suspense>
        <SYM_referred_by_master_form></SYM_referred_by_master_form>
      </React.Suspense>
    </React.Fragment>
  );
};
export default page;
