
import {
    AxiosCore,
    vFormsAPIPath,
} from "../../../Base/baseEndPoints";
import { IJsonPatientNotes } from "./Iemr_patient_notes";

const ControllerPath: string = `/EMR/emr_patient_notes`;

const fullPathv1 = `${vFormsAPIPath}/v1${ControllerPath}`;



export const InsertUpdatePatientNotesEP = async (jsonObj: IJsonPatientNotes) => {
    try {

        const res = await AxiosCore.post(`${fullPathv1}/InsertUpdatePatientNotes`, jsonObj);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        };

    } catch (error) {

        return error;
    }
};

export const GetPatientNotesListEP = async (
    patient_encounter_id?: number | null | string,
    billing_header_id?: number | null | string,
    search_string?: string,
    flag?: string,
    json_filter?: string,
    status?: boolean,
    org_id?: number,
    installation_id?: number,
) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetPatientNotesList?patient_encounter_id=${patient_encounter_id}&billing_header_id=${billing_header_id}&search_string=${search_string}&flag=${flag}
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
