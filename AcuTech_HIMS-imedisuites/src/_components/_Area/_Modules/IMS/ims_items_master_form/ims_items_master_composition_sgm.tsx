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
import { Box, Button, Grid, Tooltip } from "@mui/joy";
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
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/EMR/emr_commonsWEB/emr_commonsWEB";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { GetMedicineCompositionEP, InsertUpdateMedicineCompositionEP } from "@acutech_WEP_MASTER/EMR/emr_medicine_composition_WEB/emr_medicine_composition_WEB";

interface Iprops {
  //UomList: any;
  compositionsList:any;
  tab_uom_price_list_setup: IRegistrationFormTabDetails | undefined;
   itemDetails: { txt_item_id: number, txt_item_name: string ,medicine_id:number}
}

const IMS_items_master_composition_sgm = ({
  ref,
  ...props
}: Iprops & {
  ref: React.RefObject<unknown>;
}) => {
  const gridRef = React.useRef<AgGridReact | any>(null);
  const column = props?.tab_uom_price_list_setup?.columns;
  const [SegmentProperty, setSegmentProperty] = React.useState({
    isSavingLoading: false,
    isNewLoading: false,
   
  });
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

  const handleOnCompositionSaveClick = async () => {
  //const data = await gridRef.current?.getData();

       const rowData: any[] = [];
    gridRef.current!.api.forEachNode(function(node:any) {
         if (!node.data?.ddl_composition_id) return;
        rowData.push({
    ...node.data,                                  
    item_id: props?.itemDetails?.txt_item_id,               
    medicine_id:props?.itemDetails?.medicine_id ?? null        
  });
    });
  console.log("Row Data: ", rowData);

      const requesty = {
      flag_for: "",
      json_emr_composition: JSON.stringify(rowData),
      web_page_url: "IMS/ims_quick_item_master",
      status: true,
      user_id: 1,
      session_id: "1",
      language_id: 1,
      location_id: 1,
      installation_id: 1,
      org_id: 5,
      json_filter: "",
    };

    try {
      setSegmentProperty((prev) => ({ ...prev, isSavingLoading: true }));

      await InsertUpdateMedicineCompositionEP(requesty).then(async (res) => {
        if (res.action == "success") {
          let action = res.action;

          setSegmentProperty((prev) => ({
            ...prev,
            isSavingLoading: false,
            
          }));
          toast[action as "success"](res?.title);
          compositoinref()
        } else {
          toast.error(
            //"Somethig went wrong. Please try Again.111",

            res?.response?.data?.title
          );
          setSegmentProperty((prev) => ({ ...prev, isSavingLoading: false }));
        }

        setSegmentProperty((prev) => ({ ...prev, isSavingLoading: false }));
      });
    } catch (error) {
      setSegmentProperty((prev) => ({ ...prev, isSavingLoading: false }));
      //setSegmentProperty({ ...segmentProperties, isSaving: false });
      toast.error("Somethig went wrong. Please try Again");
    }
};


  const {
    isLoading: isUomLoading,
    error: uomError,
    data: uomLists,
    isFetching: isuomFetching,
  } = useQuery({
    queryKey: ["UOMS"],

    queryFn: async () => {
      return await GetUomEP("Item", 0);
    },
  });

    const { data: compositoinDataList, isLoading: iscompositoinLoading, refetch:compositoinref } = useQuery({
      queryKey: ['MedicineComposition'],
      queryFn: async () => {
        return await GetMedicineCompositionEP(props?.itemDetails?.txt_item_id,true)
      },
    })

     const { data: compositionList } = useQuery({
        queryKey: ["COMPOSITION"],
        refetchOnWindowFocus: false,
        queryFn: async () => {
          return await GetCommonValueEP("COMPOSITION", 1, null, 3, 0, 1, 5, true);
        },
      });

          const { data: powUomList, isLoading: ispowUomListLoading, } = useQuery({
              queryKey: ["EMR_MEDICINE_COMPOSTION"],
              refetchOnWindowFocus: false,
              queryFn: async () => {
                  const res = await GetUomEP("EMR_MEDICINE_COMPOSTION");
                  return res?.data;
              },
          });


    React.useEffect(() => {
    
        setRowData((prev) => [...rowData]);
    
        setRowData([
          {
            sl_no: 1,
           // txt_setup_uom: "Unit",
            status: true,
            ddl_composition_id:null
          },
        ]);
    
      if (compositoinDataList?.data?.length > 0) {
      setRowData(prev => [...compositoinDataList?.data, ...prev]);
    }
    
        setColumnDefs((prev) => [...columnDefs]);
      }, [ props?.compositionsList,compositionList?.data]);
  
console.log("compositoinDataList",compositoinDataList)


  const [checkLastDate, setCheckLastDate] = React.useState<Date | string>(
    new Date()
  );
//   const updateColumnDefs = (newCheckLastDate: string | Date) => {
//     const updatedColumnDefs = columnDefs.map((colDef) => {
//       if (colDef.field === "to_date") {
//         return {
//           ...colDef,
//           cellRendererParams: {
//             ...colDef.cellRendererParams,
//             param_data: {
//               ...colDef.cellRendererParams.param_data,
//               minDate: new Date(newCheckLastDate),
//             },
//           },
//         };
//       }
//         if (colDef.field === "ddl_composition_id") {
//         return {
//           ...colDef,
//           cellRendererParams: {
//             ...colDef.cellRendererParams,
//             param_data: {
//               ...colDef.cellRendererParams.param_data,
//               minDate: new Date(newCheckLastDate),
//                compositionList:compositionList?.data || []
//             },
//           },
//         };
//       }

       
//       return colDef;
//     });

//     setColumnDefs(updatedColumnDefs);
//   };




//console.log("columnDefs",columnDefs)

//   React.useEffect(() => {
//     updateColumnDefs(checkLastDate);
//   }, [checkLastDate]);
  const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
    {
      headerName: `${column?.lbl_sl_number?.column_display_name_1}`,
      field: "sl_no",
      maxWidth: 60,
      valueGetter: (params: any) => params.node.rowIndex + 1,
      pinned: "left",
    },

     {
      headerName: `Composition`,
      field: "ddl_composition_id",
     // maxWidth: 130,
      cellEditor: SelectAG,
      cellRenderer: SelectAGCellRender,
      cellEditorPopup: true,
      editable: true,

      cellEditorParams: { children: [] },
      cellRendererParams: {
        labelSelector: "value",
        valueSelector: "id",
        default_value: "ddl_composition_id",
      },
      cellEditorSelector: (params: ICellEditorParams<any>) => {
        return {
          
          component: SelectAG,
          params: {
            labelSelector: "value",
            valueSelector: "id",
          },
        };
      },
    },

        {
      headerName: `Power`,
      field: "ddl_power_id",
     // maxWidth: 130,
      cellEditor: SelectAG,
      cellRenderer: SelectAGCellRender,
      cellEditorPopup: true,
      editable: true,
        onCellValueChanged: (evt) => {
              console.log("onCellValueChanged", evt);
              if (evt.node?.lastChild === true) {
                gridRef.current!.api!.applyTransaction({
                  add: [{  ddl_composition_id:null}],
                });
              }
            },

      cellEditorParams: { children: [] },
      cellRendererParams: {
        labelSelector: "uom_code",
        valueSelector: "uom_id",
        default_value: "ddl_power_id",
      },
      cellEditorSelector: (params: ICellEditorParams<any>) => {
        return {
          
          component: SelectAG,
          params: {
            labelSelector: "uom_code",
            valueSelector: "uom_id",
          },
        };
      },
    },
    {
      headerName: `Description`,
      field: "Description",
      

      //maxWidth: 100,
    editable: true,
      cellEditor: InputAG,
      cellRenderer: TextAreaCellRender,
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      cellRendererParams: {
        default_value: "Description",
        fieldType: enumAGFieldTypes.TEXT,

        children: [],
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

     React.useEffect(() => {
      if (compositionList?.data) {
        setColumnDefs((prev) => {
          prev[1].cellEditorParams.children = compositionList?.data;
          return prev;
        });
      }
      if(powUomList?.length>0){
           setColumnDefs((prev) => {
          prev[2].cellEditorParams.children = powUomList;
          return prev;
        });

      }
    }, [compositionList?.data,powUomList?.length>0]);
    console.log("compositionList", columnDefs)

  console.log("checkLastDate", checkLastDate);
//   React.useEffect(() => {
//     {
//       props?.UomList 
//         ? setColumnDefs((prev) => {
            

//           //  prev[2].cellEditorParams.children = props?.UomList 
// ;

//             return prev;
//           })
//         : "";
//     }
//     setRowData((prev) => [...rowData]);

//     setRowData([
//       {
//         sl_no: 1,
//         txt_setup_uom: "Unit",
//         status: true,
//       },
//     ]);

//   if (props?.uomPriceList?.length > 0) {
//   setRowData(prev => [...props.uomPriceList, ...prev]);
// }

//     setColumnDefs((prev) => [...columnDefs]);
//   }, [props?.UomList, props?.uomPriceList]);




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
          <Grid container sx={containerSpacing2CSS}  >

                    {/* {columns?.btn_new?.column_visibility && ( */}
                      <Grid xs={10} sm={10} md={10} sx={{
                        // order: columns?.btn_new?.column_sequence_no,
                        justifyContent: "flex-end",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "flex-end"
                      }}  >
                        <Tooltip title={""}
                        >
                          <Button size="sm" 
                          loading={SegmentProperty?.isSavingLoading}
                          onClick={() => {
                            handleOnCompositionSaveClick()
            
                          }}
                          >{'Save'}</Button>
                        </Tooltip>
                      </Grid>
                    {/* )} */}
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
    </Grid>
  );
};
export default React.memo(IMS_items_master_composition_sgm);
IMS_items_master_composition_sgm.displayName =
  "IMS_items_master_composition_sgm";
