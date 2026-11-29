import { error } from "console";
import {
  IDataResponseGeneric,
  ResponseDataAsync,
  ResponseDataGenericAsync,
} from "@acutech_WEP/IGlobal/ICommon_WEP";
import {
  AxiosCore,
  vFormsAPIPath,
  vGlobalAPIPath,
} from "../../../Base/baseEndPoints";
import { enumHttpData } from "@acutech_utils/appConstants";
import { IDiseaseItem } from "@acutech_modules/EMR/Emr_diseaseEntryBox";
import { IHabitDetails } from "@acutech_modules/EMR/Emr_PersonalHistoryBox";
import { IFinalVitalResult } from "@acutech_modules/EMR/common/vital/IVital";
import { pid } from "process";

const ControllerPath: string = `/EMR/emr_prescription`;

const fullPathv1 = `${vFormsAPIPath}/v1${ControllerPath}`;

// Added By Pradum On 14 Feb 2024
export const GetPrescriptionDetail_EP = async (
  booking_id: number,
  doctor_id: number,
  location_id: number,
  status: boolean = true,
  prescription_detail_id: number,
  patient_encounter_id: number,
  casualty_id: number
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetPrescriptionDetail?booking_id=${booking_id}&&location_id=${location_id}&doctor_id=${doctor_id}&status=${status}&prescription_detail_id=${prescription_detail_id}&patient_encounter_id=${patient_encounter_id}&casualty_id=${casualty_id}`
    );
    return res.data;
  } catch (error) {
    return error;
  }
};

// Added By Pradum On 22 Feb 2024
export const SaveUpdateEPrescriptionEP = async <T>(
  booking_id?: number,
  json_vital?: JSON | string,
  json_chief_complaint?: JSON | string,
  json_patient_diagnosis?: JSON | string,
  json_patient_medical_history?: JSON | string,
  json_patient_allergy?: JSON | string,
  json_patient_investigation?: JSON | string,
  json_disease_health_measures?: JSON | string,
  json_patient_medication_adverse_effects?: JSON | string,
  json_medication?: JSON | string,
  json_prescription_detail?: JSON | string,
  json_patient_precaution?: JSON | string,
  json_patient_exercise?: JSON | string,
  json_patient_diet?: JSON | string,
  json_patient_investigation_result?: JSON | string | null,
  json_patient_physical_examination?: JSON | string,
  json_patient_ocular?: JSON | string,
  json_patient_oral_examnation?: JSON | string,
  json_patient_oral_habit?: JSON | string,
  json_patient_disease?: JSON | string,
  prescription_detail_id?: number,
  casualty_id?: number,
  patient_encounter_id?: number,
  json_service_prescribed?: JSON | string,
  json_gynecologist_history?: JSON | string,
  json_obstetric_history?: JSON | string,
  json_art_history?: JSON | string,
  json_patient_surgical_history?: JSON | string,
) => {
  try {
    let obj = {
      booking_id: Number(booking_id),
      json_vital,
      json_chief_complaint,
      json_patient_diagnosis,
      json_patient_medical_history,
      json_patient_surgical_history,
      json_patient_allergy,
      json_patient_investigation,
      json_disease_health_measures,
      json_patient_medication_adverse_effects,
      json_medication,
      json_prescription_detail,
      json_patient_precaution,
      json_patient_exercise,
      json_patient_diet,
      json_patient_investigation_result,
      json_patient_physical_examination,
      json_patient_ocular,
      json_patient_oral_examnation,
      json_patient_oral_habit,
      json_patient_disease,
      prescription_detail_id,
      casualty_id,
      patient_encounter_id,
      json_service_prescribed,
      json_gynecologist_history,
      json_obstetric_history,
      json_art_history,
      action: "",
      error: "",
      installation_id: 1,
      user_id: 1,
      status: 1,
      org_id: 5,
    };

    debugger;
    console.log("json44444_prescription_detail-", json_prescription_detail);

    const res = await AxiosCore.post<T>(
      `${fullPathv1}/SaveUpdateEPrescription`,
      obj
    );

    return await ResponseDataGenericAsync<T>(enumHttpData.OK, res.data);
  } catch (error) {
    return {
      body: {
        action: "error",
        error: "Something went wrong.",
      },
    };
  }
};

// Added By Pradum On 04 March 2024

export const GetFamilyHistoryEP = async (
  patient_id: number,
  user_id: number,
  org_id: number,
  booking_id: number,
  prescription_detail_id: number
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetFamilyHistory?patient_id=${patient_id}&user_id=${user_id}&org_id=${org_id}&booking_id=${booking_id}&prescription_detail_id=${prescription_detail_id}`
    );

    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
    // alert(error);
    return error;
  }
};

