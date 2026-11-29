"use client";
import Fds_patient_admitted_details_segment1 from "@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1";
import * as React from "react";
interface IProps {
  patientIds: {
    patient_id: number;
    encounter_id: number;
  };
}
const Dms_test_result_IPD_templete_seg = (props: IProps) => {
  const ipdref = React.useRef(null);
  return (
    <Fds_patient_admitted_details_segment1
      patient_id={Number(props?.patientIds?.patient_id)}
      patient_encounter_id={Number(props?.patientIds?.encounter_id)}
      isAddressSectionVisible={false}
      ref={ipdref}
    ></Fds_patient_admitted_details_segment1>
    // <Fds_patient_registration_details_segment2
    //   patient_id={2101}
    // ></Fds_patient_registration_details_segment2>
  );
};
export default React.memo(Dms_test_result_IPD_templete_seg);
Dms_test_result_IPD_templete_seg.displayName =
  "Dms_test_result_IPD_templete_seg";
