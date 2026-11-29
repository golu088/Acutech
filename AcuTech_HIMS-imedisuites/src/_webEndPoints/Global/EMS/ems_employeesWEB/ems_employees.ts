import { AxiosCore, vGlobalAPIPath } from "@acutech_WEP/Base/baseEndPoints";

const ControllerPath = `/EMS/ems_employees`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`

export const GetEmployeesEP = async (flag_for: string, status: boolean, org_id: number, installation_id: number) => {

    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetEmployees?flag_for=${flag_for}&status=${status}&&org_id=${org_id}&installation_id=${installation_id}`);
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



export const GetEmployeesAgainstEmpTypeEP = async (
    employee_id: number = 0,
    employee_code: string = '',
    provider_id: number = 0,
    provider_code: string = '',
    department_id: number = 0,
    department_code: string = '',
    flag: string = '',
    status: boolean = true,
    org_id: number = 5,
    installation_id: number = 1,
    json_filter: string = '',
    bill_type: string = ''

) => {
    // Added By Pradum On 13 July 2024

    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetEmployeesAgainstEmpType?employee_id=${employee_id}&employee_code=${employee_code}&provider_id=${provider_id}&provider_code=${provider_code}&department_id=${department_id}&department_code=${department_code}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}&bill_type=${bill_type}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        // return error;
    }
};
