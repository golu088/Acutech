import { AxiosCore, AxiosMaster, vFormsAPIPath, vMasterAPIPath } from "@acutech_WEP/Base/baseEndPoints";

const ControllerPath='/PUS/pus_item_shipment';
const fullPathv1=`${vFormsAPIPath}/v1${ControllerPath}`;

      export const InsertUpdateItemShipmentEP = async (request: any) => {
          try {
            const res = await AxiosCore.post(`${fullPathv1}/InsertUpdateItemShipment`,request);
            try{
              return { ...res.data, data:res.data.data };
            }catch(eRes){
              return { ...res.data}
            }
                   
          } catch (error) {
           return error;
          }
        };


export const GetItemShipmentListEP = async (from_date: string, to_date: string, search_key: string, flag: string, status: boolean, org_id: number, installation_id: number) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetItemShipmentList?from_date=${from_date}&to_date=${to_date}&search_key=${search_key}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }
    } catch (error) {
        return error;
    }
};