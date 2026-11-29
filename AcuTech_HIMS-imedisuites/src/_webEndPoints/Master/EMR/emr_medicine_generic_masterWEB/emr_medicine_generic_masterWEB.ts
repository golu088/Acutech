import { AxiosCore, AxiosMaster, vFormsAPIPath, vMasterAPIPath } from "@acutech_WEP/Base/baseEndPoints";

const ControllerPath='/EMR/emr_medicine_generic_master';
const fullPathv1=`${vMasterAPIPath}/v1${ControllerPath}`;

      export const InsertUpdateGenericMedicineEP = async (request: any) => {
          try {
            const res = await AxiosCore.post(`${fullPathv1}/InsertUpdateGenericMedicine`,request);
            try{
              return { ...res.data, data:res.data.data };
            }catch(eRes){
              return { ...res.data}
            }
                   
          } catch (error) {
           return error;
          }
        };


        export const GetGenericMedicineNameEP = async (generic_id:number,status:boolean) => {
          try {
            const res = await AxiosCore.get(`${fullPathv1}/GetGenericMedicineName?generic_id=${generic_id}&status=${status}`);
            try{
              return { ...res.data, data:res.data.data };
            }catch(eRes){
              return { ...res.data}
            }
                   
          } catch (error) {
           return error;
          }
        };
