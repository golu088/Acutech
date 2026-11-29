import { AxiosCore, vGlobalAPIPath } from "@acutech_WEP/Base/baseEndPoints";

const ControllerPath: string = `/EMR/emr_metadata`;

const fullPathv1=`${vGlobalAPIPath}/v1${ControllerPath}`;

// Added By Pradum On 02 Feb 2024
export const GetMetaDataEP = async (metadata_group_code: string,org_id:number,installation_id:number) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetMetaData?metadata_group_code=${metadata_group_code}&status=true&org_id=${org_id}&installation_id=${installation_id}`
    );
    try {
      return { ...res.data, data:res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
    return error;
  }
};