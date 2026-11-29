import { pid } from "process";
import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";
import { IInsertPackageItemsInBillingEPRes, IInsertPackageReserveEP, IInsertUpdateBillingEP, IUpdatePackageBilledItemsEP } from "./Ibms_billingWEB";


const ControllerPath = `/BMS/bms_billing`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`

export const InsertUpdateBillingEP = async (data: IInsertUpdateBillingEP) => {

    try {
        const res = await AxiosCore.post
            (`${fullPathv1}/InsertUpdateBilling`, data);
        try {
            return {
                ...res.data, data: res.data.data
            };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};

export const GetOPDBillingNavigatorDetailsEP = async (from_date: string, to_date: string, search_key: string, bill_status: string, flag: string, status: boolean, org_id: number, installation_id: number) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetOPDBillingNavigatorDetails?from_date=${from_date}&to_date=${to_date}&search_key=${search_key}&bill_status=${bill_status}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }
    } catch (error) {
        return error;
    }
};



export const GetBillingHeaderDetailsEP = async (billing_header_id: number, flag: string, status: boolean, org_id: number, installation_id: number, json_filter: string = '') => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetBillingHeaderDetails?billing_header_id=${billing_header_id}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }
    } catch (error) {
        return error;
    }
};


export const GetBillingItemListDetailsEP = async (billing_header_id: number, bill_type: string, temp_bill_number: string = 'All', flag: string, status: boolean, org_id: number, installation_id: number, json_filter: string = '') => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetBillingItemListDetails?billing_header_id=${billing_header_id}&bill_type=${bill_type}&temp_bill_number=${temp_bill_number}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }
    } catch (error) {
        return error;
    }
};

export const CancelBillingByHeaderIdEP = async (billingJson: string, flag: string, status: boolean, org_id: number, installation_id: number) => {
    try {
        const res = await AxiosCore.post(`${fullPathv1}/CancelBillingByHeaderId?json_billing_lines=${billingJson}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }
    } catch (error) {
        return error;
    }
};

export const GetIPDBillingNavigatorDetailsEP = async (from_date: string, to_date: string, search_key: string, bill_status: string, flag: string, facility_id: number, status: boolean, org_id: number, installation_id: number) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetIPDBillingNavigatorDetails?from_date=${from_date}&to_date=${to_date}&facility_id=${facility_id}&search_key=${search_key}&bill_status=${bill_status}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }
    } catch (error) {
        return error;
    }
};

export const GetIPDBillDateListEP = async (billing_header_id: number, admission_number: string, status: boolean, org_id: number, installation_id: number) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetIPDBillDateList?billing_header_id=${billing_header_id}&admission_number=${admission_number}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }
    } catch (error) {
        return error;
    }
};


export const GetIPDTempBillListEP = async (billing_header_id: number, admission_number: string, bill_date: string, status: boolean, org_id: number, installation_id: number) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetIPDTempBillList?billing_header_id=${billing_header_id}&bill_date=${bill_date}&admission_number=${admission_number}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }
    } catch (error) {
        return error;
    }
};



