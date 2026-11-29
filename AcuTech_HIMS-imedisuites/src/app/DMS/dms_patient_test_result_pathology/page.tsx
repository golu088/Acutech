"use client";
import Dms_pathology_test_result_entry_sec from "@acutech_modules/DMS/dms_pathology_test_result_entry/dms_pathology_test_result_entry_sec";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";
const DMS_pathology_test_result_entry = () => {
  const {
    userPermission,
    isAuthLoading,
    isPermissionError,
    is_view_allowed,
  } = useCheckAuthentication();
  const SearchParams = useSearchParams();
  let billing_number: number | string | null = SearchParams.get(
    "billing_number",
  );
  let bill_type: string | null = SearchParams.get("bill_type");
  let billing_date: string | null = SearchParams.get("billing_date");
  let billing_header_id: string | number | null = SearchParams.get(
    "billing_header_id",
  );
  let patient_test_result_id: string | number | null = SearchParams.get(
    "patient_test_result_id",
  );
  if (patient_test_result_id) {
    patient_test_result_id = patient_test_result_id;
  } else {
    patient_test_result_id = 0;
  }
  if (billing_date) {
    billing_date = billing_date;
  } else {
    billing_date = "";
  }
  if (billing_header_id) {
    billing_header_id = billing_header_id;
  } else {
    billing_header_id = 0;
  }
  if (billing_number) {
    billing_number = billing_number;
  } else {
    billing_number = "";
  }
  if (bill_type) {
    bill_type = bill_type;
  } else {
    bill_type = "";
  }
  return (
    <PermissionStateHandler
      isLoading={isAuthLoading}
      isError={isPermissionError}
      isViewAllowed={is_view_allowed}
    >
      <Dms_pathology_test_result_entry_sec
        billing_number={billing_number}
        bill_type={bill_type}
        billing_date={billing_date}
        billing_header_id={billing_header_id}
        patient_test_result_id={patient_test_result_id}
        userPermission={userPermission}
      />
    </PermissionStateHandler>
  );
};

const page = () => {
  return (
    <Suspense>
      <DMS_pathology_test_result_entry></DMS_pathology_test_result_entry>
    </Suspense>
  );
};
export default page;
