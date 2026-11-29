"use client";
import Bms_item_price_list_entry_form_section from "@acutech_modules/BMS/bms_item_price_list_entry_form/bms_item_price_list_entry_form_section";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";

const BMS_item_price_list_details = () => {
  const SearchParams = useSearchParams();
  let price_list_id: number | string | null = SearchParams.get("price_list_id");
  console.log("ghg", price_list_id);

  if (price_list_id) {
    price_list_id = Number(price_list_id);
  } else {
    price_list_id = null;
  }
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
      <Bms_item_price_list_entry_form_section
        userPermission={userPermission}
        price_list_id={price_list_id}
      ></Bms_item_price_list_entry_form_section>
    </PermissionStateHandler>
  );
};
const page = () => {
  return (
    <Suspense>
      <BMS_item_price_list_details></BMS_item_price_list_details>
    </Suspense>
  );
};
export default page;
