import { __state, hookstate, destroy,none, useHookstate } from '@hookstate/core';
import { v4 as uuidv4 } from "uuid";
import { devtools } from '@hookstate/devtools'

const   common_reference_id={
    reference_id: uuidv4()
}

const initState = {
    common_reference_id: {
        reference_id: uuidv4()
    },
    dependentList: [{
        reference_id:"",
        employee_dependent_id: 0,
        txt_relation_code: 'self',
        txt_first_name: "",
        
        emp_dependent_ref_id: uuidv4(),

        employee_previous_job: [

        ],
        employee_bank_details: [],

        employee_address_list: [],
        employee_report_to: []
    }

    ],
    emp_image: {
        emp_image: null

    }
}

//const intitialstate = hookstate(initState);
const intitialstate =  hookstate(initState, devtools({ key: 'settings' }));

export const useEMPSection = () => {


    const state = useHookstate(intitialstate);

    const resetState = () => {
       // state.set({...initState});
       // hookstate.bind(initState)
       
    };
    return {
        getreference_id: () => state.common_reference_id.value,
        getemp_image: () => state.emp_image.value,
        setemp_image: (pPersonalInfo: any) => {
            state.emp_image.emp_image.set((prev) => pPersonalInfo)
        },


        getPersonalInfo: () => state?.dependentList?.value,
        


        
        clearPersonalInfo: () => {
       
        state.set(p => {
           p.dependentList=  [{
            reference_id:state.common_reference_id.reference_id.value,
            employee_dependent_id: 0,
            txt_relation_code: 'self',
            txt_first_name: "",
            
            emp_dependent_ref_id: uuidv4(),
    
            employee_previous_job: [
    
            ],
            employee_bank_details: [],
    
            employee_address_list: [],
            employee_report_to: []
        }
    
        ]
        p.common_reference_id={reference_id:uuidv4()}
            return p
        })
        },

        getPersonalInfoByIndex: (pIndex:number) => {
            const vPersonalInfo:any = state.dependentList[pIndex].value;

             const vfilterPersonalInfo={  ddl_disability:vPersonalInfo.ddl_disability,
        ddl_religion_id: vPersonalInfo?.ddl_religion_id,
        ddl_primary_language_id:  vPersonalInfo.ddl_primary_language_id,
        ddl_secondary_language_id: vPersonalInfo.ddl_secondary_language_id,
        ddl_nationality_id: vPersonalInfo.ddl_nationality_id,
        ddl_spouse_salutation_id:vPersonalInfo.ddl_spouse_salutation_id,
        txt_spouse_name: vPersonalInfo.txt_spouse_name ,
        ddl_father_salutation_id:vPersonalInfo.ddl_father_salutation_id,
        txt_father_name: vPersonalInfo.txt_father_name ,
        ddl_grandfather_salutation_id: vPersonalInfo.ddl_grandfather_salutation_id,
        txt_grandfather_name: vPersonalInfo.txt_spouse_name  ,
        ddl_emer_contact_salutation_id:vPersonalInfo.ddl_emer_contact_salutation_id,
        txt_emer_contact_name: vPersonalInfo.txt_emer_contact_name ,
        txt_emer_number:  vPersonalInfo.txt_emer_number,
           
      
        txt_exp_summary: vPersonalInfo.txt_exp_summary ?? '',
        //ddl_father_salution_id: 0,
       // ddl_grand_father_salution_id:0,
        ddl_marital_status:vPersonalInfo.ddl_marital_status
             }
             return vfilterPersonalInfo

        },

        getPersonalIdInfoByIndex:(pIndex:number)=>{

            const vPersonalInfo:any = state.dependentList[pIndex].value;
         const   vfilterPersonalIdsInfo={
          

            txt_pan_number: vPersonalInfo.txt_pan_number ?? "",
        txt_dl_number: vPersonalInfo.txt_dl_number ?? "",
       
        dt_dl_expiry_date: vPersonalInfo.dt_dl_expiry_date ? new Date(vPersonalInfo.dt_dl_expiry_date):null,
        txt_passport_number:vPersonalInfo.txt_passport_number ,
        dt_passport_expiry_date:vPersonalInfo.dt_passport_expiry_date? new Date(vPersonalInfo.dt_passport_expiry_date) : null,
        txt_other_id_number: vPersonalInfo.txt_other_id_number,
        txt_other_id_name: vPersonalInfo.txt_other_id_number,
        txt_voter_id_number: vPersonalInfo.txt_voter_id_number,
        txt_work_phone_number:vPersonalInfo.txt_work_phone_number,
       
        txt_home_phone_number:vPersonalInfo?.txt_home_phone_number,
            
    
        txt_alternate_email: vPersonalInfo.txt_alternate_email,
        //txt_phone_number: props?.vEmployeeData?.txt_phone_number,
        ddl_dl_issue_country_id:vPersonalInfo?.ddl_dl_issue_country_id ,
        ddl_dl_issue_state_id: vPersonalInfo.ddl_dl_issue_state_id,
            }
            return vfilterPersonalIdsInfo

        },

        getAssignmentByIndex:(pIndex:number)=>{
            const vPersonalInfo:any = state.dependentList[pIndex].value;

            const filterdata={
                ddl_organisation_id: vPersonalInfo?.ddl_organisation_id,
    ddl_location_id: vPersonalInfo?.ddl_location_id,
    ddl_assignment_department_id: vPersonalInfo?.ddl_assignment_department_id,
    ddl_division_id:vPersonalInfo?.ddl_division_id ,
    ddl_taxation_state_id: vPersonalInfo?.ddl_taxation_state_id,
    ddl_taxation_city_id:vPersonalInfo?.ddl_taxation_city_id ,
    txt_task_assignment_detail:vPersonalInfo?.txt_task_assignment_detail,
    dt_resignation_date: vPersonalInfo?.dt_resignation_date,
    txt_resignation_reason: vPersonalInfo?.vPersonalInfo,
    dt_date_of_death: vPersonalInfo?.dt_date_of_death,
    ddl_timesheet_type: vPersonalInfo?.ddl_timesheet_type,
    ddl_exempted_employee: vPersonalInfo?.ddl_exempted_employee,
    ddl_salary_pay_group_id: vPersonalInfo?.ddl_salary_pay_group_id,
    txt_job_title: vPersonalInfo?.txt_job_title,
    ddl_salary_payment_mode_id:  vPersonalInfo?.ddl_salary_payment_mode_id,
    ddl_taxation_district_id: vPersonalInfo?.ddl_taxation_district_id,
    ddl_employment_status:vPersonalInfo?.ddl_employment_status
            }

         return filterdata
        },

        getdependentInfoByIndex:(pIndex:number)=>{

            const vPersonalInfo:any = state.dependentList[pIndex].value;

            const filterdata={
                ddl_salutation_id:vPersonalInfo.ddl_salutation_id,
                        txt_first_name:vPersonalInfo?.txt_first_name,
                        txt_middle_name: vPersonalInfo?.txt_middle_name,
                        txt_last_name: vPersonalInfo?.txt_last_name,
                        ddl_gender: vPersonalInfo?.ddl_gender,
                        dt_date_of_birth:vPersonalInfo?.dt_date_of_birth? new Date(vPersonalInfo?.dt_date_of_birth):null,
                        ddl_blood_group: vPersonalInfo?.ddl_blood_group,
                    ddl_occupation_id:vPersonalInfo?.ddl_occupation_id ?? 0,
                    txt_cell_number:vPersonalInfo?.txt_cell_phone,
                    ddl_relation_code:vPersonalInfo?.txt_relation_code,
                    txt_relation_code:vPersonalInfo?.txt_relation_code,
                    swt_register_as_patient:vPersonalInfo?.swt_register_as_patient,
                    employee_id:vPersonalInfo?.employee_id,
                    employee_dependent_id: vPersonalInfo?.employee_dependent_id ? vPersonalInfo?.employee_dependent_id: 0,
                    reference_id:vPersonalInfo?.reference_id,
                    emp_dependent_ref_id:vPersonalInfo?.emp_dependent_ref_id
            }
            return filterdata
        },
        setPersonalInfo: (pindex: number, pPersonalInfo: any, flag?: string) => {
          

            // if( state.dependentList[pindex].value===intitialstate){
            // state.dependentList[pindex].set((prev)=> pPersonalInfo)
            // }
            if (flag == 'addressList') {

                state.dependentList[pindex].employee_address_list?.set((prev) => pPersonalInfo)
            }

            else if (flag == 'employee_bank_details') {

                state.dependentList[pindex].employee_bank_details.set((prev) => pPersonalInfo)
            }
            else if (flag == 'employee_previous_job') {

                state.dependentList[pindex].employee_previous_job.set((prev) => pPersonalInfo)
            }
            else if (flag == 'employee_report_to') {

                state.dependentList[pindex].employee_report_to.set((prev) => pPersonalInfo)
            }


            else {
               
                state.dependentList[pindex].merge((prev) => pPersonalInfo)

            }

        },

    //    setbulkPersonalInfo:(pPersonalInfo:any)=>{
    //      state.set({dependentList:[],
    //         emp_image: {
    //             emp_image: null
        
    //         },
    //         common_reference_id: {
    //             reference_id: uuidv4()
    //         },

    //      })
    //      if(pPersonalInfo){
    //     state.dependentList.merge((prev) => pPersonalInfo)
    //      }

    //    },
    setbulkPersonalInfo: (pPersonalInfo: any) => {
  state.set({
    dependentList: pPersonalInfo || [], 
    emp_image: {
      emp_image: null,
    },
    common_reference_id: {
      reference_id: uuidv4(),
    },
  });
  console.log("state11",state)
  console.log("state112",pPersonalInfo)


},

        add_PersonalInfo: async (pIndex: number, pPersonalInfo: any) => {
            const Vemployee_reference_id=state.dependentList[0].value
            state.dependentList.set((p: any) => {
                pPersonalInfo.reference_id=Vemployee_reference_id.reference_id
                p.push(pPersonalInfo);
                return p;
            })
            return state.dependentList.value.length
        },

        // setaddresses((prev) => [...addresses]);
        // setEmpAddressList:( pindex ,pAddressInfo)=>{
        //     state.dependentList[pindex].set(pAddressInfo)
        // }



    }
}

