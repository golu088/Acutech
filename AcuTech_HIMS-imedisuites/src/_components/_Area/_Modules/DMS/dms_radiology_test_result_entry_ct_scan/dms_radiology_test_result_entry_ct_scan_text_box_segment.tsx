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
  ICTScan,
  ICTScanData,
  ITextBoxData,
  ITextDetails,
} from "./IDms_radiology_test_result_entry_ct_scan_segment";
import InputRF from "@acutech_lib/InputRF";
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
const Dms_radiology_test_result_entry_ct_scan_text_box_segment = ({
  ...props
}: IProps) => {
  const textBoxData = props?.textBoxData;
  const [selectedTest, setSelectedTest] = React.useState();
  const [DragSeqList, setDragSeqList] = React.useState<IDragSeqList[]>([]);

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

  //   React.useEffect(() => {
  //     if (textBoxData) {
  //       React.startTransition(() => {
  //         let vDragListDefaultSeq: IDragListItem[] = [];

  //         textBoxData?.additionalFieldList?.forEach((item, index) => {
  //           vDragListDefaultSeq.push({
  //             key: `${item?.code}`,
  //             sequence: index,
  //           });
  //         });

  //         handleOnSetDragSeqList && handleOnSetDragSeqList(vDragListDefaultSeq);
  //       });
  //     }
  //   }, [textBoxData]);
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

  const CTScan: string = "RADIOLOGY_TEST_RESULT_ENTRY_CT_SCAN";
  const edit = props?.edit;
  return (
    <Grid container sx={{ ...containerSpacing1CSS }}>
      {textBoxData?.map((field: ITextDetails, index) => {
        return (
          <Grid
            container
            sx={containerSpacing1CSS}
            key={`${field?.result_label ?? ""}_${field?.test_name ?? ""}_${field?.result_line_id}`}
            xs={12}
          >
            <Grid xs={12}>
              <InputRF
                name={`CTScan.${props?.index}.details.${index}.result_label`}
                variant={"plain"}
                disabled={edit}
              ></InputRF>
            </Grid>

            <Grid xs={12}>
              <CKEditorClientRF
                name={`CTScan.${props?.index}.details.${index}.result_value`}
                disabled={edit}
              ></CKEditorClientRF>
            </Grid>
          </Grid>
        );
      })}
    </Grid>
  );
};
export default React.memo(
  Dms_radiology_test_result_entry_ct_scan_text_box_segment,
);
Dms_radiology_test_result_entry_ct_scan_text_box_segment.displayName =
  "Dms_radiology_test_result_entry_ct_scan_text_box_segment";
