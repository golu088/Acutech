"use client";
import Bms_payment_return_section from "@acutech_modules/BMS/bms_payment_return/bms_payment_return_section";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";

const Bms_payment_return = () => {
  const {
    userPermission,
    isAuthLoading,
    isPermissionError,
    is_view_allowed,
  } = useCheckAuthentication();
  const SearchParams = useSearchParams();
  var payment_id = SearchParams.get("payment_id");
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
      <Bms_payment_return_section
        payment_id={Number(payment_id)}
        pay_for={pay_for ?? ""}
        billing_header_id={Number(billing_header_id)}
        userPermission={userPermission}
        billing_no={billing_no ?? ''}
        admission_no={admission_no ?? ''}
      ></Bms_payment_return_section>
    </PermissionStateHandler>
  );
};
const page = () => {
  return (
    <>
      <Suspense>
        <Bms_payment_return></Bms_payment_return>
      </Suspense>
    </>
  );
};
export default page;
