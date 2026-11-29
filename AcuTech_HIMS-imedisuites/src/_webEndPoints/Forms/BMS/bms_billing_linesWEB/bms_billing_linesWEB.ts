import { AxiosCore,AxiosPCore, vFormsAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import { IInsertAdvanceBookingEP } from "./Ibms_billing_linesWEB";
import { ResponseDataAsync } from "@acutech_WEP/IGlobal/ICommon_WEP";
import { enumHttpData } from "@acutech_utils/appConstants";
import { AxiosError } from "axios";

const ControllerPath: string = `/BMS/bms_billing_lines`;
const fullPathv1 = `${vFormsAPIPath}/v1${ControllerPath}`;


export const GetBillingLinesEP = async (billing_header_id?: Number, customer_id?: number, customer_location_id?: number, sort_by?: string, order_by?: string, status?: boolean, org_id?: number, installation_id?: number, search_key?: string, filter?: string) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetBillingLines?billing_header_id=${billing_header_id}&customer_id=${customer_id}&customer_location_id=${customer_location_id}&sort_by=${sort_by}&order_by=${order_by}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&search_key=${search_key}&filter=${filter}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};
export const GetPendingCollectionBillListEP = async (
    bill_type?: string,
    pending_status?: string,
    source_type?: string,
    from_date?: Date | null | string,
    to_date?: Date | null | string,
    status?: boolean,
    org_id?: number,
    installation_id?: number,
    search_key?: string,
    json_filter?: string,
    department_id?: number | string | null,
    department_group_id?: number | null) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetPendingCollectionBillList?bill_type=${bill_type}&pending_status=${pending_status}&source_type=${source_type}&from_date=${from_date}&to_date=${to_date}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&search_key=${search_key}&json_filter=${json_filter}&department_id=${department_id}&department_group_id=${department_group_id}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};
export const GetPendingCollectionBillDetailEP = async (billing_header_id?: number, status?: boolean, org_id?: number, installation_id?: number, search_key?: string, json_filter?: string, flag: string = '') => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetPendingCollectionBillDetail?billing_header_id=${billing_header_id}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&search_key=${search_key}&json_filter=${json_filter}&flag=${flag}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};


export const GetDiagnosticCenterBillListEP = async (
    bill_type?: string,
    department_id?: string,
    source_type?: string,
    from_date?: string,
    to_date?: string,
    search_key?: string,
    json_filter?: string,
    flag: string = '',
    status?: boolean,
    org_id?: number,
    installation_id?: number,
) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetDiagnosticCenterBillList?bill_type=${bill_type}&department_id=${department_id}&source_type=${source_type}&from_date=${from_date}&to_date=${to_date}&search_key=${search_key}&json_filter=${json_filter}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};
export const GetDiagnosticCenterBillDetailEP = async (
    billing_header_id?: number,
    temp_bill_number?: string,
    department_id?: number | string,
    source_type?: string,
    from_date?: string,
    to_date?: string,
    search_key?: string,
    json_filter?: string,
    flag: string = '',
    status?: boolean,
    org_id?: number,
    installation_id?: number,
) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetDiagnosticCenterBillDetail?billing_header_id=${billing_header_id}&temp_bill_number=${temp_bill_number}&department_id=${department_id}&source_type=${source_type}&from_date=${from_date}&to_date=${to_date}&search_key=${search_key}&json_filter=${json_filter}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};


export const InsertUpdateBillingDiagnosticLabEP = async (request: {
    jsonRevokeUpdate: string,
    flag: string,
    search_key: string,
    status: boolean,
    user_id: number,
    session_id: string,
    language_id: number,
    location_id: number,
    org_id: number,
    installation_id: number,
    json_filter: string,
    web_page_url: string
}) => {
    try {
        const res = await AxiosCore.post(
            `${fullPathv1}/InsertUpdateBillingDiagnosticLab`,
            request
        );
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data };
        }
    } catch (error) {
        return error;
    }
};