// Added By Pradum On 04 March 2024
export const GetSeletedMedicalHistoryEP = async (
  user_id: number,
  org_id: number,
  booking_id: number,
  patient_id: number,
  prescription_detail_id: number
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetSeletedMedicalHistory?user_id=${user_id}&org_id=${org_id}&booking_id=${booking_id}&patient_id=${patient_id}&prescription_detail_id=${prescription_detail_id}`
    );
    return res.data;
  } catch (error) {
    // alert(error);
    // return await error.response.data;
  }
};

// Added By Pradum On 04 March 2024
export const SaveMedicalHistoryEP = async (
  user_id: number = 0,
  org_id: number = 0,
  booking_id: number,
  patient_history_id: number,
  prescription_detail_id: number,
  json_patient_medical_history: JSON | string | object,
  json_patient_disease_history:
    | JSON
    | object
    | string
    | undefined
    | IDiseaseItem[],
  json_patient_habit_history: IHabitDetails[] | string | undefined,
  json_patient_family_history: JSON | string | object
) => {
  try {
    let obj = {
      user_id: user_id,
      org_id: org_id,
      // patient_id: patient_id,
      booking_id: Number(booking_id),
      patient_history_id: patient_history_id,
      prescription_detail_id: prescription_detail_id,
      // patient_investigation_result_id: patient_investigation_result_id,
      json_patient_medical_history: JSON.stringify(
        json_patient_medical_history
      ),
      json_patient_disease_history: JSON.stringify(
        json_patient_disease_history
      ),
      json_patient_habit_history: JSON.stringify(json_patient_habit_history),
      json_patient_family_history: JSON.stringify(json_patient_family_history),
      action: "",
      error: "",
      error_msg: "",
    };
    const res = await AxiosCore.post(`${fullPathv1}/SaveMedicalHistory`, obj);
    return res.data;
  } catch (error) {
    //  alert(error);
    return {
      action: "error",
      title: "Something went wrong. Please contact AcuTech Solutions Pvt. Ltd.",
    };
  }
};
export const InsertUpdatePatientVitalEP = async (
  user_id: number = 0,
  org_id: number = 0,
  booking_id: number,

  prescription_detail_id: number,
  json_vital: string | undefined,
  json_prescription_detail: string | undefined
) => {
  try {
    let obj = {
      user_id: user_id,
      org_id: org_id,
      booking_id: Number(booking_id),
      prescription_detail_id: prescription_detail_id,
      json_vital: json_vital,
      json_prescription_detail: json_prescription_detail,
      json_filter: "",
      session_id: "",
      action: "",
      error: "",
      error_msg: "",
    };
    const res = await AxiosCore.post(
      `${fullPathv1}/InsertUpdatePatientVital`,
      obj
    );
    return res.data;
  } catch (error) {
    //  alert(error);
    return {
      action: "error",
      title: "Something went wrong. Please contact AcuTech Solutions Pvt. Ltd.",
    };
  }
};
// Added By Pradum On 04 March 2024
export const GetDiseaseListEP = async (
  user_id: number,
  org_id: number,
  booking_id: number,
  patient_id: number,
  prescription_detail_id: number
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetDiseaseList?user_id=${user_id}&org_id=${org_id}&booking_id=${booking_id}&patient_id=${patient_id}&prescription_detail_id=${prescription_detail_id}`
    );

    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
    //return await error.response?.data;
  }
};

// Added By Pradum On 04 March 2024
export const GetHabitListByBookingIdEP = async (
  booking_id: number,
  patient_id: number,
  prescription_detail_id: number
  // user_id: number,
  // org_id: number
) => {
  try {
    //user_id=${user_id}&, org_id=${org_id}&
    const res = await AxiosCore.get(
      `${fullPathv1}/GetHabitListByBookingId?booking_id=${booking_id}&patient_id=${patient_id}&prescription_detail_id=${prescription_detail_id}`
    );

    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
    //return error.response?.data;
  }
};

// Added By Pradum On 11 Jun 2024
export const GetPrescriptionSetupEP = async (
  booking_id: number,
  doctor_id: number,
  department_id: number = 0,
  status: boolean = true,
  org_id: number = 5,
  installation_id: number = 1
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetPrescriptionSetup?booking_id=${booking_id}&doctor_id=${doctor_id}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&department_id=${department_id}`
    );
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
    //  alert(error);
    // return await ResponseDataAsync(error.response?.status, {}, error.response.data);
    return error;
  }
};

export const GetSelectedDiseaseEP = async (
  user_id: number,
  org_id: number,
  booking_id: number,
  patient_id: number,
  prescription_detail_id: number
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetSelectedDisease?user_id=${user_id}&org_id=${org_id}&booking_id=${booking_id}&patient_id=${patient_id}&prescription_detail_id=${prescription_detail_id}`
    );
    return res.data;
  } catch (error) {
    // alert(error);
    // return await error.response.data;
  }
};

export interface InsertUpdatePrescriptionRefDepEP {
  json_referred_department: string;
  status: boolean;
  user_id?: number;
  session_id?: string;
  language_id?: number;
  location_id?: number;
  installation_id: number;
  org_id: number;
  json_filter?: string;
}


export const InsertUpdatePrescriptionRefDepEP = async (
  jsonObj: InsertUpdatePrescriptionRefDepEP
) => {
  try {
    const res = await AxiosCore.post(
      `${fullPathv1}/InsertUpdatePrescriptionRefDep`,
      jsonObj
    );
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
    return error;
  }
};

export const GetPrescriptionHistoryAgainstRefEP = async (
  reference_flag:string,
  reference_id:number = 0,
  patient_id:number,
  status:boolean,
  installation_id:number,
  org_id:number,
  prescription_detail_id:number,
  flag:string
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetPrescriptionHistoryAgainstRef?reference_flag=${reference_flag}&reference_id=${reference_id}&patient_id=${patient_id}&org_id=${org_id}&status=${status}&installation_id=${installation_id}&prescription_detail_id=${prescription_detail_id}&flag=${flag}`
    );
    return res.data;
  } catch (error) {
    // alert(error);
    // return await error.response.data;
  }
};
