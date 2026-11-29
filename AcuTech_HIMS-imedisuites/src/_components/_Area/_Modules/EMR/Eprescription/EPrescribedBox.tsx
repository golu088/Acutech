//@ts-nocheck
//@ts-ignore
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
// import "ag-grid-enterprise";
import { AgGridReact } from "ag-grid-react";
import TextAreaAG from "../../lib/CustomAgGridElements/TextAreaAG";
import TextAreaCellRenderer from "../../lib/CustomAgGridElements/TextAreaCellRenderer";
import DatePickerAG from "../../lib/CustomAgGridElements/DatePickerAG";
import DatePickerCellRenderer from "../../lib/CustomAgGridElements/DatePickerCellRenderer";
import testTextFieldAG from "../../lib/CustomAgGridElements/testTextFieldAG";
import testTextfieldRenderer from "../../lib/CustomAgGridElements/testTextfieldRenderer";

const EprescribedBox = () => {
  // const onGridReady = useCallback((params) => {
  //   fetch("https://www.ag-grid.com/example-assets/olympic-winners.json")
  //     .then((resp) => resp.json())
  //     .then((data) => setRowData(data));
  // }, []);

  const [rowData, setRowData] = useState([{}]);

  const [columnDefs] = useState([
    { headerName: "Sl #", field: "Sl_no", maxWidth: 50, valueGetter: (params) => params.node.rowIndex + 1 },
    { field: "Prescribed Date" },
    { field: "Investigation Item Name" },
    { field: "Result ", minWidth: 280, cellEditor: testTextFieldAG, cellRenderer: testTextfieldRenderer },
    { field: "Result date" },
    // {
    //   field: "date",
    //   editable: true,
    //   // cellEditor: DatePickerAG,
    //   // cellRenderer: DatePickerCellRenderer,
    //   cellEditorPopup: true,
    // },
    // {
    //   field: "date",
    //   editable: true,
    //   // cellEditor: DatePickerAG,
    //   // cellRenderer: DatePickerCellRenderer,
    //   cellEditorPopup: true,
    // },
  ]);
  const gridRef = React.useRef<AgGridReact<GroupMasterData>>(null);
  const getRowId = React.useMemo<GetRowIdFunc>(() => {
    return (params: GetRowIdParams<GroupMasterData>) => {
      console.log("params", params.data);
      // return params.node.rowIndex;
    };
  }, []);
  const onRowEditingStarted = React.useCallback((event) => {
    console.log("never called - not doing row editing");
  }, []);

  const onRowEditingStopped = React.useCallback((event) => {
    console.log("never called - not doing row editing");
  }, []);

  const onCellEditingStarted = React.useCallback((event) => {
    console.log("cellEditingStarted");
  }, []);

  const onCellEditingStopped = React.useCallback((event) => {
    console.log("cellEditingStopped");
  }, []);
  const getTstData = async () => {
    var arr = [];
    gridRef.current?.api.stopEditing();
    setTimeout(() => {
      let api = gridRef.current?.api.getRenderedNodes();

      console.log("rowData getTstData", api);
    }, 150);
  };
  return (
    // -compact
    <div className="ag-theme-alpine-compact" style={{ height: "150px", width: "100%" }}>
      <AgGridReact
        rowData={rowData}
        columnDefs={columnDefs}
        ref={gridRef}
        // onGridReady={onGridReady}
        suppressRowClickSelection={true}
        getRowId={getRowId}
        singleClickEdit
        onRowEditingStarted={onRowEditingStarted}
        onRowEditingStopped={onRowEditingStopped}
        onCellEditingStarted={onCellEditingStarted}
        onCellEditingStopped={onCellEditingStopped}
      ></AgGridReact>
    </div>
  );
};
export default EprescribedBox;