export const GetBillingReferableLocationItemListEP = async (
    bill_type?: string,
    temp_bill_number: string = '',
    billing_header_id?: number | string,
    referral_to_location_id?: number | string,
    json_filter?: string,
    flag: string = '',
    status?: boolean,
    org_id?: number,
    installation_id?: number,
) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetBillingReferableLocationItemList?bill_type=${bill_type}&temp_bill_number=${temp_bill_number}&billing_header_id=${billing_header_id}&referral_to_location_id=${referral_to_location_id}&json_filter=${json_filter}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};
export const GetBillDateListEP = async (
    bill_type?: string,
    billing_header_id?: number | string,
    search_key?: string,
    json_filter?: string,
    flag: string = '',
    status?: boolean,
    org_id?: number,
    installation_id?: number,
) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetBillDateList?bill_type=${bill_type}&billing_header_id=${billing_header_id}&search_key=${search_key}&json_filter=${json_filter}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};

export const GetTempBillListEP = async (
    bill_type?: string,
    billing_header_id?: number | string,
    billing_date?: string | null,
    search_key?: string,
    json_filter?: string,
    flag: string = '',
    status?: boolean,
    org_id?: number,
    installation_id?: number,
) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetTempBillList?bill_type=${bill_type}&billing_header_id=${billing_header_id}&billing_date=${billing_date}&search_key=${search_key}&json_filter=${json_filter}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};

export const GetFinilizeBillSettlementItemListEP = async (
    billing_header_id?: number | string,
    billing_date?: string,
    temp_bill_number?: string,
    flag?: string,
    search_key?: string,
    json_filter?: string,
    status?: boolean,
    org_id?: number,
    installation_id?: number,
    json_discount: string | null = '',
) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetFinilizeBillSettlementItemList?billing_header_id=${billing_header_id}&billing_date=${billing_date}&temp_bill_number=${temp_bill_number}&flag=${flag}&search_key=${search_key}&json_filter=${json_filter}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_discount=${json_discount}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return { error, action: "error" };
    }
};
export const InsertUpdateFinalizeBillItemDiscountEP = async (request: {

    billing_header_id: number | string | null,
    patient_encounter_id: number | string | null,
    billing_line_id: number | string | null,
    discount_header_id: number | string | null,
    discount_type: string | null,
    discount_value: string | null,
    discount_level: string | null,
    approved_by: string | null,
    discount_approval_notes: string | null,
    discount_approved_by: string | null,
    json_finalize_items: string | null,
    json_finalize_department_wise_items: string | null,
    flag: string | null,
    status: boolean,
    user_id: number | string | null,
    session_id: string | null,
    language_id: number | string | null,
    location_id: number | string | null,
    org_id: number | string | null,
    installation_id: number | string | null,
    json_filter: string | null,
    web_page_url: string | null,
    password: string | null,
    approved_by_username: string | null

}, signal?: AbortSignal) => {
    try {
        const res = await AxiosCore.post(
            `${fullPathv1}/InsertUpdateFinalizeBillItemDiscount`,
            request,
            { signal }
        );
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data };
        }
    } catch (error) {
        return error;
    }
};

export const GetBillingItemWithInvoiceNumberEP = async (
    billing_date?: string,
    billing_header_id?: number | string,
    search_key?: string,
    json_filter?: string,
    flag: string = '',
    status?: boolean,
    org_id?: number,
    installation_id?: number,
) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetBillingItemWithInvoiceNumber?billing_date=${billing_date}&billing_header_id=${billing_header_id}&search_key=${search_key}&json_filter=${json_filter}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};

export const GetDepartmentWiseDiscountExceptInvoiceAmountEP = async (
    billing_date?: string,
    billing_header_id?: number | string,
    search_key?: string,
    json_filter?: string,
    flag: string = '',
    status?: boolean,
    org_id?: number,
    installation_id?: number,
    json_discount: string = '',

) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetDepartmentWiseDiscountExceptInvoiceAmount?billing_date=${billing_date}&billing_header_id=${billing_header_id}&search_key=${search_key}&json_filter=${json_filter}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_discount=${json_discount}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};

