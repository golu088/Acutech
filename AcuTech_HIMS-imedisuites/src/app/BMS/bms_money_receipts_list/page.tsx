"use client";
import Bms_money_receipts_list_section from "@acutech_modules/BMS/bms_money_receipts_list/bms_money_receipts_list_section";
import { Suspense } from "react";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";

const Bms_money_receipts_list = () => {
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
      {" "}
      <Bms_money_receipts_list_section></Bms_money_receipts_list_section>;
    </PermissionStateHandler>
  );
};
const page = () => {
  return (
    <Suspense>
      <Bms_money_receipts_list></Bms_money_receipts_list>
    </Suspense>
  );
};
export default page;
