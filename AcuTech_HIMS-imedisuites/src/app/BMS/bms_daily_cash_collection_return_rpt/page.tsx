"use client";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";
import Bms_daily_cash_collection_return_rpt_sec from "@acutech_modules/BMS/bms_daily_cash_collection_return_rpt/bms_daily_cash_collection_return_rpt_sec";
import * as React from "react";

const Bms_daily_cash_collection_return_rpt = () => {
  const { userPermission, isAuthLoading, isPermissionError, is_view_allowed } =
    useCheckAuthentication();
  console.log("userPermission---1", userPermission);
  return (
    <PermissionStateHandler
      isLoading={isAuthLoading}
      isError={isPermissionError}
      isViewAllowed={is_view_allowed}
    >
      <Bms_daily_cash_collection_return_rpt_sec
        userPermission={userPermission}
      />
    </PermissionStateHandler>
  );
};
const page = () => {
  return (
    <React.Suspense>
      <Bms_daily_cash_collection_return_rpt />
    </React.Suspense>
  );
};
export default page;
