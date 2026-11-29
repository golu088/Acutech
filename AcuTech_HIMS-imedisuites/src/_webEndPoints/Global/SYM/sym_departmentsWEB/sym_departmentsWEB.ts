import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";
import { IDepartmentJsonFilter } from "./Isym_departmentsWEB";


const ControllerPath = `/SYM/sym_departments`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`

export const GetDepartmentsEP = async (
  department_group_id: number,
  user_id: number,
  status: boolean,
  org_id: number,
  installation_id: number,
  json_filter: IDepartmentJsonFilter | string = '',
  department_group_ids: string = '',
  department_id: number = 0
) => {

  try {
    const res = await AxiosCore.get(`${fullPathv1}/GetDepartments?department_group_id=${department_group_id}&department_id=${department_id ?? 0}&user_id=${user_id}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}&department_group_ids=${department_group_ids}`);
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
