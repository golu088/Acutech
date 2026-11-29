import {
  AxiosCore,
  AxiosMaster,
  vFormsAPIPath,
  vMasterAPIPath,
} from "@acutech_WEP/Base/baseEndPoints";

const ControllerPath = "/EMR/emr_drug_default_dosage";
const fullPathv1 = `${vMasterAPIPath}/v1${ControllerPath}`;

export const GetDrugDefaultDosesListEP = async (
  medicine_id: number = 0,
  status?: boolean,
  org_id?: number,
  installation_id?: number,
  json_filter?: string
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetDrugDefaultDosesList?medicine_id=${medicine_id}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter ??
        ""}`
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
