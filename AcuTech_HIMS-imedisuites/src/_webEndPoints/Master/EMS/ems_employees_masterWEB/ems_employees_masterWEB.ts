import { AxiosCore, AxiosMaster, vFormsAPIPath, vMasterAPIPath } from "@acutech_WEP/Base/baseEndPoints";

const ControllerPath='/EMS/ems_employees';
const fullPathv1=`${vMasterAPIPath}/v1${ControllerPath}`;

      export const InsertUpdateEmployeesEP = async (request: any) => {
          try {
            const res = await AxiosCore.post(`${fullPathv1}/InsertUpdateEmployees`,request);
            try{
              return { ...res.data, data:res.data.data };
            }catch(eRes){
              return { ...res.data}
            }
                   
          } catch (error) {
           return error;
          }
        };


        export const GetEmployeeDetailsEP = async (employee_id:number,status:boolean) => {
          try {
            const res = await AxiosCore.get(`${fullPathv1}/GetEmployeeDetails?employee_id=${employee_id}&status=${status}`);
            try{
              return { ...res.data, data:res.data.data };
            }catch(eRes){
              return { ...res.data}
            }
                   
          } catch (error) {
           return error;
          }
        };
