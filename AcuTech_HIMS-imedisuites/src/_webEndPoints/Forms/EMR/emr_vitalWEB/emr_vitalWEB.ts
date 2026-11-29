import {
  IDataResponseGeneric,
  ResponseDataGenericAsync,
} from "@acutech_WEP/IGlobal/ICommon_WEP";
import {
  AxiosCore,
  vFormsAPIPath,
  vGlobalAPIPath,
} from "../../../Base/baseEndPoints";

const ControllerPath: string = `/EMR/emr_vital`;

const fullPathv1 = `${vFormsAPIPath}/v1${ControllerPath}`;

// Added By Pradum On 20 Jun 2024
export const GetVitalSetupWithResult_EP = async (
  form_name?: string,
  doctor_id?: number,
  department_id?: number,
  patient_id?: number,
  patient_encounter_id: number = 0,
  vital_date?: Date,
  booking_id: number = 0,
  prescription_detail_id: number = 0,
  status?: boolean,
  org_id: number = 0,
  installation_id: number = 0,
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetVitalSetupWithResult?form_name=${form_name}&org_id=${org_id}&installation_id=${installation_id}&booking_id=${booking_id}&prescription_detail_id=${prescription_detail_id}&doctor_id=${doctor_id}&department_id=${department_id}&patient_encounter_id=${patient_encounter_id}&patient_id=${patient_id}&vital_date=${vital_date ?? ""}&status=${status ?? true}`
    );
    return res.data;
  } catch (error) {
    return error;
  }
};
