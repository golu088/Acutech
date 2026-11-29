import { ResponseDataAsync } from "@acutech_WEP/IGlobal/ICommon_WEP";
import { AxiosCore, vReportAPIPath } from "../../../Base/baseEndPoints";
import { AxiosError } from "axios";
import { enumHttpData } from "@acutech_utils/appConstants";

const ControllerPath = `/BMS/bms_billing_lines`;
const fullPathv1 = `${vReportAPIPath}/v1${ControllerPath}`;



export const GetViewBillPrintReportEP = async (

    {

        patient_encounter_id,
        ssn,
        argument_one,
        web_page_url,
        report_code,
        flag,
        user_id,
        status,
        org_id,
        installation_id,
        json_filter,
        location_id
    }: {

        patient_encounter_id: number,
        ssn: string,
        argument_one: string,
        web_page_url: string,
        report_code: string,
        flag?: string,
        user_id?: number,
        status: boolean,
        org_id: number,
        installation_id: number,
        json_filter?: string,
        location_id: number
    }

) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetViewBillPrintReport?patient_encounter_id=${patient_encounter_id}&ssn=${ssn}&argument_one=${argument_one}&web_page_url=${web_page_url}&location_id=${location_id}&report_code=${report_code}&flag=${flag}&user_id=${user_id}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}`,
            {
                responseType: "blob",
            }
        );
        return await ResponseDataAsync(enumHttpData.OK, res.data);
    } catch (e) {
        const error = e as AxiosError;
        return await ResponseDataAsync(
            error.response?.status as number,
            {},
            error?.response?.data as string
        );
    }
};
export const GetViewBillItemWiseRateSummaryReportEP = async (

    {

        patient_encounter_id,
        ssn,
        argument_one,
        web_page_url,
        report_code,
        flag,
        user_id,
        status,
        org_id,
        installation_id,
        json_filter,
        location_id
    }: {

        patient_encounter_id: number,
        ssn: string,
        argument_one: string,
        web_page_url: string,
        report_code: string,
        flag?: string,
        user_id?: number,
        status: boolean,
        org_id: number,
        installation_id: number,
        json_filter?: string,
        location_id: number
    }

) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetViewBillItemWiseRateSummaryReport?patient_encounter_id=${patient_encounter_id}&ssn=${ssn}&argument_one=${argument_one}&web_page_url=${web_page_url}&location_id=${location_id}&report_code=${report_code}&flag=${flag}&user_id=${user_id}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}`,
            {
                responseType: "blob",
            }
        );
        return await ResponseDataAsync(enumHttpData.OK, res.data);
    } catch (e) {
        const error = e as AxiosError;
        return await ResponseDataAsync(
            error.response?.status as number,
            {},
            error?.response?.data as string
        );
    }
};

export const GetViewBillItemWiseSummaryReportEP = async (

    {

        patient_encounter_id,
        ssn,
        argument_one,
        web_page_url,
        report_code,
        flag,
        user_id,
        status,
        org_id,
        installation_id,
        json_filter,
        location_id
    }: {

        patient_encounter_id: number,
        ssn: string,
        argument_one: string,
        web_page_url: string,
        report_code: string,
        flag?: string,
        user_id?: number,
        status: boolean,
        org_id: number,
        installation_id: number,
        json_filter?: string,
        location_id: number
    }

) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetViewBillItemWiseSummaryReport?patient_encounter_id=${patient_encounter_id}&ssn=${ssn}&argument_one=${argument_one}&web_page_url=${web_page_url}&location_id=${location_id}&report_code=${report_code}&flag=${flag}&user_id=${user_id}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}`,
            {
                responseType: "blob",
            }
        );
        return await ResponseDataAsync(enumHttpData.OK, res.data);
    } catch (e) {
        const error = e as AxiosError;
        return await ResponseDataAsync(
            error.response?.status as number,
            {},
            error?.response?.data as string
        );
    }
};
export const GetViewBillSummaryReportEP = async (

    {

        patient_encounter_id,
        ssn,
        argument_one,
        web_page_url,
        report_code,
        flag,
        user_id,
        status,
        org_id,
        installation_id,
        json_filter,
        location_id
    }: {

        patient_encounter_id: number,
        ssn: string,
        argument_one: string,
        web_page_url: string,
        report_code: string,
        flag?: string,
        user_id?: number,
        status: boolean,
        org_id: number,
        installation_id: number,
        json_filter?: string,
        location_id: number
    }

) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetViewBillSummaryReport?patient_encounter_id=${patient_encounter_id}&ssn=${ssn}&argument_one=${argument_one}&web_page_url=${web_page_url}&location_id=${location_id}&report_code=${report_code}&flag=${flag}&user_id=${user_id}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}`,
            {
                responseType: "blob",
            }
        );
        return await ResponseDataAsync(enumHttpData.OK, res.data);
    } catch (e) {
        const error = e as AxiosError;
        return await ResponseDataAsync(
            error.response?.status as number,
            {},
            error?.response?.data as string
        );
    }
};

