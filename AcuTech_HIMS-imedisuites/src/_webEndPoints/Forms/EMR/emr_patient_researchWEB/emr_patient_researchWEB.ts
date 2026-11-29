import {
    AxiosCore,
    vFormsAPIPath,
} from "../../../Base/baseEndPoints";
import { IInsertUpdateResearchEP } from "./Iemr_patient_researchWEB";

const ControllerPath: string = `/EMR/emr_patient_research`;

const fullPathv1 = `${vFormsAPIPath}/v1${ControllerPath}`;

export const GetPatientSearchForResearchEP = async (
    filter_days: string,
    search_key: string,
    flag:string,
    json_filter:string = '',
    status?: boolean,
    org_id: number = 0,
    installation_id: number = 0,
) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetPatientSearchForResearch?filter_days=${filter_days}&search_key=${search_key}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&flag=${flag}&json_filter=${json_filter}`
        );
        return res.data;
    } catch (error) {
        return error;
    }
};

export const InsertUpdateResearchEP = async (request: IInsertUpdateResearchEP) => {
    try {
        const res = await AxiosCore.post(`${fullPathv1}/InsertUpdateResearch`, request);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};


export const GetPatientCountForResearchEP = async (
    filter_days: string,
    search_key: string,
    flag:string,
    json_filter:string = '',
    status?: boolean,
    org_id: number = 0,
    installation_id: number = 0,
) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetPatientCountForResearch?filter_days=${filter_days}&search_key=${search_key}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&flag=${flag}&json_filter=${json_filter}`
        );
        return res.data;
    } catch (error) {
        return error;
    }
};