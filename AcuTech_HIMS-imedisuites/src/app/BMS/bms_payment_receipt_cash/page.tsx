"use client";
import Bms_money_receipts_section from "@acutech_modules/BMS/bms_money_receipts/bms_money_receipts_section";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";

const BMS_money_receipts = () => {
  const {
    userPermission,
    isAuthLoading,
    isPermissionError,
    is_view_allowed,
  } = useCheckAuthentication();
  const SearchParams = useSearchParams();
  var receipt_id = SearchParams.get("receipt_id");
  var pay_for = SearchParams.get("pay_for");
  var billing_header_id = SearchParams.get("billing_header_id");
  var billing_no = SearchParams.get("billing_no");
  var admission_no = SearchParams.get("admission_no");
  return (
    <PermissionStateHandler
      isLoading={isAuthLoading}
      isError={isPermissionError}
      isViewAllowed={is_view_allowed}
    >
      <Bms_money_receipts_section
        userPermission={userPermission}
        receipt_id={Number(receipt_id)}
        pay_for={pay_for ?? ""}
        billing_header_id={Number(billing_header_id)}
        billing_no={billing_no ?? ''}
        admission_no={admission_no ?? ''}
      ></Bms_money_receipts_section>
    </PermissionStateHandler>
  );
};
const page = () => {
  return (
    <Suspense>
      <BMS_money_receipts></BMS_money_receipts>
    </Suspense>
  );
};
export default page;
