import { log } from "console";
import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";
import { AxiosError } from "axios";

const ControllerPath: string = `/SYM/sym_document`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`;


export const GetIdentityAgainstDocTypesEP = async (
    type_id: number,
    doc_codes: string |null = null,
    status:boolean = true,
    org_id:number = 0,
    installation_id:number = 0
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetIdentityAgainstDocTypes?type_id=${type_id}&doc_codes=${doc_codes}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`
    );
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
    var m = 1 / 0;
    if (error instanceof AxiosError) {
      throw error;
    } else {
      throw error;
    }
  }
};
