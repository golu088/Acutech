"use client";
import Fds_patient_admitted_details_segment1, { IPatientTemplateRes1 } from "@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1";
import * as React from "react";

interface IProps {
  HandlePatientsDetail: (vPatient: IPatientTemplateRes1) => Promise<void>
}
const Bms_billing_elect_IPD_templete_seg = (props: IProps) => {
  const patRef = React.useRef<null>(null);
  const [patientDetail, setPatientsDetail] = React.useState<IPatientTemplateRes1>();
  const handleGetpatientDetail = React.useCallback(async (vPatientData: IPatientTemplateRes1) => {
    await setPatientsDetail(vPatientData)
  }, [])
  React.useEffect(() => {
    if (patientDetail) {

      props?.HandlePatientsDetail(patientDetail)
    }
  }, [patientDetail])
  return (
    <Fds_patient_admitted_details_segment1
      patient_id={0}
      patient_encounter_id={2115}
      ref={patRef}
      handleGetpatientDetail={handleGetpatientDetail}
    ></Fds_patient_admitted_details_segment1>
  );
};
export default React.memo(Bms_billing_elect_IPD_templete_seg);
Bms_billing_elect_IPD_templete_seg.displayName =
  "Bms_billing_elect_IPD_templete_seg";
