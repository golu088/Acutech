"use client";
import Bms_item_price_list_section from "@acutech_modules/BMS/bms_item_price_list/bms_item_price_list_section";
import { Suspense } from "react";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";

const BMS_item_price_list = () => {
  const {
    userPermission,
    isAuthLoading,
    isPermissionError,
    is_view_allowed,
  } = useCheckAuthentication();
  return (

      <Bms_item_price_list_section></Bms_item_price_list_section>
  );
};
const page = () => {
  return (
    <Suspense>
      <BMS_item_price_list></BMS_item_price_list>
    </Suspense>
  );
};
export default page;
