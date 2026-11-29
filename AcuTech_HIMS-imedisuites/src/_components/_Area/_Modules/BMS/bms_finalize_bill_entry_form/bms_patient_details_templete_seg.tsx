"use client";
import * as React from "react";
import Fds_patient_admitted_details_segment1, { IPatientTemplateRes1 } from "@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { Tooltip, Typography } from "@mui/joy";
import { SVG_Female_Icon, SVG_Male_Icon } from "../../../_Svgs/CustomSvg";
import Image from "next/image";
interface IProps { PatientEncounterId?: number, handleGetBillStatus?: (patientDetail: IPatientTemplateRes1 | null) => Promise<void> }
const Bms_patient_details_templete_seg = ({ ...props }: IProps) => {
  const [patientDetail, setPatientsDetail] = React.useState<IPatientTemplateRes1>();
  const handleGetpatientDetail = React.useCallback(async (vPatientData: IPatientTemplateRes1) => {
    await setPatientsDetail(vPatientData)
  }, []);
  React.useEffect(() => {
    if (props.PatientEncounterId === 0) {
      setPatientsDetail(undefined)
    }
  }, [props.PatientEncounterId])
  React.useEffect(() => {
    if (patientDetail !== null) {
      {
        props?.handleGetBillStatus && (
          props?.handleGetBillStatus(patientDetail ?? null)
        )
      }
    }



  }, [patientDetail])
  return (
    // <LayoutSet1 title={"Patient Details"}>
    <LayoutSet2 sx={{ height: "unset", margin: "unset" }}
      title={Number(patientDetail?.patient_id) > 0 ? patientDetail?.patient_name : "Patients Detail"}
      subtitle={
        <>
          {/* <Typography>
            {patientDetail?.admission_number && (
              <Tooltip arrow title={"Admission Number"}>
                <span>{patientDetail?.admission_number}</span>
              </Tooltip>
            )}
            {patientDetail?.admission_date && (
              <>
                {" | "}
                <Tooltip arrow title={"Admission Date"}>
                  <span>{patientDetail?.admission_date}</span>
                </Tooltip>
              </>
            )}
            {patientDetail?.billing_number && (
              <>
                {" | "}
                <Tooltip arrow title={"Billing Number"}>
                  <span>{patientDetail?.billing_number}</span>
                </Tooltip>
              </>
            )}
          </Typography> */}
          {patientDetail?.admission_number && (
            <React.Fragment>
              <Tooltip arrow title={"Admission Number"}>
                <span style={{ fontWeight: "bold" }}>{patientDetail?.admission_number}</span>
              </Tooltip>
              {" "}
              ( <Tooltip arrow title={"Admission Date"}>
                <span style={{ fontWeight: "bold" }}>{patientDetail?.admission_date}</span>
              </Tooltip>)
            </React.Fragment>
          )}

          {patientDetail?.customer_number && (
            <>
              {" | "}
              <Tooltip arrow title={"Company Name"}>
                <Typography>
                  <span style={{ fontWeight: "bold" }}>{patientDetail?.customer_name}</span>
                  {" "}
                  (<span style={{ fontWeight: "bold" }}>{patientDetail?.customer_number}</span>)
                </Typography>
              </Tooltip>

            </>
          )}

          {patientDetail?.bed_number && (
            <>
              {" | "}
              <Tooltip arrow title={"Bed Number ( Category )"}>
                <Typography>
                  <span style={{ fontWeight: "bold" }}>{patientDetail?.bed_number}</span>
                  {" "}
                  (<span style={{ fontWeight: "bold" }}>{patientDetail?.facility_name}</span>)
                </Typography>

              </Tooltip>

            </>
          )}

        </>
      }
      widgetIcon={(patientDetail?.gender?.toUpperCase() == "MALE") ? (<SVG_Male_Icon fontColor="#077263" />) : (patientDetail?.gender?.toUpperCase() == "FEMALE") ? (
        <SVG_Female_Icon fontColor="#077263" />) : (!patientDetail?.gender) ? (<Image width={20} height={20} alt="Patient" src="/images/patient_img.svg" />) : (<Image width={20} height={20} alt="Patient" src="/images/patient_img.svg" />)}
    >
      <Fds_patient_admitted_details_segment1
        patient_id={0}
        patient_encounter_id={props.PatientEncounterId ?? 0}
        handleGetpatientDetail={handleGetpatientDetail}
      ></Fds_patient_admitted_details_segment1>
    </LayoutSet2>
  );
};
export default React.memo(Bms_patient_details_templete_seg);
Bms_patient_details_templete_seg.displayName =
  "Bms_patient_details_templete_seg";
