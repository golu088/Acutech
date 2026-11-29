 import { AxiosCore, AxiosMaster, vFormsAPIPath, vMasterAPIPath } from "@acutech_WEP/Base/baseEndPoints";

const ControllerPath='/EMR/emr_disease_health_measure';
const fullPathv1=`${vMasterAPIPath}/v1${ControllerPath}`;export const GetDiseaseHealthMeasureListEP = async (disease_id:number,status:boolean) => {
          try {
            const res = await AxiosCore.get(`${fullPathv1}/GetDiseaseHealthMeasureList?disease_id=${disease_id}&status=true`);
            try{
              return { ...res.data, data:res.data.data };
            }catch(eRes){
              return { ...res.data}
            }
                   
          } catch (error) {
           return error;
          }
        };
