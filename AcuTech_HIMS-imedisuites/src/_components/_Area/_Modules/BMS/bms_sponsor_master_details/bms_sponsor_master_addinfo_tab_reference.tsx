"use client"
import InputRF from '@acutech_lib/InputRF';
import { Grid } from '@mui/joy';
import * as React from 'react';
import { IProps, ISponsorMasterDetailsDefault } from './Ibms_sponsor_master_section';
import { FieldErrors, FormProvider, useForm } from 'react-hook-form';
import * as allVs from "@acutech_utils/validationSchema";
import { toast } from 'react-toastify';
import { useSponsorSection } from './bms_sponsor_master_section_store';
import { containerSpacing2CSS } from '@acutech_appearance/customStyle';

const defaultValue: ISponsorMasterDetailsDefault = {
  txt_sponsor_reference_number: '',
  txt_original_system_reference_number: '',
  txt_addinfo_url: '',
}
type AddtionalFieldType = "SPONSOR_REFERENCE_NO" | "ORIGINAL_REFERENCE_NO" | "URL"
const BMS_sponsor_master_addinfo_tab_reference = (
  {
    ref,
    ...props
  }: IProps & {
    ref: React.RefObject<unknown>;
  }
) => {
  const [shouldFocusErrors, setshouldFocusErrors] = React.useState(true)
  const pSponsorData = props?.VSponsorData
  const sponsorSectionstore = useSponsorSection();

  console.log('pSponsorData1', pSponsorData);
  const formMethods = useForm({
    defaultValues: defaultValue, shouldFocusError: shouldFocusErrors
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
  const columns = props?.tab_sponsor_addinfo_reference?.columns;

  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      var param = { data: defaultValue, isValidated: false };
      await handleSubmit(
        (param1: ISponsorMasterDetailsDefault) => {
          param = {
            data: param1,
            isValidated: true
          }
        },
        (param: FieldErrors<ISponsorMasterDetailsDefault>) => {
          const fieldError = Object.keys(param)[0] as unknown as ISponsorMasterDetailsDefault;
          const eProperty = fieldError as unknown as keyof FieldErrors<ISponsorMasterDetailsDefault>;
          toast.error(param[eProperty]?.message);
        }
      )();
      return param;
    },
    clearAll: async () => {
      reset({ ...defaultValue });
    }

  }), [props.handleOnTabChange]);
  // React.useImperativeHandle(
  //   ref,
  //   () => ({
  //     getData: async (valid: boolean) => {
  //       debugger;
  //       let isValidated = true;
  //       let param;
  //       await handleSubmit(
  //         (param1: ISponsorMasterDetailsDefault) => {
  //           param = {
  //             data: param1,
  //           }
  //           // console.log("param", param);

  //         },

  //         (param: FieldErrors<ISponsorMasterDetailsDefault>) => {
  //           setshouldFocusErrors(valid)
  //           if (valid) {
  //             isValidated = false
  //             const fieldError = Object.keys(param)[0] as unknown as ISponsorMasterDetailsDefault;
  //             const eProperty = fieldError as unknown as keyof FieldErrors<ISponsorMasterDetailsDefault>;
  //             toast.error(param[eProperty]?.message);
  //           }
  //         }


  //       )();

  //       return {
  //         param, isValidated,
  //       }
  //     },
  //     clearAll: async () => {
  //       reset({ ...defaultValue })
  //     }
  //   }), [props?.handleOnChange])


  React.useEffect(() => {
    if (props?.mreference) {
      const vref = props?.mreference as ISponsorMasterDetailsDefault;
      reset(vref)
    }
  }, [props?.mreference])

  const fieldValidations = React.useCallback((flag: AddtionalFieldType) => {
    const defaultReturn = undefined;
    switch (flag) {
      case "SPONSOR_REFERENCE_NO": {
        return columns?.txt_sponsor_reference_number?.column_visibility &&
          columns?.txt_sponsor_reference_number?.column_validation_schema_name ? {
          ...allVs[columns?.txt_sponsor_reference_number.column_validation_schema_name as "vsCheckLength"]
            (columns?.txt_sponsor_reference_number?.column_display_name_1,
              columns?.txt_sponsor_reference_number?.column_not_null)
        } : defaultReturn
      }
      case "ORIGINAL_REFERENCE_NO": {
        return columns?.txt_original_system_reference_number?.column_visibility &&
          columns?.txt_original_system_reference_number?.column_validation_schema_name ? {
          ...allVs[columns?.txt_original_system_reference_number.column_validation_schema_name as "vsCheckLength"]
            (columns?.txt_original_system_reference_number?.column_display_name_1,
              columns?.txt_original_system_reference_number?.column_not_null)
        } : defaultReturn
      }
      case "URL": {
        return columns?.txt_addinfo_url?.column_visibility &&
          columns?.txt_addinfo_url?.column_validation_schema_name ? {
          ...allVs[columns?.txt_addinfo_url.column_validation_schema_name as "vsCheckLength"]
            (columns?.txt_addinfo_url?.column_display_name_1,
              columns?.txt_addinfo_url?.column_not_null)
        } : defaultReturn
      }
    }

  }, [columns])
  return (
    <FormProvider {...formMethods}>
      <Grid container sx={containerSpacing2CSS}>
        {columns?.txt_sponsor_reference_number?.column_visibility && (
          <Grid sm={12} md={4} xs={12}
            sx={{ order: columns?.txt_sponsor_reference_number?.column_sequence_no }}
          >
            <InputRF
              label={columns?.txt_sponsor_reference_number?.column_display_name_1}
              title={columns?.txt_sponsor_reference_number?.column_tool_tip ?? ''}
              name="txt_sponsor_reference_number"
              variant="outlined"
              // rules={fieldValidations("SPONSOR_REFERENCE_NO")}
              // isRequired={columns?.txt_sponsor_reference_number?.column_not_null}
              autoComplete='off'
            />
          </Grid>
        )}

        {columns?.txt_original_system_reference_number?.column_visibility && (
          <Grid sm={12} md={4} xs={12}
            sx={{ order: columns?.txt_original_system_reference_number?.column_sequence_no }}
          >
            <InputRF
              label={columns?.txt_original_system_reference_number?.column_display_name_1}
              title={columns?.txt_original_system_reference_number?.column_tool_tip ?? ''}
              name="txt_original_system_reference_number"
              variant="outlined"
              // rules={fieldValidations("ORIGINAL_REFERENCE_NO")}
              // isRequired={columns?.txt_original_system_reference_number?.column_not_null}
              autoComplete='off'
            />
          </Grid>
        )}

        {columns?.txt_addinfo_url?.column_visibility && (
          <Grid sm={12} md={4} xs={12}
            sx={{ order: columns?.txt_addinfo_url?.column_sequence_no }}>
            <InputRF
              label={columns?.txt_addinfo_url?.column_display_name_1}
              title={columns?.txt_addinfo_url?.column_tool_tip ?? ''}
              name="txt_addinfo_url"
              variant="outlined"
              rules={fieldValidations("URL")}
              //isRequired={columns?.txt_addinfo_url?.column_not_null}
              autoComplete='off'
            />
          </Grid>
        )}
      </Grid>
    </FormProvider>

  )
}
export default React.memo(BMS_sponsor_master_addinfo_tab_reference);
BMS_sponsor_master_addinfo_tab_reference.displayName = "BMS_sponsor_master_addinfo_tab_reference"
