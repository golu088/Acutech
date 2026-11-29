"use client";
import Fds_patient_address_list_segment from "@acutech_modules/FDS/fds_patient_address_list/fds_patient_address_list_segment";
import Fds_patient_admitted_details_segment1 from "@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1";
import Fds_patient_registration_details_segment2 from "@acutech_modules/FDS/fds_templates/fds_patient_registration_details_segment2";
import { Grid } from "@mui/joy";
import * as React from "react";
interface IProps {
  patientIds: {
    patient_id: number;
    encounter_id: number;
  };
}
const Dms_test_result_OPD_templete_seg = (props: IProps) => {
  const opdref = React.useRef(null);
  return (
    <Fds_patient_registration_details_segment2
      patient_id={Number(props?.patientIds?.patient_id)}
      ref={opdref}
    ></Fds_patient_registration_details_segment2>
  );
};
export default React.memo(Dms_test_result_OPD_templete_seg);
Dms_test_result_OPD_templete_seg.displayName =
  "Dms_test_result_OPD_templete_seg";
