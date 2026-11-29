import { AxiosCore, AxiosMaster, vFormsAPIPath, vMasterAPIPath } from "@acutech_WEP/Base/baseEndPoints";


const ControllerPath = '/EMR/emr_composition';
const fullPathv1 = `${vMasterAPIPath}/v1${ControllerPath}`;

export const InsertUpdateMedicineCompositionEP = async (reqData: any) => {
    try {
        const res = await AxiosCore.post(`${fullPathv1}/InsertUpdateMedicineComposition `, reqData);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};


export const GetMedicineCompositionEP = async (item_id:number,status:boolean) => {
          try {
            const res = await AxiosCore.get(`${fullPathv1}/GetMedicineComposition?item_id=${item_id}&status=true`);
            try{
              return { ...res.data, data:res.data.data };
            }catch(eRes){
              return { ...res.data}
            }
                   
          } catch (error) {
           return error;
          }
        };
