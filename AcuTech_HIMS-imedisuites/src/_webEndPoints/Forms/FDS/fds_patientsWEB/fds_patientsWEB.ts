import { pid } from "process";
import {
  AxiosCore,
  vFormsAPIPath,
  vGlobalAPIPath,
} from "../../../Base/baseEndPoints";
import { ISaveUpdatePatientreg } from "./Ifds_patientsWEB";

const ControllerPath: string = `/FDS/fds_patients`;
const fullPathv1 = `${vFormsAPIPath}/v1${ControllerPath}`;

export const InsertUpdateRegistrationEP = async (
  request: ISaveUpdatePatientreg,
) => {
  try {
    const res = await AxiosCore.post(
      `${fullPathv1}/InsertUpdateRegistration`,
      request,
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

export const GetPatientListDetailsEP = async (
  flag: string | null = null,
  open_by_view: string,
  patient_id: number = 0,
  ssn: string = "",
  from_date: Date | string = "",
  to_date: Date | string = "",
  search_string: string = "",
  status: boolean = true,
  json_filter: string = "",
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetPatientListDetails?flag=${flag}&open_by_view=${open_by_view}&patient_id=${patient_id}&ssn=${ssn}&from_date=${from_date}&to_date=${to_date}&search_string=${search_string}&status=${status}&json_filter=${json_filter}`,
    );

    try {
      return res.data;
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
    // return error;
  }
};

export const GetChargesEP = async (
  flag: string | null = null,
  patient_id: number = 0,
  customer_location_id: number = 0,

  department_id: number = 0,
  doctor_id: number = 0,

  status: boolean = true,
  json_filter: string = "",
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetCharges?flag=${flag}&patient_id=${patient_id}&customer_location_id=${customer_location_id}&department_id=${department_id}&doctor_id=${doctor_id}&status=${status}&json_filter=${json_filter}`,
    );

    try {
      return res.data;
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
    // return error;
  }
};

export const GetConsultationBillDetailsEP = async (
  flag: string | null = null,
  billing_line_id: number = 0,

  status: boolean = true,
  json_filter: string = "",
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetConsultationBillDetails?flag=${flag}&billing_line_id=${billing_line_id}&status=${status}&json_filter=${json_filter}`,
    );

    try {
      return res.data;
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
    // return error;
  }
};

export const GetConsultationBillsEP = async (
  flag: string | null = null,

  patient_id: number = 0,
  bill_number: string = "",
  status: boolean = true,
  json_filter: string = "",
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetConsultationBills?flag=${flag}&patient_id=${patient_id}&bill_number=${bill_number}&status=${status}&json_filter=${json_filter}`,
    );

    try {
      return res.data;
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
    // return error;
  }
};

export const InsertUpdateConsultationEP = async (request: any) => {
  try {
    const res = await AxiosCore.post(
      `${fullPathv1}/InsertUpdateConsultation`,
      request,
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