export const DeleteBillingItemEP = async (billing_line_id: number, flag: string, status: boolean, org_id: number, installation_id: number) => {

    try {
        const res = await AxiosCore.post
            (`${fullPathv1}/DeleteBillingItem?billing_line_id=${billing_line_id}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);
        try {
            return {
                ...res.data, data: res.data.data
            };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};

export const GetRequisitionNavigatorDetailsEP = async (filter_json: string, flag: string, status: boolean, org_id: number, installation_id: number) => {

    try {
        const res = await AxiosCore.get
            (`${fullPathv1}/GetRequisitionNavigatorDetails?filter_json=${filter_json}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);
        try {
            return {
                ...res.data, data: res.data.data
            };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};

export const GetRequisitionLinesEP = async (
    requisition_header_id: number, price_list_id: number, customer_location_id: number,
    billing_date: string, flag: string, status: boolean, org_id: number, installation_id: number, jsonFilter: string = "") => {
    try {
        const res = await AxiosCore.get
            (`${fullPathv1}/GetRequisitionLines?requisition_header_id=${requisition_header_id}&price_list_id=${price_list_id}&customer_location_id=${customer_location_id}&billing_date=${billing_date}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${jsonFilter}`);
        try {
            return {
                ...res.data, data: res.data.data
            };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};

export const UpdateBillingLineByFlagEP = async (
    billingJson: string,
    flag: string,
    status: boolean,
    org_id: number,
    installation_id: number
) => {
    try {
        const res = await AxiosCore.post(
            `${fullPathv1}/UpdateBillingLineByFlag?json_billing_lines=${billingJson}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`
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

export const GetChargeCodeListEP = async (charge_code_id: number, charge_code: string, status: boolean, org_id: number, installation_id: number) => {

    try {
        const res = await AxiosCore.get
            (`${fullPathv1}/GetChargeCodeList?charge_code_id=${charge_code_id}&charge_code=${charge_code}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);
        try {
            return {
                ...res.data, data: res.data.data
            };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};

export const GetOPDPatientLastVisitDetailsEP = async (patient_id: number, department_id: number, bill_type: string, doctor_id: number, status: boolean, org_id: number, installation_id: number, json_filter: string = "") => {

    try {
        const res = await AxiosCore.get
            (`${fullPathv1}/GetOPDPatientLastVisitDetails?patient_id=${patient_id}&department_id=${department_id}&bill_type=${bill_type}&doctor_id=${doctor_id}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}`);
        try {
            return {
                ...res.data, data: res.data.data
            };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};

export const GetARTaxCalculationDetailsEP = async (
    item_id: number,
    batch_number: string,
    system_item_lot_number: string,
    uom_id: number,
    amount: number,
    quantity: number,
    state_id: number,
    status: boolean,
    org_id: number,
    installation_id: number
) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetARTaxCalculationDetails?item_id=${item_id}&batch_number=${batch_number}&system_item_lot_number=${system_item_lot_number}&uom_id=${uom_id}&amount=${amount}&quantity=${quantity}&state_id=${state_id}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`
        );

        try {
            return {
                ...res.data,
                data: res.data.data
            };
        } catch (eRes) {
            return { ...res.data };
        }
    } catch (error) {
        return error;
    }
};

export const GetBillingItemForReturnEP = async (billing_header_id: number, reference_number: string, bill_type: string, status: boolean, org_id: number, installation_id: number) => {

    try {
        const res = await AxiosCore.get
            (`${fullPathv1}/GetBillingItemForReturn?billing_header_id=${billing_header_id}&reference_number=${reference_number}&bill_type=${bill_type}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);
        try {
            return {
                ...res.data, data: res.data.data
            };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};

export const InsertBillingLineReturnItemEP = async (
    data: {
        json_return_item: string;
        bill_type: string;
        status: boolean;
        location_id?: number;
        json_filter?: string;
    }
) => {
    try {
        const res = await AxiosCore.post(
            `${fullPathv1}/InsertBillingLineReturnItem`,
            data
        );

        try {
            return {
                ...res.data,
                data: res.data.data
            };
        } catch (eRes) {
            return { ...res.data };
        }
    } catch (error) {
        return error;
    }
};

export const GetOPDReturnBillNavigatorListEP = async (from_date: string, to_date: string, search_key: string, bill_status: string, flag: string, status: boolean, org_id: number, installation_id: number) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetOPDReturnBillNavigatorList?from_date=${from_date}&to_date=${to_date}&search_key=${search_key}&bill_status=${bill_status}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }
    } catch (error) {
        return error;
    }
};

export const CheckTestResultExistsEP = async (
    billing_header_id: number,
    reference_id: number,
    patient_id: number,
    flag: string,
    status: boolean,
    org_id: number,
    installation_id: number
) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/CheckTestResultExists?billing_header_id=${billing_header_id}&reference_id=${reference_id}&patient_id=${patient_id}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`
        );

        try {
            return {
                ...res.data,
                data: res.data.data,
            };
        } catch (eRes) {
            return { ...res.data };
        }
    } catch (error) {
        return error;
    }
};

export const GetIPDFeeSetupListEP = async (
    patient_encounter_id: number,
    employee_id: number,
    billing_header_id: number,
    price_list_id: number,
    department_id: number,
    status: boolean,
    org_id: number,
    installation_id: number
) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetIPDFeeSetupList?patient_encounter_id=${patient_encounter_id}&billing_header_id=${billing_header_id}&price_list_id=${price_list_id}&employee_id=${employee_id}&department_id=${department_id}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`
        );

        try {
            return {
                ...res.data,
                data: res.data.data
            };
        } catch (eRes) {
            return { ...res.data };
        }
    } catch (error) {
        return error;
    }
};

export const GetRequisitionReturnNavListEP = async (
    filter_json: string,
    flag: string,
    status: boolean,
    org_id: number,
    installation_id: number
) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetRequisitionReturnNavList?filter_json=${filter_json}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`
        );

        try {
            return {
                ...res.data,
                data: res.data.data
            };
        } catch (eRes) {
            return { ...res.data };
        }
    } catch (error) {
        return error;
    }
};

export const GetItemForReqReturnEP = async (
    billing_header_id: number = 0,
    reference_number: string = "",
    bill_type: string = "",
    requisition_header_id: string = "",
    flag: string,
    status: boolean,
    org_id: number,
    installation_id: number,
    json_filter: string = ""
) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetItemForReqReturn?billing_header_id=${billing_header_id}` +
            `&reference_number=${reference_number}` +
            `&bill_type=${bill_type}` +
            `&requisition_header_id=${requisition_header_id}` +
            `&flag=${flag}` +
            `&status=${status}` +
            `&org_id=${org_id}` +
            `&installation_id=${installation_id}` +
            `&json_filter=${json_filter}`
        );

        try {
            return {
                ...res.data,
                data: res.data.data
            };
        } catch (eRes) {
            return { ...res.data };
        }
    } catch (error) {
        return error;
    }
};

export const GetPackageSubItemsByPackageIdEP = async (
    package_id: number,
    price_list_id: number,
    status: boolean,
    org_id: number,
    installation_id: number,
    flag: string = "",
    json_filter: string = ""
) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetPackageSubItemsByPackageId?package_id=${package_id}` +
            `&price_list_id=${price_list_id}` +
            `&flag=${flag}` +
            `&status=${status}` +
            `&org_id=${org_id}` +
            `&installation_id=${installation_id}` +
            `&json_filter=${json_filter}`
        );

        try {
            return {
                ...res.data,
                data: res.data.data
            };
        } catch (eRes) {
            return { ...res.data };
        }
    } catch (error) {
        return error;
    }
};

