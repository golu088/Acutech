import { AxiosCore, vGlobalAPIPath, vReportAPIPath } from "../../../Base/baseEndPoints";

const ControllerPath: string = `/SYM/sym_user_login_web_page_activities`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`;

export const GetUserVisitActivityEP = async (userId?: number, fromDate?: Date | string, toDate?: Date | string, activityType?: string | null | undefined) => {

  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetUserVisitActivity?user_id=${userId}&from_date=${fromDate}&to_date=${toDate}&activity_type=${activityType}`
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
