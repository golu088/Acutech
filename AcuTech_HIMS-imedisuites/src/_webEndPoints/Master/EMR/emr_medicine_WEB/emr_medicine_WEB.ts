import { AxiosCore, AxiosMaster, vFormsAPIPath, vMasterAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import { IInsertUpdateMedicineTemplate } from "./iemr_medicine_WEB";

const ControllerPath = '/EMR/emr_medicine';
const fullPathv1 = `${vMasterAPIPath}/v1${ControllerPath}`;

export const InsertUpdateMedicineTemplateEP = async (reqData: IInsertUpdateMedicineTemplate) => {
    try {
        const res = await AxiosCore.post(`${fullPathv1}/InsertUpdateMedicineTemplate`, reqData);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};


export const GetMedicineTemplateListEP = async (
    flag: string = '',
    medicine_template_header_id: number = 0,
    search_string: string = '',
    status?: boolean,
    location_id: number = 0,
    language_id: number | null = 0,
    session_id: string | null = '',
    userId: number = 0,
    org_id?: number,
    installation_id?: number) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetMedicineTemplateList?flag=${flag}&medicine_template_header_id=${medicine_template_header_id}&search_string=${search_string}&status=${status}&userId=${userId}&session_id=${session_id}&language_id=${language_id}&location_id=${location_id}&org_id=${org_id}&installation_id=${installation_id}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};

export const GetMedicineTemplateHeaderDetailsEP = async (
    flag: string = '',
    medicine_template_header_id: number = 0,
    status?: boolean,
    location_id: number = 0,
    language_id: number | null = 0,
    session_id: string | null = '',
    userId: number = 0,
    org_id?: number,
    installation_id?: number) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetMedicineTemplateHeaderDetails?flag=${flag}&medicine_template_header_id=${medicine_template_header_id}&status=${status}&userId=${userId}&session_id=${session_id}&language_id=${language_id}&location_id=${location_id}&org_id=${org_id}&installation_id=${installation_id}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};

