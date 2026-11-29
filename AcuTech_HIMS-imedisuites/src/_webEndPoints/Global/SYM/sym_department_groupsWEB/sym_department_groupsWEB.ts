import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";


const ControllerPath = `/SYM/sym_department_groups`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`

export const GetDepartmentGroupsEP = async (
    department_group_id: number,
    status: boolean,
    org_id: number,
    installation_id: number,
    flag: string = '',
    bill_type: string = '',
    json_filter: string = ''

) => {

    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetDepartmentGroups?department_group_id=${department_group_id}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&flag=${flag}&bill_type=${bill_type}&json_filter=${json_filter}`);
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
