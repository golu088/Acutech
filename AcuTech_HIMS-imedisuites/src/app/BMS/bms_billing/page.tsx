"use client";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";
import Bms_billing_section from "@acutech_modules/BMS/bms_billing/bms_billing_section";
import { useSearchParams } from "next/navigation";

const page = () => {

  const { userPermission, isAuthLoading, isPermissionError, is_view_allowed } = useCheckAuthentication();



  const searchParams = useSearchParams();

  const billType = searchParams.get("bill_type");
  const UHID = searchParams.get("ssn");
  const admision_number = searchParams.get("admision_number");
  const patient_encounter_id = searchParams.get("patient_encounter_id");
  const param_patient_id = searchParams.get("patient_id");
  const param_billing_header_id = searchParams.get("billing_header_id");
  


  return (
    <PermissionStateHandler
      isLoading={isAuthLoading}
      isError={isPermissionError}
      isViewAllowed={is_view_allowed}
    >
      <Bms_billing_section userPermission={userPermission}
        param_bill_type={billType}
        param_ssn={UHID}
        param_admission_number={admision_number}
        param_patient_encounter_id={Number(patient_encounter_id ?? 0)}
        param_patient_id={Number(param_patient_id ?? 0)}
        param_billing_header_id={Number(param_billing_header_id ?? 0)}

      />
    </PermissionStateHandler>);
};
export default page;
