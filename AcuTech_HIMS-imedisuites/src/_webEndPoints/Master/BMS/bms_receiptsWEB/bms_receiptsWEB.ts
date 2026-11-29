import { AxiosCore, vMasterAPIPath } from "../../../Base/baseEndPoints";


const ControllerPath = `/BMS/bms_receipts`;
const fullPathv1 = `${vMasterAPIPath}/v1${ControllerPath}`

export const GetReceiptBillsEP = async (billing_header_id?: Number, receipt_number?: string, receipt_type?: string, billing_number?: string, receipt_mode?: string, status?: boolean, org_id?: number, installation_id?: number) => {

    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetReceiptBills?billing_header_id=${billing_header_id}&receipt_number=${receipt_number}&receipt_type=${receipt_type}&billing_number=${billing_number}&receipt_mode=${receipt_mode}&status=${status}&&org_id=${org_id}&installation_id=${installation_id}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};
