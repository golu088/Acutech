import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import {
  IAdditionalDetailsData,
  IBasicTab,
  IPLLoadings,
} from "./Idms_components_master";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import Grid from "@mui/joy/Grid";
import { IComponentDetailsFormTabs } from "./IDms_components_details";
import InputRF from "@acutech_lib/InputRF";
import * as allVs from "@acutech_utils/validationSchema";
import { toast } from "react-toastify";
import CKEditorClientRF from "@acutech_lib/CKEditorClientRF";
type AdditionalFieldType =
  | "PATHOLOGIST1"
  | "PATHOLOGIST2"
  | "TABTECHNICALLAVEL"
  | "PAGEBREACK"
  | "BASIC"
  | "ICD10CODE"
  | "DISCRIPTION";
interface IProps {
  handleOnChange: (
    event: React.SyntheticEvent | null,
    newValue: number | string | null
  ) => Promise<false | undefined>;
  segmentColValues: IComponentDetailsFormTabs | undefined;
  getAdditionalDetailsData: IAdditionalDetailsData[];
}

const initValues: IBasicTab = {
  txt_snomed_code: "",
  txt_icd_10_code: "",
  txt_description: "",
};

const Dms_additional_details_basic_segments = (
  {
    ref,
    ...props
  }: IProps & {
    ref: React.RefObject<unknown>;
  }
) => {
  let columns = props?.segmentColValues?.tab_basic_details?.columns;
  const [shouldFocusErrors, setshouldFocusErrors] = React.useState(true);
  const formMethods = useForm<IBasicTab>({
    defaultValues: initValues,
    shouldFocusError: shouldFocusErrors,
  });
  const {
    handleSubmit,
    watch,
    setValue,
    clearErrors,
    reset,
    getValues,
    formState: { isValid: fromIsValid },
  } = formMethods;
  const [sectionProperty, setSectionProperties] = React.useState<IPLLoadings>(
    {
      isNewLoading: false,
      isSavingLoading: false,
    }
  );

  const fieldValidations = React.useCallback(
    (Flag: AdditionalFieldType) => {
      const defaultReturn = undefined;
      switch (Flag) {
        case "BASIC": {
          return columns?.txt_snomed_code?.column_visibility &&
            columns?.txt_snomed_code?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_snomed_code
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_snomed_code?.column_display_name_1,
                  columns?.txt_snomed_code?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "ICD10CODE": {
          return columns?.txt_icd_10_code?.column_visibility &&
            columns?.txt_icd_10_code?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_icd_10_code
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_icd_10_code?.column_display_name_1,
                  columns?.txt_icd_10_code?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "DISCRIPTION": {
          return columns?.chk_description?.column_visibility &&
            columns?.chk_description?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.chk_description
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.chk_description?.column_display_name_1,
                  columns?.chk_description?.column_not_null
                ),
              }
            : defaultReturn;
        }
      }
    },
    [columns]
  );

  React.useImperativeHandle(
    ref,
    () => ({
      getData: async () => {
        let isValidated = true;
        let params;
        await handleSubmit(
          (param1: IBasicTab) => {
            params = {
              txt_description: param1.txt_description,
              txt_icd_10_code: param1.txt_icd_10_code,
              txt_snomed_code: param1.txt_snomed_code,
            };
          },
          (param: FieldErrors<IBasicTab>) => {
            isValidated = false;
            params = param;
            const fieldError = (Object.keys(
              param
            )[0] as unknown) as IBasicTab;
            const eProperty = (fieldError as unknown) as keyof FieldErrors<
              IBasicTab
            >;
            toast.error(param[eProperty]?.message);
          }
        )();
        return {
          params,
          isValidated,
        };
      },
      clearAll: async () => {
        reset({ ...initValues });
      },
    }),
    []
  );
  console.log("getAdditionalDetailsData==1", props.getAdditionalDetailsData);

  React.useEffect(() => {
    if (props.getAdditionalDetailsData) {
      setValue(
        "txt_snomed_code",
        props.getAdditionalDetailsData[0].txt_snomed_code ?? ""
      );
      setValue(
        "txt_icd_10_code",
        props.getAdditionalDetailsData[0].txt_icd_10_code ?? ""
      );
      setValue(
        "txt_description",
        props.getAdditionalDetailsData[0].txt_description ?? ""
      );
    }
  }, [props.getAdditionalDetailsData]);
  return (
    <FormProvider {...formMethods}>
      {props?.segmentColValues?.tab_basic_details?.tab_visibility && (
        <Grid container sx={containerSpacing2CSS}>
          {columns?.txt_snomed_code?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              md={6}
              sx={{ order: columns?.txt_snomed_code?.column_sequence_no + 1 }}
            >
              <InputRF
                rules={fieldValidations("BASIC")}
                isRequired={columns?.txt_snomed_code?.column_not_null}
                name={"txt_snomed_code"}
                label={columns?.txt_snomed_code?.column_display_name_1}
                placeholder={"Snomed Code"}
                title={"Snomed Code"}
              ></InputRF>
            </Grid>
          )}
          {columns?.txt_icd_10_code?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              md={6}
              sx={{ order: columns?.txt_icd_10_code?.column_sequence_no + 1 }}
            >
              <InputRF
                name={"txt_icd_10_code"}
                rules={fieldValidations("ICD10CODE")}
                isRequired={columns?.txt_icd_10_code?.column_not_null}
                label={columns?.txt_icd_10_code?.column_display_name_1}
                placeholder={
                  columns?.txt_icd_10_code?.column_place_holder
                    ? columns?.txt_icd_10_code?.column_place_holder
                    : ""
                }
                title={"ICD 10 Code"}
              ></InputRF>
            </Grid>
          )}
          {columns?.chk_description?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              md={12}
              sx={{ order: columns?.chk_description?.column_sequence_no + 1 }}
            >
              <CKEditorClientRF
                label={columns?.chk_description?.column_display_name_1}
                title={columns?.chk_description?.column_display_name_1}
                name="txt_description"
              ></CKEditorClientRF>
            </Grid>
          )}
        </Grid>
      )}
    </FormProvider>
  );
};
export default React.memo(Dms_additional_details_basic_segments);
Dms_additional_details_basic_segments.displayName =
  "Dms_additional_details_basic_segments";
