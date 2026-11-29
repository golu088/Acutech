import { AxiosCore, vFormsAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import { IInsertUpdateSetUp } from "./Isym_help_masterWEB";



const ControllerPath = `/SYM/sym_help_master`;
const fullPathv1 = `${vFormsAPIPath}/v1${ControllerPath}`

export const GetHelpContentSeqListEP = async (help_content_sequence_id: Number | string, status: boolean, org_id: number, installation_id: number, json_filter: string) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetHelpContentSeqList?help_content_sequence_id=${help_content_sequence_id}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }
    } catch (error) {
        return error;
    }
};
export const GetHelpContentSeqDetailListEP = async (help_content_sequence_id: Number | string, status: boolean, org_id: number, installation_id: number, json_filter: string) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetHelpContentSeqDetailList?help_content_sequence_id=${help_content_sequence_id}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }
    } catch (error) {
        return error;
    }
};
export const GetHelpSetupDetailsEP = async (help_content_sequence_id: Number | string, status: boolean, org_id: number, installation_id: number, json_filter: string) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetHelpSetupDetails?help_content_sequence_id=${help_content_sequence_id}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }
    } catch (error) {
        return error;
    }
};

export const InsertUpdateHelpSetupEP = async (jsonObj: IInsertUpdateSetUp) => {

    try {
        const res = await AxiosCore.post(`${fullPathv1}/InsertUpdateHelpSetup`, jsonObj);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};








