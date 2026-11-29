     
      import { AxiosCore, AxiosMaster, vFormsAPIPath, vMasterAPIPath } from "@acutech_WEP/Base/baseEndPoints";
     
     const ControllerPath='/EMR/emr_adverse_effect';
     
     const fullPathv1=`${vMasterAPIPath}/v1${ControllerPath}`;
     export const GetAllAdverseEffectListEP = async (status:boolean) => {
          try {
            const res = await AxiosCore.get(`${fullPathv1}/GetAllAdverseEffectList?status=${status}`);
            try{
              return { ...res.data, data:res.data.data };
            }catch(eRes){
              return { ...res.data}
            }
                   
          } catch (error) {
           return error;
          }
        };
