 import { AxiosCore, AxiosMaster, vFormsAPIPath, vMasterAPIPath } from "@acutech_WEP/Base/baseEndPoints";

const ControllerPath='/EMR/emr_medication_adverse_effect';

const fullPathv1=`${vMasterAPIPath}/v1${ControllerPath}`;export const GetDefaultAdverseAgainstMedicineEP = async (medicine_id:number,status:boolean) => {
          try {
            const res = await AxiosCore.get(`${fullPathv1}/GetDefaultAdverseAgainstMedicine?medicine_id=${medicine_id}&status=true`);
            try{
              return { ...res.data, data:res.data.data };
            }catch(eRes){
              return { ...res.data}
            }
                   
          } catch (error) {
           return error;
          }
        };