export const InsertUpdateFinalizeBillStatusEP = async (
    billing_header_id?: number | string,
    flag?: string,
    bill_status?: string,
    bill_remarks: string = '',
    status?: boolean,
    org_id?: number,
    installation_id?: number,
    user_id?: number,
) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/InsertUpdateFinalizeBillStatus?billing_header_id=${billing_header_id}&flag=${flag}&bill_status=${bill_status}&bill_remarks=${bill_remarks}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&user_id=${user_id}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};

export const InsertAdvanceBookingEP = async (payload: IInsertAdvanceBookingEP) => {
    try {
        const res = await AxiosCore.post(`${fullPathv1}/InsertAdvanceBooking`, payload);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }
    } catch (error) {

        return error;
    }
};

export const GetBillAmountDetailEP = async (
    patient_encounter_id?: number | null | string,
    billing_header_id?: number | null,
    patient_casualty_detail_id?: number | null,
    json_filter?: string,
    flag: string = '',
    status?: boolean,
    org_id?: number,
    installation_id?: number,
) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetBillAmountDetail?patient_encounter_id=${patient_encounter_id}&billing_header_id=${billing_header_id}&patient_casualty_detail_id=${patient_casualty_detail_id}&json_filter=${json_filter}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};
export const GetViewBillitemWithPackageListEP = async (
    billing_date?: string,
    temp_bill_no?: string,
    patient_encounter_id?: number | null,
    billing_header_id?: number | null,
    package_mode?: string,
    json_filter?: string,
    flag: string = '',
    status?: boolean,
    org_id?: number,
    installation_id?: number,
) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetViewBillitemWithPackageList?billing_date=${billing_date}&temp_bill_no=${temp_bill_no}&patient_encounter_id=${patient_encounter_id}&billing_header_id=${billing_header_id}&package_mode=${package_mode}&json_filter=${json_filter}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};


export const DeleteBillingItemInFinilizeBillEP = async (request: any) => {
    try {
        const res = await AxiosCore.post(`${fullPathv1}/DeleteBillingItemInFinilizeBill`, request);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};

export const GetBillBreakupListEP = async (
    patient_encounter_id?: number | null,
    billing_header_id?: number | null,
    from_date?: string | null,
    to_date?: string | null,
    department_group_id?: string | number | null,
    department_id?: string | number | null,
    search_key?: string,
    json_filter?: string,
    flag: string = '',
    status?: boolean,
    org_id?: number,
    installation_id?: number,
) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetBillBreakupList?patient_encounter_id=${patient_encounter_id}&billing_header_id=${billing_header_id}&from_date=${from_date}&to_date=${to_date}&department_group_id=${department_group_id}&department_id=${department_id}&search_key=${search_key}&json_filter=${json_filter}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};
export const GetCreditMemoItemDetailEP = async (
    flag: string = '',
    billing_number?: string,
    json_filter?: string,
    status?: boolean,
    org_id?: number,
    installation_id?: number,
) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetCreditMemoItemDetail?flag=${flag}&billing_number=${billing_number}&json_filter=${json_filter}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};

export const GetCreditMemoListsEP = async (
    flag: string = '',
    from_date?: string | null,
    to_date?: string | null,
    search_string?: string,
    json_filter?: string,
    status?: boolean,
    org_id?: number,
    installation_id?: number,
) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetCreditMemoLists?flag=${flag}&from_date=${from_date}&to_date=${to_date}&search_string=${search_string}&json_filter=${json_filter}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};

export const InsertUpdateCreditMemoEP = async (request: any) => {
    try {
        const res = await AxiosCore.post(`${fullPathv1}/InsertUpdateCreditMemo`, request);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};

export const GetCorporateReciptAmountListEP = async (
    from_date?: string | null,
    to_date?: string | null,
    billing_customer_id?: number | null | string,
    billing_customer_location_id?: number | null | string,
    patient_encounter_id?: number | null | string,
    billing_header_id?: number | null | string,
    bill_type?: string,
    search_key?: string,
    json_filter?: string,
    status?: boolean,
    org_id?: number,
    installation_id?: number,
) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetCorporateReciptAmountList?from_date=${from_date}&to_date=${to_date}&billing_customer_id=${billing_customer_id}&billing_customer_location_id=${billing_customer_location_id}&patient_encounter_id=${patient_encounter_id}&billing_header_id=${billing_header_id}&bill_type=${bill_type}&search_key=${search_key}&json_filter=${json_filter}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};

