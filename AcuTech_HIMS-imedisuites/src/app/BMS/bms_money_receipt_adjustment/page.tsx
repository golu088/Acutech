"use client";
import React from "react";
import { useSearchParams } from "next/navigation";
import Bms_money_receipt_adjustment_section from "@acutech_modules/BMS/bms_money_receipt_adjustment/bms_money_receipt_adjustment_section";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";

const Bms_money_receipt_adjustment = () => {
  const SearchParams = useSearchParams();
  // var supplierId = SearchParams.get('supplier_id');
  // const supplier_id = Number(supplierId ?? 0)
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
      <Bms_money_receipt_adjustment_section></Bms_money_receipt_adjustment_section>
    </PermissionStateHandler>
  );
};

const page = () => {
  return (
    <React.Fragment>
      <React.Suspense>
        <Bms_money_receipt_adjustment></Bms_money_receipt_adjustment>
      </React.Suspense>
    </React.Fragment>
  );
};
export default page;
