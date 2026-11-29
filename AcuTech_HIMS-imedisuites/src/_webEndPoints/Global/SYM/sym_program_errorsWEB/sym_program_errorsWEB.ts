import { JSON2QueryParam } from "@acutech_utils/appConstants";
import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";
import { IInsertExceptionLog } from "./Isym_program_errorsWEB";


const ControllerPath = `/SYM/sym_program_errors`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`

// Added By Sandeep on 25 July 2024
export const InsertExceptionLogEP = async (data: IInsertExceptionLog) => {
    try {
        const res = await AxiosCore.post(`${fullPathv1}/InsertExceptionLog?${JSON2QueryParam(data)}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        //  alert(error);
        // return await ResponseDataAsync(error.response?.status, {}, error.response.data);
        return error;
    }
};