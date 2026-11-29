
import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";
import { AxiosError } from "axios";

const ControllerPath: string = `/EMR/emr_appointment`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`;

export interface IUpdateAppointmentStatusEP{
    json_book_details: string;
    status: boolean;
    user_id?: number;
    session_id?: string;
    language_id?: number;
    location_id?: number;
    installation_id?: number;
    org_id?: number;
    json_filter?: string;
  }  

export const UpdateAppointmentStatusEP = async (
  jsonObj: IUpdateAppointmentStatusEP
) => {
  try {
    const res = await AxiosCore.post(
      `${fullPathv1}/UpdateAppointmentStatus`,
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
