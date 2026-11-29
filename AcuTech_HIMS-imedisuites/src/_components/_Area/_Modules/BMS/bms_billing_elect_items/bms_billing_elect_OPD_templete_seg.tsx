"use client";
import Fds_patient_registration_details_segment2 from "@acutech_modules/FDS/fds_templates/fds_patient_registration_details_segment2";
import { Grid } from "@mui/joy";
import * as React from "react";

const Bms_billing_elect_OPD_templete_seg = () => {
  const patRef = React.useRef<null>(null);
  return (
    <Fds_patient_registration_details_segment2
      patient_id={2101}
      ref={patRef}
    ></Fds_patient_registration_details_segment2>
  );
};
export default React.memo(Bms_billing_elect_OPD_templete_seg);
Bms_billing_elect_OPD_templete_seg.displayName =
  "Bms_billing_elect_OPD_templete_seg";
