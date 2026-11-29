import { AxiosCore, vGlobalAPIPath, vMasterAPIPath } from "../../../Base/baseEndPoints";


const ControllerPath = `/HCS/hcs_diseases`;
const fullPathv1 = `${vMasterAPIPath}/v1${ControllerPath}`

export const InsertUpdateDiseaseEP = async (jsonObj: {
  json_disease: string;
  disease_id: string | number | null;
  status: boolean;
  user_id: number;
  session_id: string;
  language_id: number;
  location_id: number;
  installation_id: number;
  org_id: number;
  json_filter: string;
}) => {

  try {
    const res = await AxiosCore.post(`${fullPathv1}/InsertUpdateDisease`, jsonObj);
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data }
    }

  } catch (error) {
    return error;
  }
};

export const GetDiseaseListEP = async (search_string: string = '', status: boolean, org_id: number, installation_id: number) => {

  try {
    const res = await AxiosCore.get(`${fullPathv1}/GetDiseaseList?search_string=${search_string}&status=${status}&&org_id=${org_id}&installation_id=${installation_id}`);
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data }
    }
  } catch (error) {
    return error;
  }
};
export const GetDiseaseDetailEP = async (disease_id: string | number | null, status: boolean) => {

  try {
    const res = await AxiosCore.get(`${fullPathv1}/GetDiseaseDetail?disease_id=${disease_id}&status=${status}`);
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data }
    }

  } catch (error) {
    return error;
  }
};
