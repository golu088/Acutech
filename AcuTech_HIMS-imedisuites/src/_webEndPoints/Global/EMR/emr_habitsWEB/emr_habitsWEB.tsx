import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";

const ControllerPath: string = `/EMR/emr_habits`;

const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`;

// Added By Pradum On 10 Jun 2024
export const GetHabitsEP = async (
    habit_master_id: number = 0,
    category: string = '',
    status: boolean = true,
    orgId: number = 5,
    installationId: number = 1
) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/getHabits?habit_master_id=${habit_master_id}&category=${category}&status=true&org_id=${orgId}&installation_id=${installationId}`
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
