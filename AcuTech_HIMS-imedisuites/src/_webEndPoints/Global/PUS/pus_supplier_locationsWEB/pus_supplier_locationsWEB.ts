import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";

//todo FMS-PUS Raja
const ControllerPath = `/FMS/pus_supplier_locations`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`


export const GetSupplierLocationEP = async (supplier_id:number,status: Boolean) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetSupplierLocation?supplier_id=${supplier_id}&status=${status}`);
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