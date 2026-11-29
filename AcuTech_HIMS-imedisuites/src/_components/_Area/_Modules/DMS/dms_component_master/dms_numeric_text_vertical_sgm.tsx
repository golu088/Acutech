import * as React from "react";
import { DraggableWrapper } from "@acutech_lib/DraggableWrapper";
import { Grid, Stack, Tooltip } from "@mui/joy";
import { IInstructionform } from "./Idms_components_master";
import { NumericTextFormTabDetails } from "./IDms_components_details";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import SwitchRF from "@acutech_lib/SwitchRF";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import { IDragSeqList } from "@acutech_WEP_FORMS/HCS/hcs_Edischarge_summaryWEB/Ihcs_Edischarge_summaryWEB";
import Dms_component_master_special_instruction_segment from "./dms_component_master_special_instruction_segment";
import CKEditorClientRF from "@acutech_lib/CKEditorClientRF";
import * as allVs from "@acutech_utils/validationSchema";
import update from "immutability-helper";
import { useComponentMasterSection } from "./dms_component_master_store";
import {
  IAdditionalFieldCom,
  IDragSeqProperty,
  INumericTextVertical,
  ISpecialInstruction,
} from "./INumeric_text";
import InputRF from "@acutech_lib/InputRF";
type AdditionalFieldType =
  | "HEADER"
  | "SL"
  | "INVESTIGATION"
  | "UOM"
  | "RESULT"
  | "POSTFIX"
  | "METHOLOGY"
  | "STATUS";

interface IProps {
  specialInstruction: React.RefObject<IInstructionform>;
  tab_numeric_text: NumericTextFormTabDetails | undefined;
  tabIndex: number;
}

const defaultArray = [
  {
    header_reference_id: "",
    numerictext_additional_id: null,
    numerictext_header_id: null,
    field_number: 0,
    code: "SL",
    value: "",
    label: "SL",
    seq_num: 1,
    field_type: "predefined",
    swtich_value: true,
  },
  {
    header_reference_id: "",
    numerictext_additional_id: null,
    numerictext_header_id: null,
    field_number: 1,
    code: "Investigation",
    value: "",
    label: "Investigation",
    seq_num: 2,
    field_type: "predefined",
    swtich_value: true,
  },
  {
    header_reference_id: "",
    numerictext_additional_id: null,
    numerictext_header_id: null,
    field_number: 2,
    code: "UOM",
    value: "",
    label: "UOM",
    seq_num: 3,
    field_type: "predefined",
    swtich_value: true,
  },
  {
    header_reference_id: "",
    numerictext_additional_id: null,
    numerictext_header_id: null,
    field_number: 3,
    code: "Postfix",
    value: "",
    label: "Postfix",
    seq_num: 4,
    field_type: "predefined",
    swtich_value: true,
  },
  {
    header_reference_id: "",
    numerictext_additional_id: null,
    numerictext_header_id: null,
    field_number: 4,
    code: "Result",
    value: "",
    label: "Result",
    seq_num: 5,
    field_type: "predefined",
    swtich_value: true,
  },
  {
    header_reference_id: "",
    numerictext_additional_id: null,
    numerictext_header_id: null,
    field_number: 5,
    code: "Methology",
    value: "",
    label: "Methology",
    seq_num: 6,
    field_type: "predefined",
    swtich_value: true,
  },
  {
    header_reference_id: "",
    numerictext_additional_id: null,
    numerictext_header_id: null,
    field_number: 6,
    code: "Status",
    value: "",
    label: "Status",
    seq_num: 7,
    field_type: "predefined",
    swtich_value: true,
  },
];

