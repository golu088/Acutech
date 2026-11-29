import { AxiosCore, vFormsAPIPath } from "@acutech_WEP/Base/baseEndPoints";

const ControllerPath: string = `/HCS/hcs_requisition_headers`;
const fullPathv1 = `${vFormsAPIPath}/v1${ControllerPath}`;


export const GetRequisitionCollectionBillListEP = async (
    bill_type?: string,
    pending_status?: string,
    department_id?: string | null,
    source_type?: string,
    from_date?: Date | null | string,
    to_date?: Date | null | string,
    status?: boolean,
    org_id?: number,
    installation_id?: number,
    search_key?: string,
    json_filter?: string) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetRequisitionCollectionBillList?bill_type=${bill_type}&pending_status=${pending_status}&department_id=${department_id}&source_type=${source_type}&from_date=${from_date}&to_date=${to_date}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&search_key=${search_key}&json_filter=${json_filter}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};
export const GetRequisitionCollectionBillDetailEP = async (requisition_header_id?: number | string, status?: boolean, org_id?: number, installation_id?: number, search_key?: string, json_filter?: string, flag?: string) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetRequisitionCollectionBillDetail?requisition_header_id=${requisition_header_id}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&search_key=${search_key}&json_filter=${json_filter}&flag=${flag}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};

export const GetBillDetailsForReturnRequisitionEP = async (patient_encounter_id?: number, status?: boolean, org_id?: number, installation_id?: number, search_key?: string, json_filter?: string, flag?: string) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetBillingItemForReturnRequisition?patient_encounter_id=${patient_encounter_id}&status=true&flag=${flag}&search_key=${search_key}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};
export const InsertUpdateReturnRequisitionEP = async (requesty: any) => {
    try {

        const res = await AxiosCore.post(`${fullPathv1}/InsertUpdateReturnRequisition`, requesty);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

        //  return await ResponseDataAsync(enumHttpData.OK, res.data);

    } catch (error) {
        //  alert(error);
        // return await ResponseDataAsync(error.response?.status, {}, error.response.data);
        return error;
    }
};

export const GetRequisitionListEP = async (status: boolean, org_id: number, installation_id: number, search_key: string | null = '', from_date: string | null = '', to_date: string | null = '', flag: string | null = '', json_filter: string = '') => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetRequisitionList?flag=${flag}&search_key=${search_key}&status=true&from_date=${from_date}&to_date=${to_date}&json_filter=${json_filter}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};

export const GetReturnMedicineReqDetailEP = async (requisition_header_id: number) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetReturnMedicineReqDetail?requisition_header_id=${requisition_header_id}&status=true`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};

export const UpdateReturnRequisitionEP = async (requesty: any) => {
    try {

        const res = await AxiosCore.post(`${fullPathv1}/UpdateReturnRequisition`, requesty);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

        //  return await ResponseDataAsync(enumHttpData.OK, res.data);

    } catch (error) {
        //  alert(error);
        // return await ResponseDataAsync(error.response?.status, {}, error.response.data);
        return error;
    }
};

export const GetRequisitionCollectionEquipmentDetailEP = async (
    requisition_header_id?: number | string,
    bill_type?: string,
    pending_status?: string,
    department_id?: string | null,
    source_type?: string,
    from_date?: Date | null | string,
    to_date?: Date | null | string,
    status?: boolean,
    org_id?: number,
    installation_id?: number,
    search_key?: string,
    json_filter?: string,
    flag?: string) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetRequisitionCollectionEquipmentDetail?requisition_header_id=${requisition_header_id}&bill_type=${bill_type}&pending_status=${pending_status}&department_id=${department_id}&source_type=${source_type}&from_date=${from_date}&to_date=${to_date}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&search_key=${search_key}&json_filter=${json_filter}&flag=${flag}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};
export const GetRequisitionCollectionEquipmentListEP = async (
    requisition_header_id?: string | number,
    bill_type?: string,
    pending_status?: string,
    department_group_id?: string | number | null,
    department_id?: string | number | null,
    source_type?: string,
    from_date?: Date | null | string,
    to_date?: Date | null | string,
    status?: boolean,
    org_id?: number,
    installation_id?: number,
    search_key?: string,
    json_filter?: string,
) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetRequisitionCollectionEquipmentList?requisition_header_id=${requisition_header_id}&bill_type=${bill_type}&pending_status=${pending_status}&department_group_id=${department_group_id}&department_id=${department_id}&source_type=${source_type}&from_date=${from_date}&to_date=${to_date}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&search_key=${search_key}&json_filter=${json_filter}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};

export const InsertUpdateIPDRequisitionEP = async (requesty: any) => {
    try {

        const res = await AxiosCore.post(`${fullPathv1}/InsertUpdateIPDRequisition`, requesty);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

        //  return await ResponseDataAsync(enumHttpData.OK, res.data);

    } catch (error) {
        //  alert(error);
        // return await ResponseDataAsync(error.response?.status, {}, error.response.data);
        return error;
    }
};





export const GetIPDRequisitionDetailEP = async (requisition_header_id: number) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetIPDRequisitionDetail?requisition_header_id=${requisition_header_id}&status=true`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};



export const InsertUpdateStoreRequisitionEP = async (requesty: any) => {
    try {

        const res = await AxiosCore.post(`${fullPathv1}/InsertUpdateStoreRequisition`, requesty);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

        //  return await ResponseDataAsync(enumHttpData.OK, res.data);

    } catch (error) {
        //  alert(error);
        // return await ResponseDataAsync(error.response?.status, {}, error.response.data);
        return error;
    }
};
