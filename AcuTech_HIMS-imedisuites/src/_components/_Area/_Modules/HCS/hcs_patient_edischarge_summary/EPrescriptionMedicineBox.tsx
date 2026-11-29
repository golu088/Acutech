//@ts-nocheck
//@ts-ignore
/*
 * @Author: Pradum Kumar 
 * @Date: 2024-01-11 15:25:19 
 * @Last Modified by: Pradum Kumar
 * @Last Modified time: 2024-04-27 17:43:04
 */

import * as React from "react";
import { AgGridReact } from "ag-grid-react";
import {
  ColDef,
  GetRowIdFunc,
  GetRowIdParams,
  ICellEditorParams,
  ValueGetterParams,
} from "ag-grid-community";

import { useForm } from "react-hook-form";
import { v4 as uuidv4 } from "uuid";
import SelectAGCellRender from "@acutech_lib/CustomAgGridElements/SelectAGCellRender";
import InputAG from "@acutech_lib/CustomAgGridElements/InputAG";
import TextAreaCellRender from "@acutech_lib/CustomAgGridElements/TextAreaCellRender";
import { GetDrugRoutesEP, GetMedicineTypesEP, GetMedicinesEP } from "../../../../../_webEndPoints/Global/EMR/EMR_MedicineWEB/EMR_MedicineWEB";
import { GetDepartmentWiseUomEP, GetUomEP } from "../../../../../_webEndPoints/Global/SYM/SYM_UomWEB/SYM_UomWEB";
import { GetStatusValueEP } from "../../../../../_webEndPoints/Global/SYM/SYM_StatusWEB/SYM_StatusWEB";
import AutoCompleteAG from "@acutech_lib/CustomAgGridElements/AutoCompleteAG";
import AutoCompleteCellRender from "@acutech_lib/CustomAgGridElements/AutoCompleteCellRender";
import { IMedicineRow } from "@acutech_WEP_FORMS/HCS/hcs_Edischarge_summaryWEB/Ihcs_Edischarge_summaryWEB";
import { enumAGFieldTypes } from "@acutech_lib/CustomAgGridElements/InputAG";
import SelectAG from "@acutech_lib/CustomAgGridElements/SelectAG";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { Box } from "@mui/joy";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";

interface Props { }
function wait(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}
interface Props {
  isFinal?: boolean;
  isEdit?: boolean;
  medicineRows: [];
  medicineRowsLastSync?: number;
}

function abValueGetter(params: ValueGetterParams) {
  console.log("dose", params.data);
  return params.data.qty;
}

