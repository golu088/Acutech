import { log } from "console";
import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";
import { AxiosError } from "axios";

const ControllerPath: string = `/SYM/sym_rules`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`;

export interface IInsertUpdateUserColumnRulesEP {
  dashboard_json: string;
  web_page_url?: string;
  status: boolean;
  user_id: number;
  session_id?: string;
  language_id?: number;
  location_id?: number;
  installation_id: number;
  org_id: number;
  json_filter?: string;
}

// Added By Pradum On 27 Jan 2024
export const GetUserFormRuleEP = async (
  form_name: string,
  json_filter: JSON | string = ""
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetUserFormRule?form_name=${form_name}&json_filter=${json_filter}&org_id=5&installation_id=1`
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

export const InsertUpdateUserColumnRulesEP = async (
  jsonObj: IInsertUpdateUserColumnRulesEP
) => {
  try {
    const res = await AxiosCore.post(
      `${fullPathv1}/InsertUpdateUserColumnRules`,
      jsonObj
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
