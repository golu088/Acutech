import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import SwitchRF from "@acutech_lib/SwitchRF";
import { AutocompleteOption, Grid, Option, Stack, Tooltip } from "@mui/joy"
import * as  React from "react"
import { FieldErrors, FormProvider, useForm } from "react-hook-form"
import { IRegistrationFormTabDetails } from "./Iims_items_master_form";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import { ApiBaseAddress } from "../../../../../_app_config/acutech_system_config";
import { vGlobalAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import { toast } from "react-toastify";
import { GetSupplierLocationEP } from "@acutech_WEP_GLOBAL/PUS/pus_supplier_locationsWEB/pus_supplier_locationsWEB";
import { useQuery } from "@tanstack/react-query";
import { GetUomEP } from "@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/SYM_UomWEB";

type Isupplier = {
  supplier_id: number,
  supplier_name: string

}
interface IDefaultValue {
   
    atc_supplier:Isupplier|null
    txt_supplier_item:string
    txt_po_qty:string
    txt_po_price:string
    swt_is_generate_po:boolean
    ddl_supplier_location:number
    supplier_item_id:number
    ddl_po_uom:number
  }
    interface Iprops{
        tab_auto_po_setup:IRegistrationFormTabDetails|undefined
        autoPodata:IDefaultValue
    }
const IMS_items_master_form_auto_po_setup_segment=(
    {
        ref,
        ...props
    }: Iprops & {
        ref: React.RefObject<unknown>;
    }
) => {
    const columns=props?.tab_auto_po_setup?.columns
    const defaultValue: IDefaultValue = {
    
        atc_supplier:{
          supplier_id: 0,
          supplier_name: ""
        },

        txt_supplier_item:"",
        txt_po_qty:"",
        txt_po_price:"",
        swt_is_generate_po:false,
        ddl_supplier_location:0,
        supplier_item_id:0,
        ddl_po_uom:0
   
    }
 
    const formMethods = useForm({
        defaultValues: defaultValue,
    
    });


     const {
        isLoading: isUomLoading,
        error: uomError,
        data: uomLists,
        isFetching: isuomFetching,
      } = useQuery({
        queryKey: ["UOM_item_po_details"],
    
        queryFn: async () => {
              return await GetUomEP("Item", 0);
        },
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
 const vSupplier=watch("atc_supplier")
    const { isLoading: isSupplierLocationLoading, error: supplierlocationError, data: supplierlocationList,
      isFetching: supplierlocationFetching } = useQuery({
          queryKey: ['supplierlocation_item',vSupplier],
          refetchOnWindowFocus: false,
          queryFn: async () => await GetSupplierLocationEP(Number(vSupplier?.supplier_id),true )
      });

      React.useEffect(()=>{
        reset({...props?.autoPodata})
      },[props?.autoPodata])
      console.log("autoPodata",props?.autoPodata)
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
        <Grid container sx={containerSpacing2CSS}>
  {columns?.ddl_supplier?.column_visibility && (
    <Grid xs={12} sm={2.5} md={2.5} sx={{ order: columns?.ddl_supplier?.column_sequence_no }}>
      {/* <SelectRF name='txt_supplier' label={columns?.ddl_supplier?.column_display_name_1}></SelectRF> */}
      <AutoCompleteRF<Isupplier>
                            name={"atc_supplier"}
                            label={columns?.ddl_supplier?.column_display_name_1}
                          
                           
                            // onBlur={handleOnBlur}
                            //optionList={[]

                            apiFn={() => {

                                return `${ApiBaseAddress}${vGlobalAPIPath}/v1/PUS/pus_suppliers/GetSuppliers?flag_for=ALL&status=true`;
                            }}
                            getOptionLabel={(option: Isupplier) =>
                                `${option.supplier_name}`
                            }
                            isOptionEqualToValue={(
                                option: Isupplier,
                                value: Isupplier
                            ) => option.supplier_name === value.supplier_name}
                            renderOption={(
                                propss: any,
                                option: Isupplier
                            ) => (
                                <AutocompleteOption
                                    {...propss}
                                    key={option.supplier_name}
                                >
                                    {option.supplier_name}
                                </AutocompleteOption>
                            )}
                            defaultValue={null}
                        ></AutoCompleteRF>
    </Grid>
  )}

  {columns?.ddl_supplier_location?.column_visibility && (
    <Grid xs={12} sm={3} md={3} sx={{ order: columns?.ddl_supplier_location?.column_sequence_no }}>
      <SelectRF name='ddl_supplier_location' label={columns?.ddl_supplier_location?.column_display_name_1}>

      {!isSupplierLocationLoading &&
                                        (supplierlocationList != undefined || supplierlocationList != null)
                                        ? supplierlocationList?.data?.map((data: any) => (
                                            <Option
                                                key={data.supplier_location_id}
                                                value={data.supplier_location_id}
                                            >
                                                {data.supplier_location_name}
                                            </Option>
                                        ))
                                        : null}
      </SelectRF>
    </Grid>
  )}

  {columns?.ddl_supplier_item?.column_visibility && (
    <Grid xs={12} sm={3} md={3} sx={{ order: columns?.ddl_supplier_item?.column_sequence_no }}>
      <InputRF name="txt_supplier_item" label={columns?.ddl_supplier_item?.column_display_name_1}></InputRF>
    </Grid>
  )}

  {columns?.txt_supplier_item_qty?.column_visibility && (
    <Grid xs={12} sm={1} md={1} sx={{ order: columns?.txt_supplier_item_qty?.column_sequence_no }}>
      <InputRF name="txt_po_qty" label={columns?.txt_supplier_item_qty?.column_display_name_1} type="number"></InputRF>
    </Grid>
  )}
    <Grid xs={12} sm={1} md={1} sx={{ order: columns?.txt_supplier_item_qty?.column_sequence_no }}>
     <SelectRF name='ddl_po_uom' label={'UOM'}>

       {!isUomLoading && uomLists?.data
                    ? uomLists?.data.map((data: any) => (
                        <Option key={data.uom_id} value={data.uom_id}>
                          {data.uom_display_name}
                        </Option>
                      ))
                    : null}
      </SelectRF>
      </Grid>

  {columns?.txt_supplier_item_price?.column_visibility && (
    <Grid xs={12} sm={1} md={1} sx={{ order: columns?.txt_supplier_item_price?.column_sequence_no }}>
      <InputRF name="txt_po_price" label={columns?.txt_supplier_item_price?.column_display_name_1} type="number"></InputRF>
    </Grid>
  )}

  {columns?.swt_generate_auto_po?.column_visibility && (
    <Grid xs={10} sm={1.5} md={1.5} sx={{ order: columns?.swt_generate_auto_po?.column_sequence_no, justifyContent: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>
      <Tooltip title={columns?.swt_generate_auto_po?.column_tool_tip}>
        <Stack spacing={0.5} direction={"column"}>
          <FormLabelAT>{columns?.swt_generate_auto_po?.column_display_name_1}</FormLabelAT>
          <SwitchRF size='sm' name="swt_is_generate_po" startDecorator="No" endDecorator="Yes"></SwitchRF>
        </Stack>
      </Tooltip>
    </Grid>
  )}
</Grid></FormProvider>);

}
export default React.memo(IMS_items_master_form_auto_po_setup_segment);
IMS_items_master_form_auto_po_setup_segment.displayName='Ims_items_master_form_auto_po_setup_segment'