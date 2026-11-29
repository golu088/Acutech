import LayoutSet2 from "@acutech_LAYOUTS/LayoutSet2";
import { IPatientResult } from "@acutech_lib/PatientSearchRF";
import { IPatientTemplateRes1 } from "@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1";
import Fds_patient_registration_details_segment2 from "@acutech_modules/FDS/fds_templates/fds_patient_registration_details_segment2";
import { IPatientRegDetailsTem1 } from "@acutech_modules/FDS/fds_templates/Ifds_patient_registration_details_segment";
import { IPatientAdmissionBillingDetails } from "@acutech_WEP_GLOBAL/FDS/fds_patient_detailsWEB/Ifds_patient_detailsWEB";
import { Grid } from "@mui/joy";
import * as React from "react";
interface IProps {
  getSearchPatient: IPatientResult | null | undefined;
}
const Emr_opd_advance_booking_patient_templete_seg = (props: IProps) => {
  const [patientDetail, setPatientsDetail] = React.useState<
    (IPatientAdmissionBillingDetails & IPatientRegDetailsTem1) | null
  >();
  const handleGetpatientDetail = React.useCallback(
    async (
      vPatientData:
        | IPatientAdmissionBillingDetails
        | IPatientRegDetailsTem1
        | IPatientTemplateRes1,
    ) => {
      setPatientsDetail(
        vPatientData as IPatientAdmissionBillingDetails &
          IPatientRegDetailsTem1,
      );
    },
    [],
  );
  return (
    <LayoutSet2 title={"Patient Details"}>
      <Grid xs={12}>
        <Fds_patient_registration_details_segment2
          handleGetpatientDetail={handleGetpatientDetail}
          patient_id={props?.getSearchPatient?.patient_id}
          ssn={props?.getSearchPatient?.ssn ?? ""}
          isSpouseSectionVisible={true}
        />
      </Grid>
    </LayoutSet2>
  );
};
export default React.memo(Emr_opd_advance_booking_patient_templete_seg);
Emr_opd_advance_booking_patient_templete_seg.displayName =
  "Emr_opd_advance_booking_patient_templete_seg";
