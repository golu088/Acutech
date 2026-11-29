import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";

const ControllerPath: string = `/SYM/sym_term_notes`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`;

export const GetTermNotesEP = async (term_type: string, status: boolean, installation_id: number, org_id: number) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetTermNotes?term_type=${term_type}&status=${status}&installation_id=${installation_id}&org_id=${org_id}`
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


