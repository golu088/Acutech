"use client";
import Bms_ipd_opd_bill_details_section from "@acutech_modules/BMS/bms_ipd_opd_bill_details/bms_ipd_opd_bill_details_section";
import * as React from "react";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";
import { useSearchParams } from "next/navigation";
const PageContent = () => {
  const SearchParams = useSearchParams();

  var search = SearchParams.get("patient_encounter_id");
  var search1 = SearchParams.get("admission_number");
  var billtype = SearchParams.get("bill_type");
  const patient_encounter_id = Number(search ?? 0);
  const admission_number = search1 ?? ''
  const bill_type = billtype ?? ''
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
      <Bms_ipd_opd_bill_details_section
        userPermission={userPermission}
        patient_encounter_id={patient_encounter_id}
        admission_number={admission_number}
        bill_type={bill_type}
      ></Bms_ipd_opd_bill_details_section>
    </PermissionStateHandler>
  );
};
const Page = () => {
  return (
    <React.Fragment>
      <PageContent />
    </React.Fragment>
  );
};
export default Page;
