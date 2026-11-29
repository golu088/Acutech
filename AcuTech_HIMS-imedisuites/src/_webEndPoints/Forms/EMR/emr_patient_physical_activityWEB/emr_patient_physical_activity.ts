
import {
    AxiosCore,
    vFormsAPIPath,
} from "../../../Base/baseEndPoints";
import { IJsonObjWellness } from "./Iemr_patient_physical_activity";

const ControllerPath: string = `/EMR/emr_patient_physical_activity`;

const fullPathv1 = `${vFormsAPIPath}/v1${ControllerPath}`;

// Added By Sakshi On 10 jan 2026
export const GetPatientWellnessDetailsEP = async (
    flag?: string,
    Bill_type?: string,
    Admission_number?: string,
    Booking_number?: string,
    Token_number?: string,
    status?: boolean,
    org_id: number = 5,
    installation_id: number = 1,
    json_filter?: string | null
) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetPatientWellnessDetails?flag=${flag}&Bill_type=${Bill_type}&Admission_number=${Admission_number}&Booking_number=${Booking_number}&Token_number=${Token_number}&status=${status ?? true}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}`
        );
        return res.data;
    } catch (error) {
        return error;
    }
};

export const InsertUpdatePatientWellnessEP = async (jsonObj: IJsonObjWellness) => {
    try {

        const res = await AxiosCore.post(`${fullPathv1}/InsertUpdatePatientWellness`, jsonObj);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        };

    } catch (error) {

        return error;
    }
};
