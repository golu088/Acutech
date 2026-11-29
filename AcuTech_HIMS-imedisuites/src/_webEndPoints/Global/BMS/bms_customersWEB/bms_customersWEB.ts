import { format } from "date-fns";
import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";

const ControllerPath = `/BMS/bms_customers`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`;

export const GetCustomersEP = async (
  customer_id: number = 0,
  customer_type_id: number = 0,
  customer_code: string = "",
  customer_type_code: string = "",
  search_key: string = "",
  flag: string = "",
  status: boolean = true,
  org_id: number = 5,
  installation_id: number = 1,
   json_filter: string = '',
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetCustomers?customer_id=${customer_id}&customer_type_id=${customer_type_id}&customer_code=${customer_code}&customer_type_code=${customer_type_code}&search_key=${search_key}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}`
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

export const GetBillingCustomerCountEP = async (
  fromDate: Date = new Date(),
  toDate: Date = new Date(),
  flag: string = "",
  status: boolean = false,
  location_id: number = 0,
  org_id: number = 0,
  installation_id: number = 0
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetBillingCustomerCount?flag=${flag}&status=${status}&location_id=${location_id}&org_id=${org_id}&installation_id=${installation_id}&from_date=${fromDate?.toISOString()}&to_date=${toDate?.toISOString()}`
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

export const GetCustomerItemDetailsEP = async (
  customer_id: number = 0,
  customer_location_id: number = 0,
  item_id: number = 0,
  flag: string = "",
  status: boolean = true,
  org_id: number = 5,
  installation_id: number = 1
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetCustomerItemDetails?customer_id=${customer_id}&customer_location_id=${customer_location_id}&item_id=${item_id}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`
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