export const GetPackageDetailsByItemIdEP = async (
    price_list_id: number,
    item_id: number,
    package_id: number = 0,
    billing_line_id: number = 0,
    package_line_number: number = 0,
    status: boolean,
    org_id: number,
    installation_id: number,
    flag: string = "",
    json_filter: string = ""
) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetPackageDetailsByItemId?price_list_id=${price_list_id}` +
            `&item_id=${item_id}` +
            `&package_id=${package_id}` +
            `&billing_line_id=${billing_line_id}` +
            `&package_line_number=${package_line_number}` +
            `&flag=${flag}` +
            `&status=${status}` +
            `&org_id=${org_id}` +
            `&installation_id=${installation_id}` +
            `&json_filter=${json_filter}`
        );

        try {
            return {
                ...res.data,
                data: res.data.data
            };
        } catch (eRes) {
            return { ...res.data };
        }
    } catch (error) {
        return error;
    }
};

export const GetPackageReserveitemsByBillHeadIdEP = async (
    package_id: number,
    billing_header_id: number,
    package_line_number: number,
    price_list_id: number,
    patient_encounter_id: number,
    status: boolean,
    org_id: number,
    installation_id: number,
    flag: string = "",
    json_filter: string = ""
) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetPackageReserveitemsByBillHeadId?package_id=${package_id}` +
            `&billing_header_id=${billing_header_id}` +
            `&package_line_number=${package_line_number}` +
            `&price_list_id=${price_list_id}` +
            `&patient_encounter_id=${patient_encounter_id}` +
            `&flag=${flag}` +
            `&status=${status}` +
            `&org_id=${org_id}` +
            `&installation_id=${installation_id}` +
            `&json_filter=${json_filter}`
        );

        try {
            return {
                ...res.data,
                data: res.data.data
            };
        } catch (eRes) {
            return { ...res.data };
        }
    } catch (error) {
        return error;
    }
};


