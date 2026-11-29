import {
    AxiosCore,
    vFormsAPIPath,
} from "../../../Base/baseEndPoints";
import { IJsonObjPatient } from "./Iemr_patient_encountersWEB";

const ControllerPath: string = `/EMR/emr_patient_encounters`;

const fullPathv1 = `${vFormsAPIPath}/v1${ControllerPath}`;



// Added By Sakshi On 07 April 2025
export const GetPatientAdmissionListsEP = async (flag: string, search_string: string, status_id: string | number, status: boolean, from_date: Date | string = '', to_date: Date | string = '', org_id: number, installation_id: number) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetPatientAdmissionLists?flag=${flag}&search_string=${search_string}&status_id=${status_id}&status=${status}&from_date=${from_date}&to_date=${to_date}&org_id=${org_id}&installation_id=${installation_id}`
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

export const GetPatientAdmissionDetailsEP = async (flag: string, patient_encounter_id: number, patient_admission_number: string, status: boolean, org_id: number, installation_id: number) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetPatientAdmissionDetails?flag=${flag}&patient_encounter_id=${patient_encounter_id}&patient_admission_number=${patient_admission_number}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`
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


export const InsertUpdatePatientEncounterEP = async (jsonObj: IJsonObjPatient) => {
    try {

        const res = await AxiosCore.post(`${fullPathv1}/InsertUpdatePatientEncounter`, jsonObj);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        };

    } catch (error) {

        return error;
    }
};






