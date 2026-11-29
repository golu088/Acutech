import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";

const ControllerPath = `/BMS/bms_price_lists`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`;

export const GetPriceListEP = async (
  status: boolean,
  org_id: number,
  installation_id: number,
  json_filter: string = ""
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetPriceList?status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}`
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
export const GetPriceListDetailsEP = async (
  item_id: number,
  price_list_id: number,
  booking_id: number,
  billing_date: string,
  customer_location_id: number = 0,
  status: boolean,
  org_id: number,
  installation_id: number,
  json_filter: string = '',
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetPriceListDetails?item_id=${item_id}&customer_location_id=${customer_location_id}&price_list_id=${price_list_id}&billing_date=${billing_date}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&booking_id=${booking_id}&json_filter=${json_filter}`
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

export const GetPriceItemAgainstPriceListEP = async (
  billing_date: string,
  price_list_id: number,
  flag: string,
  status: boolean,
  org_id: number,
  installation_id: number,
  customer_location_id?: number,
  facility_id?: number,
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetPriceItemAgainstPriceList?billing_date=${billing_date}&price_list_id=${price_list_id}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&customer_location_id=${customer_location_id ?? 0}&facility_id=${facility_id ?? 0}`
    );

    try {
      return { ...res.data, data: res.data.data };
    } catch {
      return { ...res.data };
    }
  } catch (error) {
    return error;
  }
};
