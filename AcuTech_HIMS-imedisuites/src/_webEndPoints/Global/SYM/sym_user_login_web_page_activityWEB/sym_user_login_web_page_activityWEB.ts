//import { IUserActivityJson } from "../../../../_components/_Layouts/CommonSubheaderButton1";
import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";
import { IUserActivityJson } from "./Isym_user_login_web_page_activityWEB";

const ControllerPath: string = `/SYM/sym_user_login_web_page_activities`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`;

export const InsertUserActivityEP = async (
  json_user_activity: IUserActivityJson
) => {
  try {
    const res = await AxiosCore.post(
      `${fullPathv1}/InsertUserActivity`,
      json_user_activity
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

// Added by Sakshi on 7-may-25
export const GetAllUsersEP = async (
  user_id: number,
  status: boolean = true,
  installation_id: number,
  org_id: number,
  json_filter: string
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetAllUsers?user_id=${user_id}&status=${status}&installation_id=${installation_id}&org_id=${org_id}&json_filter=${json_filter}`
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
