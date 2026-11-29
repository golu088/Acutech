import { AxiosCore, vMasterAPIPath } from "../../../Base/baseEndPoints";


const ControllerPath = `/BMS/bms_payments`;
const fullPathv1 = `${vMasterAPIPath}/v1${ControllerPath}`

export const GetPaymentBillsEP = async (billing_header_id?: Number, payment_number?: string, payment_type?: string, billing_number?: string, payment_mode?: string, status?: boolean, org_id?: number, installation_id?: number) => {

    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetPaymentBills?billing_header_id=${billing_header_id}&payment_number=${payment_number}&payment_type=${payment_type}&billing_number=${billing_number}&payment_mode=${payment_mode}&status=${status}&&org_id=${org_id}&installation_id=${installation_id}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};