export const GetViewBillSummaryCorporateReportEP = async (

    {

        patient_encounter_id,
        ssn,
        argument_one,
        web_page_url,
        report_code,
        flag,
        user_id,
        status,
        org_id,
        installation_id,
        json_filter,
        location_id
    }: {

        patient_encounter_id: number,
        ssn: string,
        argument_one: string,
        web_page_url: string,
        report_code: string,
        flag?: string,
        user_id?: number,
        status: boolean,
        org_id: number,
        installation_id: number,
        json_filter?: string,
        location_id: number
    }

) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetViewBillSummaryCorporateReport?patient_encounter_id=${patient_encounter_id}&ssn=${ssn}&argument_one=${argument_one}&web_page_url=${web_page_url}&location_id=${location_id}&report_code=${report_code}&flag=${flag}&user_id=${user_id}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}`,
            {
                responseType: "blob",
            }
        );
        return await ResponseDataAsync(enumHttpData.OK, res.data);
    } catch (e) {
        const error = e as AxiosError;
        return await ResponseDataAsync(
            error.response?.status as number,
            {},
            error?.response?.data as string
        );
    }
};

export const GetOPDBillingPrintEP = async ({
    web_page_url,
    billing_header_id,
    report_code,
    flag,
    status,
    org_id,
    installation_id
}: {
    web_page_url: string,
    billing_header_id: number,
    report_code: string,
    flag?: string,
    status: boolean,
    org_id: number,
    installation_id: number
}) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetOPDBillingDetailReport?web_page_url=${web_page_url}&billing_header_id=${billing_header_id}&report_code=${report_code}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`,
            {
                responseType: "blob",
            }
        );

        return await ResponseDataAsync(enumHttpData.OK, res.data);

    } catch (e) {
        const error = e as AxiosError;
        return await ResponseDataAsync(
            error.response?.status as number,
            {},
            error?.response?.data as string
        );
    }
};


