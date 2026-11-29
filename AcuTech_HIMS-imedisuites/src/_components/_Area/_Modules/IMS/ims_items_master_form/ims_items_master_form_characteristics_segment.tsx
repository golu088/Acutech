import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import SelectRF from "@acutech_lib/SelectRF";
import SwitchRF from "@acutech_lib/SwitchRF";
import { Grid, Option, Stack, Tooltip } from "@mui/joy";
import * as React from "react"
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import { IRegistrationFormTabDetails } from "./Iims_items_master_form";
import { toast } from "react-toastify";
import { useQuery } from "@tanstack/react-query";
import { GetUomEP } from "@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/SYM_UomWEB";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
interface IDefaultValue {
  
    swt_is_exp_date:boolean;
    swt_is_internal_order:boolean;
    swt_is_pathology_entry:boolean;
    swt_is_drug_item:boolean;
    swt_is_negative_allow:boolean;
    swt_is_stockable_item:boolean;
    swt_is_batch_no:boolean;
    swt_is_serial_number:boolean;
    swt_is_inclusive_tax:boolean;
    swt_is_online_saleable_item:boolean;
    swt_is_ecxclusive_item:boolean;
    swt_is_production_item:boolean;
    swt_is_purchasable_item:boolean;
    swt_is_opd_saleable_item:boolean;
    swt_is_ipd_saleable_item:boolean;
    swt_is_diagnostic_consumable_item:boolean;
    swt_in_house:boolean;
    swt_out_house:boolean;
    swt_is_saleable_item:boolean;
   

}
interface Iprops{
    tab_characteristics:IRegistrationFormTabDetails|undefined
    ItemDetailsList:IDefaultValue
    handlistockable?: (swt_is_stockable_item: boolean) => void;
}

