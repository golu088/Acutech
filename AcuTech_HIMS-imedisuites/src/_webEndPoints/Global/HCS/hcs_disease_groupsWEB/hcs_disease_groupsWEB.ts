import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";


const ControllerPath = `/HCS/hcs_disease_groups`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`

export const GetDiseaseGroupsEP = async (disease_group_name: string, status: boolean, org_id: number, installation_id: number) => {

  try {
    const res = await AxiosCore.get(`${fullPathv1}/GetDiseaseGroup?disease_group_name=${disease_group_name}&status=${status}&&org_id=${org_id}&installation_id=${installation_id}`);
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
