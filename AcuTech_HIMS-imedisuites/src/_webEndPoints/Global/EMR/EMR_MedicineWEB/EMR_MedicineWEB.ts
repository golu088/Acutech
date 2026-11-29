import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";

const ControllerPath: string = `/EMR/emr_medicines`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`;

// Added By Pradum On 02 Feb 2024
export const GetMedicineTypesEP = async (medicine_type_code: string) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetMedicineType?medicine_type_code=${medicine_type_code}&status=true`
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

// Added By Pradum On 02 Feb 2024
export const GetMedicinesEP = async (
  medicineName: string,
  org_id: number = 0,
  installation_id: number = 0,
  status: boolean = true,
  medicine_type_id: number = 0,
  medicine_type_code: string = ''
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetMedicines?medicine_name=${medicineName}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&medicine_type_id=${medicine_type_id}&medicine_type_code=${medicine_type_code ?? ''}`
    );
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
    //alert(error);
    return await error;
  }
};

// Added By Pradum On 02 Feb 2024
export const GetDrugRoutesEP = async (
  status: boolean,
  location_id: number,
  org_id: number,
  installation_id: number
) => {
  try {
    const res = await AxiosCore.get(`${fullPathv1}/GetDrugRoute?location_id=${location_id}&status=${status}&&org_id=${org_id}&installation_id=${installation_id}`);
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
    //alert(error);
    return error;
  }
};


export const GetSnomedEP = async (
  status: boolean,
) => {
  try {
    const res = await AxiosCore.get(`${fullPathv1}/GetSnomed?status=true`);
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
    //alert(error);
    return error;
  }
};
