import { AxiosCore, vGlobalAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import { IGetAdmissionStatusActivityEP } from "./Ifds_patient_flow_status_activityWEB";

const ControllerPath = `/FDS/fds_patient_flow_status_activity`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`;

// Added By Pradum On 22 Jun 2026
export const GetOPDConsultPatientStatusActivityEP = async ({
    patient_id,
    item_ids = "",
    from_date,
    to_date,
    search_key,
    status = true,
    org_id = 5,
    installation_id = 1,
    json_filter,
    flag
}: {
    patient_id?: number;
    item_ids?: string;
    from_date?: string;
    to_date?: string;
    search_key?: string;
    status?: boolean;
    org_id?: number;
    installation_id?: number;
    json_filter?:string;
    flag?:string;
}) => {
    try {

        const res = await AxiosCore.get(
            `${fullPathv1}/GetOPDConsultPatientStatusActivity` +
            `?patient_id=${patient_id ?? 0}` +
            `&item_ids=${item_ids}` +
            `&from_date=${from_date ?? ''}` +
            `&to_date=${to_date ?? ''}` +
            `&search_key=${encodeURIComponent(search_key ?? '')}` +
            `&status=${status}` +
            `&org_id=${org_id}` +
            `&installation_id=${installation_id}`+
            `&json_filter=${json_filter ?? ""}`+
            `&flag=${flag ?? ""}`
        );

        try {
            return {
                ...res.data,
                data: res.data.data
            };
        }
        catch (eRes) {
            return {
                ...res.data
            };
        }

    }
    catch (error) {
        return error;
    }
};


export const GetPatientItemListEP = async ({
    patient_id,
    from_date,
    to_date,
    bill_type_category_code,
    status = true,
    org_id = 5,
    installation_id = 1,
    patient_encounter_ids,
    temp_bill_nos,
    billing_header_ids
}: {
    patient_id?: number;
    from_date?: string;
    to_date?: string;
    bill_type_category_code?: string;
    status?: boolean;
    org_id?: number;
    installation_id?: number;
    patient_encounter_ids?: string;
    temp_bill_nos?: string;
    billing_header_ids?: string;
}) => {
    try {

        const res = await AxiosCore.get(
            `${fullPathv1}/GetPatientItemList` +
            `?patient_id=${patient_id ?? 0}` +
            `&from_date=${from_date ?? ''}` +
            `&to_date=${to_date ?? ''}` +
            `&status=${status}` +
            `&org_id=${org_id}` +
            `&billing_header_ids=${billing_header_ids ?? ""}` +
            `&temp_bill_nos=${temp_bill_nos ?? ""}` +
            `&installation_id=${installation_id}&bill_type_category_code=${bill_type_category_code ?? ""}&patient_encounter_ids=${patient_encounter_ids ?? ""}`
        );

        try {
            return {
                ...res.data,
                data: res.data.data
            };
        }
        catch (eRes) {
            return {
                ...res.data
            };
        }

    }
    catch (error) {
        return error;
    }
};


export const GetOPDOtherPatientStatusActivityEP = async ({
    patient_id,
    item_ids = "",
    from_date,
    to_date,
    search_key,
    status = true,
    org_id = 5,
    installation_id = 1,
    json_filter,
    flag
    
}: {
    patient_id?: number;
    item_ids?: string;
    from_date?: string;
    to_date?: string;
    search_key?: string;
    status?: boolean;
    org_id?: number;
    installation_id?: number;
    json_filter?:string;
    flag?:string;

}) => {
    try {

        const res = await AxiosCore.get(
            `${fullPathv1}/GetOPDOtherPatientStatusActivity` +
            `?patient_id=${patient_id ?? 0}` +
            `&item_ids=${item_ids}` +
            `&from_date=${from_date ?? ''}` +
            `&to_date=${to_date ?? ''}` +
            `&search_key=${encodeURIComponent(search_key ?? '')}` +
            `&status=${status}` +
            `&org_id=${org_id}` +
            `&json_filter=${json_filter ?? ""}`+
            `&flag=${flag ?? ""}`+
            `&installation_id=${installation_id}`
        );

        try {
            return {
                ...res.data,
                data: res.data.data
            };
        }
        catch (eRes) {
            return {
                ...res.data
            };
        }

    }
    catch (error) {
        return error;
    }
};

export const GetAdmissionNoListByPatientidEP = async ({
    patient_id,
    status = true,
    org_id = 5,
    installation_id = 1,
}: {
    patient_id?: number;
    status?: boolean;
    org_id?: number;
    installation_id?: number;
}) => {
    try {

        const res = await AxiosCore.get(
            `${fullPathv1}/GetAdmissionNoListByPatientid` +
            `?patient_id=${patient_id ?? 0}` +
            `&status=${status}` +
            `&org_id=${org_id}` +
            `&installation_id=${installation_id}`
        );

        try {
            return {
                ...res.data,
                data: res.data.data
            };
        }
        catch (eRes) {
            return {
                ...res.data
            };
        }

    }
    catch (error) {
        return error;
    }
};

export const GetAdmissionStatusActivityEP = async ({
    patient_id,
    patient_encounter_ids,
    item_ids = "",
    from_date,
    to_date,
    search_key,
    status = true,
    org_id = 5,
    installation_id = 1,
    json_filter,
    flag
}: {
    patient_id?: number;
    patient_encounter_ids?: string;
    item_ids?: string;
    from_date?: string;
    to_date?: string;
    search_key?: string;
    status?: boolean;
    org_id?: number;
    installation_id?: number;
    json_filter?:string;
    flag?:string;
}) => {
    try {

        const res = await AxiosCore.get(
            `${fullPathv1}/GetAdmissionStatusActivity` +
            `?patient_id=${patient_id ?? 0}` +
            `&patient_encounter_ids=${patient_encounter_ids ?? ''}` +
            `&item_ids=${item_ids}` +
            `&from_date=${from_date ?? ''}` +
            `&to_date=${to_date ?? ''}` +
            `&search_key=${encodeURIComponent(search_key ?? '')}` +
            `&status=${status}` +
            `&org_id=${org_id}` +
            `&json_filter=${json_filter ?? ""}`+
            `&flag=${flag ?? ""}`+
            `&installation_id=${installation_id}`
        );

        try {
            return {
                ...res.data,
                data: res.data.data
            };
        }
        catch (eRes) {
            return {
                ...res.data
            };
        }

    }
    catch (error) {
        return error;
    }
};

export const GetIPDItemActivityEP = async ({
    patient_id,
    patient_encounter_ids,
    item_ids = "",
    from_date,
    to_date,
    search_key,
    status = true,
    org_id = 5,
    installation_id = 1,
    json_filter,
    flag
}: {
    patient_id?: number;
    patient_encounter_ids?: string;
    item_ids?: string;
    from_date?: string;
    to_date?: string;
    search_key?: string;
    status?: boolean;
    org_id?: number;
    installation_id?: number;
    json_filter?:string;
    flag?:string;
}) => {
    try {

        const res = await AxiosCore.get(
            `${fullPathv1}/GetIPDItemActivity` +
            `?patient_id=${patient_id ?? 0}` +
            `&patient_encounter_ids=${patient_encounter_ids ?? ''}` +
            `&item_ids=${item_ids}` +
            `&from_date=${from_date ?? ''}` +
            `&to_date=${to_date ?? ''}` +
            `&search_key=${encodeURIComponent(search_key ?? '')}` +
            `&status=${status}` +
            `&org_id=${org_id}` +
            `&json_filter=${json_filter ?? ""}`+
            `&flag=${flag ?? ""}`+
            `&installation_id=${installation_id}`
        );

        try {
            return {
                ...res.data,
                data: res.data.data as IGetAdmissionStatusActivityEP[]
            };
        }
        catch (eRes) {
            return {
                ...res.data
            };
        }

    }
    catch (error) {
        return error;
    }
};

export const GetPatientBillNumberEP = async ({
    patient_id,
    from_date,
    to_date,
    bill_type_category_code,
    patient_encounter_ids,
    status = true,
    org_id = 5,
    installation_id = 1,
}: {
    patient_id?: number;
    from_date?: string;
    to_date?: string;
    bill_type_category_code?: string;
    patient_encounter_ids?: string;
    status?: boolean;
    org_id?: number;
    installation_id?: number;
}) => {
    try {

        const res = await AxiosCore.get(
            `${fullPathv1}/GetPatientBillNumber` +
            `?patient_id=${patient_id ?? 0}` +
            `&from_date=${from_date ?? ''}` +
            `&to_date=${to_date ?? ''}` +
            `&bill_type_category_code=${bill_type_category_code ?? ''}` +
            `&patient_encounter_ids=${patient_encounter_ids ?? ''}` +
            `&status=${status}` +
            `&org_id=${org_id}` +
            `&installation_id=${installation_id}`
        );

        try {
            return {
                ...res.data,
                data: res.data.data
            };
        }
        catch {
            return {
                ...res.data
            };
        }

    }
    catch (error) {
        return error;
    }
};