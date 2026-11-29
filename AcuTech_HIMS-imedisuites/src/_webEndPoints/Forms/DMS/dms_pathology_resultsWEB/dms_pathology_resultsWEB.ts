import { AxiosCore, vFormsAPIPath } from "@acutech_WEP/Base/baseEndPoints";

const ControllerPath: string = `/DMS/dms_pathology_results`;
const fullPathv1=`${vFormsAPIPath}/v1${ControllerPath}`;

// Added By Pradum On 09 Feb 2024
export const GetPathologyNumericResultsEP = async (
  ssn?:string | null | undefined|number,
  patient_encounter_id?:number | null | undefined,
  fromDate?:string | null,
  toDate?:string | null,
  status?:boolean,
  org_id?: number,
  installation_id?: number
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetPathologyNumericResults?ssn=${ssn}&patient_encounter_id=${patient_encounter_id}&fromDate=${fromDate}&toDate=${toDate}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`
    ); 

    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
    // return error;
  }
};