const EPrescriptionMedicineBox = (
  {
    ref: headerRef,
    ...props
  }: Props & {
    ref: React.RefObject<unknown>;
  }
) => {
  console.log("EPrescriptionMedicineBox");
  const {
    register,
    watch,
    formState: { errors },
    handleSubmit,
  } = useForm();

  //For: State
  const [componentProperties, setComponentProperty] = React.useState({
    isAPIsLoaded: false,
  });

  const [AppointmentListPopupProperty, setAppointmentListPopupProperty] = React.useState({
    isShowing: false,
  });
  const gridRef = React.useRef<AgGridReact<IMedicineRow>>(null);


  React.useEffect(() => {
    const init = async () => {
      const AllPromiseRes = await Promise.all([
        getAllData(),
      ]);

      setComponentProperty({
        isAPIsLoaded: true,
      });
      console.log(`🚀 Comment by Sandeep ~ init ~ AllPromiseRes`, AllPromiseRes);
    };
    let timerOut = setTimeout(() => {
      init();
    }, 150);
    return () => {
      clearTimeout(timerOut);
    };

  }, []);

  React.useEffect(() => {
    if (componentProperties.isAPIsLoaded) {
      setRowData(props.medicineRows);
    } else if (props.medicineRows.length > 0) {
      setRowData([]);
    }

    console.log(`🚀 Comment by Sandeep ~ React.useEffect ~ medicineRows`, props.medicineRows);
  }, [props.medicineRows, componentProperties.isAPIsLoaded]);

  React.useImperativeHandle(
    headerRef,
    () => ({
      HeaderValidationCaller(data: string) {
        if (data === "s") {
          return getAllGridRow();
        } else {
          return "";
        }
      },
    }),
    [gridRef],
  );

  const getAllGridRow = () => {
    if (gridRef?.current) {
      gridRef?.current?.api?.stopEditing();
    }
    let medicineList: IMedicineRow[] = [];
    gridRef.current?.api.forEachNode((rowNode, index) => {
      medicineList.push(rowNode.data);
    });
    return medicineList;
  };



  const getAllData = async () => {
    let medicine = await GetMedicinesEP("", 5, 1, true);
    let dosePerDay = await GetQuickCodesEP("MEDICINE_FREQUENCY", true, 5, 1);
    let medicineUOM = await GetDepartmentWiseUomEP("Medicine");
    let drugRoutes = await GetDrugRoutesEP();
    let UOM_Time = await GetUomEP("TTM");

    console.log('isMedicineValid', dosePerDay);



    setColumnDefs((prev) => {
      prev[1].cellEditorParams.children = medicine?.data;
      prev[2].cellEditorParams.children = drugRoutes?.data;
      prev[4].cellEditorParams.children = medicineUOM?.data;
      prev[5].cellEditorParams.children = dosePerDay?.data;
      prev[7].cellEditorParams.children = UOM_Time?.data;

      return prev;
    });

  };


  const [rowData, setRowData] = React.useState<IMedicineRow[]>([]); //{ sl_no: 1 }, { sl_no: 2 }
  const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
    {
      headerName: "SL #",
      field: "sl_no",
      minWidth: 50,
      maxWidth: 50,
      valueGetter: (params: any) => params.node.rowIndex + 1,

      suppressMovable: true,
    },
    {
      headerName: "Medicine",
      field: "medicine",
      width: 236,
      cellStyle: { paddingLeft: 3, paddingRight: 0 },

      editable: true,
      suppressMovable: true,
      onCellValueChanged: (evt) => {
        console.log("onCellValueChanged", evt);
        if (evt.node.lastChild === true) {
          gridRef.current!.api!.applyTransaction({
            add: [{ patient_medication_id: uuidv4() }],
          });
        }
      },
      cellEditorPopup: true,
      cellEditorParams: { children: [] },
      cellEditorSelector: (params: ICellEditorParams<IMedicineRow>) => {
        return {
          component: AutoCompleteAG,

          params: {
            labelSelector: "medicine_name",
            valueSelector: "medicine_id",
          },
        };
      },
      cellRenderer: AutoCompleteCellRender,
      cellRendererParams: {
        labelSelector: "medicine_name",
        valueSelector: "medicine_id",
        default_value: "medicine",
        placeholder: 'Type a medicine'

      },
    },

    {
      headerName: "Drug Route",
      field: "drug_route_id",
      minWidth: 95,
      maxWidth: 95,

      cellEditor: SelectAG,
      cellRenderer: SelectAGCellRender,
      cellEditorPopup: true,
      editable: true,
      cellEditorParams: { children: [] },
      cellRendererParams: {
        labelSelector: "drug_route_code",
        valueSelector: "drug_route_id",
        default_value: "drug_route_id",
      },
      cellEditorSelector: (params: ICellEditorParams<IMedicineRow>) => {
        return {
          component: SelectAG,
          params: {
            labelSelector: "drug_route_code",
            valueSelector: "drug_route_id",
          },
        };
      },
    },

    {
      headerName: "Qty",
      field: "dose_qty",
      maxWidth: 50,
      minWidth: 50,
      editable: true,
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      cellEditor: InputAG,
      cellEditorPopupPosition: 'under',
      cellRenderer: TextAreaCellRender,
      cellRendererParams: {
        default_value: "dose_qty",
        fieldType: enumAGFieldTypes.NUMBER,
        minValue: 1,
        maxValue: 999,
      },
    },

    {
      headerName: "Unit",
      field: "dose_qty_unit",
      maxWidth: 110,
      minWidth: 110,
      cellEditor: SelectAG,
      cellRenderer: SelectAGCellRender,
      cellEditorPopup: true,
      cellStyle: { paddingLeft: 1, paddingRight: 1 },
      editable: true,
      cellEditorParams: { children: [] },
      cellRendererParams: {
        labelSelector: "uom_code",
        valueSelector: "uom_id",
        default_value: "dose_qty_unit",
        selectedDataLabel: "dose_qty_unit_label",
        selectDataOnLabel: "uom_code",
      },

    },
    {
      headerName: "Frequency",
      field: "dose_frequency_code",
      maxWidth: 115,
      minWidth: 115,
      editable: true,
      cellEditor: SelectAG,
      cellEditorPopup: true,
      cellStyle: { paddingLeft: 1, paddingRight: 1 },
      cellRenderer: SelectAGCellRender,
      cellEditorParams: { children: [] },
      cellRendererParams: {
        labelSelector: "description",
        valueSelector: "value",
        default_value: "dose_frequency_code",

        // selectedDataLabel: "dose_frequency_code",
        // selectDataOnLabel: "code",

      },


    },

    {
      headerName: "",
      field: "dose_duration",
      maxWidth: 40,
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      editable: true,
      cellEditor: InputAG,
      cellRenderer: TextAreaCellRender,
      cellRendererParams: {
        default_value: "dose_duration",
      },
    },

    {
      headerName: "Duration",
      field: "dose_duration_unit",
      maxWidth: 120,
      editable: true,
      cellEditorPopup: true,
      cellStyle: { paddingLeft: 1, paddingRight: 1 },
      cellEditor: SelectAG,
      cellRenderer: SelectAGCellRender,
      cellEditorParams: { children: [] },
      cellRendererParams: {
        labelSelector: "uom_code",
        valueSelector: "uom_id",
        default_value: "dose_duration_unit",
        selectedDataLabel: "dose_duration_unit_label",
        selectDataOnLabel: "uom_code",
      },
    },

    {
      headerName: "Dose Summary",
      field: "doseSummary",
      initialWidth: 250,
      maxWidth: 250,
      cellStyle: { paddingLeft: 1, paddingRight: 1 },
      valueGetter: function (param: ValueGetterParams<IMedicineRow>) {
        let doseLabel = param.data.doseSummary ?? "";
        try {
          if (
            param.data?.dose_qty &&
            param.data.dose_qty_unit_label &&
            param.data.dose_frequency_code &&
            param.data.dose_duration &&
            param.data.dose_duration_unit_label
          ) {
            doseLabel = `${param.data.dose_qty}  ${param.data.dose_qty_unit_label} x ${param.data.dose_frequency_code}- ${param.data.dose_duration} ${param.data.dose_duration_unit_label}`;
            param.data.doseSummary = doseLabel;

            console.log(`🚀 Comment by Sandeep ~ doseLabel`, doseLabel);
          }
        } catch (es) {
          console.log(`🚀 Comment by Sandeep ~ doseLabel`, 'catch', es);
        }
        return doseLabel;
      },
    },

    {
      headerName: "Remarks",
      field: "remarks",
      maxWidth: 180,
      editable: true,
      cellEditor: InputAG,
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      cellRenderer: TextAreaCellRender,
      cellRendererParams: {
        default_value: "remarks",
      },
    },
  ]);

  const getRowId = React.useMemo<GetRowIdFunc<IMedicineRow>>(() => {
    return (params: GetRowIdParams<IMedicineRow>) => {
      console.log("sl_no", params.data.patient_medication_id);

      // return params.data.patient_details + String(params.data.sl_no);
      // params.data.sl_no ??
      return params.data.patient_medication_id;
    };
  }, []);
  const handleClickOpen = () => {
    setAppointmentListPopupProperty({ isShowing: true });
  };

  const handleClose = React.useCallback((data: any) => {
    setAppointmentListPopupProperty({ isShowing: false });
  }, []);

  const onRowEditingStarted = React.useCallback((event: any) => {
    console.log("never called - not doing row editing");
  }, []);

  const onRowEditingStopped = React.useCallback((event: any) => {
    console.log("never called - not doing row editing");
  }, []);

  const onCellEditingStarted = React.useCallback((event: any) => {
    console.log("cellEditingStarted");
  }, []);

  const onCellEditingStopped = React.useCallback((event: any) => {
    console.log("cellEditingStopped");
  }, []);
  const getTstData = async () => {
    gridRef.current?.api.stopEditing();
    setTimeout(() => {
      const rowsToDisplay = gridRef.current?.api?.getRenderedNodes()?.map(node => node?.data);
      console.log("rowData getTstData", rowsToDisplay);
    }, 150);
  };

  const setAutoHeight = React.useCallback(() => {
    gridRef.current.api.setGridOption('domLayout', 'autoHeight');
    (document.querySelector<HTMLElement>("#medicineGrid")! as any).style.height = "";
  }, [gridRef]);


  const defaultColDef = React.useMemo<ColDef>(() => {
    return {
      wrapHeaderText: true,
      autoHeaderHeight: true,
      sortable: false,
    };
  }, []);

  return (

    <Box
      id="medicineGrid"
      sx={{
        width: '100%',
        '& .ag-root-wrapper-body': {
          minHeight: '105px'
        },

      }}>
      <AgGridReact<IMedicineRow>
        onGridReady={setAutoHeight}
        rowData={rowData}
        columnDefs={columnDefs}
        ref={gridRef}
        suppressRowClickSelection={true}
        getRowId={getRowId}
        singleClickEdit
        defaultColDef={defaultColDef}
        onRowEditingStarted={onRowEditingStarted}
        onRowEditingStopped={onRowEditingStopped}
        onCellEditingStarted={onCellEditingStarted}
        onCellEditingStopped={onCellEditingStopped}
        reactiveCustomComponents
        gridOptions={{
          theme: agGridThemeAT
        }}
      ></AgGridReact>
    </Box>

  );
};


export default React.memo(EPrescriptionMedicineBox);

EPrescriptionMedicineBox.displayName = "EPrescriptionMedicineBox";
