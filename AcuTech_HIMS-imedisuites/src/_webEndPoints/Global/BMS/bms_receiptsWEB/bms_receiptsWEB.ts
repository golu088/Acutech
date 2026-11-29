import { AxiosCore, vGlobalAPIPath } from "@acutech_WEP/Base/baseEndPoints";


const ControllerPath = `/BMS/bms_receipts`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`

export const GetSearchBillAgainstReceiptTypeEP = async (reference_type?: string, reference_number?: string, status?: boolean) => {

    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetSearchBillAgainstReceiptType?reference_type=${reference_type}&reference_number=${reference_number}&status=${status}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }
    } catch (error) {
        return error;
    }
};

