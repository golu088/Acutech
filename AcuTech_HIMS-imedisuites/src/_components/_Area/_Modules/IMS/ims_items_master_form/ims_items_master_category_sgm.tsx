import { containerSpacing2CSS } from "@acutech_appearance/customStyle"
import InputRF from "@acutech_lib/InputRF"
import SelectRF from "@acutech_lib/SelectRF"
import { Grid, Option } from "@mui/joy"
import * as React from "react"
import { FieldErrors, FormProvider, useForm } from "react-hook-form"
import { IRegistrationFormTabDetails } from "./Iims_items_master_form"
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB"
import { useQuery } from "@tanstack/react-query"
import { toast } from "react-toastify"
export interface IDefaultValue {

    ddl_hazard_id:number,


}
interface Iprops {
    tab_category: IRegistrationFormTabDetails | undefined
    
}
const Ims_items_master_category_sgm = (
    {
        ref,
        ...props
    }: Iprops & {
        ref: React.RefObject<unknown>;
    }
) => {

    const defaultValue: IDefaultValue = {

        ddl_hazard_id:0
    }
    const { isLoading: isHazardTypeLoading, error: hazardTypeError, data: hazardTypeList,
        isFetching: isHazardTypeFetching } = useQuery({
            queryKey: ['HAZARD_TYPE'],
            refetchOnWindowFocus: false,
            queryFn: async () =>
                await GetQuickCodesEP('HAZARD_TYPE', true, 5, 1)

        }); 

    const columns = props?.tab_category?.columns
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

    return (<FormProvider  {...formMethods}>

        <Grid container sx={containerSpacing2CSS}>
            {columns?.ddl_hazarad?.column_visibility && (
                <Grid xs={12} sm={4} md={4} sx={{
                    order: columns?.ddl_hazarad?.column_sequence_no
                }}>
                    <SelectRF placeholder='-Select-' label={columns?.ddl_hazarad?.column_display_name_1} name="ddl_hazard_id" display={"flex"} justifyContent={"center"}>
                    {
                                        !isHazardTypeLoading && (hazardTypeList.data) ? hazardTypeList?.data.map((data: any) =>
                                            <Option key={data.value} value={data.value}>{data.description}</Option>
                                        ) : null
                                    }
                    </SelectRF>
                </Grid>
            )}

            {columns?.ddl_category_type?.column_visibility && (
                <Grid xs={12} sm={4} md={4} sx={{
                    order: columns?.ddl_category_type?.column_sequence_no
                }}>
                    <SelectRF placeholder='-Select-' label={columns?.ddl_category_type?.column_display_name_1} name="ddl_category_id" display={"flex"} justifyContent={"center"}>
                        {/* {
        !isUomLoading && (uomList.data) ? uomList?.data.map((data: any) =>
          <Option key={data.uom_id} value={data.uom_id?.toString()}>{data.uom_code}</Option>
        ) : null
      } */}
                    </SelectRF>
                </Grid>
            )}

            {columns?.ddl_category_value?.column_visibility && (
                <Grid xs={12} sm={4} md={4} sx={{
                    order: columns?.ddl_category_value?.column_sequence_no
                }}>
                    <SelectRF placeholder='-Select-' label={columns?.ddl_category_value?.column_display_name_1} name="ddl_category_value" display={"flex"} justifyContent={"center"}>
                        {/* {
        !isUomLoading && (uomList.data) ? uomList?.data.map((data: any) =>
          <Option key={data.uom_id} value={data.uom_id?.toString()}>{data.uom_code}</Option>
        ) : null
      } */}
                    </SelectRF>
                </Grid>
            )}

            {columns?.txt_watt?.column_visibility && (
                <Grid xs={12} sm={2} md={2} sx={{
                    order: columns?.txt_watt?.column_sequence_no
                }}>
                    <InputRF label={columns?.txt_watt?.column_display_name_1} name="txt_watt">
                        {/* {
        !isUomLoading && (uomList.data) ? uomList?.data.map((data: any) =>
          <Option key={data.uom_id} value={data.uom_id?.toString()}>{data.uom_code}</Option>
        ) : null
      } */}
                    </InputRF>
                </Grid>
            )}

            {columns?.txt_volt?.column_visibility && (
                <Grid xs={12} sm={2} md={2} sx={{
                    order: columns?.txt_volt?.column_sequence_no
                }}>
                    <InputRF label={columns?.txt_volt?.column_display_name_1} name="txt_volt">
                        {/* {
        !isUomLoading && (uomList.data) ? uomList?.data.map((data: any) =>
          <Option key={data.uom_id} value={data.uom_id?.toString()}>{data.uom_code}</Option>
        ) : null
      } */}
                    </InputRF>
                </Grid>
            )}
        </Grid>
    </FormProvider>)
}
export default React.memo(Ims_items_master_category_sgm)
Ims_items_master_category_sgm.displayName = 'Ims_items_master_category_sgm'
