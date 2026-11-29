import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";

const ControllerPath: string = `/EMR/emr_investigation`;

const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`;

// Added By Pradum On 02 Feb 2024
export const GetItemsAgainstDepartmentEP = async (
  departmentCode: string,
  orgId: number,
  installationId: number
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetItemsAgainstDepartment?department_code=${departmentCode}&status=true&org_id=${orgId}&installation_id=${installationId}`
    );
    try {
      return res.data;
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
    return error;
  }
};