const IMS_items_master_form_characteristics_segment=(
  {
    ref,
    ...props
  }: Iprops & {
    ref: React.RefObject<unknown>;
  }
) => {
    const columns=props?.tab_characteristics?.columns

    const defaultValue: IDefaultValue = {
        swt_is_exp_date:false,
        swt_is_internal_order:false,
        swt_is_pathology_entry:false,
        swt_is_drug_item:false,
        swt_is_negative_allow:false,
        swt_is_stockable_item:false,
        swt_is_batch_no:false,
        swt_is_serial_number:false,
        swt_is_inclusive_tax:false,
        swt_is_online_saleable_item:false,
        swt_is_ecxclusive_item:false,
        swt_is_production_item:false,
        swt_is_purchasable_item:false,
        swt_is_opd_saleable_item:false,
    swt_is_ipd_saleable_item:false,
    swt_is_diagnostic_consumable_item:false,
    swt_in_house:false,
    swt_out_house:false,
    swt_is_saleable_item:false
   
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
        register,
    
        formState: { isValid: fromIsValid },
    } = formMethods;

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
                 // setshouldFocusErrors(value)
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
  React.useEffect(() => {
    
    if (props?.ItemDetailsList) {
        const vitem = props?.ItemDetailsList as IDefaultValue;
        reset({
          "swt_in_house":props?.ItemDetailsList?.swt_in_house,
          "swt_is_batch_no":props?.ItemDetailsList?.swt_is_batch_no,
          "swt_is_diagnostic_consumable_item":props?.ItemDetailsList?.swt_is_diagnostic_consumable_item,
          "swt_is_drug_item":props?.ItemDetailsList?.swt_is_drug_item,
          "swt_is_ecxclusive_item":props?.ItemDetailsList?.swt_is_ecxclusive_item,
          "swt_is_exp_date":props?.ItemDetailsList?.swt_is_exp_date,
          "swt_is_inclusive_tax":props?.ItemDetailsList?.swt_is_inclusive_tax,
          "swt_is_internal_order":props?.ItemDetailsList?.swt_is_internal_order,
          "swt_is_ipd_saleable_item":props?.ItemDetailsList?.swt_is_ipd_saleable_item,
          "swt_is_negative_allow":props?.ItemDetailsList?.swt_is_negative_allow,
          "swt_is_online_saleable_item":props?.ItemDetailsList?.swt_is_online_saleable_item,
          "swt_is_opd_saleable_item":props?.ItemDetailsList?.swt_is_opd_saleable_item,
          "swt_is_pathology_entry":props?.ItemDetailsList?.swt_is_pathology_entry,
          "swt_is_production_item":props?.ItemDetailsList?.swt_is_production_item,
          "swt_is_purchasable_item":props?.ItemDetailsList?.swt_is_purchasable_item,
          "swt_is_serial_number":props?.ItemDetailsList?.swt_is_serial_number,
          "swt_is_stockable_item":props?.ItemDetailsList?.swt_is_stockable_item,
          "swt_out_house":props?.ItemDetailsList?.swt_out_house,
          "swt_is_saleable_item": props?.ItemDetailsList?.swt_is_saleable_item,



        })
    }
}, [props?.ItemDetailsList])

 
 

const vswt_is_stockable_item=watch("swt_is_stockable_item")
React.useEffect(()=>{
  if(props?.handlistockable){
    props?.handlistockable(vswt_is_stockable_item)
  }
},[vswt_is_stockable_item])

    return(
        <FormProvider {...formMethods}>
     <Grid container sx={containerSpacing2CSS}>
  {columns?.swt_exclusive_item?.column_visibility && (
    <Grid xs={10} sm={4} md={4} sx={{
      justifyContent: "flex-end",
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-end",
      order: columns?.swt_exclusive_item?.column_sequence_no
    }}>
      <Tooltip title={""}>
        <Stack spacing={0.5} direction={"row"}>
          <FormLabelAT >{"Exclusive Item:"}</FormLabelAT>
          <SwitchRF size='sm' name="swt_is_ecxclusive_item"
            startDecorator={"No"} endDecorator={"Yes"}
          ></SwitchRF>
        </Stack>
      </Tooltip>
    </Grid>
  )}

  {columns?.swt_purchase_item?.column_visibility && (
    <Grid xs={10} sm={4} md={4} sx={{
      justifyContent: "flex-end",
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-end",
      order: columns?.swt_purchase_item?.column_sequence_no
    }}>
      <Tooltip title={""}>
        <Stack spacing={0.5} direction={"row"}>
          <FormLabelAT >{"Purchase Item:"}</FormLabelAT>
          <SwitchRF size='sm' name="swt_is_purchasable_item"
            startDecorator={"No"} endDecorator={"Yes"}
          ></SwitchRF>
        </Stack>
      </Tooltip>
    </Grid>
  )}

  {columns?.swt_opd_saleable_Item?.column_visibility && (
    <Grid xs={10} sm={4} md={4} sx={{
      justifyContent: "flex-end",
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-end",
      order: columns?.swt_opd_saleable_Item?.column_sequence_no
    }}>
      <Tooltip title={""}>
        <Stack spacing={0.5} direction={"row"}>
          <FormLabelAT >{"OPD Saleable Item:"}</FormLabelAT>
          <SwitchRF size='sm' name="swt_is_opd_saleable_item"
            startDecorator={"No"} endDecorator={"Yes"}
          ></SwitchRF>
        </Stack>
      </Tooltip>
    </Grid>
  )}

  {columns?.swt_stockable_item?.column_visibility && (
    <Grid xs={10} sm={4} md={4} sx={{
      justifyContent: "flex-end",
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-end",
      order: columns?.swt_stockable_item?.column_sequence_no
    }}>
      <Tooltip title={""}>
        <Stack spacing={0.5} direction={"row"}>
          <FormLabelAT >{"Stockable Item:"}</FormLabelAT>
          <SwitchRF size='sm' name="swt_is_stockable_item"
            startDecorator={"No"} endDecorator={"Yes"}
          ></SwitchRF>
        </Stack>
      </Tooltip>
    </Grid>
  )}

  {columns?.swt_online_saleable?.column_visibility && (
    <Grid xs={10} sm={4} md={4} sx={{
      justifyContent: "flex-end",
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-end",
      order: columns?.swt_online_saleable?.column_sequence_no
    }}>
      <Tooltip title={""}>
        <Stack spacing={0.5} direction={"row"}>
          <FormLabelAT >{"Online Saleable:"}</FormLabelAT>
          <SwitchRF size='sm' name="swt_is_online_saleable_item"
            startDecorator={"No"} endDecorator={"Yes"}
          ></SwitchRF>
        </Stack>
      </Tooltip>
    </Grid>
  )}

  {columns?.swt_production_item?.column_visibility && (
    <Grid xs={10} sm={4} md={4} sx={{
      justifyContent: "flex-end",
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-end",
      order: columns?.swt_production_item?.column_sequence_no
    }}>
      <Tooltip title={""}>
        <Stack spacing={0.5} direction={"row"}>
          <FormLabelAT >{"Production Item:"}</FormLabelAT>
          <SwitchRF size='sm' name="swt_is_production_item"
            startDecorator={"No"} endDecorator={"Yes"}
          ></SwitchRF>
        </Stack>
      </Tooltip>
    </Grid>
  )}
               {columns?.swt_internal_order?.column_visibility && (
  <Grid xs={10} sm={4} md={4} sx={{
    justifyContent: "flex-end",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    order: columns?.swt_internal_order?.column_sequence_no
  }}>
    <Tooltip title={""}>
      <Stack spacing={0.5} direction={"row"}>
        <FormLabelAT >{"Internal Order:"}</FormLabelAT>
        <SwitchRF size='sm' name="swt_is_internal_order"
          startDecorator={"No"} endDecorator={"Yes"}
        ></SwitchRF>
      </Stack>
    </Tooltip>
  </Grid>
)}

{columns?.swt_pathology_entry?.column_visibility && (
  <Grid xs={10} sm={4} md={4} sx={{
    justifyContent: "flex-end",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    order: columns?.swt_pathology_entry?.column_sequence_no
  }}>
    <Tooltip title={"Pathology Entry Required"}>
      <Stack spacing={0.5} direction={"row"}>
        <FormLabelAT >{"Pathology Entry:"}</FormLabelAT>
        <SwitchRF size='sm' name="swt_is_pathology_entry"
          startDecorator={"No"} endDecorator={"Yes"}
        ></SwitchRF>
      </Stack>
    </Tooltip>
  </Grid>
)}

{columns?.swt_drug_item?.column_visibility && (
  <Grid xs={10} sm={4} md={4} sx={{
    justifyContent: "flex-end",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    order: columns?.swt_drug_item?.column_sequence_no
  }}>
    <Tooltip title={""}>
      <Stack spacing={0.5} direction={"row"}>
        <FormLabelAT >{"Drug Item :"}</FormLabelAT>
        <SwitchRF size='sm' name="swt_is_drug_item"
          startDecorator={"No"} endDecorator={"Yes"}
        ></SwitchRF>
      </Stack>
    </Tooltip>
  </Grid>
)}

{columns?.swt_negative_allow?.column_visibility && (
  <Grid xs={10} sm={4} md={4} sx={{
    justifyContent: "flex-end",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    order: columns?.swt_negative_allow?.column_sequence_no
  }}>
    <Tooltip title={""}>
      <Stack spacing={0.5} direction={"row"}>
        <FormLabelAT >{"Negative Allow	:"}</FormLabelAT>
        <SwitchRF size='sm' name="swt_is_negative_allow"
          startDecorator={"No"} endDecorator={"Yes"}
        ></SwitchRF>
      </Stack>
    </Tooltip>
  </Grid>
)}

{columns?.swt_exp_date?.column_visibility && (
  <Grid xs={10} sm={4} md={4} sx={{
    justifyContent: "flex-end",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    order: columns?.swt_exp_date?.column_sequence_no
  }}>
    <Tooltip title={""}>
      <Stack spacing={0.5} direction={"row"}>
        <FormLabelAT >{"Exp. Date:"}</FormLabelAT>
        <SwitchRF size='sm' name="swt_is_exp_date"
          startDecorator={"No"} endDecorator={"Yes"}
        ></SwitchRF>
      </Stack>
    </Tooltip>
  </Grid>
)}

{columns?.swt_batch_no?.column_visibility && (
  <Grid xs={10} sm={4} md={4} sx={{
    justifyContent: "flex-end",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    order: columns?.swt_batch_no?.column_sequence_no
  }}>
    <Tooltip title={""}>
      <Stack spacing={0.5} direction={"row"}>
        <FormLabelAT >{"Batch No:"}</FormLabelAT>
        <SwitchRF size='sm' name="swt_is_batch_no"
          startDecorator={"No"} endDecorator={"Yes"}
        ></SwitchRF>
      </Stack>
    </Tooltip>
  </Grid>
)}

{columns?.swt_serial_number?.column_visibility && (
                    <Grid xs={10} sm={4} md={4} sx={{
                               justifyContent: "flex-end",
                               display: "flex",
                               flexDirection: "column",
                               alignItems: "flex-end",
                               order: columns?.swt_serial_number?.column_sequence_no
                            }}  >
                    <Tooltip title={""}>
                        <Stack  spacing={0.5} direction={"row"} >
                            <FormLabelAT  >{"Serial Number:"}</FormLabelAT>
                            <SwitchRF size='sm' name="swt_is_serial_number"
                                startDecorator={"No"} endDecorator={"Yes"}
                            ></SwitchRF>
                        </Stack>
                        </Tooltip>
                    </Grid>
)}
{columns?.swt_mrp_inclusive_of_tax?.column_visibility && (
                    <Grid xs={10} sm={4} md={4} sx={{
                               justifyContent: "flex-end",
                               display: "flex",
                               flexDirection: "column",
                               alignItems: "flex-end",
                               order: columns?.swt_mrp_inclusive_of_tax?.column_sequence_no
                            }}  >
                    <Tooltip title={"Is MRP Inclusive Of Tax"}>
                        <Stack  spacing={0.5} direction={"row"} >
                            <FormLabelAT  >{"MRP Inclusive Of Tax:"}</FormLabelAT>
                            <SwitchRF size='sm' name="swt_is_inclusive_tax"
                                startDecorator={"No"} endDecorator={"Yes"}
                            ></SwitchRF>
                        </Stack>
                        </Tooltip>
                    </Grid>
)}
{columns?.swt_ipd_saleable_item?.column_visibility && (
                     
                    <Grid xs={10} sm={4} md={4} sx={{
                                justifyContent: "flex-end",
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "flex-end",
                                order: columns?.swt_ipd_saleable_item?.column_sequence_no
                            }}  >
                    <Tooltip title={""}>
                        <Stack  spacing={0.5}  direction={"row"}  >
                            <FormLabelAT >{"IPD Saleable Item:"}</FormLabelAT>
                            <SwitchRF size='sm' name="swt_is_ipd_saleable_item"
                                startDecorator={"No"} endDecorator={"Yes"}
                            ></SwitchRF>
                        </Stack>
                        </Tooltip>
                    </Grid>
)}
{columns?.swt_diagnostic_consumable?.column_visibility && (
                    <Grid xs={10} sm={4} md={4} sx={{
                               justifyContent: "flex-end",
                               display: "flex",
                               flexDirection: "column",
                               alignItems: "flex-end",
                               order: columns?.swt_diagnostic_consumable?.column_sequence_no
                            }}  >
                    <Tooltip title={""}>
                        <Stack  spacing={0.5} direction={"row"} >
                            <FormLabelAT  >{"Diagnostic Consumable:"}</FormLabelAT>
                            <SwitchRF size='sm' name="swt_is_diagnostic_consumable_item"
                                startDecorator={"No"} endDecorator={"Yes"}
                            ></SwitchRF>
                        </Stack>
                        </Tooltip>
                    </Grid>
)}
{columns?.swt_is_in_house?.column_visibility && (
                    <Grid xs={10} sm={4} md={4} sx={{
                               justifyContent: "flex-end",
                               display: "flex",
                               flexDirection: "column",
                               alignItems: "flex-end",
                               order: columns?.swt_is_in_house?.column_sequence_no
                            }}  >
                    <Tooltip title={"Is In House,"}>
                        <Stack  spacing={0.5} direction={"row"} >
                            <FormLabelAT  >{"In House:"}</FormLabelAT>
                            <SwitchRF size='sm' name="swt_in_house"
                                startDecorator={"No"} endDecorator={"Yes"}
                            ></SwitchRF>
                        </Stack>
                        </Tooltip>
                    </Grid>
)}
                  {columns?.swt_is_out_house?.column_visibility && (   
                    <Grid xs={10} sm={4} md={4} sx={{
                                justifyContent: "flex-end",
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "flex-end",
                                order: columns?.swt_is_out_house?.column_sequence_no
                            }}  >
                    <Tooltip title={""}>
                        <Stack  spacing={0.5}  direction={"row"}  >
                            <FormLabelAT >{"Out House:"}</FormLabelAT>
                            <SwitchRF size='sm' name="swt_out_house"
                                startDecorator={"No"} endDecorator={"Yes"}
                            ></SwitchRF>
                        </Stack>
                        </Tooltip>
                    </Grid>
                  )}

                   {columns?.swt_is_saleable_item?.column_visibility && (
    <Grid xs={10} sm={4} md={4} sx={{
      justifyContent: "flex-end",
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-end",
      order: columns?.swt_is_saleable_item?.column_sequence_no
    }}>
      <Tooltip title={""}>
        <Stack spacing={0.5} direction={"row"}>
          <FormLabelAT >{"Saleable Item:"}</FormLabelAT>
          <SwitchRF size='sm' name="swt_is_saleable_item"
            startDecorator={"No"} endDecorator={"Yes"}
          ></SwitchRF>
        </Stack>
      </Tooltip>
    </Grid>
  )}
   
               

  
        </Grid>

      
        </FormProvider>
    )

}
export default React.memo(IMS_items_master_form_characteristics_segment);
IMS_items_master_form_characteristics_segment.displayName='IMS_items_master_form_characteristics_segment'