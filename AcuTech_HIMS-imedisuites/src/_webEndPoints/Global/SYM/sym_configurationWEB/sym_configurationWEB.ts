import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";

const ControllerPath: string = `/SYM/sym_configuration`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`;

/**
 * GET /Global/api/v1/SYM/sym_configuration/GetDateTimeDiff
 * Used to verify Global service connectivity.
 */
export const GetDateTimeDiffEP = async (): Promise<unknown> => {
  const res = await AxiosCore.get(`${fullPathv1}/GetDateTimeDiff`);
  try {
    return { ...res.data, data: res.data.data };
  } catch {
    return { ...res.data };
  }
};