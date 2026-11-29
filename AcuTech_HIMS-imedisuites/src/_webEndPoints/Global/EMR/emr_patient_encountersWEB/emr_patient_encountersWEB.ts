import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";


const ControllerPath = `/EMR/emr_patient_encounters`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`

export const GetPatientEncListAgainstRegEP = async (
    last: number,
    patient_encounter_id: number,
    admission_number: string,
    status: boolean,
    user_id: Number,
    session_id: string | null,
    location_id: number,
    language_id: number,
    installation_id: number,
    org_id: number,
    json_filter: string
) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetPatientEncListAgainstReg?last=${last}&patient_encounter_id=${patient_encounter_id}&admission_number=${admission_number}&status=${status}&user_id=${user_id}&session_id=${session_id}&language_id=${language_id}&location_id=${location_id}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};