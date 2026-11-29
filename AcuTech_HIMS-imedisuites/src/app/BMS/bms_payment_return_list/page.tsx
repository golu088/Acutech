"use client";
import Bms_payment_return_list_section from "@acutech_modules/BMS/bms_payment_return_list/bms_payment_return_list_section";
import { Suspense } from "react";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";

const Bms_payment_return_list = () => {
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
      <Bms_payment_return_list_section></Bms_payment_return_list_section>
    </PermissionStateHandler>
  );
};
const page = () => {
  return (
    <Suspense>
      <Bms_payment_return_list></Bms_payment_return_list>
    </Suspense>
  );
};
export default page;
