"use client";
import { containerSpacing2CSS, CSSTextStyleU1 } from "@acutech_appearance/customStyle";
import { Grid, Option, Stack } from "@mui/joy";
import * as React from "react";
import LayoutSet1 from "../../../_Layouts/LayoutSet1";
import SelectRF from "@acutech_lib/SelectRF";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import CKEditorClientRF from "@acutech_lib/CKEditorClientRF";
import InputRF from "@acutech_lib/InputRF";
import { IHelpMasterColumnTabDetails } from "./Isym_help_master_sec";
import { toast } from "react-toastify";
import * as allVs from '@acutech_utils/validationSchema';
import SwitchRF from "@acutech_lib/SwitchRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
export interface IData {
  help_content_detail_id: number | null;
  ddl_content_type: string | null;
  chk_text_content?: string;
  txt_url?: string;
  txt_link?: string;
  txt_link_title?: string;
  txt_content_code?: string;
  swt_status?: boolean;
  txt_content_display_name?: string;
}
interface IProp {
  tab_help_master?: IHelpMasterColumnTabDetails;
  mContentDetails?: IData
  ContentId?: number | null;
  updateProperties?: boolean
}
type AdditionalFieldType = 'Content_type' | 'HTML' | 'URL' | 'LINK' | 'LINK_TITLE' | 'Content_Code' | 'Content_Display_Name'
const Sym_help_master_seg = (
  {
    ref,
    tab_help_master,
    mContentDetails,
    ContentId,
    updateProperties
  }: IProp & {
    ref: React.RefObject<unknown>;
  }
) => {
  const defaultValue: IData = {
    help_content_detail_id: null,
    ddl_content_type: "",
    chk_text_content: "",
    txt_url: "",
    txt_link: "",
    txt_link_title: "",
    txt_content_code: "",
    txt_content_display_name: "",
    swt_status: true
  };
  const formMethods = useForm<IData>({
    defaultValues: defaultValue,
  });
  const columns = tab_help_master?.columns;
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
  const watchContentType = watch("ddl_content_type");

  const getscontent = React.useMemo(() => {
    const fValue = columns?.ddl_content_type?.column_filter_values;
    const filterOption: Array<{ label: string; code: string }> = fValue && fValue !== "" ? JSON.parse(fValue) : undefined;
    return filterOption;
  }, [columns?.ddl_content_type?.column_filter_values]);
  React.useEffect(() => {
    setFocus("ddl_content_type")
    if (mContentDetails) {
      const vContent = mContentDetails
      reset(vContent)
    }
  }, [mContentDetails])
  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      let isValidated = true;
      var param = defaultValue;
      await handleSubmit(
        (param1: IData) => {
          param = param1
        },
        (param: FieldErrors<IData>) => {
          isValidated = false;
          const fieldError = Object.keys(param)[0] as unknown as IData;
          const eProperty = fieldError as unknown as keyof FieldErrors<IData>;
          toast.error(param[eProperty]?.message);
        }
      )();
      return { isValidated, param };
    },
    clearAll: async () => {
      setFocus("ddl_content_type")
      reset({ ...defaultValue });
    }

  }), []);
  const fieldValidations = React.useCallback((Flag: AdditionalFieldType) => {
    const defaultReturn = undefined;
    switch (Flag) {
      case "Content_type": {
        return columns?.ddl_content_type?.column_visibility ? {
          ...allVs[columns?.ddl_content_type?.column_validation_schema_name as 'vsCheckLength']
            (columns?.ddl_content_type?.column_display_name_1,
              columns?.ddl_content_type?.column_not_null)

        } : defaultReturn;
      }
      case 'HTML': {
        return columns?.chk_text_content?.column_visibility ? {
          ...allVs[columns?.chk_text_content?.column_validation_schema_name as 'vsCheckLength']
            (columns?.chk_text_content?.column_display_name_1,
              columns?.chk_text_content?.column_not_null)
        } : defaultReturn;
      }
      case 'URL': {
        return columns?.txt_url?.column_visibility ? {
          ...allVs[columns?.txt_url?.column_validation_schema_name as 'vsCheckLength']
            (columns?.txt_url?.column_display_name_1,
              columns?.txt_url?.column_not_null)
        } : defaultReturn;
      }
      case 'LINK': {
        return columns?.txt_link?.column_visibility ? {
          ...allVs[columns?.txt_link?.column_validation_schema_name as 'vsCheckLength']
            (columns?.txt_link?.column_display_name_1,
              columns?.txt_link?.column_not_null)

        } : defaultReturn;
      }
      case 'LINK_TITLE': {
        return columns?.txt_link_title?.column_visibility ? {
          ...allVs[columns?.txt_link_title?.column_validation_schema_name as 'vsCheckLength']
            (columns?.txt_link_title?.column_display_name_1,
              columns?.txt_link_title?.column_not_null)


        } : defaultReturn
      }
      case 'Content_Code': {
        return columns?.txt_content_code?.column_visibility ? {
          ...allVs[columns?.txt_content_code?.column_validation_schema_name as 'vsCheckLength']
            (columns?.txt_content_code?.column_display_name_1,
              columns?.txt_content_code?.column_not_null)


        } : defaultReturn
      }
      case 'Content_Display_Name': {
        return columns?.txt_content_display_name?.column_visibility ? {
          ...allVs[columns?.txt_content_display_name?.column_validation_schema_name as 'vsCheckLength']
            (columns?.txt_content_display_name?.column_display_name_1,
              columns?.txt_content_display_name?.column_not_null)


        } : defaultReturn
      }

    }
  }, [columns])
  return (
    <FormProvider {...formMethods}>
      {/* <LayoutSet1 title={tab_help_master?.tab_display_name_1 || "Help Master"}> */}
      <Grid container sx={containerSpacing2CSS}>
        {columns?.ddl_content_type?.column_visibility && (
          <Grid md={3}>
            <SelectRF name="ddl_content_type" label={columns?.ddl_content_type?.column_display_name_1 || "Content Type"}
              rules={fieldValidations('Content_type')}
              disabled={updateProperties}
              isRequired={columns?.ddl_content_type?.column_not_null}>
              {getscontent?.map((item: { label: string; code: string }, index: number) => (
                <Option key={index} value={item.code}>
                  {item.label}
                </Option>
              ))}
            </SelectRF>
          </Grid>
        )}
        {columns?.txt_content_display_name?.column_visibility && (
          <Grid md={3}>
            <InputRF name="txt_content_display_name" label={columns?.txt_content_display_name?.column_display_name_1 || "Content Diaplay Name"}
              disabled={updateProperties}
              rules={fieldValidations('Content_Display_Name')}
              isRequired={columns?.txt_content_display_name?.column_not_null}
              autoComplete="off"
            >
            </InputRF>
          </Grid>)}
        {columns?.txt_content_code?.column_visibility && (
          <Grid md={3}>
            <InputRF name="txt_content_code" label={columns?.txt_content_code?.column_display_name_1 || "Content Code"}
              inputSx={CSSTextStyleU1}
              //  disabled={updateProperties}
              disabled={ContentId ? true : false}
              rules={fieldValidations('Content_Code')}
              isRequired={columns?.txt_content_code?.column_not_null}
              autoComplete="off"
            >

            </InputRF>
          </Grid>
        )}
        <Grid xs={2}>
          <Stack direction={"column"} sx={{ display: "flex" }}>
            <FormLabelAT>{"Status"}</FormLabelAT>
            <SwitchRF
              title={`${"Status"} `}
              sx={{ display: "flex", alignSelf: "start" }}
              size="sm"
              name="swt_status"
              disabled={updateProperties}
              startDecorator="Inactive"
              endDecorator="Active" />
          </Stack>
        </Grid>
        {columns?.chk_text_content?.column_visibility &&
          (watchContentType === "HTML" || watchContentType === "MIXED") && (
            <Grid md={12}>
              <CKEditorClientRF name="chk_text_content" label={columns?.chk_text_content?.column_display_name_1}
                // rules={fieldValidations('HTML')}
                disabled={updateProperties}
                isRequired={columns?.chk_text_content?.column_not_null} />
            </Grid>
          )}
        {columns?.txt_url?.column_visibility && watchContentType === "VIDEO" && (
          <Grid xs={12}>
            <InputRF name="txt_url" label={columns?.txt_url?.column_display_name_1}
              rules={fieldValidations('URL')}
              isRequired={columns?.txt_url?.column_not_null}
              disabled={updateProperties}
              autoComplete="off"></InputRF>
          </Grid>
        )}
        {columns?.txt_link?.column_visibility && watchContentType === "LINK" && (
          <Grid xs={12}>
            <InputRF name="txt_link" label={columns?.txt_link?.column_display_name_1}
              rules={fieldValidations('LINK')}
              disabled={updateProperties}
              isRequired={columns?.txt_link?.column_not_null}
              autoComplete="off"></InputRF>
          </Grid>
        )}
        {columns?.txt_link_title?.column_visibility && watchContentType === "LINK" && (
          <Grid xs={12}>
            <InputRF name="txt_link_title" label={columns?.txt_link_title?.column_display_name_1}
              rules={fieldValidations('LINK_TITLE')}
              disabled={updateProperties}
              isRequired={columns?.txt_link_title?.column_not_null}
              autoComplete="off"></InputRF>
          </Grid>
        )}

      </Grid>
      {/* </LayoutSet1> */}
    </FormProvider>
  );
};
export default React.memo(Sym_help_master_seg);
Sym_help_master_seg.displayName = "Sym_help_master_seg";
