import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";

const ControllerPath = `/SYM/sym_profiles`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`;

export const GetSystemProfileValuesEP = async (
  systemProfileCodes: string = "",
  status: boolean = false
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetSystemProfileValues?system_profile_codes=${systemProfileCodes}&status=${status}`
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

export const GetProfileValuesEP = async (
  profile_code: string = "",
  status: boolean = false,
  org_id?:number,
  installation_id?:number,
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetProfileValues?profile_code=${profile_code}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`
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
