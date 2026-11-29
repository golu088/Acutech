import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";


const ControllerPath = `/EMR/emr_booking`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`

export const GetBookingStatusDateWiseEP = async (
    from_date:string,
    flag: string,
    user_id: Number,
    session_id: string | null,
    location_id: number,
    language_id: number,
    installation_id: number,
    org_id: number,
    status: boolean
) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetBookingStatusDateWise?from_date=${from_date}&flag=${flag}&status=${status}&user_id=${user_id}&session_id=${session_id}&language_id=${language_id}&location_id=${location_id}&org_id=${org_id}&installation_id=${installation_id}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};