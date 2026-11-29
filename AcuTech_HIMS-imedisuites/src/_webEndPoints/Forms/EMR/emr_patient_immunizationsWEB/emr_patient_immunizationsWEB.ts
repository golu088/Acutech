import {
    AxiosCore,
    vFormsAPIPath,
} from "../../../Base/baseEndPoints";


const ControllerPath = '/EMR/emr_patient_immunizations';
const fullPathv1 = `${vFormsAPIPath}/v1${ControllerPath}`;

export const InsertUpdatePatientImmunizationRecordEP = async (reqData: any) => {
    try {
        const res = await AxiosCore.post(`${fullPathv1}/InsertUpdatePatientImmunizationRecord`, reqData);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};


export const GetPatientImmunizationRecordsEP = async (patient_encounter_id:number,status:boolean) => {
          try {
            const res = await AxiosCore.get(`${fullPathv1}/GetPatientImmunizationRecords?patient_encounter_id=${patient_encounter_id}&status=true`);
            try{
              return { ...res.data, data:res.data.data };
            }catch(eRes){
              return { ...res.data}
            }
                   
          } catch (error) {
           return error;
          }
        };

        
export const GetPatientsBookingDetailsEP = async (flag_for:string,refrence_number:string,status:boolean) => {
          try {
            const res = await AxiosCore.get(`${fullPathv1}/GetPatientsBookingDetails?flag_for=${flag_for}&refrence_number=${refrence_number}&status=${status}`);
            try{
              return { ...res.data, data:res.data.data };
            }catch(eRes){
              return { ...res.data}
            }
                   
          } catch (error) {
           return error;
          }
        };

