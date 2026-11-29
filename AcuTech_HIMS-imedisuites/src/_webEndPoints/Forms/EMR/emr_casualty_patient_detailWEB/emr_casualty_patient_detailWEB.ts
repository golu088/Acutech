import { AxiosCore, vFormsAPIPath } from "@acutech_WEP/Base/baseEndPoints";

const ControllerPath = `/EMR/emr_casualty_patient_detail`;
const fullPathv1 = `${vFormsAPIPath}/v1${ControllerPath}`;
export const InsertUpdatePatientCasualtyEP = async (jsonObj: any) => {
  try {
    const res = await AxiosCore.post(
      `${fullPathv1}/InsertUpdatePatientCasualty`,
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

export const GetPatientCasualtyListEP = async (
  from_date: Date | string = "",
  to_date: Date | string = "",
  search_key: string,
  flag: string,
  status: boolean,
  org_id: number,
  installation_id: number
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetPatientCasualtyList?from_date=${from_date}&to_date=${to_date}&search_key=${search_key}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`
    );

    return res.data;
  } catch (error) {
    return { error: error, action: "error", title: "Something went wrong." };
  }
};

export const GetPatientCasualtyDetailsEP = async (
  casualty_patient_detail_id: number,
  search_key: string,
  flag: string,
  status: boolean
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetPatientCasualtyDetails?casualty_patient_detail_id=${casualty_patient_detail_id}&search_key=${search_key}&flag=${flag}&status=${status}`
    );

    return res.data;
  } catch (error) {
    return { error: error, action: "error", title: "Something went wrong." };
  }
};
