import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";

const ControllerPath = `/EMS/ems_employees`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`;

export const GetEmploymentTypesEP = async (status: Boolean) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetEmployeeTypes?status=${status}&installation_id=1`
    );
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }

    //  return await ResponseDataAsync(enumHttpData.OK, res.data);
  } catch (error) {
    //  alert(error);
    // return await ResponseDataAsync(error.response?.status, {}, error.response.data);
    return error;
  }
};

export const GetEmployeesEP = async (
  status: Boolean,
  flag: String,
  employee_id?: number
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetEmployees?flag_for=${flag} &status=${status}&json_filter={"except_employee_id":"${employee_id}"}`
    );
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }

    //  return await ResponseDataAsync(enumHttpData.OK, res.data);
  } catch (error) {
    //  alert(error);
    // return await ResponseDataAsync(error.response?.status, {}, error.response.data);
    return error;
  }
};

export const GetEmployeesAgainstEmpTypeEP = async (
  employee_id: number = 0,
  employee_code: string = "",
  provider_id: number = 0,
  provider_code: string = "",
  department_id: number = 0,
  department_code: string = "",
  flag: string = "",
  status: boolean = true,
  org_id: number = 0,
  installation_id: number = 0
) => {
  // Added By Pradum On 13 July 2024

  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetEmployeesAgainstEmpType?employee_id=${employee_id}&employee_code=${employee_code}&provider_id=${provider_id}&provider_code=${provider_code}&department_id=${department_id}&department_code=${department_code}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`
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

export const GetEmployeeByDateEP = async (
  from_date: string,
  to_date: string,
  flag: string = "",
  status: boolean = true,
  org_id: number = 0,
  installation_id: number = 0,
  json_filter: string = ""
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetEmployeeByDate?from_date=${from_date}&to_date=${to_date}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}`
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

export const GetGetPathologistEP = async (
  flag_for: string,
  group_department_id: number,

  status: boolean = true
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetGetPathologist?flag_for=${flag_for}&group_department_id=${group_department_id}&status=${status}`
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
