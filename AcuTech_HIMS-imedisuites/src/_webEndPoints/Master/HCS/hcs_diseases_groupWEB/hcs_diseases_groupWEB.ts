import { AxiosCore, vGlobalAPIPath, vMasterAPIPath } from "../../../Base/baseEndPoints";


const ControllerPath = `/HCS/hcs_diseases_group`;
const fullPathv1 = `${vMasterAPIPath}/v1${ControllerPath}`

export const InsertUpdateDiseaseGroupEP = async (jsonObj: {
  json_disease_group: string;
  disease_group_id: number | undefined;
  status: boolean | undefined;
  user_id: number;
  session_id: string;
  language_id: number;
  location_id: number;
  installation_id: number;
  org_id: number;
  json_filter: string;
}) => {

  try {
    const res = await AxiosCore.post(`${fullPathv1}/InsertUpdateDiseaseGroup`, jsonObj);
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data }
    }

    //  return await ResponseDataAsync(enumHttpData.OK, res.data);

  } catch (error) {
    //  alert(error);
    // return await ResponseDataAsync(error.response?.status, {}, error.response.data);
    return error;
  }
};
