import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";

const ControllerPath = `/BMS/bms_item_price_list`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`;

export const GetPriceDetailAgainstItemEP = async (
  flag: string,
  item_code: string,
  billing_date: string,
  status: boolean,
  org_id: number = 1,
  installation_id: number = 5
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetPriceDetailAgainstItem?flag=${flag}&item_code=${item_code}&billing_date=${billing_date}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`
    );
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
    //  alert(error);
    // return await ResponseDataAsync(error.response?.status, {}, error.response.data);
    return error;
  }
};




export const GetBillingPriceListDetailsEP = async (
  item_id: number,
  price_list_id: number,
  customer_location_id: number,
  billing_date: string,
  status: boolean,
  org_id: number = 1,
  installation_id: number = 5,
 json_filter: string='',
 department_id:number = 0,
 patient_id:number = 0
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetBillingPriceListDetails?item_id=${item_id}&price_list_id=${price_list_id}&customer_location_id=${customer_location_id}&billing_date=${billing_date}&status=${status}&installation_id=${installation_id}&org_id=${org_id}&json_filter=${json_filter}&department_id=${department_id}&patient_id=${patient_id}`
    );
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
    //  alert(error);
    // return await ResponseDataAsync(error.response?.status, {}, error.response.data);
    return error;
  }
};
