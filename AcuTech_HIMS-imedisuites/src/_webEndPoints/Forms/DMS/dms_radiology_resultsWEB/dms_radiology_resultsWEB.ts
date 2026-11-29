import { AxiosCore, vFormsAPIPath } from "@acutech_WEP/Base/baseEndPoints";

const ControllerPath: string = `/DMS/dms_radiology_results`;
const fullPathv1 = `${vFormsAPIPath}/v1${ControllerPath}`;

// Added By Pradum On 09 Feb 2024
export const GetRadiologyNumericResultsEP = async (
  ssn?: string | number | null | undefined,
  patient_encounter_id?: number | null | undefined,
  fromDate?: string | null,
  toDate?: string | null,
  status?: boolean,
  org_id?: number,
  installation_id?: number,
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetRadiologyNumericResults?ssn=${ssn}&patient_encounter_id=${patient_encounter_id}&fromDate=${fromDate}&toDate=${toDate}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`,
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

export const GetRadiologyOPDPatientEP = async (
  flag_for: string,
  from_date: string | null,
  to_date: string | null,
  searchstring: string,
  save_status: string,
  approve_status: string,
  sample_collection_flag: string,
  department_group_id: number,
  category_id: number,
  department_ids: string,
  status_id: number,
  approval_status_id: number,
  status: boolean,
  installation_id: number = 1,
  org_id: number = 5,
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetRadiologyOPDPatient?flag_for=${flag_for}&from_date=${from_date}&to_date=${to_date}&searchstring=${searchstring}&save_status=${save_status}&approve_status=${approve_status}&sample_collection_flag=${sample_collection_flag}&department_group_id=${department_group_id}&category_id=${category_id}&department_ids=${department_ids}&status_id=${status_id}&approval_status_id=${approval_status_id}&status=${status}&installation_id=${installation_id}&org_id=${org_id}`,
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

export const GetRadiologyIPDPatientEP = async (
  flag_for: string,
  from_date: string | null,
  to_date: string | null,
  searchstring: string,
  save_status: string,
  approve_status: string,
  sample_collection_flag: string,
  department_group_id: number,
  category_id: number,
  department_ids: string,
  status_id: number,
  approval_status_id: number,
  status: boolean,
  installation_id: number = 1,
  org_id: number = 5,
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetRadiologyIPDPatient?flag_for=${flag_for}&from_date=${from_date}&to_date=${to_date}&searchstring=${searchstring}&save_status=${save_status}&approve_status=${approve_status}&sample_collection_flag=${sample_collection_flag}&department_group_id=${department_group_id}&category_id=${category_id}&department_ids=${department_ids}&status_id=${status_id}&approval_status_id=${approval_status_id}&status=${status}&installation_id=${installation_id}&org_id=${org_id}`,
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

export const GetIPDRadiologyTestItemDetailsEP = async (
  flag_for: string,
  billing_header_id: number,
  temp_bill: string | null,
  sample_collection_flag: string,
  test_category_id: number,

  department_group_id: number,
  status: boolean,

  installation_id: number = 1,
  org_id: number = 5,
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetIPDRadiologyTestItemDetails?flag_for=${flag_for}&billing_header_id=${billing_header_id}&temp_bill=${temp_bill}&sample_collection_flag=${sample_collection_flag}&test_category_id=${test_category_id}&department_group_id=${department_group_id}&status=${status}&installation_id=${installation_id}&org_id=${org_id}`,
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

export const GetOPDRadiologyTestItemDetailsEP = async (
  flag_for: string,
  billing_header_id: number,

  sample_collection_flag: string,
  test_category_id: number,

  department_group_id: number,
  status: boolean,

  installation_id: number = 1,
  org_id: number = 5,
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetOPDRadiologyTestItemDetails?flag_for=${flag_for}&billing_header_id=${billing_header_id}&sample_collection_flag=${sample_collection_flag}&test_category_id=${test_category_id}&department_group_id=${department_group_id}&status=${status}&installation_id=${installation_id}&org_id=${org_id}`,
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

export const GetRadiologySetupEP = async (
  flag_for: string,
  billing_line_id_with_test_type: string,
  age: number,
  gender: string,
  patient_test_result_line_ids: string,
  patient_test_result_ids: string,
  status: boolean,
  json_filter: string,
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetRadiologySetup?flag_for=${flag_for}&billing_line_id_with_test_type=${billing_line_id_with_test_type}&age=${age}&gender=${gender}&patient_test_result_line_ids=${patient_test_result_line_ids}&patient_test_result_ids=${patient_test_result_ids}&status=${status}&json_filter=${json_filter}`,
    );
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {}
};

export const GetRadiologyTestResultEP = async (
  flag_for: string,
  patient_test_result_id: number,
  billing_line_id_with_test_type: string,
  age: number,
  gender: string,
  age_stream: string,
  report_date: string | null = null,
  userId: number,
  session_id: string,
  language_id: number,
  location_id: number,
  installation_id: number,
  org_id: number,
  status: boolean,
  json_filter: string,
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetRadiologyTestResult?flag_for=${flag_for}&patient_test_result_id=${patient_test_result_id}&billing_line_id_with_test_type=${billing_line_id_with_test_type}&age=${age}&gender=${gender}&age_stream=${age_stream}&report_date=${report_date}&status=${status}&userId=${userId}&session_id=${session_id}&language_id=${language_id}&location_id=${location_id}&installation_id=${installation_id}&org_id=${org_id}&json_filter=${json_filter}`,
    );
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {}
};

export const InsertUpdatePatientRadiologyTestResultsEP = async (
  jsonObj: any,
) => {
  try {
    const res = await AxiosCore.post(
      `${fullPathv1}/InsertUpdatePatientRadiologyTestResults`,
      jsonObj,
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

export const GetRadioloyTempleteListDetailEP = async (
  flag_for: string,
  item_id: number,
  template_id: number,

  userId: number,
  session_id: string,
  language_id: number,
  location_id: number,
  installation_id: number,
  org_id: number,
  status: boolean,
  json_filter: string,
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetRadioloyTempleteListDetail?flag_for=${flag_for}&item_id=${item_id}&template_id=${template_id}&status=${status}&userId=${userId}&session_id=${session_id}&language_id=${language_id}&location_id=${location_id}&installation_id=${installation_id}&org_id=${org_id}&json_filter=${json_filter}`,
    );
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {}
};
export const InsertUpdateRadioTempleteEP = async (jsonObj: any) => {
  try {
    const res = await AxiosCore.post(
      `${fullPathv1}/InsertUpdateRadioTemplete`,
      jsonObj,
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
export const UpdateRadioPatientResultApprovalStatusEP = async (
  jsonObj: any,
) => {
  try {
    const res = await AxiosCore.post(
      `${fullPathv1}/UpdateRadioPatientResultApprovalStatus`,
      jsonObj,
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
