"use client";
import Bms_credit_memo_section from "@acutech_modules/BMS/bms_credit_memo/bms_credit_memo_section";
import React from "react";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";
import { useSearchParams } from "next/navigation";

const BMS_Credit_Memmo = () => {
  const SearchParams = useSearchParams();
  const {
    userPermission,
    isAuthLoading,
    isPermissionError,
    is_view_allowed,
  } = useCheckAuthentication();
  var billing_header_id = SearchParams.get("billing_header_id");
  return (
    <PermissionStateHandler
      isLoading={isAuthLoading}
      isError={isPermissionError}
      isViewAllowed={is_view_allowed}
    >
      <Bms_credit_memo_section
        userPermission={userPermission}
        billing_header_id={billing_header_id ?? null}
      ></Bms_credit_memo_section>
    </PermissionStateHandler>
  );
};
const page = () => {
  return (
    <React.Suspense>
      <BMS_Credit_Memmo></BMS_Credit_Memmo>
    </React.Suspense>
  );
};

export default page;
