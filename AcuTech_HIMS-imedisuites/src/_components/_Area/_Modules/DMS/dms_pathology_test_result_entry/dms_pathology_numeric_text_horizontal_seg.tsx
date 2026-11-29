"use client";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import CKEditorClientRF from "@acutech_lib/CKEditorClientRF";
import * as React from "react";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import {
  Grid,
  Sheet,
  Stack,
  Typography,
  useTheme,
  Table,
  Button,
} from "@mui/joy";
import {
  HorizontalLine,
  INumericTextLine,
  INumTextDetail,
  INumTextLinesData,
} from "./Idms_pathology_test_result_entry_sec";
import SwitchRF from "@acutech_lib/SwitchRF";
import { useMediaQuery } from "@mui/material";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { useDrag, useDrop } from "react-dnd";
import InputRF from "@acutech_lib/InputRF";
import parse from "html-react-parser";
interface IProps {
  linesData: INumTextDetail;
  disabled?: boolean;
  hindex: number;
  disable: boolean;
  fIndex: number;
}
interface IColumnsHeader {
  column: INumTextDetail;
  index: number;
  hindex?: number;
  moveColumn: (fromIndex: number, toIndex: number) => void;
  onResize: (index: number, event: React.MouseEvent) => void;
}
export interface IColumnCell {
  column: INumTextDetail;
  index: number;
  disabled?: boolean;
  hindex: number;
  fIndex: number;
  disable: boolean;
}
const ColumnType = "COLUMN";
const ColumnHeader = ({
  column,
  index,
  moveColumn,
  onResize,
  hindex,
}: IColumnsHeader) => {
  const [{ isDragging }, ref] = useDrag({
    type: ColumnType,
    item: { index },
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
  });

  const [, drop] = useDrop({
    accept: ColumnType,
    hover: (item: { index: number }) => {
      if (item.index !== index) {
        moveColumn(item.index, index);
        item.index = index;
      }
    },
  });

  const thRef = React.useCallback(
    (node: HTMLTableHeaderCellElement | null) => {
      ref(drop(node));
    },
    [ref, drop],
  );

  return (
    <tr>
      {/* {column?.is_header_label === true && (
        <th
          ref={thRef}
          style={{
            cursor: isDragging ? "move" : "default",
            position: "relative",
          }}
        >
          <Grid
            container
            sx={{
              direction: "columns",
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <Grid xs={12}>
              <FormLabelAT>{column?.header_label}</FormLabelAT>
            </Grid>

            <div
              style={{
                position: "absolute",
                right: 0,
                top: 0,
                width: "3px",
                height: "100%",
                cursor: "col-resize",
                backgroundColor: "#ccc",
              }}
              onMouseDown={(e) => onResize(index, e)}
            />
          </Grid>
        </th>
      )} */}
      {column?.is_sl_label === true && (
        <th
          style={{
            width: column?.sl_width_size,
          }}
        >
          {column?.sl_label}
        </th>
      )}
      {column?.is_test_label === true && (
        <th
          style={{
            width: column?.test_name_width_size,
          }}
        >
          {column?.test_name_label}
        </th>
      )}
      {column?.is_result_label === true && (
        <th
          style={{
            width: column?.result_width_size,
          }}
        >
          {column?.result_label}
        </th>
      )}

      {column?.is_uom_label === true && (
        <th
          style={{
            width: column?.uom_width_size,
          }}
        >
          {column?.uom_label}
        </th>
      )}

      {column?.is_methodology_label === true && (
        <th
          style={{
            width: column?.methodology_width_size,
          }}
        >
          {column?.methodology_label}
        </th>
      )}
      {column?.is_reference_label === true && (
        <th
          style={{
            width: column?.reference_range_width_size,
          }}
        >
          {column?.reference_range_label}
        </th>
      )}
    </tr>
  );
};

