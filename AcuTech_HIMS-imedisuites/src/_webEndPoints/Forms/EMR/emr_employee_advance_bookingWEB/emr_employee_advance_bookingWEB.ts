import { AxiosCore, vFormsAPIPath } from "@acutech_WEP/Base/baseEndPoints";
const ControllerPath = `/EMR/emr_employee_advance_booking`;
const fullPathv1 = `${vFormsAPIPath}/v1${ControllerPath}`;

export const InsertUpdateAdvanceBookingEP = async (jsonObj: any) => {
  try {
    const res = await AxiosCore.post(
      `${fullPathv1}/InsertUpdateAdvanceBooking`,
      jsonObj,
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

export const GetAdvanceBookingListEP = async (
  flag: string,
  from_date: string,
  to_date: string,
  search_string: string,
  status: boolean,
  user_id: number,
  session_id: string,
  language_id: number,
  org_id: number,
  installation_id: number,
  json_filter: string,
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetAdvanceBookingList?flag=${flag}&from_date=${from_date}&to_date=${to_date}&search_string=${search_string}&status=${status}&user_id=${user_id}&session_id=${session_id}&language_id=${language_id}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}`,
    );

    return res.data;
  } catch (error) {
    return { error: error, action: "error", title: "Something went wrong." };
  }
};
export const GetAdvanceBookingDetailsEP = async (
  flag: string,
  advance_booking_id: number,
  advance_booking_number: string,
  status: boolean,
  user_id: number,
  session_id: string,
  language_id: number,
  org_id: number,
  installation_id: number,
  json_filter: string,
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetAdvanceBookingDetails?flag=${flag}&advance_booking_id=${advance_booking_id}&advance_booking_number=${advance_booking_number}&status=${status}&user_id=${user_id}&session_id=${session_id}&language_id=${language_id}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}`,
    );

    return res.data;
  } catch (error) {
    return { error: error, action: "error", title: "Something went wrong." };
  }
};
