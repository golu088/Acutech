import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";

const ControllerPath = `/SYM/sym_abdm`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`;

export const GetAbdmDefinitionEP = async (
  flag: string,
  search_string: string,
  status: boolean
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetAbdmDefinition?flag=${flag}&search_string=${search_string}&
      status=${status}`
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
export const InsertUpdateAbdmDefinitionEP = async (request: any) => {
  try {
    const res = await AxiosCore.post(
      `${fullPathv1}/InsertUpdateAbdmDefinition`,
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


export const AbdmLinkAllEP = async (request: any) => {
  try {
    const res = await AxiosCore.post(
      `${fullPathv1}/AbdmLinkAll`,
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
