"use client";
import * as React from "react";
import Table from "@mui/joy/Table";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import {
  IGridDetails,
  IRCNames,
  ITabularComponentsPreviewTabsDetails,
} from "./Idms_test_components_tabular_section";
import { Divider, Grid } from "@mui/joy";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
interface IProps {
  rowColumnCount: IRCNames;
  showRowColumn: IGridDetails[];
  tab_tabular_preview_details: ITabularComponentsPreviewTabsDetails | undefined;
}
const Dms_test_components_tabular_preview = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const tab_tabular_preview_details = props?.tab_tabular_preview_details;
  const columns = props?.tab_tabular_preview_details?.columns;
  const [rows, setRows] = React.useState<[][]>();
  React.useEffect(() => {
    let gfg = [];
    for (let i: number = 0; i < props?.rowColumnCount.noOfRows; i++) {
      gfg[i] = [];
      for (let j: number = 0; j < props?.rowColumnCount.noOfColumns; j++) {
        gfg[i][j] = null as never;
      }
    }
    setRows(gfg as [][]);
  }, [props?.rowColumnCount]);
  React.useEffect(() => {
    let cpRows: [][] | undefined = undefined;
    if (Array.isArray(rows)) {
      cpRows = [...rows] as [];
    }

    props?.showRowColumn?.map(
      (x: {
        row_position: number;
        column_position: number;
        is_editable: boolean;
        font_style: string;
        column_value: string | number;
      }) => {
        let fontStyle = x.font_style === "crBold" ? "bold" : "normal";
        const rowPos = x.row_position;
        const colPos = x.column_position;
        if (
          colPos === null ||
          rowPos === null ||
          !cpRows ||
          rowPos >= cpRows.length ||
          colPos >= cpRows[rowPos]?.length
        ) {
          return;
        }
        if (
          cpRows &&
          rowPos >= 0 &&
          colPos >= 0 &&
          cpRows[rowPos][colPos] !== undefined
        ) {
          cpRows[rowPos][colPos] = (x.is_editable ? (
            <input
              defaultValue={x.column_value ? x.column_value : ""}
              style={{
                width: "100%",
                height: "100%",
                fontWeight: `${fontStyle}`,
              }}
            />
          ) : (
            <span style={{ fontWeight: `${fontStyle}`, padding: "5px" }}>
              {x.column_value ? x.column_value : ""}
            </span>
          )) as never;
        }
      }
    );
    setRows(cpRows);
    console.log("qaz", cpRows);
  }, [props?.showRowColumn]);
  return (
    <LayoutSet1
      title={tab_tabular_preview_details?.tab_display_name_1}
      isEmpty={
        (props.rowColumnCount.noOfColumns !== 0 &&
          props.rowColumnCount.noOfRows !== 0) ||
        props.rowColumnCount.caption !== ""
          ? false
          : true
      }
      emptyMessage={"Preview Not Found"}
    >
      <Grid container sx={{ justifyContent: "center", textAlign: "center" }}>
        <Grid>
          <FormLabelAT>{props?.rowColumnCount?.caption}</FormLabelAT>
        </Grid>
        <Grid xs={12} md={12} sm={12}>
          <Divider orientation="horizontal">Columns</Divider>
        </Grid>
        <Divider orientation="vertical" sx={{ padding: "4px" }}>
          Rows
        </Divider>
        <Grid sm={11} md={10} xs={10}>
          <Table
            borderAxis="both"
            variant="outlined"
            sx={{ border: "1px solid black", textAlign: "left" }}
          >
            <tbody>
              {rows?.map((x: string[], index: number) => (
                <tr key={index}>
                  {x?.map((x: string | number, index1: number) => (
                    <td
                      key={index1}
                      style={{ border: "1px solid black", padding: 0 }}
                    >
                      {x}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </Table>
        </Grid>
      </Grid>
    </LayoutSet1>
  );
};
export default React.memo(Dms_test_components_tabular_preview);
Dms_test_components_tabular_preview.displayName =
  "Dms_test_components_tabular_preview";
