import { AxiosCore, vFormsAPIPath } from "../../../Base/baseEndPoints";

const ControllerPath: string = `/SYM/sym_user_types`;
const fullPathv1 = `${vFormsAPIPath}/v1${ControllerPath}`;

/**
 * GET /Form/api/v1/SYM/sym_user_types/GetUserType
 * Used to verify Form service connectivity.
 */
export const GetUserTypeEP = async (): Promise<unknown> => {
  const res = await AxiosCore.get(`${fullPathv1}/GetUserType`);
  try {
    return { ...res.data, data: res.data.data };
  } catch {
    return { ...res.data };
  }
};