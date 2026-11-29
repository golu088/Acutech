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
  IMRI,
  IMRIData,
} from "./IDms_radiology_test_result_entry_mri_segment";
import InputRF from "@acutech_lib/InputRF";
import { ITextDetails } from "../dms_radiology_test_result_entry_ct_scan/IDms_radiology_test_result_entry_ct_scan_segment";

interface IProps {
  textBoxData: ITextDetails[];
  index: number;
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
const Dms_radiology_test_result_entry_mri_text_box_segment = ({
  ...props
}: IProps) => {
  const textBoxData = props?.textBoxData;
  const [selectedTest, setSelectedTest] = React.useState();
  const [DragSeqList, setDragSeqList] = React.useState<IDragSeqList[]>([]);
  const NUMERIC_TEXT: string = "RESULT_ENTRY_MRI";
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

  // React.useEffect(() => {
  //     if (textBoxData) {
  //         React.startTransition(() => {
  //             let vDragListDefaultSeq: IDragListItem[] = [];

  //             textBoxData?.additionalFieldList?.forEach((item, index) => {
  //                 vDragListDefaultSeq.push({
  //                     key: `${item?.code}`,
  //                     sequence: index,
  //                 });
  //             });

  //             handleOnSetDragSeqList && handleOnSetDragSeqList(vDragListDefaultSeq);
  //         });
  //     }
  // }, [textBoxData]);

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

  const MRI: string = "RADIOLOGY_TEST_RESULT_ENTRY_MRI";
  return (
    <Grid container>
      {props?.textBoxData?.map((field: ITextDetails, index) => {
        return (
          <Grid
            container
            sx={containerSpacing1CSS}
            key={`${field?.result_label ?? ""}_${field?.test_name ?? ""}_${field?.result_line_id}`}
          >
            <Grid xs={12}>
              <InputRF
                name={`mri.${props?.index}.details.${index}.test_name`}
                variant={"plain"}
              ></InputRF>
            </Grid>

            <Grid xs={12}>
              <CKEditorClientRF
                name={`mri.${props?.index}.details.${index}.text_type_result`}
              ></CKEditorClientRF>
            </Grid>
          </Grid>
        );
      })}
    </Grid>
  );
};
export default React.memo(Dms_radiology_test_result_entry_mri_text_box_segment);
Dms_radiology_test_result_entry_mri_text_box_segment.displayName =
  "Dms_radiology_test_result_entry_mri_text_box_segment";
