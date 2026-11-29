import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";

const ControllerPath = `/SYM/sym_address`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`;

export const GetSplitAddressEP = async (
  full_address: string,
  flag: string,
  status: boolean
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetSplitAddress?full_address=${full_address}&flag=${flag}&status=${status}`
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
