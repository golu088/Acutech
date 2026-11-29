
import { AxiosCore, vReportAPIPath } from "../../../Base/baseEndPoints";


const ControllerPath = `/BMS/bms_cancellation`;
const fullPathv1 = `${vReportAPIPath}/v1${ControllerPath}`;



export const GetAllCancellationsEP = async (
    fromDate?: Date | null | string,
    toDate?: Date | null | string,
    User_ids?: string | null,
    search_key?: string,
    flag?: string,
    json_filter?: string,
    status?: boolean,
    org_id?: number,
    installation_id?: number,
) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetAllCancellations?fromDate=${fromDate}&toDate=${toDate}&User_ids=${User_ids}
         &search_key=${search_key}&flag=${flag}
            &json_filter=${json_filter}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};