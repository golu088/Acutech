import * as React from "react";
import { FormProvider, useForm,FieldErrors } from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { AutocompleteOption, Box, Grid, Option } from "@mui/joy";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import * as allVs from "@acutech_utils/validationSchema";
import SelectRF from "@acutech_lib/SelectRF";
import InputRF from "@acutech_lib/InputRF";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import { ApiBaseAddress } from "../../../../../_app_config/acutech_system_config";
import { vGlobalAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import { toast } from "react-toastify";
import { IRegistrationFormTabDetails } from "./Ipus_item_shipment_form";
interface IProps {
tab_shipment_details : IRegistrationFormTabDetails | undefined
}
interface Isupplier {
  Supplier_id: number;
  Supplier_name: string;
}
interface IDefaultValue {
  dt_sys_rcpt_date : Date,
  txt_receipt_no : string,
  txt_bill_challan_no:string,
  dt_supplier_bill_date:Date,
  ddl_status:string,
  ddl_bill_status:string,

}

type AdditionalFieldType =
  | "BILL_NUMBER"
  

const pus_item_shipment_form_detail_sgm = ({
  ref,
  tab_shipment_details,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {

  const defaultValue: IDefaultValue = {
      dt_sys_rcpt_date : new Date(),
  txt_receipt_no : "",
  txt_bill_challan_no:"",
  dt_supplier_bill_date:new Date(),
  ddl_status:"A",
  ddl_bill_status:"",
  };



  const formMethods = useForm({
    defaultValues: defaultValue,
  });
  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    setFocus,
    control,
    formState: { isValid: fromIsValid },
  } = formMethods;

    React.useImperativeHandle(ref, () => ({
      getData: async () => {
        let isValidated = true;
  
        let params: IDefaultValue = defaultValue;
  
        await handleSubmit(
          (param: IDefaultValue) => {
            debugger;
            params = param;
          },
          (param: FieldErrors<IDefaultValue>) => {
            isValidated = false;
            const fieldError = (Object.keys(
              param
            )[0] as unknown) as IDefaultValue;
            const eProperty = (fieldError as unknown) as keyof FieldErrors<
              IDefaultValue
            >;
            toast.error(param[eProperty]?.message);
          }
        )();
        return { isValidated, params };
      },
  
      clearAll: async () => {
        //setFocus("ddl_provider_type_id");
  
        reset({ ...defaultValue });
        //   setupdateProperties((prev) => ({
        //   ...prev,
        //   isDisable: false,
        //   isEditing: false,
        // }));
      
        
      },
    }));
    const columns = tab_shipment_details?.columns;

    const fieldValidations = React.useCallback(
        (Flag: AdditionalFieldType) => {
          const defaultReturn = undefined;
          switch (Flag) {
            case "BILL_NUMBER": {
              return columns?.txt_bill_no?.column_visibility &&
                columns?.txt_bill_no?.column_validation_schema_name
                ? {
                    ...allVs[
                      columns?.txt_bill_no
                        ?.column_validation_schema_name as "vsCheckLength"
                    ](
                      columns?.txt_bill_no?.column_display_name_1,
                      columns?.txt_bill_no?.column_not_null
                    ),
                  }
                : defaultReturn;
            }
    
           
          }
        },
        [columns]
      );

  

  return (
    <FormProvider {...formMethods}>

      <LayoutSet1
        title={tab_shipment_details?.tab_display_name_1}

      >
        <Grid
          container
          sx={containerSpacing2CSS}
          alignItems={"center"}
          flexDirection={{ xs: "column-reverse", md: "row", lg: "row" }}
        >
          <Grid container md={12} sx={containerSpacing2CSS}>

  {columns?.txt_receipt_no?.column_visibility && (
            <Grid xs={12} sm={4} md={3}>
              <InputRF
                label={columns?.txt_receipt_no?.column_display_name_1}
                name="txt_receipt_no"
                disabled
                 sx={{
                      order:
                        columns?.txt_receipt_no?.column_sequence_no,
                    }}
              />
            </Grid>
  )}


            {/* <Grid xs={12} sm={6} md={2}>
              <InputRF
                label="Trans #"
                name="txt_trans_no"
              />
            </Grid> */}

{columns?.dt_receipt_date?.column_visibility && (
            <Grid xs={12} sm={6} md={2}>
              <DatePickerRF
                label={columns?.dt_receipt_date?.column_display_name_1}
                name="dt_sys_rcpt_date"
                sx={{
                      order:
                        columns?.dt_receipt_date?.column_sequence_no,
                    }}
              />
            </Grid>
)}


          




{columns?.txt_bill_no?.column_visibility && (

            <Grid xs={12} sm={6} md={2}>
              <InputRF
              label={columns?.txt_bill_no?.column_display_name_1}
                name="txt_bill_challan_no"
                  isRequired={columns?.txt_bill_no?.column_not_null}
                    rules={fieldValidations("BILL_NUMBER")}
                sx={{
                      order:
                        columns?.txt_bill_no?.column_sequence_no,
                    }}
              />
            </Grid>
)}

{columns?.dt_bill_date?.column_visibility && (
            <Grid xs={12} sm={6} md={1.5}>
              <DatePickerRF
               label={columns?.dt_bill_date?.column_display_name_1}
                name="dt_supplier_bill_date"
                sx={{
                      order:
                        columns?.dt_bill_date?.column_sequence_no,
                    }}
              />
            </Grid>
)}

{columns?.ddl_status?.column_visibility && (
  <Grid xs={12} sm={6} md={1.5}>
              <SelectRF
                label={columns?.ddl_status?.column_display_name_1}
                name="ddl_status"
                 sx={{
                      order:
                        columns?.ddl_status?.column_sequence_no,
                    }}
                placeholder="-Select-"
              >
                <Option value="A">Active</Option>
                <Option value="I">Inactive</Option>
              </SelectRF>
            </Grid>
)}

{columns?.ddl_bill_status?.column_visibility && (
            <Grid xs={12} sm={6} md={2}>
              <SelectRF
                 label={columns?.ddl_bill_status?.column_display_name_1}
                                  sx={{
                      order:
                        columns?.ddl_bill_status?.column_sequence_no,
                    }}
                name="ddl_bill_status"
                placeholder="-Select-"
              >
                {/* <Option value="P">Pending</Option>
      <Option value="F">Final</Option> */}
              </SelectRF>
            </Grid>
)}



            {/* 

            <Grid xs={12} sm={6} md={5}>
              <InputRF
                label="Notes"
                name="txt_notes"
              />
            </Grid> */}


            {/* <Grid xs={12} sm={6} md={2}></Grid> */}








          </Grid>
        </Grid>
      </LayoutSet1>

    </FormProvider>
  );
}


export default React.memo(pus_item_shipment_form_detail_sgm);
pus_item_shipment_form_detail_sgm.displayName =
  "Ems_employee_master_personal_details_segment";