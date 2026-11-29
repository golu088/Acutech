import {
  AxiosCore,
  vFormsAPIPath,
  vGlobalAPIPath,
} from "../../../Base/baseEndPoints";
import { enumHttpData } from "@acutech_utils/appConstants";

const ControllerPath: string = `/EMR/emr_investigation`;

const fullPathv1 = `${vFormsAPIPath}/v1${ControllerPath}`;

// Added By Pradum On 05 March 2024
export interface investigationData {
  result_date: Date | null;
  result_value: string | null;
  patient_investigation_id: number;
  item_id: number;
  status: boolean;
}

// Added By Pradum On 05 March 2024
export const GetInvestigationListEP = async (
  patient_id: number,
  booking_id: number,
  org_id: number,
  prescription_detail_id: number
) => {

  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetInvestigationList?patient_id=${patient_id}&boooking_id=${booking_id}&org_id=${org_id}&flag=${null}&search_key=${null}&status=true&prescription_detail_id=${prescription_detail_id}`
    );
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
    return {
      error: error,
      action: "error",
      title: "Something went wrong.",
    };
  }
};

// Added By Pradum On 05 March 2024
export const SaveUpdateInvestigationOrgWiseEP = async (
  user_id: number = 0,
  org_id: number = 0,
  prescription_detail_id: number = 0,
  patient_investigation_result_id: number = 0,
  json_investigation: investigationData[]
) => {
  try {
    const res = await AxiosCore.post(
      `${fullPathv1}/SaveUpdateInvestigationOrgWise`,
      {
        user_id: user_id,
        org_id: org_id,
        prescription_detail_id: prescription_detail_id,
        patient_investigation_result_id: patient_investigation_result_id,
        json_investigation: JSON.stringify(json_investigation),
        action: "",
        error: "",
        error_msg: "",
      }
    );
    return res.data;
  } catch (error) {
    return { error: error, action: "error", title: "Something went wrong." };
  }
};

// Added By Pradum On 05 March 2024
export const UspSaveInvestigationEP = async (
  user_id: number = 0,
  org_id: number = 0,
  patient_id: number,
  booking_id: number,
  patient_investigation_id: number,
  patient_investigation_result_id: number = 0,
  prescription_detail_id: number = 0,
  json_patient_investigation: JSON | string | object,
  json_filter: string = ''
) => {
  try {
    let obj = {
      user_id: user_id,
      org_id: org_id,
      patient_id: patient_id,
      booking_id: Number(booking_id),
      patient_investigation_id: patient_investigation_id,
      patient_investigation_result_id: patient_investigation_result_id,
      prescription_detail_id: prescription_detail_id,
      json_patient_investigation: JSON.stringify(json_patient_investigation),
      action: "",
      error: "",
      error_msg: "",
      json_filter: json_filter ?? "",
    };
    const res = await AxiosCore.post(`${fullPathv1}/UspSaveInvestigation?json_filter=${json_filter}`, obj);
    return await res.data;
  } catch (error) {
    return {
      error: error,
      action: "error",
      title: "Something went wrong.",
    };
  }
};

// Added By Pradum On 05 March 2024
export const GetSeletedInvestigationValueEP = async (
  user_id: number,
  org_id: number,
  booking_id: number,
  prescription_detail_id: number
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetSeletedInvestigationValue?user_id=${user_id}&org_id=${org_id}&booking_id=${booking_id}&prescription_detail_id=${prescription_detail_id}`
    );

    return res.data;
  } catch (error) {
    return { error: error, action: "error", title: "Something went wrong." };
  }
};