export const GetCorporateReciptAmountDetailEP = async (

    receipt_id?: number | null | string,
    bill_type?: string,
    flag?: string,
    search_key?: string,
    json_filter?: string,
    status?: boolean,
    org_id?: number,
    installation_id?: number,
) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetCorporateReciptAmountDetail?receipt_id=${receipt_id}&bill_type=${bill_type}&flag=${flag}&search_key=${search_key}&json_filter=${json_filter}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};

export const GetCorporatePatientDueDetailEP = async (
    from_date?: string | null,
    to_date?: string | null,
    billing_customer_id?: number | null | string,
    billing_customer_location_id?: number | null | string,
    patient_encounter_id?: number | null | string,
    billing_header_id?: number | null | string,
    bill_type?: string,
    search_key?: string,
    only_final?: boolean,
    json_filter?: string,
    status?: boolean,
    org_id?: number,
    installation_id?: number,
) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetCorporatePatientDueDetail?from_date=${from_date}&to_date=${to_date}&billing_customer_id=${billing_customer_id}&billing_customer_location_id=${billing_customer_location_id}&patient_encounter_id=${patient_encounter_id}&billing_header_id=${billing_header_id}&bill_type=${bill_type}&search_key=${search_key}&only_final=${only_final}&json_filter=${json_filter}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};
export const GetCorporatePatientReceiptBillDetailEP = async (
    receipt_id?: number | null | string,
    billing_customer_id?: number | null | string,
    billing_customer_location_id?: number | null | string,
    patient_encounter_id?: number | null | string,
    billing_header_id?: number | null | string,
    bill_type?: string,
    search_key?: string,
    only_final?: boolean,
    json_filter?: string,
    status?: boolean,
    org_id?: number,
    installation_id?: number,
) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetCorporatePatientReceiptBillDetail?receipt_id=${receipt_id}&billing_customer_id=${billing_customer_id}&billing_customer_location_id=${billing_customer_location_id}&patient_encounter_id=${patient_encounter_id}&billing_header_id=${billing_header_id}&bill_type=${bill_type}&search_key=${search_key}&only_final=${only_final}&json_filter=${json_filter}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};


export const InsertUpdateCorporatePatientBillAdjustAmountEP = async (request: {

    json_adjustment: string,
    flag: string,
    status: Boolean,
    user_id: Number | null,
    session_id: string,
    language_id: Number | null,
    location_id: Number | null,
    org_id: Number | null,
    installation_id: Number | null,
    json_filter: string,
    web_page_url: string
}) => {
    try {
        const res = await AxiosCore.post(
            `${fullPathv1}/InsertUpdateCorporatePatientBillAdjustAmount`,
            request
        );
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data };
        }
    } catch (error) {
        return error;
    }
};

export const InsertAgainstRequisitionEP = async (request: any) => {
    try {
        const res = await AxiosCore.post(`${fullPathv1}/InsertAgainstRequisition`, request);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};

export const GetBillAmountDetailPharmacyEP = async (
    patient_encounter_id?: number | null | string,
    billing_header_id?: number | null,
    patient_casualty_detail_id?: number | null,
    json_filter?: string,
    flag: string = '',
    status?: boolean,
    org_id?: number,
    installation_id?: number,
) => {
    try {
        const res = await AxiosPCore.get(`${fullPathv1}/GetBillAmountDetail?patient_encounter_id=${patient_encounter_id}&billing_header_id=${billing_header_id}&patient_casualty_detail_id=${patient_casualty_detail_id}&json_filter=${json_filter}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};