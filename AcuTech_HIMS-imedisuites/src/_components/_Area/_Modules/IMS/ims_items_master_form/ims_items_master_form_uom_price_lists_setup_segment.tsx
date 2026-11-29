"use client";
import DatePickerAG from "@acutech_lib/CustomAgGridElements/DatePickerAG";
import DatePickerCellRenderer from "@acutech_lib/CustomAgGridElements/DatePickerCellRenderer";
import InputAG, {
  enumAGFieldTypes,
} from "@acutech_lib/CustomAgGridElements/InputAG";
import SwitchAG from "@acutech_lib/CustomAgGridElements/SwitchAG";
ModuleRegistry.registerModules([AllCommunityModule]);
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";

import SwitchRender from "@acutech_lib/CustomAgGridElements/SwitchRender";

import TextAreaCellRender from "@acutech_lib/CustomAgGridElements/TextAreaCellRender";
import { Box, Grid } from "@mui/joy";
import {
  CellValueChangedEvent,
  ColDef,
  FirstDataRenderedEvent,
  GetRowIdFunc,
  GetRowIdParams,
  ICellEditorParams,
  RowEvent,
} from "ag-grid-community";
import { AgGridReact } from "ag-grid-react";
import * as React from "react";
import {
  IDefaultValue,
  IRegistrationFormTabDetails,
  IUOMGrid,
} from "./Iims_items_master_form";
import SelectAG from "@acutech_lib/CustomAgGridElements/SelectAG";
import SelectAGCellRender from "@acutech_lib/CustomAgGridElements/SelectAGCellRender";
import { v4 as uuidv4 } from "uuid";
import AutoCompleteAG from "@acutech_lib/CustomAgGridElements/AutoCompleteAG";
import AutoCompleteCellRender from "@acutech_lib/CustomAgGridElements/AutoCompleteCellRender";
import { useQuery } from "@tanstack/react-query";
import { GetUomEP } from "@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/SYM_UomWEB";
import { toast } from "react-toastify";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { IGridDetails } from "@acutech_modules/DMS/dms_component_master/IDms_tabular_test_type_seg";
import { GetPriceListEP } from "@acutech_WEP_GLOBAL/BMS/bms_price_listsWEB/bms_price_listsWEB";

interface Iprops {
  UomList: any;
  uomPriceList:any;
  tab_uom_price_list_setup: IRegistrationFormTabDetails | undefined;
}

