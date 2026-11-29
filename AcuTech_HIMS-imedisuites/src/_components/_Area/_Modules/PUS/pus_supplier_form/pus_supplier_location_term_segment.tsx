"use client";
import * as React from "react";
import { Stack, Grid, Option } from "@mui/joy";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import SwitchRF from "@acutech_lib/SwitchRF";
import SelectRF from "@acutech_lib/SelectRF";
import { useSupplierSection } from "./pus_supplier_form_section_store";
import dynamic from "next/dynamic";
import { Loader } from "@acutech_modules/HCS/hcs_patient_edischarge_summary/hcs_patient_edischarge_summary_section";
import { containerSpacing1CSS } from "@acutech_appearance/customStyle";
import ClickAwayListener from "react-click-away-listener";
import { IlocationListTab } from "./pus_supplier_location_tabs_segment";
import { v4 as uuidv4 } from "uuid";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import { isParseISODate } from "@acutech_utils/appConstants";
import CKEditorClientRF from "@acutech_lib/CKEditorClientRF";
import { useQuery } from "@tanstack/react-query";
import { GetTermNotesEP } from "@acutech_WEP_GLOBAL/SYM/sym_term_notesWEB/sym_term_notes";
import { ISupplierFormColumnDetails } from "./ISupplier_from_section";
import * as allVs from "@acutech_utils/validationSchema";
import { toast } from "react-toastify";
type AdditionalFieldType =
  | "term_type"
  | "default_display_on_print"
  | "effective_from"
  | "effective_to"
  | "term_notes";

interface IProps {
  sIndex: number;
  cIndex: number;
  locationData: IlocationListTab;
  pIndex: number;
  columns?: ISupplierFormColumnDetails | undefined;
}
interface ISipplierTerm {
  label: string;
  description: string;
  editable: boolean;
}
export interface ISupplierLocationTermNotesDefault {
  term_note_id?: number | null;
  reference_id?: string;
  term_format?: string;
  supplier_location_term_note_id: number;
  term_type?: string | undefined;
  default_display_on_print: boolean;
  effective_from: Date | string | null;
  effective_to: Date | string | null;
  term_notes: string | undefined;
}
const initValues: ISupplierLocationTermNotesDefault = {
  term_note_id: null,
  reference_id: "",
  term_format: "",
  supplier_location_term_note_id: 0,
  term_type: "",
  default_display_on_print: false,
  effective_from: null,
  effective_to: null,
  term_notes: "",
};