export const GetBilledPackageItemsEP = async (
    billing_header_id: number,
    package_line_number: number,
    bill_type: string,
    status: boolean,
    org_id: number,
    installation_id: number,
    flag: string = "",
    json_filter: string = ""
) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetBilledPackageItems?billing_header_id=${billing_header_id}` +
            `&package_line_number=${package_line_number}` +
            `&bill_type=${bill_type}` +
            `&flag=${flag}` +
            `&status=${status}` +
            `&org_id=${org_id}` +
            `&installation_id=${installation_id}` +
            `&json_filter=${json_filter}`
        );

        try {
            return {
                ...res.data,
                data: res.data.data
            };
        } catch {
            return { ...res.data };
        }
    } catch (error) {
        return error;
    }
};

export const InsertPackageItemsInBillingEP = async (
    data: IInsertPackageItemsInBillingEPRes
) => {
    try {
        const res = await AxiosCore.post(
            `${fullPathv1}/InsertPackageItemsInBilling`,
            data
        );

        try {
            return {
                ...res.data,
                data: res.data.data
            };
        } catch {
            return { ...res.data };
        }
    } catch (error) {
        return error;
    }
};

export const CancelPackageBillingItemByBillingLineIdEP = async (
    billingJson: string,
    flag: string,
    status: boolean,
    org_id: number,
    installation_id: number
) => {
    try {
        const res = await AxiosCore.post(
            `${fullPathv1}/CancelPackageBillingItemByBillingLineId?json_billing_lines=${billingJson}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`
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

export const InsertPackageReserveEP = async (
    data: IInsertPackageReserveEP
) => {
    try {
        const res = await AxiosCore.post(
            `${fullPathv1}/InsertPackageReserve`,
            data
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

export const UpdatePackageBilledItemsEP = async (data: IUpdatePackageBilledItemsEP) => {
    try {
        const res = await AxiosCore.post(`${fullPathv1}/UpdatePackageBilledItems`, data);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data };
        }
    } catch (error) {
        return error;
    }
};

export const RecalculateAutoBillingEP = async (
    billing_header_id: number,
    bill_type: string,
    patient_encounter_id: number,
    flag: string,
    status: boolean,
    org_id: number,
    installation_id: number
) => {

    try {
        const res = await AxiosCore.post(
            `${fullPathv1}/RecalculateAutoBilling` +
            `?billing_header_id=${billing_header_id}` +
            `&bill_type=${bill_type}` +
            `&patient_encounter_id=${patient_encounter_id}` +
            `&flag=${flag}` +
            `&status=${status}` +
            `&org_id=${org_id}` +
            `&installation_id=${installation_id}`
        );

        try {
            return {
                ...res.data,
                data: res.data.data
            };
        } catch (eRes) {
            return { ...res.data };
        }

    } catch (error) {
        return error;
    }
};

export const GetItemDetailWithCompositionEP = async (
    item_id: number,
    dept_id: number,
    flag: string,
    org_id: number,
    installation_id: number,
    json_filter: string = ""
) => {

    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetItemDetailWithComposition` +
            `?item_id=${item_id}` +
            `&dept_id=${dept_id}` +
            `&flag=${flag}` +
            `&org_id=${org_id}` +
            `&installation_id=${installation_id}` +
            `&json_filter=${json_filter}`
        );

        try {
            return {
                ...res.data,
                data: res.data.data
            };
        } catch (eRes) {
            return { ...res.data };
        }

    } catch (error) {
        return error;
    }
};