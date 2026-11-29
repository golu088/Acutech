import { enumHttpData, JSON2QueryParam } from "@acutech_utils/appConstants";
import { AxiosCore, vTaskAPIPath } from "../../../Base/baseEndPoints";
import { ResponseDataAsync } from "@acutech_WEP/IGlobal/ICommon_WEP";
import { ABDMDataUploaderRequestModel, IABDMPushDataEP } from "@acutech_modules/SYM/sym_abdm_data_transfer/Isym_abdm_data_transfer";
const ControllerPath = `/HIU/sym_abdm_data_upload_header`;
const fullPathv1 = `${vTaskAPIPath}/v1${ControllerPath}`;

export const GetAbdmDataUploadHeaderListEP = async (
  flag: string,
  abdm_data_upload_header_id: number,
  org_id: number,
  installation_id: number,
  jsonFilter: string | null = ''
) => {
  try {
    const res = await AxiosCore.post(
      `${fullPathv1}/GetAbdmDataUploadHeaderList?flag=${flag}&abdm_data_upload_header_id=${abdm_data_upload_header_id}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${jsonFilter}`,);
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
    return error;
  }
};

export const GetAbdmDataUploaderCountEP = async (
  flag: string,
  org_id: number,
  installation_id: number,
  jsonFilter: string | null = ''
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetAbdmDataUploaderCount?flag=${flag}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${jsonFilter}`,);
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
    return error;
  }
};


export const GetAbdmDataUploadHeaderJSONDetailEP = async (payload: ABDMDataUploaderRequestModel) => {
  try {
    const res = await AxiosCore.post(
      `${fullPathv1}/GetAbdmDataUploadHeaderJSONDetail`, payload);
    try {
      return { ...res.data, data: res.data };
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
    return error;
  }
};

export const ABDMPushDataEP = async (payload: IABDMPushDataEP) => {
  try {
    const res = await AxiosCore.post(
      `${fullPathv1}/ABDMPushData`, payload);
    try {
      return res.data;
    } catch (eRes) {
      return res.data;
    }
  } catch (error) {
    return error;
  }
};