const ColumnCell = ({
  column,
  index,
  disabled,
  hindex,
  disable,
  fIndex,
}: IColumnCell) => {
  return column.horizontal_lines?.map((x, inx) => (
    <tr key={x?.sequence_no}>
      {column?.is_sl_label === true && <td>{x?.sequence_no}</td>}

      {column?.is_test_label === true && <td>{parse(x?.test_name)}</td>}
      {column?.is_result_label === true && (
        <td>
          <InputRF
            name={`numeric_text.[${hindex}].details.${fIndex}.horizontal_lines.${inx}.result_value`}
            type={x?.is_numeric === true ? "number" : "text"}
            disabled={disable}
            endDecorator={
              column?.is_postfix_label === true && (
                <FormLabelAT>{x?.postfix}</FormLabelAT>
              )
            }
          ></InputRF>
        </td>
      )}

      {column?.is_uom_label === true && <td>{parse(x?.uom)}</td>}
      {column?.is_methodology_label === true && (
        <td>{parse(x?.methodology)}</td>
      )}
      {column?.is_reference_label === true && (
        <td>{parse(x?.reference_range)}</td>
      )}
    </tr>
  ));
};
const Dms_pathology_numreic_text_horizontal_seg = ({
  ref,
  ...props
}: IProps & {
  ref?: React.RefObject<unknown>;
}) => {
  const [columns, setColumns] = React.useState<HorizontalLine[]>(
    props?.linesData?.horizontal_lines,
  );

  const theme = useTheme();
  const md = useMediaQuery(theme.breakpoints.up("md"));
  const sm = useMediaQuery(theme.breakpoints.up("sm"));
  const xs = useMediaQuery(theme.breakpoints.up("xs"));
  let showBig = false;
  let showSmall = false;
  if (md === true) {
    showBig = true;
  } else if (md === false && sm === true) {
    showSmall = true;
  } else if (md === false && sm === false && xs === true) {
    showSmall = true;
  }

  const [resizingIndex, setResizingIndex] = React.useState<number | null>(null);
  const moveColumn = (fromIndex: number, toIndex: number) => {
    const updatedColumns = [...columns];
    const [movedColumn] = updatedColumns.splice(fromIndex, 1);
    updatedColumns.splice(toIndex, 0, movedColumn);
    setColumns(updatedColumns);
  };
  const handleResize = (index: number, event: React.MouseEvent) => {
    event.preventDefault();
    setResizingIndex(index);
    const startX = event.clientX;
    const handleMouseMove = (e: MouseEvent) => {
      setColumns((prevColumns) => {
        const updatedColumns = prevColumns.map((col, i) => ({
          ...col,
        }));
        return updatedColumns;
      });
    };
    const handleMouseUp = () => {
      setResizingIndex(null);
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };

  return (
    <React.Fragment>
      <Sheet sx={{ p: 1 }}>
        <Grid container sx={{ ...containerSpacing2CSS }}>
          <Grid xs={12} sm={12} md={12}>
            <Stack direction={"row"} display={"flex"} gap={1}>
              <Grid container xs={12}>
                <Grid xs={12}>
                  <Sheet sx={{ overflowX: "auto" }}>
                    <Table
                      // stickyHeader
                      // stripe={"odd"}
                      size="sm"
                      borderAxis="both"
                      className="list_table"
                      sx={{
                        borderCollapse: "collapse",
                        borderRadius: "100px",
                        "& th": {
                          backgroundColor: "var(--Main-Header-Background)",
                          color: "white",
                          minHeight: 0,
                          height: "0.4rem",
                          fontSize: "11px",
                          padding: "3px",
                        },
                        "& td": {
                          height: "unset !important",
                        },
                      }}
                    >
                      <thead>
                        <ColumnHeader
                          column={props?.linesData}
                          index={1}
                          moveColumn={moveColumn}
                          onResize={handleResize}
                          hindex={props?.hindex}
                        />
                      </thead>

                      <tbody>
                        <ColumnCell
                          column={props?.linesData}
                          index={1}
                          hindex={props?.hindex}
                          disabled={props?.disabled}
                          fIndex={props?.fIndex}
                          disable={props?.disable}
                        />
                      </tbody>
                    </Table>
                  </Sheet>
                </Grid>
              </Grid>
            </Stack>
          </Grid>
        </Grid>
        {/* )} */}
      </Sheet>
      {/* </FormProvider> */}
    </React.Fragment>
  );
};
export default React.memo(Dms_pathology_numreic_text_horizontal_seg);
Dms_pathology_numreic_text_horizontal_seg.displayName =
  "Dms_pathology_numreic_text_horizontal_seg";
