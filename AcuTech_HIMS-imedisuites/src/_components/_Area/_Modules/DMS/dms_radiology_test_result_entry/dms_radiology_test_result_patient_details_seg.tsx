"use client";
import * as React from "react";
import { Tooltip, Typography } from "@mui/joy";
import Image from "next/image";
import {
  SVG_Equipment_Icon,
  SVG_Female_Icon,
  SVG_Male_Icon,
} from "../../../_Svgs/CustomSvg";
import Fds_patient_admitted_details_segment1, {
  IPatientTemplateRes1,
} from "@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1";
import Fds_patient_registration_details_segment2 from "@acutech_modules/FDS/fds_templates/fds_patient_registration_details_segment2";
import Dms_casuality_detail_template from "../dms_templates/dms_casuality_detail_template";
import Dms_equipment_detail_template from "../dms_templates/dms_req_equipment_detail_template";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { INavigatorItem } from "./Idms_radiology_test_result_entry_section";
import { IPatientAdmissionBillingDetails } from "@acutech_WEP_GLOBAL/FDS/fds_patient_detailsWEB/Ifds_patient_detailsWEB";
import { IPatientRegDetailsTem1 } from "@acutech_modules/FDS/fds_templates/Ifds_patient_registration_details_segment";
import Dms_test_result_Casulity_seg from "../dms_pathology_test_result_entry/dms_test_result_Casulity_seg";
import Dms_test_result_Equipment_seg from "../dms_pathology_test_result_entry/dms_test_result_Equipment_seg";

interface IProps {
  patientIds: {
    patient_id: number;
    encounter_id: number;
  };
  billingNo: {
    billing_num: string | number | null;
    bill_type: string | null;
    billing_header_no: string | number | null;
    billing_date: string | null;
  };
  handleGetpatientDetail?: (
    vPatientData:
      | IPatientRegDetailsTem1
      | IPatientAdmissionBillingDetails
      | IPatientTemplateRes1,
  ) => Promise<void>;
}

const Dms_radiology_test_result_patient_details_seg = (props: IProps) => {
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
      console.log("patientDetail-", vPatientData);
      props?.handleGetpatientDetail &&
        props?.handleGetpatientDetail(
          vPatientData as IPatientAdmissionBillingDetails &
            IPatientRegDetailsTem1,
        );
      setPatientsDetail(
        vPatientData as IPatientAdmissionBillingDetails &
          IPatientRegDetailsTem1,
      );
    },
    [props?.handleGetpatientDetail],
  );
  return (
    <LayoutSet2
      title={
        props.billingNo?.bill_type === "IPD" ||
        props.billingNo?.bill_type === "OPD" ||
        props.billingNo?.bill_type === "Casulity"
          ? patientDetail?.patient_name
          : props.billingNo?.bill_type === "Equipment"
            ? "Equipment Details"
            : "Patient Details"
      }
      subtitle={
        <React.Fragment>
          {props?.billingNo?.bill_type !== "" ? (
            <Typography>
              <Tooltip arrow title="Bill Date Time">
                <span>
                  {`${" "}${
                    props?.billingNo?.billing_date
                      ? props?.billingNo?.billing_date
                      : ""
                  }`}
                </span>
              </Tooltip>
              {" | "}
              <Tooltip arrow title="Bill Type">
                <span>
                  {props?.billingNo?.bill_type === "IPD"
                    ? "IPD"
                    : props?.billingNo?.bill_type === "OPD"
                      ? "OPD"
                      : props?.billingNo?.bill_type === "Casulity"
                        ? "Casulity"
                        : props?.billingNo?.bill_type === "Equipment"
                          ? "Equipment"
                          : ""}
                </span>
              </Tooltip>
              {" | "}
              <Tooltip
                arrow
                title={
                  props?.billingNo?.bill_type === "IPD"
                    ? "Temp Bill No"
                    : props?.billingNo?.bill_type === "OPD"
                      ? "OPD Bill No"
                      : props?.billingNo?.bill_type === "Casulity"
                        ? "Casualty No"
                        : props?.billingNo?.bill_type === "Equipment"
                          ? "Equipment No"
                          : ""
                }
              >
                <span>
                  {props?.billingNo?.bill_type === "IPD"
                    ? patientDetail?.admission_number
                    : props?.billingNo?.bill_type === "OPD"
                      ? props?.billingNo?.billing_num
                      : props?.billingNo?.bill_type === "Casulity"
                        ? props?.billingNo?.billing_num
                        : props?.billingNo?.bill_type === "Equipment"
                          ? props?.billingNo?.billing_num
                          : ""}
                </span>
              </Tooltip>
            </Typography>
          ) : (
            ""
          )}
        </React.Fragment>
      }
      widgetIcon={
        props?.billingNo?.bill_type === "IPD" ||
        props?.billingNo?.bill_type === "OPD" ||
        props?.billingNo?.bill_type === "Casulity" ? (
          patientDetail?.gender === "Male" ? (
            <SVG_Male_Icon fontColor="#077263" />
          ) : patientDetail?.gender === "Female" ? (
            <SVG_Female_Icon fontColor="#077263" />
          ) : (
            <Image
              width={20}
              height={20}
              alt="Patient"
              src="/images/patient_img.svg"
            />
          )
        ) : props?.billingNo?.bill_type === "Equipment" ? (
          <SVG_Equipment_Icon fontColor="#077263"></SVG_Equipment_Icon>
        ) : (
          <Image
            width={20}
            height={20}
            alt="Patient"
            src="/images/patient_img.svg"
          ></Image>
        )

        //
      }
    >
      <React.Fragment>
        {props?.billingNo?.bill_type === "IPD" && (
          <Fds_patient_admitted_details_segment1
            BillingHeaderId={Number(props?.billingNo?.billing_header_no)}
            isAddressSectionVisible={false}
            handleGetpatientDetail={handleGetpatientDetail}
          ></Fds_patient_admitted_details_segment1>
        )}
        {props?.billingNo?.bill_type === "OPD" && (
          <Fds_patient_registration_details_segment2
            BillingHeaderId={Number(props?.billingNo?.billing_header_no)}
            handleGetpatientDetail={handleGetpatientDetail}
          ></Fds_patient_registration_details_segment2>
        )}
        {props?.billingNo?.bill_type === "Casulity" && (
          <Dms_test_result_Casulity_seg />
        )}
        {props?.billingNo?.bill_type === "Equipment" && (
          <Dms_test_result_Equipment_seg />
        )}
      </React.Fragment>
    </LayoutSet2>
  );
};
export default React.memo(Dms_radiology_test_result_patient_details_seg);
Dms_radiology_test_result_patient_details_seg.displayName =
  "Dms_radiology_test_result_patient_details_seg";
