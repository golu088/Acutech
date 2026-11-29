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
import {
  ITextBoxData,
  IUSG,
  IUSGData,
} from "./IDms_radiology_test_result_entry_usg_segment";
import InputRF from "@acutech_lib/InputRF";
import { ITextDetails } from "../dms_radiology_test_result_entry_ct_scan/IDms_radiology_test_result_entry_ct_scan_segment";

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
  const edit = props?.edit;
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

  const handleOnSetDragSeqList = React.useCallback(
    (seqList: IDragSeqList[]) => {
      setDragSeqList((prev) => [...prev, ...seqList]);
    },
    [],
  );

  React.useEffect(() => {
    const vGetValue = getValues();

    vGetValue?.additionalFieldList &&
      vGetValue?.additionalFieldList.forEach((field) => {
        if (dragSeqProperty.hasOwnProperty(field.code)) {
          field.seq_num = Number(dragSeqProperty[field.code]) ?? field?.seq_num;
        }
      });
    console.log("vGetValue", vGetValue);
    reset({
      additionalFieldList: vGetValue?.additionalFieldList,
    });
  }, [dragSeqProperty]);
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

  const USG: string = "RADIOLOGY_TEST_RESULT_ENTRY_USG";
  return (
    <Grid container sx={{ ...containerSpacing1CSS }}>
      {props?.textBoxData?.map((field: ITextDetails, index: number) => {
        return (
          <Grid
            key={`${field?.result_label ?? ""}_${field?.test_name ?? ""}_${field?.result_line_id}`}
            xs={12}
            container
            sx={containerSpacing1CSS}
          >
            <Grid xs={12}>
              <InputRF
                name={`usgData.${props?.index}.details.${index}.result_label`}
                variant={"plain"}
                disabled={edit}
              ></InputRF>
            </Grid>

            <Grid xs={12}>
              <CKEditorClientRF
                name={`usgData.${props?.index}.details.${index}.result_value`}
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
