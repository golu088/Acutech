import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import InputRF from "@acutech_lib/InputRF";
import { Grid, Option } from "@mui/joy"
import * as  React from "react"
import { FieldErrors, FormProvider, useForm } from "react-hook-form"
import { IRegistrationFormTabDetails } from "./Iims_items_master_form";
import { toast } from "react-toastify";
import SelectRF from "@acutech_lib/SelectRF";
import { useQuery } from "@tanstack/react-query";
import { GetUomEP } from "@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/SYM_UomWEB";

interface IDefaultValue {

 
    txt_minimum:string;
    txt_critical:string;
    txt_reorder:string;
    txt_maximum:string;
    ddl_reorder_uom:number;
    ddl_min_uom:number;
    ddl_critical_uom:number;
    ddl_max_uom :number;

}
interface Iprops{
    tab_qoh_level: IRegistrationFormTabDetails | undefined
    QOHdata:IDefaultValue
}
const IMS_items_master_form_quantity_level_segment=(
  {
    ref,
    ...props
  }: Iprops & {
    ref: React.RefObject<unknown>;
  }
) => {
    const defaultValue: IDefaultValue = {
  
        txt_minimum:"",
        txt_critical:"",
        txt_reorder:"",
        txt_maximum:"",
        ddl_reorder_uom:0,
          ddl_min_uom:0,
    ddl_critical_uom:0,
    ddl_max_uom :0,

     
   
    }
    const columns=props?.tab_qoh_level?.columns
      const {
        isLoading: isUomLoading,
        error: uomError,
        data: uomLists,
        isFetching: isuomFetching,
      } = useQuery({
        queryKey: ["UOM_item_QHL_details"],
    
        queryFn: async () => {
               return await GetUomEP("Item", 0);
        },
      });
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
        register,
    
        formState: { isValid: fromIsValid },
    } = formMethods;
    React.useEffect(()=>{
      reset({...props?.QOHdata})
    },[props?.QOHdata])
    React.useImperativeHandle(ref, () => ({
       

      getData: async (value: boolean) => {
         
         // const vvdata=value
          let isValidated=true;

          let params: IDefaultValue = defaultValue;
         
        
          await handleSubmit(
              (param: IDefaultValue) => {
                  params = param;
              },
              (param: FieldErrors<IDefaultValue>) => {
                  //setshouldFocusErrors(value)
                     if(value){
                  isValidated=false;
                  const fieldError = Object.keys(param)[0] as unknown as IDefaultValue;
                  const eProperty = fieldError as unknown as keyof FieldErrors<IDefaultValue>;
               
                  toast.error(param[eProperty]?.message);
                  }
   
                  
     
                  
              }
          )();
          return {isValidated,params};
      },
      clearAll: async () => {
          reset({ ...defaultValue });
      }

  }));



return(  <FormProvider {...formMethods}>
        <Grid container sx={containerSpacing2CSS}  >
        <Grid container sx={containerSpacing2CSS}>
  {columns?.txt_maximum?.column_visibility && (
    <Grid xs={12} sm={3} md={3} sx={{
      order: columns?.txt_maximum?.column_sequence_no
    }}>
      <InputRF name="txt_maximum" label={columns?.txt_maximum?.column_display_name_1} type="number" endDecorator={
           <SelectRF name='ddl_max_uom' >
      
             {!isUomLoading && uomLists?.data
                          ? uomLists?.data.map((data: any) => (
                              <Option key={data.uom_id} value={data.uom_id}>
                                {data.uom_display_name}
                              </Option>
                            ))
                          : null}
            </SelectRF>
      }></InputRF>
    </Grid>
  )}
  
  {columns?.txt_minimum?.column_visibility && (
    <Grid xs={12} sm={3} md={3} sx={{
      order: columns?.txt_minimum?.column_sequence_no
    }}>
      <InputRF name="txt_minimum" label={columns?.txt_minimum?.column_display_name_1} type="number" endDecorator={
           <SelectRF name='ddl_min_uom' >
      
             {!isUomLoading && uomLists?.data
                          ? uomLists?.data.map((data: any) => (
                              <Option key={data.uom_id} value={data.uom_id}>
                                {data.uom_display_name}
                              </Option>
                            ))
                          : null}
            </SelectRF>
      }></InputRF>
    </Grid>
  )}
  
  {columns?.txt_critical?.column_visibility && (
    <Grid xs={12} sm={3} md={3} sx={{
      order: columns?.txt_critical?.column_sequence_no
    }}>
      <InputRF name="txt_critical" label={columns?.txt_critical?.column_display_name_1} type="number" endDecorator={
           <SelectRF name='ddl_critical_uom' >
      
             {!isUomLoading && uomLists?.data
                          ? uomLists?.data.map((data: any) => (
                              <Option key={data.uom_id} value={data.uom_id}>
                                {data.uom_display_name}
                              </Option>
                            ))
                          : null}
            </SelectRF>
      }></InputRF>
    </Grid>
  )}
  
  {columns?.txt_reorder?.column_visibility && (
    <Grid xs={12} sm={3} md={3} sx={{
      order: columns?.txt_reorder?.column_sequence_no
    }}>
      <InputRF name="txt_reorder" label={columns?.txt_reorder?.column_display_name_1} endDecorator={
           <SelectRF name='ddl_reorder_uom' >
      
             {!isUomLoading && uomLists?.data
                          ? uomLists?.data.map((data: any) => (
                              <Option key={data.uom_id} value={data.uom_id}>
                                {data.uom_display_name}
                              </Option>
                            ))
                          : null}
            </SelectRF>
      } type="number"></InputRF>
    </Grid>
  )}
  
  {columns?.total_available_qty?.column_visibility && (
    <Grid xs={12} sm={12} md={12} sx={{
      justifyContent: "center",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      order: columns?.total_available_qty?.column_sequence_no
    }}>
      <FormLabelAT>{"Total Available Qty.	:	0"}</FormLabelAT>
    </Grid>
  )}
</Grid>
            
            
            </Grid> </FormProvider>);

}
export default React.memo(IMS_items_master_form_quantity_level_segment);
IMS_items_master_form_quantity_level_segment.displayName='IMS_items_master_form_quantity_level_segment'