import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";

const ControllerPath = `/HCS/hcs_helpdesk`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`;


export const GetUserHelpDesk1EP = async (
  from_date: string,
  to_date: string,
  sponsor_id:number,
  page_size:number,
  nursing_station_id:number,
  search_key: string,
  flag: string,
  status: boolean,
  installation_id: number,
  org_id: number,
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetUserHelpDesk1?from_date=${from_date}&to_date=${to_date}&search_key=${search_key ??
        ""}&flag=${flag}&status=${status}&installation_id=${installation_id}&sponsor_id=${sponsor_id}&page_size=${page_size}&nursing_station_id=${nursing_station_id}&org_id=${org_id}`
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

export const GetUserOPDHelpDeskEP = async (
  employee_ids: string|number,
  room_display_group_ids: string,
  room_ids: string,
  status_ids: string,
  from_date: string,
  to_date: string,
  search_key: string,
  slot_times:string,
  booking_source:string,
  flag: string,
  status: boolean,
  org_id: number,
  installation_id: number
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetUserOPDHelpDesk?employee_ids=${employee_ids}&room_display_group_ids=${room_display_group_ids}&room_ids=${room_ids}&status_ids=${status_ids}&from_date=${from_date}&to_date=${to_date}&search_key=${search_key}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&slot_times=${slot_times}&booking_source=${booking_source}`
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
