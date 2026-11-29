"use_client";
import * as React from "react";
import { AutocompleteOption, Grid, Option, Stack } from "@mui/joy";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import SelectRF from "@acutech_lib/SelectRF";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import InputRF from "@acutech_lib/InputRF";
import { IHelpSetupColumnTabDetails } from "./Isym_help_setup_sec";
import { toast } from "react-toastify";
import * as allVs from '@acutech_utils/validationSchema';
import { ApiBaseAddress } from "../../../../_app_config/acutech_system_config";
import { vMasterAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import { IHelpContentMasterList } from "@acutech_WEP_MASTER/SYM/sym_help_masterWEB/Isym_help_masterWEB";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import SwitchRF from "@acutech_lib/SwitchRF";
interface IDefaultValues {
  help_content_sequence_id?: number | null;
  ddl_module?: string | null;
  ddl_web_page?: number | null;
  ddl_help_id?: IHelpContentMasterList | null;
  ddl_layout_type?: string;
  txt_short_description?: string;
  txt_long_description?: string;
  ddl_layout_content_alignment?: string;
  txt_sequence?: string;
  txt_md_value?: string;
  txt_sm_value?: string;
  txt_layout_style?: string;
  txt_css_style?: string;
  swt_status?: boolean;
  help_content_detail_id?: number | null;
}
interface IProps {
  tab_help_setup?: IHelpSetupColumnTabDetails;
  tab_popup_help_setup?: IHelpSetupColumnTabDetails;
  mSetupDetails?: IDefaultValues | undefined;
  HelpContentCall: (help_data: any) => void;
  updateProperties?: boolean;
}
const initVaues: IDefaultValues = {
  help_content_sequence_id: null,
  ddl_module: null,
  ddl_web_page: null,
  ddl_help_id: null,
  ddl_layout_type: "",
  txt_short_description: "",
  txt_long_description: "",
  ddl_layout_content_alignment: "",
  txt_sequence: "",
  txt_md_value: "",
  txt_sm_value: "",
  txt_layout_style: "",
  txt_css_style: "",
  swt_status: true,
  help_content_detail_id: null,
};
type AdditionalFieldType = 'Module' | 'Web_Page' | 'Help' | 'Layout_type' | 'Short_Description' | 'Long_Description' | 'Layout_alignment' | 'SEQUENCE' |
  'MD_VALUE' | 'SM_VALUE' | 'Layout_style' | 'CSS_Style'

const Sym_help_setup_seg = (
  {
    ref,
    tab_help_setup,
    tab_popup_help_setup,
    mSetupDetails,
    updateProperties,
    HelpContentCall
  }: IProps & {
    ref?: React.RefObject<unknown>;
  }
) => {
  const [segmentProperties, setSegmnetProperties] = React.useState({
    isAggridPopupOpen: false,
  });

  const formMethods = useForm<IDefaultValues>({
    defaultValues: initVaues,
  });
  const columns = tab_help_setup?.columns;
  const {
    getValues,
    handleSubmit,
    watch,
    setValue,
    clearErrors,
    reset,
    setFocus,
    formState: { isValid: fromIsValid },
  } = formMethods;
  const helpIdWatch = watch("ddl_help_id");
  React.useEffect(() => {
    // if (helpIdWatch) {
    HelpContentCall(helpIdWatch ?? {})
    // }
  }, [helpIdWatch])

  React.useEffect(() => {
    if (mSetupDetails) {
      const vContent = mSetupDetails
      reset(vContent)
    }
  }, [mSetupDetails])
  const getLayoutType = React.useMemo(() => {
    const fValue = columns?.ddl_layout_type?.column_filter_values;
    const filterOption: Array<{ label: string; code: string }> = fValue && fValue !== "" ? JSON.parse(fValue) : undefined;
    return filterOption;
  }, [columns?.ddl_layout_type?.column_filter_values]);
  const getAlingnment = React.useMemo(() => {
    const fValue = columns?.ddl_layout_content_alignment?.column_filter_values;
    const filterOption: Array<{ label: string; code: string }> = fValue && fValue !== "" ? JSON.parse(fValue) : undefined;
    return filterOption;
  }, [columns?.ddl_layout_content_alignment?.column_filter_values]);
  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      let isValidated = true;
      var param = initVaues;
      await handleSubmit(
        (param1: IDefaultValues) => {
          param = { ...param1, help_content_detail_id: param1?.help_content_detail_id ?? param1?.ddl_help_id?.content_id ?? null };
        },
        (param: FieldErrors<IDefaultValues>) => {
          isValidated = false;
          const fieldError = Object.keys(param)[0] as unknown as IDefaultValues;
          const eProperty = fieldError as unknown as keyof FieldErrors<IDefaultValues>;
          toast.error(param[eProperty]?.message);
        }
      )();
      return { isValidated, param };
    },
    clearAll: async () => {
      setFocus("ddl_module")
      reset({ ...initVaues });
    }

  }), []);
  const fieldValidations = React.useCallback((Flag: AdditionalFieldType) => {
    const defaultReturn = undefined;
    switch (Flag) {
      case "Module": {
        return columns?.ddl_module?.column_visibility ? {
          ...allVs[columns?.ddl_module?.column_validation_schema_name as 'vsCheckLength']
            (columns?.ddl_module?.column_display_name_1,
              columns?.ddl_module?.column_not_null)

        } : defaultReturn;
      }
      case 'Web_Page': {
        return columns?.ddl_web_page?.column_visibility ? {
          ...allVs[columns?.ddl_web_page?.column_validation_schema_name as 'vsCheckLength']
            (columns?.ddl_web_page?.column_display_name_1,
              columns?.ddl_web_page?.column_not_null)
        } : defaultReturn;
      }
      case 'Help': {
        return columns?.ddl_help_id?.column_visibility ? {
          ...allVs[columns?.ddl_help_id?.column_validation_schema_name as 'vsCheckLength']
            (columns?.ddl_help_id?.column_display_name_1,
              columns?.ddl_help_id?.column_not_null)
        } : defaultReturn;
      }
      case 'Layout_type': {
        return columns?.ddl_layout_type?.column_visibility ? {
          ...allVs[columns?.ddl_layout_type?.column_validation_schema_name as 'vsCheckLength']
            (columns?.ddl_layout_type?.column_display_name_1,
              columns?.ddl_layout_type?.column_not_null)

        } : defaultReturn;
      }
      case 'Short_Description': {
        return columns?.txt_short_description?.column_visibility ? {
          ...allVs[columns?.txt_short_description?.column_validation_schema_name as 'vsCheckLength']
            (columns?.txt_short_description?.column_display_name_1,
              columns?.txt_short_description?.column_not_null)


        } : defaultReturn
      }
      case 'Long_Description': {
        return columns?.txt_long_description?.column_visibility ? {
          ...allVs[columns?.txt_long_description?.column_validation_schema_name as 'vsCheckLength']
            (columns?.txt_long_description?.column_display_name_1,
              columns?.txt_long_description?.column_not_null)


        } : defaultReturn
      }
      case 'Layout_alignment': {
        return columns?.ddl_layout_content_alignment?.column_visibility ? {
          ...allVs[columns?.ddl_layout_content_alignment?.column_validation_schema_name as 'vsCheckLength']
            (columns?.ddl_layout_content_alignment?.column_display_name_1,
              columns?.ddl_layout_content_alignment?.column_not_null)


        } : defaultReturn
      }
      case 'SEQUENCE': {
        return columns?.txt_sequence?.column_visibility ? {
          ...allVs[columns?.txt_sequence?.column_validation_schema_name as 'vsCheckLength']
            (columns?.txt_sequence?.column_display_name_1,
              columns?.txt_sequence?.column_not_null)


        } : defaultReturn
      }
      case 'MD_VALUE': {
        return columns?.txt_md_value?.column_visibility ? {
          ...allVs[columns?.txt_md_value?.column_validation_schema_name as 'vsCheckLength']
            (columns?.txt_md_value?.column_display_name_1,
              columns?.txt_md_value?.column_not_null)


        } : defaultReturn
      }
      case 'SM_VALUE': {
        return columns?.txt_sm_value?.column_visibility ? {
          ...allVs[columns?.txt_sm_value?.column_validation_schema_name as 'vsCheckLength']
            (columns?.txt_sm_value?.column_display_name_1,
              columns?.txt_sm_value?.column_not_null)


        } : defaultReturn
      }
      case 'Layout_style': {
        return columns?.txt_layout_style?.column_visibility ? {
          ...allVs[columns?.txt_layout_style?.column_validation_schema_name as 'vsCheckLength']
            (columns?.txt_layout_style?.column_display_name_1,
              columns?.txt_layout_style?.column_not_null)


        } : defaultReturn
      }
      case 'CSS_Style': {
        return columns?.txt_css_style?.column_visibility ? {
          ...allVs[columns?.txt_css_style?.column_validation_schema_name as 'vsCheckLength']
            (columns?.txt_css_style?.column_display_name_1,
              columns?.txt_css_style?.column_not_null)


        } : defaultReturn
      }

    }
  }, [columns])

  return (
    <FormProvider {...formMethods}>

      <Grid container sx={containerSpacing2CSS}>
        {columns?.txt_sequence?.column_visibility && (
          <Grid xs={2}>
            <InputRF name="txt_sequence" label={columns?.txt_sequence?.column_display_name_1}
              rules={fieldValidations('SEQUENCE')}
              autoComplete="off"
              disabled={updateProperties}
              isRequired={columns?.txt_sequence?.column_not_null} type="number"></InputRF>
          </Grid>
        )}

        {/* <Grid md={3}>
            {columns?.ddl_module?.column_visibility && (
              <SelectRF name="ddl_module" label={columns?.ddl_module?.column_display_name_1 || "Module"}
                rules={fieldValidations('Module')}
                isRequired={columns?.ddl_module?.column_not_null}>
                {modules?.map(
                  (
                    x: { module_id: number; module_name: string },
                    index: number
                  ) => (
                    <Option key={index} value={x.module_id}>
                      {x.module_name}
                    </Option>
                  )
                )}
              </SelectRF>
            )}
          </Grid>
          {columns?.ddl_web_page?.column_visibility && (
            <Grid md={3}>
              <SelectRF name="ddl_web_page" label={columns?.ddl_web_page?.column_display_name_1 || "Web Page"}
                rules={fieldValidations('Web_Page')}
                isRequired={columns?.ddl_web_page?.column_not_null}>
                {webPages?.map(
                  (
                    x: { web_page_id: number; web_page_name: string },
                    index: number
                  ) => (
                    <Option key={index} value={x.web_page_id}>
                      {x.web_page_name}
                    </Option>
                  )
                )}
              </SelectRF>
            </Grid>
          )} */}
        {columns?.ddl_help_id?.column_visibility && (
          <Grid md={5}>
            <AutoCompleteRF
              disabled={updateProperties}
              name="ddl_help_id"
              label={columns?.ddl_help_id?.column_display_name_1 || "Help Content"}
              filterSelectedOptions={true}
              rules={fieldValidations('Help')}
              isRequired={columns?.ddl_help_id?.column_not_null}
              optionList={[]}
              apiFn={() => {
                return `${ApiBaseAddress}${vMasterAPIPath}/v1/SYM/sym_help_master/GetHelpContentMasterList?status=true&org_id=5&installation_id=1`;
              }}
              getOptionLabel={(option: IHelpContentMasterList) =>
                `${option.content_display_name} | ${option.content_code}`
              }
              isOptionEqualToValue={(
                option: IHelpContentMasterList,
                value: IHelpContentMasterList
              ) => option.content_id === value.content_id}
              renderOption={(
                propss: Omit<
                  React.HTMLAttributes<HTMLLIElement>,
                  "color"
                >,
                option: IHelpContentMasterList
              ) => (
                <AutocompleteOption {...propss} key={option.content_id}>
                  {option.content_display_name} | {option.content_code}
                </AutocompleteOption>
              )}
              defaultValue={null}
            ></AutoCompleteRF>
          </Grid>
        )}

        {columns?.ddl_layout_type?.column_visibility && (
          <Grid md={2}>
            <SelectRF name="ddl_layout_type" label={columns?.ddl_layout_type?.column_display_name_1}
              rules={fieldValidations('Layout_type')}
              disabled={updateProperties}
              isRequired={columns?.ddl_layout_type?.column_not_null}>
              {getLayoutType?.map((item: { label: string; code: string }, index: number) => (
                <Option key={index} value={item.code}>
                  {item.label}
                </Option>
              ))}
            </SelectRF>
          </Grid>
        )}

        {columns?.txt_short_description?.column_visibility && (
          <Grid xs={3}>
            <InputRF
              name="txt_short_description"
              autoComplete="off"
              disabled={updateProperties}
              label={columns?.txt_short_description?.column_display_name_1}
              rules={fieldValidations('Short_Description')}
              isRequired={columns?.txt_short_description?.column_not_null}
            ></InputRF>
          </Grid>
        )}
        {columns?.txt_long_description?.column_visibility && (
          <Grid xs={3}>
            <InputRF
              name="txt_long_description" autoComplete="off"
              disabled={updateProperties}
              label={columns?.txt_long_description?.column_display_name_1}
              isRequired={columns?.txt_long_description?.column_not_null}
              rules={fieldValidations('Long_Description')}
            ></InputRF>
          </Grid>
        )}
        {columns?.ddl_layout_content_alignment?.column_visibility && (
          <Grid md={3}>
            <SelectRF
              name="ddl_layout_content_alignment"
              disabled={updateProperties}
              label={columns?.ddl_layout_content_alignment?.column_display_name_1}
              rules={fieldValidations('Layout_alignment')}
              isRequired={columns?.ddl_layout_content_alignment?.column_not_null}
            >
              {getAlingnment?.map((item: { label: string; code: string }, index: number) => (
                <Option key={index} value={item.code}>
                  {item.label}
                </Option>
              ))}
            </SelectRF>
          </Grid>
        )}

        {columns?.txt_md_value?.column_visibility && (
          <Grid xs={3.5}>
            <InputRF name="txt_md_value" label={columns?.txt_md_value?.column_display_name_1}
              rules={fieldValidations('MD_VALUE')}
              disabled={updateProperties}
              autoComplete="off"
              isRequired={columns?.txt_md_value?.column_not_null} type="number"></InputRF>
          </Grid>
        )}
        {columns?.txt_sm_value?.column_visibility && (
          <Grid xs={3.5}>
            <InputRF name="txt_sm_value" label={columns?.txt_sm_value?.column_display_name_1}
              rules={fieldValidations('SM_VALUE')}
              autoComplete="off"
              disabled={updateProperties}
              isRequired={columns?.txt_sm_value?.column_not_null} type="number"></InputRF>
          </Grid>)}

        {columns?.txt_css_style?.column_visibility && (
          <Grid xs={2.5}>
            <InputRF name="txt_css_style" label={columns?.txt_css_style?.column_display_name_1}
              rules={fieldValidations('CSS_Style')}
              autoComplete="off"
              disabled={updateProperties}
              isRequired={columns?.txt_css_style?.column_not_null}></InputRF>
          </Grid>)}

        <Grid xs={2.5}>
          <Stack direction={"column"} sx={{ display: "flex" }}>
            <FormLabelAT>{"Status"}</FormLabelAT>
            <SwitchRF
              title={`${"Status"} `}
              disabled={updateProperties}
              sx={{ display: "flex", alignSelf: "start" }}
              size="sm"
              name="swt_status"
              startDecorator="Inactive"
              endDecorator="Active" />
          </Stack>
        </Grid>

        {columns?.txt_layout_style?.column_visibility && (
          <Grid xs={12}>
            <TextAreaRF name="txt_layout_style" label={columns?.txt_layout_style?.column_display_name_1}
              rules={fieldValidations('Layout_style')}
              autoComplete="off"
              disabled={updateProperties}
              isRequired={columns?.txt_layout_style?.column_not_null}></TextAreaRF>
          </Grid>)}
      </Grid>


    </FormProvider>
  );
};
export default React.memo(Sym_help_setup_seg);
Sym_help_setup_seg.displayName = "Sym_help_setup_seg";