const Pus_supplier_location_term_segment = (
  {
    ref,
    ...props
  }: IProps & {
    ref: React.RefObject<unknown>;
  }
) => {
  const pIndex = props?.pIndex;

  const columns = props?.columns;
  const formMethods = useForm({
    defaultValues: initValues,
  });
  const {
    getValues,
    reset,
    handleSubmit,
    getFieldState,
    watch,
    register,
    setFocus,
    setValue,
    formState: { isValid: fromIsValid },
  } = formMethods;

  React.useImperativeHandle(
    ref,
    () => ({
      getData: async () => {
        var param = { data: initValues, isValidated: false };

        let valid = false;
        await handleSubmit(
          (param1: ISupplierLocationTermNotesDefault) => {
            param = {
              data: param1,
              isValidated: true,
            };
          },
          (param: FieldErrors<ISupplierLocationTermNotesDefault>) => {
            valid = true;
            const fieldError = (Object.keys(
              param
            )[0] as unknown) as ISupplierLocationTermNotesDefault;
            const eProperty = (fieldError as unknown) as keyof FieldErrors<
              ISupplierLocationTermNotesDefault
            >;
            toast.error(param[eProperty]?.message);
          }
        )();
        return { param, valid };
      },
      clearAll: async () => {
        reset({ ...initValues });
      },
    }),
    []
  );
  const [segmentCkProperties, setSegmentCkProperties] = React.useState<{
    isCkEditorLoaded: boolean;
  }>({
    isCkEditorLoaded: false,
  });
  const supplierSectionStore = useSupplierSection();
  const storeLocationTab = supplierSectionStore.getTermByIndex(pIndex);
  console.log("props.locationData***", storeLocationTab);
  React.useEffect(() => {
    if (storeLocationTab && props.locationData?.reference_id) {
      const effectiveFrom = storeLocationTab[0].effective_from;
      const effectiveTo = storeLocationTab[0].effective_to;
      const parsedEffectiveFrom = effectiveFrom
        ? isParseISODate(effectiveFrom)
        : null;
      const parsedEffectiveTo = effectiveTo
        ? isParseISODate(effectiveTo)
        : null;
      reset({
        reference_id: storeLocationTab[0]?.reference_id,
        term_format: storeLocationTab[0]?.term_format,
        term_note_id: storeLocationTab[0]?.term_note_id,
        supplier_location_term_note_id:
          storeLocationTab[0]?.supplier_location_term_note_id,
        term_type: storeLocationTab[0]?.term_type,
        default_display_on_print:
          storeLocationTab[0]?.default_display_on_print,
        effective_from: parsedEffectiveFrom,
        effective_to: parsedEffectiveTo,
      });

      if (storeLocationTab[0].term_notes) {
        setValue("term_notes", storeLocationTab[0].term_notes);
      }
    }
  }, [
    props.locationData?.reference_id,
    props.cIndex,
    segmentCkProperties.isCkEditorLoaded,
    props?.sIndex,
  ]);

  const onClickAway = async () => {
    React.startTransition(() => {
      const vTermData = getValues();
      const termData = [
        {
          reference_id: uuidv4(),
          supplier_location_term_note_id:
            vTermData.supplier_location_term_note_id,
          term_note_id: null,
          term_type: vTermData.term_type,
          term_format: "HTML",
          term_notes: vTermData.term_notes,
          default_display_on_print: vTermData.default_display_on_print,
          effective_from: vTermData.effective_from,
          effective_to: vTermData.effective_to,
        },
      ];
      supplierSectionStore.add_term_list(pIndex, termData);
    });
  };
  const { data: termNotes } = useQuery({
    queryKey: ["termNotes"],
    queryFn: async () => {
      return await GetTermNotesEP("PO_TERMS", true, 5, 1);
    },
  });
  console.log("TERMNOTES", termNotes);
  const fieldValidations = React.useCallback((Flag: AdditionalFieldType) => {
    const defaultReturn = undefined;
    switch (Flag) {
      case "term_type": {
        return columns?.term_type?.column_visibility
          ? {
            ...allVs[
              columns?.term_type
                ?.column_validation_schema_name as "vsCheckLength"
            ](
              columns?.term_type?.column_display_name_1,
              columns?.term_type?.column_not_null
            ),
          }
          : defaultReturn;
      }
      // case 'default_display_on_print': {
      //     return columns?.ddl_state_id?.column_visibility ? {
      //         ...allVs[columns?.ddl_state_id?.column_validation_schema_name as 'vsCheckLength']
      //             (columns?.ddl_state_id?.column_display_name_1,
      //                 columns?.ddl_state_id?.column_not_null)
      //     } : defaultReturn;
      // }
      case "effective_from": {
        return columns?.effective_from?.column_visibility
          ? {
            ...allVs[
              columns?.effective_from
                ?.column_validation_schema_name as "vsCheckLength"
            ](
              columns?.effective_from?.column_display_name_1,
              columns?.effective_from?.column_not_null
            ),
          }
          : defaultReturn;
      }
      // case 'effective_to': {
      //     return columns?.ddl_state_id?.column_visibility ? {
      //         ...allVs[columns?.ddl_state_id?.column_validation_schema_name as 'vsCheckLength']
      //             (columns?.ddl_state_id?.column_display_name_1,
      //                 columns?.ddl_state_id?.column_not_null)
      //     } : defaultReturn;
      // }
      // case 'term_notes': {
      //     return columns?.ddl_state_id?.column_visibility ? {
      //         ...allVs[columns?.ddl_state_id?.column_validation_schema_name as 'vsCheckLength']
      //             (columns?.ddl_state_id?.column_display_name_1,
      //                 columns?.ddl_state_id?.column_not_null)
      //     } : defaultReturn;
      // }
    }
  }, []);
  return (
    <FormProvider {...formMethods}>
      <ClickAwayListener onClickAway={onClickAway}>
        <Grid container sx={{ ...containerSpacing1CSS }}>
          {columns?.term_type?.column_visibility && (
            <Grid sm={3} md={3} xs={12}>
              <SelectRF
                name="term_type"
                label="Term Type"
                rules={fieldValidations("term_type")}
                isRequired={columns?.term_type?.column_not_null}
              >
                {termNotes?.data?.map(
                  (item: { term_note_id: number; term_type: string }) => (
                    <Option key={item.term_note_id} value={item.term_type ?? ""}>
                      {item.term_type}
                    </Option>
                  )
                )}
              </SelectRF>
            </Grid>
          )}
          <Grid sm={3} md={3} xs={12}>
            <Stack
              direction={"column"}
              sx={{
                display: "flex",
              }}
            >
              <FormLabelAT>Default Display On Print</FormLabelAT>
              <SwitchRF
                sx={{ display: "flex", alignSelf: "start" }}
                size="sm"
                name="default_display_on_print"
                startDecorator="Inactive"
                endDecorator="Active"
              />
            </Stack>
          </Grid>
          {columns?.effective_from?.column_visibility && (
            <Grid sm={3} md={3} xs={12}>
              <DatePickerRF
                name="effective_from"
                label={columns?.effective_from?.column_display_name_1}
                rules={fieldValidations("effective_from")}
                isRequired={columns?.effective_from?.column_not_null}
                formControlSx={{
                  "& .MuiInput-root": {
                    width: "100%",
                  },
                }}
              ></DatePickerRF>
            </Grid>
          )}

          <Grid sm={3} md={3} xs={12}>
            <DatePickerRF
              name="effective_to"
              label="Effective To"
              formControlSx={{
                "& .MuiInput-root": {
                  width: "100%",
                },
              }}
            ></DatePickerRF>
          </Grid>
          <Grid sm={12} md={12} xs={12}>
            <CKEditorClientRF
              label="Term Notes"
              name="term_notes"
            ></CKEditorClientRF>
          </Grid>
        </Grid>
      </ClickAwayListener>
    </FormProvider>
  );
};
export default React.memo(Pus_supplier_location_term_segment);
Pus_supplier_location_term_segment.displayName =
  "Pus_supplier_location_term_segment";
