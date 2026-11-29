import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";

const ControllerPath: string = `/SYM/sym_uoms`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`;

// Added By Pradum On 27 Jan 2024
export const GetUomEP = async (
  uom_group_code: string,
  uom_group_id?: number,
  flag_for?:string,
  installation_id: number = 1,
  org_id: number = 5,
  
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetUOM?uom_group_code=${uom_group_code}&org_id=${org_id}&installation_id=${installation_id}&uom_group_id=${uom_group_id ?? 0}&flag_for=${flag_for}`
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

// Added By Pradum On 27 Jan 2024
export const GetDepartmentWiseUomEP = async (department_group_code: string) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetDepartmentWiseUOM?department_group_code=${department_group_code}&org_id=5&installation_id=1`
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

// Added By Pradum On 27 Jun 2024
export const GetUomConversionsValuesEP = async (
  uom_group_code: string,
  uom_group_id: number,
  status: boolean,
  org_id: number,
  installation_id: number,
  json_filter: JSON | null
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetUomConversionsValues?uom_group_code=${uom_group_code}&uom_group_id=${uom_group_id}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}`
    );
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
    //return error;
  }
};
