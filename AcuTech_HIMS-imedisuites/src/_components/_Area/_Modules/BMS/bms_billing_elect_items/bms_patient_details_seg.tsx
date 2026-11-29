"use client";
import * as React from "react";
import { Tooltip, Typography } from "@mui/joy";
import { IPatientDetailsTabDetails } from "./IBms_bill_elect_item_sec";
import Image from "next/image";
import Fds_patient_admitted_details_segment1, { IPatientTemplateRes1 } from "@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { SVG_Female_Icon, SVG_Male_Icon } from "../../../_Svgs/CustomSvg";
import Fds_patient_registration_details_segment2 from "@acutech_modules/FDS/fds_templates/fds_patient_registration_details_segment2";
import Dms_casuality_detail_template from "@acutech_modules/DMS/dms_templates/dms_casuality_detail_template";
import { IPatientRegDetailsTem1 } from "@acutech_modules/FDS/fds_templates/Ifds_patient_registration_details_segment";
import { ICasulityTemp } from "@acutech_WEP_GLOBAL/EMR/emr_casualty_patient_detailWEB/Iemr_casualty_patient_detailWEB";
import { GlobalDateTimeFormat, isParseDateFormatter } from "@acutech_utils/appConstants";
interface IProps {
  tab_patient_details: IPatientDetailsTabDetails;
  // Navtabvalue?: string;
  NavData?: any
  BillingHeaderId?: number
  urlId: {
    temp_bill_no: string;
    bill_type: string;
  }
}

const Bms_patient_details_seg = ({ tab_patient_details, urlId, NavData, BillingHeaderId }: IProps) => {
  const [patient, setpatient] = React.useState<IPatientTemplateRes1 | IPatientRegDetailsTem1 | ICasulityTemp>()
  const handleGetpatientDetail = React.useCallback(async (vPatient: IPatientTemplateRes1 | IPatientRegDetailsTem1 | ICasulityTemp) => {
    await setpatient(vPatient)
  }, [])
  return (
    <LayoutSet2 sx={{ height: "unset", margin: "unset" }}
      title={Number(patient?.patient_id) > 0 ? patient?.patient_name : "Patients Detail"}
      subtitle={
        <>
          {tab_patient_details?.tab_visibility && urlId?.bill_type === 'CAT130' && (
            <Typography>
              {patient?.admission_number && (
                <Tooltip arrow title={"Admission Number"}>
                  <span>{patient?.admission_number}</span>
                </Tooltip>
              )}
              {patient?.admission_date && (
                <>
                  {" | "}
                  <Tooltip arrow title={"Admission Date"}>
                    <span>{patient?.admission_date}</span>
                  </Tooltip>
                </>
              )}
              {patient?.billing_number && (
                <>
                  {" | "}
                  <Tooltip arrow title={"Billing Number"}>
                    <span>{patient?.billing_number}</span>
                  </Tooltip>
                </>
              )}
            </Typography>
          )}
          {tab_patient_details?.tab_visibility && urlId?.bill_type === 'CAT120' && (
            <Typography>
              {patient?.registration_number && (
                <Tooltip arrow title={"Registration Number"}>
                  <span>
                    {patient?.registration_number}
                  </span>
                </Tooltip>
              )}
              {patient?.registration_date_with_time && (
                <>
                  {" | "}
                  <Tooltip arrow title={"Registration Date"}>
                    <span>
                      {/* {isParseDateFormatter(patient?.registration_date_with_time as unknown as Date, GlobalDateTimeFormat())} */}
                      {patient?.registration_date_with_time}
                    </span>
                  </Tooltip>
                </>
              )}
            </Typography>
          )}
          {tab_patient_details?.tab_visibility && urlId?.bill_type === 'CAT190' && (
            <Typography>
              {patient?.casual_number && (
                <Tooltip arrow title={"Casuality Number"}>
                  <span>
                    {patient?.casual_number}
                  </span>
                </Tooltip>
              )}
              {patient?.dt_casualty_date && (
                <>
                  {" | "}
                  <Tooltip arrow title={"Casuality Date"}>
                    <span>
                      {isParseDateFormatter(patient?.dt_casualty_date as unknown as Date, GlobalDateTimeFormat())}
                      {/* {patient?.dt_casualty_date} */}
                    </span>
                  </Tooltip>
                </>
              )}
            </Typography>
          )}
        </>
      }
      widgetIcon={(patient?.gender?.toUpperCase() == "MALE") ? (<SVG_Male_Icon fontColor="#077263" />) : (patient?.gender?.toUpperCase() == "FEMALE") ? (
        <SVG_Female_Icon fontColor="#077263" />) : (!patient?.gender) ? (<Image width={20} height={20} alt="Patient" src="/images/patient_img.svg" />) : (<Image width={20} height={20} alt="Patient" src="/images/patient_img.svg" />)}
    >
      <React.Fragment>
        {tab_patient_details?.tab_visibility && urlId?.bill_type === 'CAT120' && (
          <Fds_patient_registration_details_segment2 patient_id={0}
            handleGetpatientDetail={handleGetpatientDetail}
            BillingHeaderId={BillingHeaderId}
          ></Fds_patient_registration_details_segment2>
        )}
        {tab_patient_details?.tab_visibility && urlId?.bill_type === 'CAT130' && (
          <Fds_patient_admitted_details_segment1
            patient_id={0}
            patient_encounter_id={0}
            handleGetpatientDetail={handleGetpatientDetail}
            BillingHeaderId={BillingHeaderId}
          ></Fds_patient_admitted_details_segment1>
        )}
        {tab_patient_details?.tab_visibility && urlId?.bill_type === 'CAT190' && (
          <Dms_casuality_detail_template
            billing_header_id={BillingHeaderId ?? 0}
            handleGetpatientDetail={handleGetpatientDetail}></Dms_casuality_detail_template>
        )}
      </React.Fragment>
    </LayoutSet2>
  );
};
export default React.memo(Bms_patient_details_seg);
Bms_patient_details_seg.displayName = "Bms_patient_details_seg";
