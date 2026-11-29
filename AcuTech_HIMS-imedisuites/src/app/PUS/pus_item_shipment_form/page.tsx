"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";
import Pus_item_shipment_form_section from "@acutech_modules/PUS/pus_item_shipment_form/pus_item_shipment_form_section";
// Pus_supplier_form
const Pus_supplier_form = () => {
  const SearchParams = useSearchParams();
  var supplierId = SearchParams.get("supplier_id");
  const supplier_id = Number(supplierId ?? 0);
  // console.log('supplier_id--', supplier_id);

  // if (supplier_id) {
  //   supplier_id = Number(supplier_id)
  // }
  // else {
  //   supplier_id = null
  // }
  const {
    userPermission,
    isAuthLoading,
    isPermissionError,
    is_view_allowed,
  } = useCheckAuthentication();
  return (
    // <PermissionStateHandler
    //   isLoading={isAuthLoading}
    //   isError={isPermissionError}
    //   isViewAllowed={is_view_allowed}
    // >
      <Pus_item_shipment_form_section
        userPermission={userPermission}
        employeeId={0}
      ></Pus_item_shipment_form_section>
    // </PermissionStateHandler>
  );
};
const page = () => {
  return (
    <React.Fragment>
      <React.Suspense>
        <Pus_supplier_form></Pus_supplier_form>
      </React.Suspense>
    </React.Fragment>
  );
};
export default page;
