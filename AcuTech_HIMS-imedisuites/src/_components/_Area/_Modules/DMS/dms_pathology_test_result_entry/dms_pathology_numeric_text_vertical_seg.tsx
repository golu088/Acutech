"use client";
import {
  containerSpacing1CSS,
  containerSpacing2CSS,
} from "@acutech_appearance/customStyle";
import CKEditorClientRF from "@acutech_lib/CKEditorClientRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import * as React from "react";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import {
  Box,
  Button,
  Grid,
  Sheet,
  Stack,
  Table,
  Typography,
  useTheme,
} from "@mui/joy";
import {
  INumericTextLineData,
  INumericTextLine,
  INumTextLinesData,
  INumTextDetail,
} from "./Idms_pathology_test_result_entry_sec";
import InputRF from "@acutech_lib/InputRF";
import { useMediaQuery } from "@mui/material";
import { DraggableWrapper } from "@acutech_lib/DraggableWrapper";
import update from "immutability-helper";
import { IMetaData } from "@acutech_WEP_GLOBAL/EMR/EMR_MetadataWEB/IEMR_MetadataWEB";

interface IProps {
  headerData: INumTextDetail;
  disabled?: boolean;
  hindex: number;
  fIndex: number;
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
const Dms_pathology_numreic_text_vertical_seg = ({
  ref,
  headerData,
  hindex,
  fIndex,
}: IProps & {
  ref?: React.RefObject<unknown>;
}) => {
  const [DragSeqList, setDragSeqList] = React.useState<IDragSeqList[]>([]);
  const NUMERIC_TEXT: string = "EDISHCHARGE_SUMMERY_COMPLAIN";
  const [dragSeqProperty, setDragSeqProperty] = React.useState<
    IDragSeqProperty
  >({});

  const handleOnSetDragSeqList = React.useCallback(
    (seqList: IDragSeqList[]) => {
      setDragSeqList((prev) => [...prev, ...seqList]);
    },
    []
  );

  React.useEffect(() => {
    if (headerData) {
      React.startTransition(() => {
        let vDragListDefaultSeq: IDragListItem[] = [];

        headerData?.vertical_lines?.forEach((item, index) => {
          vDragListDefaultSeq.push({
            key: `${item?.field_number}_${item?.seq_num}`,
            sequence: index,
          });
        });

        handleOnSetDragSeqList && handleOnSetDragSeqList(vDragListDefaultSeq);
      });
    }
  }, [headerData]);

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
        aaa.map((item) => [item.key, item.sequence])
      );

      setDragSeqProperty(result);
    },
    [DragSeqList]
  );

  return (
    <Grid container sx={{ ...containerSpacing1CSS }}>
      <Table borderAxis="both" size="sm">
        <tbody>
          {headerData?.vertical_lines?.map((item, index) => {
            const key = `${item?.field_number}_${item?.seq_num}`;
            const defaultOrder = dragSeqProperty[key] ?? index;
            return (
              <tr key={item?.field_number}>
                <td>{item.label}</td>
                <td>
                  <InputRF
                    name={`numeric_text.[${hindex}].details.${fIndex}.horizontal_lines.${index}.result_value`}
                    // disabled={disabled ?? false}
                  ></InputRF>
                </td>
              </tr>
            );
          })}
        </tbody>
      </Table>
    </Grid>
  );
};
export default React.memo(Dms_pathology_numreic_text_vertical_seg);
Dms_pathology_numreic_text_vertical_seg.displayName =
  "Dms_pathology_numreic_text_vertical_seg";
