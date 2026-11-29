// import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";

import { AxiosCore, vGlobalAPIPath } from "@acutech_WEP/Base/baseEndPoints";


const ControllerPath = `/PUS/pus_suppliers`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`

export const GetSupplierTypesEP = async (disease_group_name: string, status: boolean, org_id: number, installation_id: number) => {

  try {
    const res = await AxiosCore.get(`${fullPathv1}/GetSupplierTypes?status=${status}&&org_id=${org_id}&installation_id=${installation_id}`);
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


export const GetSuppliersEP = async (flag_for: string, json_filter: JSON | string = '', status: boolean, org_id: number, installation_id: number) => {

  try {
    const res = await AxiosCore.get(`${fullPathv1}/GetSuppliers?flag_for=${flag_for}&json_filter=${json_filter}&status=${status}&&org_id=${org_id}&installation_id=${installation_id}`);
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