import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";

const ControllerPath = `/SYM/sym_commons`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`;



export const GetCommonValueEP = async (
  flag_for: string,
  status: boolean = true,

  json_filter: string = "",
  argument_6: string = "",
  argument_1: string = ""
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetCommonValue?flag_for=${flag_for}&status=${status}&json_filter=${json_filter}&argument_6=${argument_6}&argument_1=${argument_1}`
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

export const InsertUpdateCommonEntitiesEP = async (request: {
  json_common_data: string;
  json_additional_common_data?: string;
  flag?: string;
  search_key?: string;
  status?: boolean;
  user_id?: number;
  session_id?: string;
  language_id?: number;
  location_id?: number;
  org_id?: number;
  installation_id?: number;
  json_filter?: string;
  web_page_url?: string;
}) => {
  try {
    const res = await AxiosCore.post(
      `${fullPathv1}/InsertUpdateCommonEntities`,
      request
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

