import { AxiosCore, vMasterAPIPath } from "../../../Base/baseEndPoints";
import { IInsertUpdateDepartment, IInsertUpdateGroupDepartment } from "./Isym_departmentsWEB";


const ControllerPath = `/SYM/sym_departments`;
const fullPathv1 = `${vMasterAPIPath}/v1${ControllerPath}`

export const GetDepartmentListEP = async (search_string: string = '', status?: boolean, org_id?: number, installation_id?: number) => {

    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetDepartmentList?search_string=${search_string}&status=${status}&&org_id=${org_id}&installation_id=${installation_id}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};

export const GetDepartmentDetailsEP = async (department_id: number | null | undefined, status: boolean) => {

    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetDepartmentDetails?department_id=${department_id}&status=${status}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};

export const InsertUpdateDepartmentEP = async (jsonObj: IInsertUpdateDepartment) => {

    try {
        const res = await AxiosCore.post(`${fullPathv1}/InsertUpdateDepartment`, jsonObj);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};
export const InsertUpdateGroupDepartmentEP = async (jsonObj: IInsertUpdateGroupDepartment) => {

    try {
        const res = await AxiosCore.post(`${fullPathv1}/InsertUpdateGroupDepartment`, jsonObj);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};