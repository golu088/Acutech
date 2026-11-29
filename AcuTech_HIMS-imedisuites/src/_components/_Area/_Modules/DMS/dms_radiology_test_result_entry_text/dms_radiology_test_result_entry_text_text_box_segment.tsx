"use client";
import { containerSpacing1CSS } from "@acutech_appearance/customStyle";
import CKEditorClientRF from "@acutech_lib/CKEditorClientRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import * as React from "react";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import { Grid, Stack } from "@mui/joy";
import { DraggableWrapper } from "@acutech_lib/DraggableWrapper";
import update from "immutability-helper";
import SwitchRF from "@acutech_lib/SwitchRF";

import { IUserInputMethod } from "../../../../Interface/IAutoCompleteInputBoxt";
import {
  IText,
  ITextBoxData,
  ITextData,
  ITextDetails,
} from "./IDms_radiology_test_result_entry_text_segment";
import InputRF from "@acutech_lib/InputRF";
import AutoCompleteInputBox from "@acutech_lib/AutoCompleteInputBox";
interface IProps {
  textBoxData: ITextDetails[];
  index: number;
  edit: boolean;
}
export interface IDragSeqList {
  key?: string | null | undefined;
  sequence: number | null | undefined;
}
interface IDragSeqProperty {
  [key: string]: number;
}
interface IDragListItem {
  key: string;
  sequence: number;
}
const Dms_radiology_test_result_entry_usg_text_box_segment = ({
  ...props
}: IProps) => {
  const textBoxData = props?.textBoxData;
  const [selectedTest, setSelectedTest] = React.useState();
  const [DragSeqList, setDragSeqList] = React.useState<IDragSeqList[]>([]);
  const NUMERIC_TEXT: string = "EDISHCHARGE_SUMMERY_COMPLAIN";
  const [dragSeqProperty, setDragSeqProperty] =
    React.useState<IDragSeqProperty>({});

  const initValues = {};
  const formMethods = useForm<ITextBoxData>({
    mode: "onBlur",
    defaultValues: initValues,
  });
  const edit = props?.edit;
  const {
    getValues,
    reset,
    resetField,
    handleSubmit,
    watch,
    setValue,
    control,
    register,
    formState: { isValid: fromIsValid },
  } = formMethods;
  const { fields: additionalFieldList, update: updateProgress } = useFieldArray(
    {
      control,
      name: "additionalFieldList",
    },
  );

  const handleOnSetDragSeqList = React.useCallback(
    (seqList: IDragSeqList[]) => {
      setDragSeqList((prev) => [...prev, ...seqList]);
    },
    [],
  );
  console.log("additionalFieldList", additionalFieldList);
  const onEPrescriptionInputBoxChange = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>,
    fieldPath?: string,
  ) => {
    const { name, value } = e.target;

    const targetField = fieldPath || name;
    console.log("targetField---", targetField, value);

    // setValue(targetField, value, { shouldValidate: true, shouldDirty: true });
  };
  const moveCard = React.useCallback(
    (dragIndex: number, hoverIndex: number, handlerName: string) => {
      let aaa = update(DragSeqList, {
        $splice: [
          [dragIndex, 1],
          [hoverIndex, 0, DragSeqList[dragIndex]],
        ],
      });

      aaa = aaa.map((x, ind) => ({ ...x, sequence: ind }));
      setDragSeqList(aaa);
      var result = Object.fromEntries(
        aaa.map((item) => [item.key, item.sequence]),
      );

      setDragSeqProperty(result);
    },

    [DragSeqList],
  );

  const TEXT: string = "RADIOLOGY_TEST_RESULT_ENTRY_TEXT";
  return (
    <Grid container sx={{ ...containerSpacing1CSS }}>
      {props?.textBoxData?.map((field: ITextDetails, index) => {
        return (
          <Grid
            key={`${field?.result_label ?? ""}_${field?.test_name ?? ""}_${field?.result_line_id}`}
            xs={12}
            container
            sx={containerSpacing1CSS}
          >
            <Grid xs={12}>
              <InputRF
                name={`textData.${props?.index}.details.${index}.result_label`}
                variant={"plain"}
                disabled={edit}
              ></InputRF>
            </Grid>

            <Grid xs={12}>
              <CKEditorClientRF
                name={`textData.${props?.index}.details.${index}.result_value`}
                disabled={edit}
              ></CKEditorClientRF>
            </Grid>
          </Grid>
        );
      })}
    </Grid>
  );
};
export default React.memo(Dms_radiology_test_result_entry_usg_text_box_segment);
Dms_radiology_test_result_entry_usg_text_box_segment.displayName =
  "Dms_radiology_test_result_entry_usg_text_box_segment";
