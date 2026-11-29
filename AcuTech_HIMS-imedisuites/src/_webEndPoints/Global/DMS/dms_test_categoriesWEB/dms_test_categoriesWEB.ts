import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";

const ControllerPath = `/DMS/dms_test_categories`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`;

export const GetTestCategoriesEP = async (
  test_category_id: number = 0,
  department_id: number = 0,
  department_code: string = "",
  search_key: string = "",
  flag?: string,
  status?: boolean,
  org_id: number = 0,
  installation_id: number = 0
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetTestCategories?test_category_id=${test_category_id}&department_id=${department_id}&department_code=${department_code}&search_key=${search_key}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`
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

export const GetPathologyTestCategoriesEP = async (
  flag_for: string = "",
  group_department_id: number = 0,
  header_id: number = 0,
  temp_bill_no: string = "",

  status?: boolean
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetPathologyTestCategories?flag_for=${flag_for}&group_department_id=${group_department_id}&header_id=${header_id}&temp_bill_no=${temp_bill_no}&status=${status}`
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
