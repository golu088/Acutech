import { containerSpacing1CSS, inputStartDecorator1CSS } from "@acutech_appearance/customStyle";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { Button, DialogTitle, Grid, Modal, ModalDialog, Option } from "@mui/joy"
import { useQuery } from "@tanstack/react-query";
import * as React from "react"
import { FormProvider, useForm } from "react-hook-form";
import { ITab } from "./Iems_employee_master_form_rule";
import { v4 as uuidv4 } from "uuid";
import { useEMPSection } from "./ems_employee_master_form_section_store";
import { GetSalutationsEP } from "@acutech_WEP_GLOBAL/SYM/sym_salutatationsWEB/sym_salutatationsWEB";
export interface IDefaultValue {

    ddl_ddl_relation_id: number,
    txt_dependent_name: string
    swt_register_as_patient:number,
  ddl_salutation_id:string



}
interface Iprops{
    isModelOpen:boolean
    handleOnParentTabChange?: (index:number,vdata:null) => void;
    handlePopup?:()=>{}
    
}

const Ems_employee_master_form_model_sgm=(props:Iprops)=>{
    const EMPFromstore = useEMPSection()
    const [isModelOpen, setModelOpen] = React.useState<boolean>(false);
    // const [popupData, setpopupData] = React.useState<IDefaultValue[]>([{
    //     ddl_ddl_relation_id: 0,
    //     txt_dependent_name: ""

    // }])

    React.useEffect(()=>{
        setModelOpen(props?.isModelOpen)


    },[props?.isModelOpen])
    const [tabList, setTabList] = React.useState<ITab[]>([
        {
            emp_dependent_ref_id: uuidv4(),
            employee_dependent_id: 0,
            txt_relation_code: 'self',
            txt_first_name: "",

            employee_previous_job: [],
            employee_bank_details: [],
            personalinfo: [],
            addressList: [],
            employee_report_to: []
        },
    ]);


    const defaultValue: IDefaultValue = {
        ddl_ddl_relation_id: 0,
        txt_dependent_name: "",
        swt_register_as_patient:0,
        ddl_salutation_id:""
        


    }
    const formMethods = useForm({
        defaultValues: defaultValue,

    });
    const {
        getValues,
        reset,
        handleSubmit,
        watch,
        setValue,
        control,
        formState: { isValid: fromIsValid },
    } = formMethods;

    const { isLoading: isSalutationLoading, data: SalutationList, } = useQuery({
        queryKey: ['salutationM'],
        refetchOnWindowFocus: false,
        queryFn: async () =>
            await GetSalutationsEP('general', true, 5, 1)
    });
    const { isLoading: isrelationLoading, error: relationGroupError, data: relationGroupList,
        isFetching: relationFetching } = useQuery({
            queryKey: ['RELATIONSHIP'],
            refetchOnWindowFocus: false,
            queryFn: async () =>
                await GetQuickCodesEP('RELATIONSHIP', true, 5, 1)

        });

        const handleOnSubmitDepandent = async () => {

            let VDependent = getValues()
           // setpopupData(old => [...old, VDependent]);
    
           // let Vreference_id = employeeSectionStore.getreference_id();
           const Vdefault={
            employee_dependent_id: 0,
            txt_relation_code: VDependent.ddl_ddl_relation_id.toString(),
            txt_first_name: VDependent.txt_dependent_name,
            ddl_salutation_id:VDependent.ddl_salutation_id,
            emp_dependent_ref_id:uuidv4()
        }
       const vlist= await EMPFromstore.add_PersonalInfo(0,Vdefault)
    
    
           // setTabList(old => [...old, DefaultData]);
    
            /// })

           if(props?.handleOnParentTabChange){
                
                //const Vdepentent={...vdata,vlength:vlist-1}
              props.handleOnParentTabChange(vlist-1,null)
               handlePopupClose()
            }
    
    
            setModelOpen(false)
            reset()
    
            //const Vvalue=getValues();
    
    
    
    
    
        };


        const handlePopupClose=()=>{
            setModelOpen(false)
            if(props.handlePopup){
            props.handlePopup()
            }

        }
    return(
        <Modal open={isModelOpen} onClose={() => handlePopupClose()}  >
        <ModalDialog size="sm" layout="center">
            <DialogTitle>Dependent Detail</DialogTitle>
            <FormProvider {...formMethods}>


                <Grid container sx={containerSpacing1CSS} direction={"column"}>

                    <Grid sm={12} md={12} xs={12}>
                        <InputRF name="txt_dependent_name" label={"Salution And First Name"} autoComplete="off" rules={{
                            required: "First Name",

                        }}
                        startDecorator={
                            
                            <SelectRF //placeholder='-Select-' 
                            name="ddl_salutation_id" 
                            sx={inputStartDecorator1CSS}
                            variant="soft"
                               size="sm"
                         //isRequired={columns?.ddl_saluation?.column_not_null}
                        //rules={fieldValidations('SALUTATION')}
                        >
                            {!isSalutationLoading && (SalutationList.data) ? SalutationList?.data.map((data: any) =>
                                <Option key={data.salutation_id} value={data.salutation_id}>{data.salutation_value}</Option>
                            ) : null}

                        </SelectRF>
                        
                        }
                        
                        ></InputRF>
                    </Grid>
                    <Grid sm={12} md={12} xs={12}>
                        <SelectRF name="ddl_ddl_relation_id" label={"Relation"}>
                            {
                                !isrelationLoading && (relationGroupList.data) ? relationGroupList?.data.map((data: any) =>
                                    <Option key={data.value} value={data.value.toString()}>{data.description}</Option>
                                ) : null
                            }
                        </SelectRF>
                    </Grid>
                    <Grid sm={12} md={12} xs={12}>
                        <Button onClick={handleOnSubmitDepandent} size="sm"
                            fullWidth>Submit</Button>
                    </Grid>
                </Grid>
            </FormProvider>
        </ModalDialog>
    </Modal>
    )

}
export default React.memo(Ems_employee_master_form_model_sgm)
Ems_employee_master_form_model_sgm.displayName='Ems_employee_master_form_model_sgm'
