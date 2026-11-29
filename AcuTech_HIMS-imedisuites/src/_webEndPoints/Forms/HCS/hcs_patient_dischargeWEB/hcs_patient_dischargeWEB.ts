import { AxiosCore, vFormsAPIPath, } from "../../../Base/baseEndPoints";
import { InsertUpdatePatientDischarge } from "./Ihcs_patient_dischargeWEB";
const ControllerPath = `/HCS/hcs_patient_discharge`;
const fullPathv1 = `${vFormsAPIPath}/v1${ControllerPath}`

export const GetPatientDischargeDetailEP = async (patient_encounter_id: Number, status: boolean, org_id?: number | null, installation_id?: number | null, json_filter?: string) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetPatientDischargeDetail?patient_encounter_id=${patient_encounter_id}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }
    } catch (error) {
        return error;
    }
};



export const InsertUpdatePatientDischargeEP = async (request: InsertUpdatePatientDischarge) => {
    try {
        const res = await AxiosCore.post(`${fullPathv1}/InsertUpdatePatientDischarge`, request);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};








