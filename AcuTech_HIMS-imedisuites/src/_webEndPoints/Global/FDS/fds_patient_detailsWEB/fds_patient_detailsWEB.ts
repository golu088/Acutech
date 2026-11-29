import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";

const ControllerPath: string = `/FDS/fds_patients`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`;

// Added By Pradum On 03 Feb 2024
export const GetPatientDetailsAginstAdmissionRegistrationEP = async (
  refernceNumber: string,
  flag: boolean,
  status: boolean,
  org_id: number,
  installation_id: number
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetPatientDetailsAginstAdmissionRegistration?reference_number=${refernceNumber}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`
    );

    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
    // return error;
  }
};

// Added By Pradum On 02 Feb 2024
export const GetPatientAdmissionBillDetailsEP = async (
  patient_id: number,
  patient_encounter_id: number,
  admission_number: string = "",
  ssn: string = "",
  billing_header_id: number | null = null
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetPatientAdmissionBillDetails?patient_id=${patient_id}&patient_encounter_id=${patient_encounter_id}&json_filter={"admission_number":"${admission_number}", "ssn":"${ssn}","billing_header_id":${billing_header_id}}`
    );

    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
    // return error;
  }
};

// Added By Pradum On 10 July 2024
export const GetPatientRegistrationDetailsEP = async (
  patient_id: number,
  ssn: string,
  abha_number: string = "",
  abha_username: string = "",
  status: boolean = true,
  installation_id: number = 1,
  org_id: number = 5,
  json_filter: JSON | string = ''
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetPatientRegistrationDetails?patient_id=${patient_id}&ssn=${ssn}&abha_number=${abha_number}&abha_username=${abha_username}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}`
    );

    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
    // return error;
  }
};

export const GetPatientQuickSearchEP = async (
  flag: string, reference_number: string | null = '',

  patient_id: number | null, ssn: string | null, admission_number: string | null, patient_encounter_id: number | null, top: string,
  search_key: string | null = null, status: boolean,
  installation_id: number = 1,
  org_id: number = 5, json_filter: string = ''
) => {
  try {


    const res = await AxiosCore.get(
      `${fullPathv1}/GetPatientQuickSearch?flag=${flag}&reference_number=${reference_number}&top=${top}&org_id=${org_id}&installation_id=${installation_id}&patient_id=${patient_id}&patient_encounter_id=${patient_encounter_id}&json_filter=${json_filter}`
    );

    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
    // return error;
  }
};

export const GetSpouseDetailsAgainstRegEP = async (
  patient_id: number = 0,
  booking_id: number = 0,
  uhid: string = "",
  status: boolean = true,

) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetSpouseDetailsAgainstReg?patient_id=${patient_id}&booking_id=${booking_id}&uhid=${uhid}&status=${status}`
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

export const GetMemoOPDDetailsEP = async (
  billing_header_id: number = 0,
  status: boolean = true,
  org_id: number = 5,
  installation_id: number = 1,
  json_filter: string = ''
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetMemoOPDDetails?billing_header_id=${billing_header_id}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}`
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
export const GetBokingDetailsEP = async (
  service_booking_id: number = 0,
  status: boolean = true,
  org_id: number = 5,
  installation_id: number = 1,
  json_filter: string = ''
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetBokingDetails?service_booking_id=${service_booking_id}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}`
    );

    try {
      return res.data;
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
  }
};