export const GetIPDBillingPrintEP = async ({
    web_page_url,
    patient_encounter_id,
    web_page_id,
    report_code,
    flag,
    status,
    org_id,
    installation_id,
    json_filter
}: {
    web_page_url: string,
    patient_encounter_id: number,
    web_page_id: number,
    report_code: string,
    flag?: string,
    status: boolean,
    org_id: number,
    installation_id: number,
    json_filter: string
}) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetIPDBillingDetailReport?web_page_url=${web_page_url}&patient_encounter_id=${patient_encounter_id}&web_page_id=${web_page_id}&report_code=${report_code}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter ?? ""}`,
            {
                responseType: "blob",
            }
        );

        return await ResponseDataAsync(enumHttpData.OK, res.data);

    } catch (e) {
        const error = e as AxiosError;
        return await ResponseDataAsync(
            error.response?.status as number,
            {},
            error?.response?.data as string
        );
    }
};

export const GetReportFilterDateWiseListEP = async (
    from_date?: Date | null | string,
    to_date?: Date | null | string,
    user_ids?: null | string,
    department_group_ids?: null | string,
    department_ids?: null | string,
    billing_category_ids?: null | string,
    item_ids?: null | string,
    doctor_ids?: null | string,
    flag?: null | string,
    ispackage?: string,
    gender?: string,
    customer_id?: string | null,
    search_key?: string,
    json_filter?: string,
    status?: boolean,
    org_id?: number,
    installation_id?: number,
) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetReportFilterDateWiseList?from_date=${from_date}&to_date=${to_date}&user_ids=${user_ids}&department_group_ids=${department_group_ids}&department_ids=${department_ids}&billing_category_ids=${billing_category_ids}
            &item_ids=${item_ids}&doctor_ids=${doctor_ids}&flag=${flag}&ispackage=${ispackage}&gender=${gender}&customer_id=${customer_id}
            &search_key=${search_key}&json_filter=${json_filter}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};
export const GetTotalItemWiseReportEP = async (
    from_Date?: Date | null | string,
    to_date?: Date | null | string,
    user_ids?: null | string,
    department_group_ids?: null | string,
    department_ids?: null | string,
    billing_category_ids?: null | string,
    item_ids?: null | string,
    doctor_ids?: null | string,
    item_type?: string,
    flag?: null | string,
    ispackage?: boolean,
    gender?: string | null | number,
    customer_id?: string | null | number,
    search_key?: string,
    json_filter?: string,
    status?: boolean,
    org_id?: number,
    installation_id?: number,
) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetTotalItemWiseReport?from_Date=${from_Date}&to_date=${to_date}&user_ids=${user_ids}&department_group_ids=${department_group_ids}&department_ids=${department_ids}&billing_category_ids=${billing_category_ids}
            &item_ids=${item_ids}&doctor_ids=${doctor_ids}&item_type=${item_type}&flag=${flag}&ispackage=${ispackage}&gender=${gender}&customer_id=${customer_id}
            &search_key=${search_key}&json_filter=${json_filter}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};

export const GetAllDuesReportEP = async (
    dateRange?: boolean,
    admitted_status?: null | string,
    duesAmountAbove?: null | string,
    billing_customer_id?: null | string | number,
    from_date?: Date | null | string,
    to_date?: Date | null | string,
    bill_type?: null | string,
    search_key?: string,
    json_filter?: string,
    status?: boolean,
    org_id?: number,
    installation_id?: number,
    report_flag?: string
) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetAllDuesReport?dateRange=${dateRange}&admitted_status=${admitted_status}&duesAmountAbove=${duesAmountAbove}&billing_customer_id=${billing_customer_id}&from_date=${from_date}&to_date=${to_date}
            &bill_type=${bill_type}
            &search_key=${search_key}&json_filter=${json_filter}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&report_flag=${report_flag}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};

export const GetOPDCollectionSummaryDepartmentWiseEP = async (
    billing_category_code?: null | string,
    department_id?: null | string | number,
    fromDate?: Date | null | string,
    toDate?: Date | null | string,
    pay_for?: null | string,
    customer_type_id?: null | number | string,
    customer_ids?: null | string,
    json_filter?: string,
    status?: boolean,
    org_id?: number,
    installation_id?: number,
) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetOPDCollectionSummaryDepartmentWise?billing_category_code=${billing_category_code}&department_id=${department_id}&fromDate=${fromDate}&toDate=${toDate}
            &pay_for=${pay_for}&customer_type_id=${customer_type_id}
            &customer_ids=${customer_ids}&json_filter=${json_filter}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};

export const GetMultipleCollectionSummaryBillWiseEP = async (
    billing_category_code?: null | string,
    department_id?: null | string | number,
    fromDate?: Date | null | string,
    toDate?: Date | null | string,
    pay_for?: null | string,
    customer_ids?: null | string,
    customer_type_id?: number | null | string,
    json_filter?: string,
    status?: boolean,
    org_id?: number,
    installation_id?: number,
) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetMultipleCollectionSummaryBillWise?billing_category_code=${billing_category_code}&department_id=${department_id}&fromDate=${fromDate}&toDate=${toDate}
            &pay_for=${pay_for}
            &customer_ids=${customer_ids}&customer_type_id=${customer_type_id}&json_filter=${json_filter}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};

export const GetIPDCollectionSummaryDepartmentWiseEP = async (
    billing_category_code?: null | string,
    department_id?: null | string | number,
    fromDate?: Date | null | string,
    toDate?: Date | null | string,
    pay_for?: null | string,
    customer_ids?: null | string,
    json_filter?: string,
    status?: boolean,
    org_id?: number,
    installation_id?: number,
) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetIPDCollectionSummaryDepartmentWise?billing_category_code=${billing_category_code}&department_id=${department_id}&fromDate=${fromDate}&toDate=${toDate}
            &pay_for=${pay_for}
            &customer_ids=${customer_ids}&json_filter=${json_filter}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};

export const GetOpdDailyCashierCollectionEP = async (

    fromDate?: Date | null | string,
    toDate?: Date | null | string,
    pay_for?: null | string,
    user_ids?: null | string,
    json_filter?: string,
    status?: boolean,
    org_id?: number,
    installation_id?: number,
) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetOpdDailyCashierCollection?fromDate=${fromDate}&toDate=${toDate}
            &pay_for=${pay_for} &user_ids=${user_ids}&json_filter=${json_filter}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};

export const GetOPDDailyCashierCollectionSummaryEP = async (

    fromDate?: Date | null | string,
    toDate?: Date | null | string,
    pay_for?: null | string,
    user_ids?: null | string,
    json_filter?: string,
    status?: boolean,
    org_id?: number,
    installation_id?: number,
) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetOPDDailyCashierCollectionSummary?fromDate=${fromDate}&toDate=${toDate}
            &pay_for=${pay_for} &user_ids=${user_ids}&json_filter=${json_filter}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};

export const GetOPDCompDailyCashierCollectionSummaryEP = async (

    fromDate?: Date | null | string,
    toDate?: Date | null | string,
    pay_for?: null | string,
    user_ids?: null | string,
    json_filter?: string,
    status?: boolean,
    org_id?: number,
    installation_id?: number,
) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetOPDCompDailyCashierCollectionSummary?fromDate=${fromDate}&toDate=${toDate}
            &pay_for=${pay_for} &user_ids=${user_ids}&json_filter=${json_filter}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};

export const GetIPDDailyCashierCollectionSummaryEP = async (

    fromDate?: Date | null | string,
    toDate?: Date | null | string,
    pay_for?: null | string,
    user_ids?: null | string,
    json_filter?: string,
    status?: boolean,
    org_id?: number,
    installation_id?: number,
) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetIPDDailyCashierCollectionSummary?fromDate=${fromDate}&toDate=${toDate}
            &pay_for=${pay_for} &user_ids=${user_ids}&json_filter=${json_filter}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};

export const GetIPDDailyCashierCollectionEP = async (

    fromDate?: Date | null | string,
    toDate?: Date | null | string,
    pay_for?: null | string,
    user_ids?: null | string,
    json_filter?: string,
    status?: boolean,
    org_id?: number,
    installation_id?: number,
) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetIPDDailyCashierCollection?fromDate=${fromDate}&toDate=${toDate}
            &pay_for=${pay_for} &user_ids=${user_ids}&json_filter=${json_filter}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};

export const GetDepartmentItemWiseRevenueReportEP = async (
    billing_category_code?: string | null,
    fromDate?: Date | null | string,
    toDate?: Date | null | string,
    pay_for?: null | string,
    search_key?: null | string,
    department_ids?: string | null,
    item_ids?: string | null,
    is_final?: boolean,
    json_filter?: string,
    status?: boolean,
    org_id?: number,
    installation_id?: number,
) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetDepartmentItemWiseRevenueReport?billing_category_code=${billing_category_code}&fromDate=${fromDate}&toDate=${toDate}
            &pay_for=${pay_for} &search_key=${search_key}&department_ids=${department_ids}&item_ids=${item_ids}&is_final=${is_final}
            &json_filter=${json_filter}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};

export const GetOPDBillingReportEP = async (
    fromDate?: Date | null | string,
    toDate?: Date | null | string,
    department_ids?: string | null,
    doctor_ids?: string | null,
    receipt_mode_ids?: string | null,
    flag?: string,
    json_filter?: string,
    status?: boolean,
    org_id?: number,
    installation_id?: number,
    search_key?: string,
) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetOPDBillingReport?fromDate=${fromDate}&toDate=${toDate}&department_ids=${department_ids}
            &doctor_ids=${doctor_ids} &receipt_mode_ids=${receipt_mode_ids}&flag=${flag}
            &json_filter=${json_filter}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&search_key=${search_key}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};
export const GetPatientDischargeListEP = async (
    from_Date?: Date | null | string,
    to_date?: Date | null | string,
    user_ids?: string | null,
    department_group_ids?: string | null,
    department_ids?: string | null,
    customer_ids?: string | null,
    doctor_ids?: string | null,
    discharge_reason?: string | null,
    search_key?: string,
    flag?: string,
    json_filter?: string,
    status?: boolean,
    org_id?: number,
    installation_id?: number,
) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetPatientDischargeList?from_Date=${from_Date}&to_date=${to_date}&user_ids=${user_ids}
           &department_group_ids=${department_group_ids}&department_ids=${department_ids}&customer_ids=${customer_ids}
            &doctor_ids=${doctor_ids} &discharge_reason=${discharge_reason}&search_key=${search_key}&flag=${flag}
            &json_filter=${json_filter}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};
export const GetIPDBillingDeatilForEnconterPatientEP = async (
    from_Date?: Date | null | string,
    to_date?: Date | null | string,
    user_ids?: string | null,
    department_group_ids?: string | null,
    department_ids?: string | null,
    customer_ids?: string | null,
    doctor_ids?: string | null,
    discharge_reason?: string | null,
    search_key?: string,
    flag?: string,
    json_filter?: string,
    status?: boolean,
    org_id?: number,
    installation_id?: number,
) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetIPDBillingDeatilForEnconterPatient?from_Date=${from_Date}&to_date=${to_date}&user_ids=${user_ids}
           &department_group_ids=${department_group_ids}&department_ids=${department_ids}&customer_ids=${customer_ids}
            &doctor_ids=${doctor_ids} &discharge_reason=${discharge_reason}&search_key=${search_key}&flag=${flag}
            &json_filter=${json_filter}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};

export const GetCreditMemoItemReportEP = async (

    {
        web_page_url,
        billing_header_id,
        web_page_id,
        report_code,
        argument_one,
        flag,
        user_id,
        status,
        org_id,
        installation_id,
        json_filter,
        location_id
    }: {

        billing_header_id: number,
        web_page_id: number | string,
        argument_one: string,
        web_page_url: string,
        report_code: string,
        flag?: string,
        user_id?: number,
        status: boolean,
        org_id: number,
        installation_id: number,
        json_filter?: string,
        location_id: number
    }

) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetCreditMemoItemReport?web_page_url=${web_page_url}&billing_header_id=${billing_header_id}&web_page_id=${web_page_id}&argument_one=${argument_one}&location_id=${location_id}&report_code=${report_code}&flag=${flag}&user_id=${user_id}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}`,
            {
                responseType: "blob",
            }
        );
        return await ResponseDataAsync(enumHttpData.OK, res.data);
    } catch (e) {
        const error = e as AxiosError;
        return await ResponseDataAsync(
            error.response?.status as number,
            {},
            error?.response?.data as string
        );
    }
};

