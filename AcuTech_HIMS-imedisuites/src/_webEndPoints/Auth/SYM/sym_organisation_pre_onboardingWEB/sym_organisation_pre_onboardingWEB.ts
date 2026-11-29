import { AxiosCore, vAuthAPIPath } from "../../../Base/baseEndPoints";
import { IDiagnosticsResponse } from "./Isym_organisation_pre_onboardingWEB";

const ControllerPath: string = `/SYM/sym_AT_diagnostics`;
const fullPathv1 = `${vAuthAPIPath}/v1${ControllerPath}`;

/**
 * GET /Auth/api/v1/SYM/sym_AT_diagnostics/DiagnosticsDetail
 * Returns client, machine, license, and database diagnostics info.
 */
export const GetDiagnosticsDetailEP = async (): Promise<IDiagnosticsResponse> => {
  const res = await AxiosCore.get(`${fullPathv1}/DiagnosticsDetail`);
  try {
    return { ...res.data, data: res.data.data };
  } catch {
    return { ...res.data };
  }
};