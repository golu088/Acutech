import { AxiosCore, vFormsAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import { IJsonObjEncounterBilledTo } from "./Iemr_encounter_billed_toWEB";
const ControllerPath = `/EMR/emr_encounter_billed_to`;
const fullPathv1 = `${vFormsAPIPath}/v1${ControllerPath}`
export const InsertUpdateEncounterBilledToEP = async (jsonObj: IJsonObjEncounterBilledTo) => {
    try {
        const res = await AxiosCore.post(`${fullPathv1}/InsertUpdateEncounterBilledTo`, jsonObj);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};

export const GetEncounterBilledToDetailsEP = async (
    patient_encounter_id: number | null | string,
    flag: string,
    status: boolean,
    org_id: number,
    installation_id: number,
    json_filter: string
) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetEncounterBilledToDetails?patient_encounter_id=${patient_encounter_id}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}`
        );

        return res.data;
    } catch (error) {
        return { error: error, action: "error", title: "Something went wrong." };
    }
};
