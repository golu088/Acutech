"use client";
import Bms_billing_elect_item_sec from "@acutech_modules/BMS/bms_billing_elect_items/bms_billing_elect_item_sec";
import { useSearchParams } from "next/navigation";
import * as React from "react";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";

const Bms_billing_elect_items_form = () => {
  const {
    userPermission,
    isAuthLoading,
    isPermissionError,
    is_view_allowed,
  } = useCheckAuthentication();
  const SearchParams = useSearchParams();

  var search = SearchParams.get("billing_header_id");
  var search1 = SearchParams.get("temp_nill_no");
  var search2 = SearchParams.get("Cc");
  console.log("SearchParams", SearchParams, search, SearchParams.get);
  const billing_header_id = Number(search ?? 0);
  const temp_nill_no = String(search1);
  const bill_type = String(search2);
  return (
    <PermissionStateHandler
      isLoading={isAuthLoading}
      isError={isPermissionError}
      isViewAllowed={is_view_allowed}
    >
      <Bms_billing_elect_item_sec
        userPermission={userPermission}
        billing_header_id={billing_header_id}
        temp_nill_no={temp_nill_no}
        bill_type={bill_type}
      ></Bms_billing_elect_item_sec>
    </PermissionStateHandler>
  );
};
const page = () => {
  return (
    <React.Fragment>
      <React.Suspense>
        <Bms_billing_elect_items_form></Bms_billing_elect_items_form>
      </React.Suspense>
    </React.Fragment>
  );
};

export default page;
