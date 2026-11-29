"use clients";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { Box, Grid } from "@mui/joy";
import { ColDef } from "ag-grid-community";
import { AgGridReact } from "ag-grid-react";
import * as React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { BillingInfo } from "./Idms_pathology_test_result_entry_sec";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
ModuleRegistry.registerModules([AllCommunityModule]);
interface IProps {
  lastData: BillingInfo[];
  isLoading: boolean;
}
const Dms_last_result_seg = ({ ...props }: IProps) => {
  const gridRef = React.useRef(null);
  const [rowData, setRowData] = React.useState<BillingInfo[]>([]);
  const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
    {
      headerName: `Sl No.`,
      field: "sl_no",
      minWidth: 50,
      maxWidth: 80,
      editable: false,
      valueGetter: "node.rowIndex + 1",
    },
    {
      headerName: `Component Name`,
      field: "comp_name",
      minWidth: 120,
      editable: false,
    },
    {
      headerName: `Billing Date`,
      field: "billing_date",
      minWidth: 120,
    },

    {
      headerName: `Result Value`,
      field: "result_value",
      minWidth: 120,
      editable: true,
    },
  ]);
  const containerStyle = React.useMemo(
    () => ({ width: "100%", height: "100%" }),
    []
  );
  const gridStyle = React.useMemo(
    () => ({ height: "50vh", width: "100%" }),
    []
  );
  const defaultColDef = React.useMemo<ColDef>(() => {
    return {
      flex: 1,
      // editable: true,
    };
  }, []);

  React.useEffect(() => {
    if (props?.lastData) {
      setRowData(props?.lastData);
    }
  }, [props?.lastData]);

  return (
    <LayoutSet1 title={"Last Results"}>
      <Grid sm={12}>
        <Box sx={gridStyle} className={"ag-theme-balham"}>
          <AgGridReact
            ref={gridRef}
            loading={props?.isLoading}
            rowData={rowData ? rowData : []}
            columnDefs={columnDefs}
            defaultColDef={defaultColDef}
            gridOptions={{
              theme: agGridThemeAT,
            }}
          />
        </Box>
      </Grid>
    </LayoutSet1>
  );
};
export default React.memo(Dms_last_result_seg);
Dms_last_result_seg.displayName = "Dms_last_result_seg";