const defaultValue: INumericTextVertical = {
  additionalFieldList: [],
};
const Dms_numeric_text_vertical_sgm = (
  {
    ref,
    ...props
  }: IProps & {
    ref: React.RefObject<unknown>;
  }
) => {
  const [shouldFocusErrors, setshouldFocusErrors] = React.useState(true);
  const [json_specialInstruction, setJson_specialInstruction] = React.useState<
    ISpecialInstruction
  >();
  const NUMERIC_TEXT: string = "EDISHCHARGE_SUMMERY_COMPLAIN";
  const formMethods = useForm<INumericTextVertical>({
    defaultValues: defaultValue,
    shouldFocusError: shouldFocusErrors,
  });
  const componentMasterStore = useComponentMasterSection();
  const getNumericTextDataListByIndex = React.useMemo(
    () => componentMasterStore?.getNumericTextDataList()[props.tabIndex],
    [componentMasterStore?.getNumericTextDataList, props.tabIndex]
  );
  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    control,
  } = formMethods;

  const {
    fields: additionalFieldList,
    append: addAdditionalField,
    remove: removeAdditionalField,
    update: updateAdditionalField,
  } = useFieldArray({
    control,
    name: "additionalFieldList",
  });
  const country = watch("additionalFieldList");

  React.useEffect(() => {
    if (defaultArray) {
      setValue("additionalFieldList", defaultArray);
      defaultArray &&
        defaultArray?.forEach((x) => {
          handleOnSetDragSeqList([
            {
              key: x.code,
              sequence: x.seq_num,
            },
          ]);
        });
    }
  }, [defaultArray]);

  const { tab_numeric_text } = props;

  const [DragSeqList, setDragSeqList] = React.useState<IDragSeqList[]>([]);
  const [dragSeqProperty, setDragSeqProperty] = React.useState<
    IDragSeqProperty
  >({});
  const handleOnSetDragSeqList = React.useCallback(
    (seqList: IDragSeqList[]) => {
      setDragSeqList((prev) => [...prev, ...seqList]);
    },
    []
  );

  // const moveCard = React.useCallback(
  //   (dragIndex: number, hoverIndex: number, handlerName: string) => {
  //     let aaa = update(DragSeqList, {
  //       $splice: [
  //         [dragIndex, 1],
  //         [hoverIndex, 0, DragSeqList[dragIndex]],
  //       ],
  //     });

  //     aaa = aaa.map((x, ind) => ({ ...x, sequence: ind }));
  //     setDragSeqList(aaa);
  //     var result = Object.fromEntries(
  //       aaa.map((item) => [item.key, item.sequence])
  //     );

  //     setDragSeqProperty(result);
  //   },
  //   [DragSeqList]
  // );

  const moveCard = React.useCallback(
    (dragIndex: number, hoverIndex: number, handlerName: string) => {
      let updatedSeqList = update(DragSeqList, {
        $splice: [
          [dragIndex, 1],
          [hoverIndex, 0, DragSeqList[dragIndex]],
        ],
      });
      updatedSeqList = updatedSeqList.map((x, ind) => ({
        ...x,
        sequence: ind,
      }));
      setDragSeqList(updatedSeqList);
      const result = Object.fromEntries(
        updatedSeqList.map((item) => [item.key, item.sequence])
      );

      setDragSeqProperty(result);
      updatedSeqList.forEach((item, index) => {
        const fieldIndex = additionalFieldList.findIndex(
          (field) => field.code === item.key
        );

        if (fieldIndex !== -1) {
          updateAdditionalField(fieldIndex, {
            ...additionalFieldList[fieldIndex],
            seq_num: Number(item.sequence),
          });
        }
      });
    },
    [DragSeqList, additionalFieldList, updateAdditionalField]
  );

  React.useEffect(() => {
    if (getNumericTextDataListByIndex?.additionalFieldList) {
      reset({
        // additionalFieldList: getNumericTextDataListByIndex?.additionalFieldList,
        additionalFieldList: [
          ...getNumericTextDataListByIndex?.additionalFieldList,
        ],
      });
    }
  }, [props?.tabIndex]);

  React.useEffect(() => {
    if (tab_numeric_text) {
      React.startTransition(() => {
        let vDragListDefaultSeq = [];
        setJson_specialInstruction({
          ...json_specialInstruction,
          special_instruction_details: tab_numeric_text?.columns
            ?.lbl_special_instruction?.result ?? [{}],
          tab_name: tab_numeric_text?.tab_name,
          internal_tab_id: tab_numeric_text?.internal_tab_id,
          tab_internal_control_id: tab_numeric_text?.tab_internal_control_id,
          tab_column_rule_id: tab_numeric_text?.tab_column_rule_id,
          column_rule_id:
            tab_numeric_text?.columns?.lbl_special_instruction?.column_rule_id,
          column_internal_label_id:
            tab_numeric_text?.columns?.lbl_special_instruction
              ?.column_internal_label_id,
          column_internal_control_id:
            tab_numeric_text?.columns?.lbl_special_instruction
              ?.column_internal_control_id,
          column_sequence_no:
            tab_numeric_text?.columns?.lbl_special_instruction
              ?.column_sequence_no,
          mode:
            tab_numeric_text?.columns?.lbl_special_instruction?.default_mode,
          display_name_1:
            tab_numeric_text?.columns?.lbl_special_instruction
              ?.column_display_name_1,
          display_name_2:
            tab_numeric_text?.columns?.lbl_special_instruction
              ?.column_display_name_2,
          display_name_3:
            tab_numeric_text?.columns?.lbl_special_instruction
              ?.column_display_name_3,
          hcs_edischarge_summary_detail_id:
            tab_numeric_text?.columns?.lbl_special_instruction
              ?.hcs_edischarge_summary_detail_id,
          column_visibility:
            tab_numeric_text?.columns?.lbl_special_instruction
              ?.column_visibility,
        });

        vDragListDefaultSeq.push({
          key: "json_specialInstruction",
          sequence:
            tab_numeric_text?.columns?.lbl_special_instruction
              ?.column_sequence_no,
        });
        handleOnSetDragSeqList && handleOnSetDragSeqList(vDragListDefaultSeq);
      });
    }
  }, [tab_numeric_text]);

  React.useImperativeHandle(
    ref,
    () => ({
      getData: async () => {
        let data = { additionalFieldList: country };
        return data;
      },

      addAdditionField: onHandleAddAdditionalFiled,
    }),
    [country, defaultArray]
  );

  let columns = tab_numeric_text?.columns;

  const fieldValidations = React.useCallback(
    (Flag: AdditionalFieldType) => {
      const defaultReturn = undefined;
      switch (Flag) {
        case "HEADER": {
          return columns?.swt_header?.column_visibility &&
            columns?.swt_header?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.swt_header
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.swt_header?.column_display_name_1,
                  columns?.swt_header?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "SL": {
          return columns?.swt_sl?.column_visibility &&
            columns?.swt_sl?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.swt_sl
                    ?.column_validation_schema_name as "vsCheckSelect"
                ](
                  columns?.swt_sl?.column_display_name_1,
                  columns?.swt_sl?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "INVESTIGATION": {
          return columns?.swt_investigation?.column_visibility &&
            columns?.swt_investigation?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.swt_investigation
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.swt_investigation?.column_display_name_1,
                  columns?.swt_investigation?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "RESULT": {
          return columns?.swt_result?.column_visibility &&
            columns?.swt_result?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.swt_result
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.swt_result?.column_display_name_1,
                  columns?.swt_result?.column_not_null
                ),
              }
            : defaultReturn;
        }

        case "UOM": {
          return columns?.swt_uom?.column_visibility &&
            columns?.swt_uom?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.swt_uom
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.swt_uom?.column_display_name_1,
                  columns?.swt_uom?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "POSTFIX": {
          return columns?.swt_postfix?.column_visibility &&
            columns?.swt_postfix?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.swt_postfix
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.swt_postfix?.column_display_name_1,
                  columns?.swt_postfix?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "METHOLOGY": {
          return columns?.swt_methology?.column_visibility &&
            columns?.swt_methology?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.swt_methology
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.swt_methology?.column_display_name_1,
                  columns?.swt_methology?.column_not_null
                ),
              }
            : defaultReturn;
        }

        case "STATUS": {
          return columns?.swt_status?.column_visibility &&
            columns?.swt_status?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.swt_status
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.swt_status?.column_display_name_1,
                  columns?.swt_status?.column_not_null
                ),
              }
            : defaultReturn;
        }
      }
    },
    [columns]
  );

  const getFieldNumber = React.useMemo(() => {
    let count = 1;
    if (additionalFieldList && additionalFieldList?.length > 0) {
      count = Math.max(...additionalFieldList?.map((x) => x.seq_num)) ?? 0;
    }
    return count;
  }, [additionalFieldList]);

  const onHandleAddAdditionalFiled = () => {
    const fieldNumber = (getFieldNumber ?? 0) + 1;
    const code = `ADDITIONAL_${fieldNumber}`;
    const label = `Additional ${fieldNumber}`;
    const fieldType = "additional";
    const maxSequence = (getFieldNumber ?? 0) + 1;
    console.log("maxSequence", maxSequence);

    handleOnSetDragSeqList([
      {
        key: code,
        sequence: maxSequence,
      },
    ]);

    const field: IAdditionalFieldCom = {
      header_reference_id: "",
      numerictext_additional_id: null,
      numerictext_header_id: null,
      code: code,
      value: "",
      label: label,
      seq_num: maxSequence,
      field_number: fieldNumber,
      field_type: fieldType,
      swtich_value: true,
    };

    addAdditionalField(field);
  };

  return (
    <FormProvider {...formMethods}>
      <Grid container sx={containerSpacing2CSS}>
        {country?.map((field: IAdditionalFieldCom, index: number) => {
          if (field?.code === "SL") {
            return (
              <Grid
                key={field?.code}
                xs={12}
                sx={{
                  order:
                    dragSeqProperty[field?.code as "json_status"] ??
                    field?.seq_num,
                }}
              >
                <DraggableWrapper
                  itemType={NUMERIC_TEXT}
                  handlerName={field?.code}
                  index={
                    dragSeqProperty[field?.code as "json_status"] ??
                    field?.seq_num
                  }
                  moveCard={moveCard}
                >
                  <Stack
                    direction="row"
                    sx={{ display: "flex", justifyContent: "space-between" }}
                  >
                    <InputRF
                      variant={"plain"}
                      name={`additionalFieldList[${index}].label`}
                      autoComplete="off"
                      defaultValue={field?.label ?? ""}
                    />
                    <Tooltip arrow title={"Show Yes & No"}>
                      <SwitchRF
                        size="sm"
                        name={`additionalFieldList[${index}].swtich_value`}
                      />
                    </Tooltip>
                  </Stack>
                  <Stack>
                    {field?.swtich_value === true && (
                      <InputRF
                        type="number"
                        name={`additionalFieldList[${index}].value`}
                        label={null}
                      ></InputRF>
                    )}
                  </Stack>
                </DraggableWrapper>
              </Grid>
            );
          } else if (field?.code === "Status") {
            return (
              <Grid
                key={field?.code}
                xs={12}
                sx={{
                  order:
                    dragSeqProperty[field?.code as "json_status"] ??
                    field?.seq_num,
                }}
              >
                <DraggableWrapper
                  itemType={NUMERIC_TEXT}
                  handlerName={field?.code}
                  index={
                    dragSeqProperty[field?.code as "json_status"] ??
                    field?.seq_num
                  }
                  moveCard={moveCard}
                >
                  <Stack
                    direction="row"
                    sx={{ display: "flex", justifyContent: "space-between" }}
                  >
                    <InputRF
                      variant={"plain"}
                      name={`additionalFieldList[${index}].label`}
                      autoComplete="off"
                      defaultValue={field?.label ?? ""}
                    />
                    {field?.swtich_value === true && (
                      <SwitchRF
                        size="sm"
                        name={`additionalFieldList[${index}].value`}
                        startDecorator={"Inactive"}
                        endDecorator={"Active"}
                      />
                    )}
                    <Tooltip arrow title={"Show Yes & No"}>
                      <SwitchRF
                        size="sm"
                        name={`additionalFieldList[${index}].swtich_value`}
                      />
                    </Tooltip>
                  </Stack>
                </DraggableWrapper>
              </Grid>
            );
          } else {
            return (
              <Grid
                key={field?.code}
                xs={12}
                sx={{
                  order:
                    dragSeqProperty[field?.code as "json_status"] ??
                    field?.seq_num,
                }}
              >
                <DraggableWrapper
                  itemType={NUMERIC_TEXT}
                  handlerName={field?.code}
                  index={
                    dragSeqProperty[field?.code as "json_status"] ??
                    field?.seq_num
                  }
                  moveCard={moveCard}
                >
                  <Stack
                    direction="row"
                    sx={{ display: "flex", justifyContent: "space-between" }}
                  >
                    <InputRF
                      variant={"plain"}
                      name={`additionalFieldList[${index}].label`}
                      autoComplete="off"
                      defaultValue={field?.label ?? ""}
                    />
                    <Tooltip arrow title={"Show Yes & No"}>
                      <SwitchRF
                        size="sm"
                        name={`additionalFieldList[${index}].swtich_value`}
                      />
                    </Tooltip>
                  </Stack>
                  <Stack>
                    {field?.swtich_value === true && (
                      <CKEditorClientRF
                        name={`additionalFieldList[${index}].value`}
                      />
                    )}
                  </Stack>
                </DraggableWrapper>
              </Grid>
            );
          }
        })}

        {tab_numeric_text?.columns?.lbl_special_instruction
          ?.column_visibility && (
          <Grid
            xs={12}
            sm={12}
            md={12}
            sx={{
              order:
                dragSeqProperty?.json_specialInstruction ??
                json_specialInstruction?.column_sequence_no,
            }}
          >
            <DraggableWrapper
              handlerName={"json_specialInstruction"}
              itemType={NUMERIC_TEXT}
              index={Number(
                dragSeqProperty?.json_specialInstruction ??
                  tab_numeric_text?.columns?.lbl_special_instruction
                    ?.column_sequence_no
              )}
              moveCard={moveCard}
            >
              <Dms_component_master_special_instruction_segment
                showNormal={true}
                showAbnormal={false}
                ref={props?.specialInstruction}
                tabIndex={Number(props?.tabIndex)}
              ></Dms_component_master_special_instruction_segment>
            </DraggableWrapper>
          </Grid>
        )}
      </Grid>
    </FormProvider>
  );
};

export default React.memo(Dms_numeric_text_vertical_sgm);
Dms_numeric_text_vertical_sgm.displayName = "Dms_numeric_text_vertical_sgm";
