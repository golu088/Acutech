'use client'
import React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Button, Grid, Stack } from "@mui/joy";
import InputRF from "@acutech_lib/InputRF";
import SwitchRF from "@acutech_lib/SwitchRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { IPLLoadings, ISampleFormType, ISampleType } from "./Idms_components_master";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import SaveIcon from '@mui/icons-material/Save';
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
interface IProps{
  sampleFormData:ISampleFormType;
  buttonCallback:(back:boolean)=>void;
}

const Dms_sample_type_popup_form=(
  {
    ref,
    ...props
  }: IProps & {
    ref: React.RefObject<unknown>;
  }
) => {

  
  const [sectionProperty, setSectionProperties] = React.useState<IPLLoadings>({
    isNewLoading: false,
    isSavingLoading: false,
 });

  const initValues:ISampleType ={
    txt_serial_no:0,
    txt_sample_type_name: "",
    txt_sample_type_code: "",
    swt_sample_type_status: false
  };
  const formMethods = useForm<ISampleType>({
    defaultValues: initValues,
});
const {
  handleSubmit,
  watch,
  setValue,
  clearErrors,
  reset,
  getValues,
  formState: {isValid: fromIsValid}
} = formMethods;

const formData = props.sampleFormData;

React.useEffect(()=>{
  if(formData){
    setValue("txt_sample_type_name",formData.sampleTypeName);
    setValue("txt_sample_type_code",formData.sampleTypeCode);
    setValue("swt_sample_type_status",formData.sampleTypeStatus);
    
    clearErrors(); 
   
  }
},[formData]);


const handleOnSave= async()=>{
  let isValidated=true;
  let param=null;
    await handleSubmit(
       (param1:ISampleType) => {
          param={
            txt_sample_type_name:param1.txt_sample_type_name,
            txt_sample_type_code:param1.txt_sample_type_code,
            swt_sample_type_status:param1.swt_sample_type_status
           }
        },            
        (param2:FieldErrors<ISampleType>) => {
          isValidated=false;
          param=param2;
        const fieldError=Object.keys(param2)[0] as unknown as ISampleType;             
        const eProperty=fieldError as unknown as keyof FieldErrors<ISampleType>;
          toast.error(param2[eProperty]?.message);               
        }
    )();
    return {isValidated,param};
 }

 const handleOnClick = async () => {
  setSectionProperties((prev) => ({
      ...prev,
      isSavingLoading: true
  }));

  const formData = await handleOnSave();

if (formData===undefined || formData===null) {
  setSectionProperties((prev)=>({
    ...prev,
    isSavingLoading:false
  }));
  return;
}
const request = {
  json_test_method_popup: JSON.stringify([formData.param]),
  location_id: 0,
  session_id: "string",
  installation_id: 1,
  org_id: 5,
  json_filter: "string",
  user_id: 0,
};

  try {
    console.log('wwww',request);
    
}finally{
  setSectionProperties((prev) => ({
    ...prev,
    isSavingLoading: false
}));
}
};

const[back, setBack] = React.useState(false);

React.useEffect(()=>{
   props.buttonCallback(back);
      },[back]);

const handleClick = (back:boolean) => {
  setBack(back)
}


    return(
      <FormProvider {...formMethods}>
      <LayoutSet1
      title={"Sample Type Entry Form"}
      sx={{margin:0,overflow:'hidden'}}
      >
     <Grid container sx={containerSpacing2CSS} >
            <Grid xs={12} sm={12} md={12} >
                    <InputRF 
                    name={"txt_sample_type_name"}
                    title={"Sample Type Name"}
                    label={"Sample Type Nname"}
                    placeholder={"Sample Type Name"}
                    >
                    </InputRF>
             </Grid>
            <Grid xs={12} sm={6} md={6} >
                    <InputRF 
                    name={"txt_sample_type_code"}
                    title={"Sample Type Code"}
                    label={"Sample Type Code"}
                    placeholder={"Sample Type Code"}
                    >
                    </InputRF>
             </Grid>
            <Grid xs={12} sm={6} md={6} >

                 <Stack direction={'column'}display={'flex'}>
                                <FormLabelAT >
                                Status
                                  </FormLabelAT>
                                <SwitchRF
                                sx={{display:'flex',alignSelf:'start'}}
                                size='sm'  name="swt_sample_type_status" startDecorator="Deactive"
                                    endDecorator="Active"></SwitchRF>
                            </Stack>
             </Grid>
             <Grid sm={6} xs={6} md={6} display={'flex' } justifyContent={'end'} marginTop={1} >
             <Button startDecorator={<ArrowBackIcon/>} size="sm" onClick={()=>{handleClick(!back)}}></Button>
              </Grid>
             <Grid sm={6} xs={6} md={6} display={'flex' } justifyContent={'start'} marginTop={1} >
             <Button startDecorator={<SaveIcon/>} size="sm" onClick={()=>{handleOnClick()}}>Save</Button>
                              </Grid>
        </Grid>
      </LayoutSet1>
      </FormProvider>
    )
}
export default React.memo(Dms_sample_type_popup_form);
Dms_sample_type_popup_form.displayName=
'Dms_sample_type_popup_form'