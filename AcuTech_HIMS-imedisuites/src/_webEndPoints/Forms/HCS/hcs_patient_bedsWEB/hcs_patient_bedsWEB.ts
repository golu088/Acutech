import { AxiosCore, vFormsAPIPath, } from "../../../Base/baseEndPoints";
import { InsertUpdateBedTransfer } from "./Ihcs_patient_bedsWEB";

const ControllerPath = `/HCS/hcs_patient_beds`;
const fullPathv1 = `${vFormsAPIPath}/v1${ControllerPath}`

export const GetPatientBedInfoEP = async (bed_id: Number, status: boolean) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetPatientBedInfo?bed_id=${bed_id}&status=${status}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }
    } catch (error) {
        return error;
    }
};

export const GetPatientBedListEP = async (search_key: string, flag: string, status: boolean, org_id: number, installation_id: number, json_filter: string) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetPatientBedList?search_key=${search_key}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }
    } catch (error) {
        return error;
    }
};

// added by Sakshi on 23-apr-25
export const GetPatientBedHistoryEP = async (patient_encounter_id: number, flag: string, status: boolean, org_id: number, installation_id: number, json_filter: string) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetPatientBedHistory?patient_encounter_id=${patient_encounter_id}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }
    } catch (error) {
        return error;
    }
};

export const GetTransferBedListEP = async (facility_id: number, search_key: string, flag: string, status: boolean, org_id: number, installation_id: number, json_filter: string) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetTransferBedList?facility_id=${facility_id}&search_key=${search_key}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }
    } catch (error) {
        return error;
    }
};

export const InsertUpdateBedTransferEP = async (request: InsertUpdateBedTransfer) => {
    try {
        const res = await AxiosCore.post(`${fullPathv1}/InsertUpdateBedTransfer`, request);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};


export const GetAdmissionDetailsAgainstBillDateEP = async (
  patient_encounter_id: number,
  billing_date: string,
  flag: string,
  status: boolean,
  org_id: number,
  installation_id: number,
  json_filter: string
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetAdmissionDetailsAgainstBillDate?patient_encounter_id=${patient_encounter_id}&billing_date=${billing_date}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}`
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









