import { AxiosCore, vMasterAPIPath } from "@acutech_WEP/Base/baseEndPoints";
const ControllerPath = `/BMS/bms_item_price_lists`;
const fullPathv1 = `${vMasterAPIPath}/v1${ControllerPath}`





export const InsertUpdateItemPriceListEP = async (request: any) => {
    try {
        const res = await AxiosCore.post(`${fullPathv1}/InsertUpdateItemPriceList`, request);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};