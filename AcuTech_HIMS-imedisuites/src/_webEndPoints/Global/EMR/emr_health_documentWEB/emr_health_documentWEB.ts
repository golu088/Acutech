import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";
import { AxiosError } from "axios";

const ControllerPath: string = `/EMR/emr_health_document`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`;


export const GetPatientHealthDocumentsEP = async (
    bill_type: string,
    ref_id: number,
    status: boolean = true,
    org_id: number = 0,
    installation_id: number = 0
) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetPatientHealthDocuments?bill_type=${bill_type}&ref_id=${ref_id}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`
        );
        try {
            return { ...res.data, data: res.data.data };
        } catch {
            return { ...res.data };
        }
    } catch (error) {
        if (error instanceof AxiosError) throw error;
        throw error;
    }
};

export const UpdateDeleteUploadedDocumentsEP = async (
    payload: string,  
    flag: "UPDATE" | "DELETE"|"ABHA_LINK",
    language_id: number = 0,
    location_id: number = 0,
    org_id: number = 0,
    installation_id: number = 0
) => {
    try {
        const res = await AxiosCore.post(
            `${fullPathv1}/UpdateDeleteUploadedDocuments?json_documents=${payload}&flag=${flag}&language_id=${language_id}&location_id=${location_id}&org_id=${org_id}&installation_id=${installation_id}`,        );

        try {
            return { ...res.data, data: res.data.data };
        } catch {
            return { ...res.data };
        }
    } catch (error) {
        if (error instanceof AxiosError) throw error;
        throw error;
    }
};