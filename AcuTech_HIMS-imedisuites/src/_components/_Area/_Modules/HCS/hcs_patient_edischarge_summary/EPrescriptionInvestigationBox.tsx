
/*
 * @Author: Pradum Kumar 
 * @Date: 2024-01-11 15:25:19 
 * @Last Modified by: Pradum Kumar
 * @Last Modified time: 2024-04-11 15:29:59
 */
//@ts-nocheck
'use client';
import { AgGridReact } from "ag-grid-react";
import * as React from "react";

//import DatePickerAG from "@acutech_lib/CustomAgGridElements/DatePickerAG";

//import DatePickerCellRenderer from "@acutech_lib/CustomAgGridElements/DatePickerCellRenderer";
//import TextfieldAGCellRenderer from "@acutech_lib/CustomAgGridElements/TextfieldAGCellRenderer";
//import TextFieldAG from "@acutech_lib/CustomAgGridElements/TextFieldAG";

const EPrescriptionInvestigationBox: React.ForwardRefRenderFunction<Props> = ({
  headerRef,
  selectedData,
  isEdit,
  isFinal,
  selectedPatientId,
  selectedBookingId,
}) => {

  console.log("EPrescriptionInvestigationBox", selectedData);
  const gridRef = React.useRef(null);
  const [rowData, setRowData] = React.useState([]);

  const [columnDefs] = React.useState([
    {
      headerName: "SL #",
      field: "sl_no",
      maxWidth: 60,
      valueGetter: (params) => params.node.rowIndex + 1,
      pinned: "left",
    },
    {
      headerName: "Item name",
      maxWidth: 180,
      pinned: "left",
      field: "item_name",
    },
    {
      headerName: "Prescribed date",
      maxWidth: 170,
      field: "prescribed_date",
    },
    // {
    //   headerName: "Status",

    //   maxWidth: 80,
    //   valueGetter: (params) => {
    //     return params?.data?.Istatus ? "Active" : "Inactive";
    //   },
    // },
    {
      headerName: "Result date",
      field: "result_date",

      maxWidth: 200,
      editable: true,
      // Comment by Pradum
      // cellEditor: DatePickerAG,
      // Comment by Pradum
      //  cellRenderer: DatePickerCellRenderer,
      cellRendererParams: {
        default_value: "result_date",
        children: [],
        // rowNode.setData()
      },
      cellEditorParams: (et) => {
        let cChild = [];

        return { children: cChild };
      },
    },
    {
      headerName: "Result value",
      field: "result_value",
      minWidth: 464,
      editable: true,
      // Comment by Pradum
      // cellEditor: TextFieldAG,
      // cellRenderer: TextfieldAGCellRenderer,
      cellRendererParams: {
        default_value: "result_value",
        children: [],
        // rowNode.setData()
      },
    },
  ]);
  React.useEffect(() => {
    if (selectedData) {
      setRowData(selectedData);
    }
  }, [selectedData]);
  const getRowId = React.useMemo<GetRowIdFunc>(() => {
    return (params: GetRowIdParams<GroupMasterData>) => {
      return `${params.data.item_id}_${params.data.patient_investigation_id}`;
    };
  }, []);
  return (
    <React.Fragment>
      {/* {selectedData.length > 0 && (
        <Box className="ag-theme-alpine-compact " sx={{ width: "100%", height: "200px", maxHeight: "250px" }}>
          <AgGridReact
            rowData={rowData}
            getRowId={getRowId}
            ref={gridRef}
            columnDefs={columnDefs}
            suppressRowClickSelection={true}
            singleClickEdit
          ></AgGridReact>
        </Box>
      )} */}


    </React.Fragment>
  );
};

export default React.memo(EPrescriptionInvestigationBox);

EPrescriptionInvestigationBox.displayName = "EPrescriptionInvestigationBox";
