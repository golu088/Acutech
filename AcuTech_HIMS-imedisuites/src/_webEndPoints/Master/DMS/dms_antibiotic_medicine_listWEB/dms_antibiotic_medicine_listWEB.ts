import { AxiosCore, AxiosMaster, vFormsAPIPath, vMasterAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import { IjsonObjantibiotic } from "./Idms_antibiotic_medicine_listWEB";

const ControllerPath = '/DMS/dms_antibiotic_medicine_list';
const fullPathv1 = `${vMasterAPIPath}/v1${ControllerPath}`;
export const InsertUpdateAntibioticMedicineListEP = async (request: IjsonObjantibiotic) => {
  try {
    const res = await AxiosCore.post(`${fullPathv1}/InsertUpdateAntibioticMedicineList`, request);
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data }
    }

  } catch (error) {
    return error;
  }
};

export const GetAntibioticMedicineListEP = async (from_date?: Date | string, to_date?: Date | string, search_string: string = '', status?: boolean, org_id?: number, installation_id?: number) => {
  try {
    const res = await AxiosCore.get(`${fullPathv1}/GetAntibioticMedicineList?from_date=${from_date}&to_date=${to_date}&search_string=${search_string}&status=${status}&&org_id=${org_id}&installation_id=${installation_id}`);
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data }
    }

  } catch (error) {
    return error;
  }
};

export const GetAntibioticMedicineDetailsEP = async (anti_medicine_list_id: number | null | undefined, status: boolean) => {
  try {
    const res = await AxiosCore.get(`${fullPathv1}/GetAntibioticMedicineDetails?anti_medicine_list_id=${anti_medicine_list_id}&status=${status}`);
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data }
    }

  } catch (error) {
    return error;
  }
};