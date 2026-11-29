import { AxiosCore, vFormsAPIPath } from "@acutech_WEP/Base/baseEndPoints";

const ControllerPath: string = `/BMS/bms_money_receipt_adjustment`;
const fullPathv1 = `${vFormsAPIPath}/v1${ControllerPath}`;

export const GetPatientAdjusmentListsEP = async (
    from_date: Date | string,
    to_date: Date | string,
    search_string?: string,
    balance_amount?: string,
    json_filter?: string,
    status?: boolean,
    org_id: number = 5,
    installation_id: number = 1
) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetPatientAdjusmentLists?from_date=${from_date}&to_date=${to_date}&search_key=${search_string}&balance_amount=${balance_amount}&json_filter=${json_filter}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`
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

export const GetPatientBillDueDetailEP = async (
    from_date?: string | null,
    to_date?: string | null,
    patient_id?: number | null | string,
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
        const res = await AxiosCore.get(`${fullPathv1}/GetPatientBillDueDetail?from_date=${from_date}&to_date=${to_date}&patient_id=${patient_id}&patient_encounter_id=${patient_encounter_id}&billing_header_id=${billing_header_id}&bill_type=${bill_type}&search_key=${search_key}&only_final=${only_final}&json_filter=${json_filter}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};
