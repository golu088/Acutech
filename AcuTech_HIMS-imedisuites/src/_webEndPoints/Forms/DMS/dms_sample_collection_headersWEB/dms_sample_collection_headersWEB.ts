import { AxiosCore, vFormsAPIPath } from "@acutech_WEP/Base/baseEndPoints";

const ControllerPath: string = `/DMS/dms_sample_collection_headers`;
const fullPathv1 = `${vFormsAPIPath}/v1${ControllerPath}`;

export const InsertUpdateSampleCollectionEP = async (request: {
    json_sample_data: string,
    flag: string,
    status: Boolean,
    user_id: number,
    session_id: string,
    language_id: number,
    location_id: number,
    installation_id: number,
    org_id: number,
    json_filter: string
}) => {
    try {
        const res = await AxiosCore.post(`${fullPathv1}/InsertUpdateSampleCollection`, request);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};

export const InsertUpdateRequisitionSampleCollectionEP = async (request: {
    json_sample_data: string,
    flag: string,
    status: Boolean,
    user_id: number,
    session_id: string,
    language_id: number,
    location_id: number,
    installation_id: number,
    org_id: number,
    json_filter: string

}) => {
    try {
        const res = await AxiosCore.post(`${fullPathv1}/InsertUpdateRequisitionSampleCollection`, request);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};


export const GetSampleRejectedListEP = async (
    bill_type?: string,
    pending_status?: string,
    source_type?: string,
    department_group_id?: string | number,
    department_id?: string | number,
    from_date?: Date | null | string,
    to_date?: Date | null | string,
    status?: boolean,
    org_id?: number,
    installation_id?: number,
    search_key?: string,
    json_filter?: string,
    flag: string = ""
) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetSampleRejectedList?bill_type=${bill_type}&pending_status=${pending_status}&source_type=${source_type}&department_id=${department_id}&department_group_id=${department_group_id}&from_date=${from_date}&to_date=${to_date}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&search_key=${search_key}&json_filter=${json_filter}&flag=${flag}`
        );

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data };
        }
    } catch (error) {
    }
};

export const GetSampleCollectedListEP = async (
    bill_type?: string,
    pending_status?: string,
    source_type?: string,
    department_group_id?: string | number,
    department_id?: string | number,
    from_date?: Date | null | string,
    to_date?: Date | null | string,
    status?: boolean,
    org_id?: number,
    installation_id?: number,
    search_key?: string,
    json_filter?: string,
    flag: string = ""
) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetSampleCollectedList?bill_type=${bill_type}&pending_status=${pending_status}&source_type=${source_type}&department_id=${department_id}&department_group_id=${department_group_id}&from_date=${from_date}&to_date=${to_date}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&search_key=${search_key}&json_filter=${json_filter}&flag=${flag}`
        );

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data };
        }
    } catch (error) {
    }
};

export const GetCollectionTestCategoriesListEP = async (
    billing_header_id?: number, requisition_header_id?: number | null | string, flag?: string, status?: boolean, org_id?: number, installation_id?: number, search_key?: string, json_filter?: string
) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetCollectionTestCategoriesList?billing_header_id=${billing_header_id}&requisition_header_id=${requisition_header_id}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&search_key=${search_key}&json_filter=${json_filter}`
        );

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data };
        }
    } catch (error) {
    }
};

export const InsertUpdateCollectionRejectRevokeEP = async (request: {

    jsonRevokeReject: string,
    flag: string,
    status: boolean,
    user_id: number,
    session_id: string,
    language_id: number,
    location_id: number,
    installation_id: number,
    org_id: number,
    json_filter: string


}) => {
    try {
        const res = await AxiosCore.post(`${fullPathv1}/InsertUpdateCollectionRejectRevoke`, request);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};

export const GetSampleCollectionDashboardCountsEP = async (
    bill_type?: string,
    pending_status?: string,
    source_type?: string,
    department_group_id?: string | number,
    department_id?: string | number,
    from_date?: Date | null | string,
    to_date?: Date | null | string,
    status?: boolean,
    org_id?: number,
    installation_id?: number,
    search_key?: string,
    json_filter?: string,
    flag: string = ""
) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetSampleCollectionDashboardCounts?bill_type=${bill_type}&pending_status=${pending_status}&source_type=${source_type}&department_id=${department_id}&department_group_id=${department_group_id}&from_date=${from_date}&to_date=${to_date}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&search_key=${search_key}&json_filter=${json_filter}&flag=${flag}`
        );

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data };
        }
    } catch (error) {
    }
};


