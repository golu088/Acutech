import { AxiosCore, AxiosMaster, vFormsAPIPath, vMasterAPIPath } from "@acutech_WEP/Base/baseEndPoints";

const ControllerPath = '/IMS/IMS_items';
const fullPathv1 = `${vMasterAPIPath}/v1${ControllerPath}`;

export const InsertUpdateItemsEP = async (request: any) => {
  try {
    const res = await AxiosCore.post(`${fullPathv1}/InsertUpdateItems`, request);
    debugger
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data }
    }

  } catch (error) {
    return error;
  }
};
export const GetItemDetailsEP = async (item_id: number, status: boolean) => {
  try {
    const res = await AxiosCore.get(`${fullPathv1}/GetItemDetails?item_id=${item_id}&status=${status}`);
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data }
    }

  } catch (error) {
    return error;
  }
};

export const GetDefaultChargesEP = async (department_code: string, status: boolean) => {
  try {
    const res = await AxiosCore.get(`${fullPathv1}/GetDefaultCharges?department_code=${department_code}&status=${status}`);
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data }
    }

  } catch (error) {
    return error;
  }
};