const IMS_items_master_form_uom_price_lists_setup_segment = ({
  ref,
  ...props
}: Iprops & {
  ref: React.RefObject<unknown>;
}) => {
  const gridRef = React.useRef<AgGridReact | any>(null);
  const column = props?.tab_uom_price_list_setup?.columns;

  React.useImperativeHandle(
    ref,
    () => ({
      getData: async () => {
         gridRef.current?.api.stopEditing();
 
        const rowData: any[] = [];
    gridRef.current!.api.forEachNode(function(node:any) {
        rowData.push(node.data);
    });
return rowData
      },

        clearAll: async () => {
               setRowData([
      {
        sl_no: 1,
        txt_setup_uom: "Unit",
        status: true,
      },
    ]);
          }
    }),
    [ gridRef.current]
  );
  // const {
  //   isLoading: isUomLoading,
  //   error: uomError,
  //   data: uomLists,
  //   isFetching: isuomFetching,
  // } = useQuery({
  //   queryKey: ["UOMS"],

  //   queryFn: async () => {
  //     return await GetUomEP("Item", 0);
  //   },
  // });

    const { data: PriceList, isLoading: isPriceListListLoading } = useQuery({
      queryKey: ['Item_uom_PriceListKey'],
      queryFn: async () => {
        return await GetPriceListEP(true, 5, 1)
      },
    })
  

  console.log("PriceList121", PriceList);

  const [checkLastDate, setCheckLastDate] = React.useState<Date | string>(
    new Date()
  );
  const updateColumnDefs = (newCheckLastDate: string | Date) => {
    const updatedColumnDefs = columnDefs.map((colDef) => {
      if (colDef.field === "to_date") {
        return {
          ...colDef,
          cellRendererParams: {
            ...colDef.cellRendererParams,
            param_data: {
              ...colDef.cellRendererParams.param_data,
              minDate: new Date(newCheckLastDate),
            },
          },
        };
      }
        if (colDef.field === "ddl_price_list_id") {
        return {
          ...colDef,
          cellRendererParams: {
            ...colDef.cellRendererParams,
            param_data: {
              ...colDef.cellRendererParams.param_data,
              minDate: new Date(newCheckLastDate),
               priceListData: PriceList?.data || []
            },
          },
        };
      }

       
      return colDef;
    });

    setColumnDefs(updatedColumnDefs);
  };

   React.useEffect(() => {
      if (PriceList?.data) {
        setColumnDefs((prev) => {
          prev[3].cellEditorParams.children = PriceList?.data;
          return prev;
        });
      }
    }, [PriceList?.data]);


//console.log("columnDefs",columnDefs)

  React.useEffect(() => {
    updateColumnDefs(checkLastDate);
  }, [checkLastDate]);
  const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
    {
      headerName: `${column?.lbl_sl_number?.column_display_name_1}`,
      field: "sl_no",
      maxWidth: 60,
      valueGetter: (params: any) => params.node.rowIndex + 1,
      pinned: "left",
    },
    {
      headerName: `${column?.lbl_unit?.column_display_name_1}`,
      width: 100,
      pinned: "left",
      field: "txt_setup_uom",
      cellRendererParams: {
        default_value: "Unit",
      },
    },

    {
      headerName: `${column?.lbl_to_unit?.column_display_name_1}`,
      field: "to_unit",
      maxWidth: 130,
      cellEditor: SelectAG,
      cellRenderer: SelectAGCellRender,
      cellEditorPopup: true,
      editable: true,
      onCellValueChanged: (evt) => {
        console.log("onCellValueChanged", evt);
        if (evt.node?.lastChild === true) {
          gridRef.current!.api!.applyTransaction({
            add: [{ uom_id: uuidv4(), txt_setup_uom: "Unit" }],
          });
        }
      },
      cellEditorParams: { children: [] },
      cellRendererParams: {
        labelSelector: "txt_setup_uom",
        valueSelector: "ddl_setup_uom_id",
        default_value: "to_unit",
      },
      cellEditorSelector: (params: ICellEditorParams<any>) => {
        return {
          component: SelectAG,
          params: {
            labelSelector: "txt_setup_uom",
            valueSelector: "uom_id",
          },
        };
      },
    },


     {
      headerName: `Price List Name`,
      field: "ddl_price_list_id",
      maxWidth: 130,
      cellEditor: SelectAG,
      cellRenderer: SelectAGCellRender,
      cellEditorPopup: true,
      editable: true,
      // onCellValueChanged: (evt) => {
      //   console.log("onCellValueChanged", evt);
      //   if (evt.node?.lastChild === true) {
      //     gridRef.current!.api!.applyTransaction({
      //       add: [{ uom_id: uuidv4(), txt_setup_uom: "Unit" }],
      //     });
      //   }
      // },
      cellEditorParams: { children: [] },
      cellRendererParams: {
        labelSelector: "price_list_name",
        valueSelector: "price_list_id",
        default_value: "ddl_price_list_id",
      },
      cellEditorSelector: (params: ICellEditorParams<any>) => {
        return {
          
          component: SelectAG,
          params: {
            labelSelector: "price_list_name",
            valueSelector: "price_list_id",
          },
        };
      },
    },

    {
      headerName: `${column?.lbl_of_cp?.column_display_name_1}`,
      field: "percent_of_cp",
      

      maxWidth: 100,
    editable: true,
      cellEditor: InputAG,
      cellRenderer: TextAreaCellRender,
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      cellRendererParams: {
        default_value: "percent_of_cp",
        fieldType: enumAGFieldTypes.NUMBER,

        children: [],
      },
    },

    {
      headerName: `${column?.lbl_fix_amount?.column_display_name_1}`,
      field: "fix_amount",
      // minWidth: "auto",
      maxWidth: 100,
      editable: true,
      cellEditor: InputAG,
      cellRenderer: TextAreaCellRender,
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      cellRendererParams: {
        default_value: "fix_amount",
        fieldType: enumAGFieldTypes.NUMBER,

        children: [],
      },
    },

    {
      headerName: `${column?.lbl_from_date?.column_display_name_1}`,
      field: "from_date",
      cellDataType: "DATE",

      maxWidth: 200,
      editable: true,
      cellEditor: DatePickerAG,
      cellRenderer: DatePickerCellRenderer,

      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      onCellValueChanged(event) {
        if (event?.data?.from_date && event?.data?.from_date !== null) {
          setCheckLastDate(event?.data?.from_date);
        }
      },
      cellRendererParams: {
        default_value: "from_date",
        pickerMode: "DATE",
        param_data: {
          maxDate: null,
          minDate: new Date(),
        },
      },
    },

    {
      headerName: `${column?.lbl_to_date?.column_display_name_1}`,
      field: "to_date",
      //cellDataType: "date",

      maxWidth: 200,
      editable: true,
      cellEditor: DatePickerAG,
      cellRenderer: DatePickerCellRenderer,
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      cellRendererParams: {
        default_value: "to_date",
        pickerMode: "DATE",
        param_data: {
          maxDate: null,
          minDate: new Date(checkLastDate),
        },
      },
    },

    {
      headerName: `${column?.lbl_price_list_status?.column_display_name_1}`,
      field: "Status",
      editable: true,
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      cellEditor: SwitchAG,
      cellRenderer: SwitchRender,
    },
  ]);
  const [rowData, setRowData] = React.useState<any[]>([]);

  console.log("checkLastDate", checkLastDate);
  React.useEffect(() => {
    {
      props?.UomList 
        ? setColumnDefs((prev) => {
            

            prev[2].cellEditorParams.children = props?.UomList 
;

            return prev;
          })
        : "";
    }
    setRowData((prev) => [...rowData]);

    setRowData([
      {
        sl_no: 1,
        txt_setup_uom: "Unit",
        status: true,
      },
    ]);

  if (props?.uomPriceList?.length > 0) {
  setRowData(prev => [...props.uomPriceList, ...prev]);
}

    setColumnDefs((prev) => [...columnDefs]);
  }, [props?.UomList, props?.uomPriceList]);


  console.log("uomPriceList",props?.uomPriceList)
  console.log("uomPriceList1",rowData)


  // React.useEffect(() => {
  //   if (props.UomList) {
  //     setRowData(props?.UomList);
  //   }
  // }, [props.UomList]);
  const onCellValueChanged = (
    event: FirstDataRenderedEvent | CellValueChangedEvent
  ) => {
    let prevRowData: IUOMGrid[] = [];
    event.api.forEachNode((node: { data: IUOMGrid }, index: number) =>
      prevRowData.push(node.data)
    );
    const currentindex = (event as CellValueChangedEvent)?.rowIndex as number;
    console.log("prevRowData", prevRowData[currentindex]);
    const lastRowIndex = prevRowData.length - 2;
    const lastRow = prevRowData[lastRowIndex];

    if (prevRowData[currentindex]) {
      const currentRow = prevRowData[currentindex];
      const validate = prevRowData.map((item: IUOMGrid, index: number) => {
        if (currentindex === index) {
          if (item?.from_date && item?.from_date !== null) {
            setCheckLastDate(item?.from_date);
          }

          if (
            currentRow?.from_date === null
            // currentRow?.from_date !== null
          ) {
            toast.error(`From Date can not be empty`);
          }
          if (currentRow?.from_date !== null && currentRow?.to_date !== null) {
            if (currentRow?.from_date >= currentRow?.to_date) {
              toast.error(`From Date can not be greater then To Date`);
            }
          }
        }
      });
    }
  };

  console.log("rowData", rowData);
  const getRowId = React.useMemo<GetRowIdFunc>(() => {
    return (params: GetRowIdParams) => {
      return `${params.data.item_id}_${params.data.patient_investigation_id}_${params.data.patient_investigation_result_id}`;
    };
  }, []);

  return (
    <Grid xs={12}>
      <Box className="ag-theme-balham" sx={{ height: "calc(100vh - 230px )" }}>
        <AgGridReact
         ref={gridRef}
          rowData={rowData}
          //getRowId={getRowId}
          singleClickEdit
          onCellValueChanged={onCellValueChanged}
          // onRowDataUpdated={onCellValueChanged}
          onFirstDataRendered={onCellValueChanged}
          columnDefs={columnDefs}
          gridOptions={{
            theme: agGridThemeAT,
          }}
        />
      </Box>
    </Grid>
  );
};
export default React.memo(IMS_items_master_form_uom_price_lists_setup_segment);
IMS_items_master_form_uom_price_lists_setup_segment.displayName =
  "IMS_items_master_form_uom_price_lists_setup_segment";
