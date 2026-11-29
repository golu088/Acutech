import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";


const ControllerPath = `/EMR/emr_casualty_patient_detail`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`

export const GetPatientCasualtyTemplateEP = async (
    casualty_patient_detail_id: number,
    billing_header_id: number,
    status: boolean,
    flag: string,
    user_id: Number | null | string,
    session_id: string | null,
    location_id: number | string,
    language_id: number | string,
    installation_id: number,
    org_id: number,

) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetPatientCasualtyTemplate?casualty_patient_detail_id=${casualty_patient_detail_id}&billing_header_id=${billing_header_id}&status=${status}&flag=${flag}&user_id=${user_id}&session_id=${session_id}&language_id=${language_id}&location_id=${location_id}&org_id=${org_id}&installation_id=${installation_id}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};