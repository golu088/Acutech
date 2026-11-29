import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";

const ControllerPath = `/DMS/dms_culture_isolate_organism`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`;

export const GetCultureIsolateOrganismEP = async (
  strain_id: number,
  status: boolean
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetCultureIsolateOrganism?strain_id=${strain_id}&status=${status}`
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
