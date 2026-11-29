import { AxiosCore, vFormsAPIPath } from "@acutech_WEP/Base/baseEndPoints";

const ControllerPath: string = `/DMS/dms_patient_test_result`;
const fullPathv1 = `${vFormsAPIPath}/v1${ControllerPath}`;

export const GetPathologyIPDPatientEP = async (
  flag_for: string,
  from_date: string | null,
  to_date: string | null,
  searchstring: string,
  save_status: string,
  approve_status: string,
  sample_collection_flag: string,
  department_group_id: number,
  category_ids: string,
  status_id: number,
  approval_status_id: number,
  status: boolean,
  installation_id: number = 1,
  org_id: number = 5,
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetPathologyIPDPatient?flag_for=${flag_for}&from_date=${from_date}&to_date=${to_date}&searchstring=${searchstring}&save_status=${save_status}&approve_status=${approve_status}&sample_collection_flag=${sample_collection_flag}&department_group_id=${department_group_id}&category_ids=${category_ids}&status_id=${status_id}&approval_status_id=${approval_status_id}&status=${status}&installation_id=${installation_id}&org_id=${org_id}`,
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

export const InsertUpdatePatientPathoTestResultsEP = async (jsonObj: any) => {
  try {
    const res = await AxiosCore.post(
      `${fullPathv1}/InsertUpdatePatientPathoTestResults`,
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

export const GetPathologyOPDPatientEP = async (
  flag_for: string,
  from_date: string | null,
  to_date: string | null,
  searchstring: string,
  save_status: string,
  approve_status: string,
  sample_collection_flag: string,
  department_group_id: number,
  category_ids: string,

  status_id: number,
  approval_status_id: number,
  status: boolean,
  installation_id: number = 1,
  org_id: number = 5,
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetPathologyOPDPatient?flag_for=${flag_for}&from_date=${from_date}&to_date=${to_date}&searchstring=${searchstring}&save_status=${save_status}&approve_status=${approve_status}&sample_collection_flag=${sample_collection_flag}&department_group_id=${department_group_id}&category_ids=${category_ids}&status_id=${status_id}&approval_status_id=${approval_status_id}&status=${status}&installation_id=${installation_id}&org_id=${org_id}`,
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

export const GetIPDTestItemDetailsEP = async (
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
      `${fullPathv1}/GetIPDTestItemDetails?flag_for=${flag_for}&billing_header_id=${billing_header_id}&temp_bill=${temp_bill}&sample_collection_flag=${sample_collection_flag}&test_category_id=${test_category_id}&department_group_id=${department_group_id}&status=${status}&installation_id=${installation_id}&org_id=${org_id}`,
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

export const GetOPDTestItemDetailsEP = async (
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
      `${fullPathv1}/GetOPDTestItemDetails?flag_for=${flag_for}&billing_header_id=${billing_header_id}&sample_collection_flag=${sample_collection_flag}&test_category_id=${test_category_id}&department_group_id=${department_group_id}&status=${status}&installation_id=${installation_id}&org_id=${org_id}`,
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

export const GetPathologySetupEP = async (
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
      `${fullPathv1}/GetPathologySetup?flag_for=${flag_for}&billing_line_id_with_test_type=${billing_line_id_with_test_type}&age=${age}&gender=${gender}&patient_test_result_line_ids=${patient_test_result_line_ids}&patient_test_result_ids=${patient_test_result_ids}&status=${status}&json_filter=${json_filter}`,
    );
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {}
};

export const GetPathologyTestResultEP = async (
  flag_for: string,
  patient_test_result_id: number,
  billing_line_id_with_test_type: string,
  age: number,
  gender: string,
  age_stream: string,
  report_date: string,
  status: boolean,
  json_filter: string,
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetPathologyTestResult?flag_for=${flag_for}&patient_test_result_id=${patient_test_result_id}&billing_line_id_with_test_type=${billing_line_id_with_test_type}&age=${age}&gender=${gender}&age_stream=${age_stream}&report_date=${report_date}&status=${status}&json_filter=${json_filter}`,
    );
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {}
};

export const UpdatePathoPatientResultApprovalStatusEP = async (
  jsonObj: any,
) => {
  try {
    const res = await AxiosCore.post(
      `${fullPathv1}/UpdatePathoPatientResultApprovalStatus`,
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

export const GetPatientLastResultListEP = async (
  flag: string,
  patient_id: number,
  test_component_id: number,

  status: boolean,
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetPatientLastResultList?flag=${flag}&patient_id=${patient_id}&test_component_id=${test_component_id}&status=${status}`,
    );
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {}
};
export const GetPatientSavingStatusResultEP = async (
  flag: string,
  billing_header_id: number,
  temp_bill_no: string,

  status: boolean,
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetPatientSavingStatusResult?flag=${flag}&billing_header_id=${billing_header_id}&temp_bill_no=${temp_bill_no}&status=${status}`,
    );
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {}
};
