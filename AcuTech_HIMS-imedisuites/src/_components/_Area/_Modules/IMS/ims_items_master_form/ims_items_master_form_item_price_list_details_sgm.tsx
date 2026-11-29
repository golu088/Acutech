import * as React from "react"
import SwitchAG from "@acutech_lib/CustomAgGridElements/SwitchAG";
import SwitchRender from "@acutech_lib/CustomAgGridElements/SwitchRender";
import { Box, Grid, IconButton, Tooltip } from "@mui/joy"
import { ColDef, ICellRendererParams } from "ag-grid-community";
import { AgGridReact } from "ag-grid-react"
import EditIcon from "@mui/icons-material/Edit";
import { IPopFacility } from "./Iims_items_master_form";
import { iconSize_15px } from "@acutech_appearance/iconSize";


interface Iprops{
  itemFacilityData:  IPopFacility;
  handleGridData  ?: (vPatientData: any) => void;
}
const ActionCellRenderer = (props: ICellRendererParams) => {
  const editingCells = props.api.getEditingCells();
  // const isCurrentRowEditing = editingCells.some(
  //   (cell) => cell.rowIndex === props.node.rowIndex
  // );

  const handleActionClick = (action: string) => {
     const params = { ...props, event: { target: { dataset: { action } } } };
     props?.context?.onCellClicked(params);
   };
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-around",
      }}
    >
  
        <React.Fragment>
          <Tooltip arrow title="Edit" sx={{ mx: 0.5 }}>
            <IconButton
              onClick={() => handleActionClick("edit")}
              variant="solid"
              color="neutral"
              sx={{minWidth:'25px',minHeight:'27px'}}
            >
              <EditIcon sx={{ ...iconSize_15px }} />
            </IconButton>
          </Tooltip>
        </React.Fragment>
  
    </Box>
  );
};

const IMS_items_master_form_item_price_list_details_sgm = (
  {
    ref,
    ...props
  }: Iprops & {
    ref: React.RefObject<unknown>;
  }
) => {
    const itemFacilityData=props?.itemFacilityData
    console.log("itemFacilityData",itemFacilityData,props?.itemFacilityData)
    const gridRef = React.useRef<AgGridReact | any>(null);
    const [rowData, setRowData] = React.useState<any[]>([


    ]);

    const actionCellRendererMemo = React.useCallback(
      (props: ICellRendererParams) => ActionCellRenderer(props),
      []
      );
    const [columnDefs, setColumnDefs] = React.useState<ColDef[

    ]>([
        {
            headerName: `${"Sl No."}`,
            field: "sl_no",
            maxWidth: 60,
            valueGetter: (params: any) => params.node.rowIndex + 1,
            pinned: "left",
        },
        {
            headerName: `${"Price List Name"}`,
            maxWidth: 150,

            field: "price_list_name",
            cellDataType: "",

            //cellEditor: InputAG,
            //cellRenderer: TextAreaCellRender,
            cellStyle: { paddingLeft: 0, paddingRight: 0 },
            cellRendererParams: {
                default_value: "price_list_name",
                children: [],
            },
            pinned: "left",

        },



        {
            headerName: `${"UOM Code"}`,
            field: "uom_code",
            cellDataType: "",

            maxWidth: 110,
            //editable: true,
            // cellEditor: InputAG,
            // cellRenderer: TextAreaCellRender,



            cellStyle: { paddingLeft: 0, paddingRight: 0 },
            cellRendererParams: {
                default_value: "uom_code",

                children: [],

            },

        },


        {
            headerName: `${"Effective From"}`,
            field: "effective_date_from",
            cellDataType: "",

            maxWidth: 150,
            // editable: true,
            //cellEditor: InputAG,
            //cellRenderer: TextAreaCellRender,



            cellStyle: { paddingLeft: 0, paddingRight: 0 },
            cellRendererParams: {
                default_value: "effective_date_from",

                children: [],

            },

        },


        {
            headerName: `${"Effective To"}`,
            field: "effective_date_to",
            cellDataType: "",

            maxWidth: 150,
            
            // editable: true,
            //cellEditor: InputAG,
            //cellRenderer: TextAreaCellRender,



            cellStyle: { paddingLeft: 0, paddingRight: 0 },
            cellRendererParams: {
                default_value: "effective_date_to",

                children: [],

            }
        },
            
            {
                headerName: `${"Discount Allowed "}`,
                field: "is_discount_allowed",
                cellDataType: "",
    
                maxWidth: 140,
                // editable: true,
                //cellEditor: InputAG,
                //cellRenderer: TextAreaCellRender,
    
    
    
                cellStyle: { paddingLeft: 0, paddingRight: 0 },
                cellRendererParams: {
                    default_value: "is_discount_allowed",
    
                    children: [],
    
                },
                 valueFormatter: (p) =>  p.value=true ? 'Yes' :'No'

             },
             {
                headerName: `${"Max Disc %"}`,
                field: "max_discount_allowed",
                cellDataType: "",
    
                maxWidth: 100,
                // editable: true,
                //cellEditor: InputAG,
                //cellRenderer: TextAreaCellRender,
    
    
    
                cellStyle: { paddingLeft: 0, paddingRight: 0 },
                cellRendererParams: {
                    default_value: "max_discount_allowed",
    
                    children: [],
    
                },
                

             },
             {
                headerName: `${"Overwrite"}`,
                field: "ddl_overwrite",
                cellDataType: "",
    
                maxWidth: 90,
                // editable: true,
                //cellEditor: InputAG,
                //cellRenderer: TextAreaCellRender,
    
    
    
                cellStyle: { paddingLeft: 0, paddingRight: 0 },
                cellRendererParams: {
                    default_value: "ddl_overwrite",
    
                    children: [],
    
                },
                

             },
             {
                headerName: `${"Status"}`,
                field: "status_new",
                cellDataType: "",
    
                maxWidth: 100,
                // editable: true,
                //cellEditor: InputAG,
                //cellRenderer: TextAreaCellRender,
    
    
    
                cellStyle: { paddingLeft: 0, paddingRight: 0 },
                cellRendererParams: {
                    default_value: "status_new",
    
                    children: [],
    
                },
                valueFormatter: (p) =>  p.value=true ? 'Active' :'Inactive'

             },
             {
              headerName: `${"Action"}`,
              field: `IconButton`,
              cellDataType: "IconButton",
              icons:{EditIcon},
              maxWidth: 100,
              // editable: true,
              //cellEditor: InputAG,
             cellRenderer: actionCellRendererMemo,
            
              //cellRendererFramework,
  
  
              cellStyle: { paddingLeft: 0, paddingRight: 0 },
              cellRendererParams: {
                  default_value: "status_new",
                    
                  children: [],
                  
  
              },
              
            
              

           },
    ]);
    React.useEffect(()=>{

      if(gridRef.current?.api){
        gridRef.current?.api?.setGridOption('rowData', []);
        setRowData([]);      
      }
      setRowData(itemFacilityData?.tense_with_data)
    },[itemFacilityData ,itemFacilityData?.tense_with_data,itemFacilityData?.tense_with_data?.length>0,gridRef.current]);
  


    const vIcon=()=>{
      return(
        <IconButton
        variant="soft"
        sx={{ height: "100%" }}
        name="onEndDecoratorClick"
        color="neutral"
        size="sm"
      >
        <EditIcon fontSize="small" />
      </IconButton>
      )
    }
  

    React.useEffect(() => {
      if (props?.itemFacilityData?.tense_with_data && props?.itemFacilityData?.tense_with_data!==null && props?.itemFacilityData?.tense_with_data?.length>0) {
        setRowData(props?.itemFacilityData?.tense_with_data);
      }
    }, [props?.itemFacilityData?.tense_with_data?.length,props?.itemFacilityData,props]);
    const containerStyle = React.useMemo(
        () => ({
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          flexGrow: "1",
        }),
        []
      );
      const gridStyle = React.useMemo(
        () => ({ height: "40vh", width: "100%" }),
        []
      );
      const defaultColDef = React.useMemo<ColDef>(() => {
        return {
          flex: 1,
          editable: true,   
        };
      }, []);

      const onCellDoubleClicked=()=>{
        const Rowdata={}
        if( props?.handleGridData){
       props?.handleGridData(Rowdata)
        }

      }
    return(
       
     
        <React.Fragment>
        {/* {props.selectedData.length > 0 && ( */}
        <div className="ag-theme-balham" //id="UOMListGrid"
          style={{ width: "100%", height: "200px", maxHeight: "250px" ,  display: "flex",
            flexDirection: "column",
            flexGrow: "1", }}>
          <AgGridReact
            rowData={rowData}
            //getRowId={getRowId}
            ref={gridRef}
            columnDefs={columnDefs}
            suppressRowClickSelection={true}
            reactiveCustomComponents
            singleClickEdit
            onCellDoubleClicked={onCellDoubleClicked}
            //onCellValueChanged={onCellValueChanged}
           // onRowDataUpdated={onCellValueChanged}
           // onFirstDataRendered={onCellValueChanged}
          ></AgGridReact>
        </div>
        {/* )} */}
      </React.Fragment>




    )
}
export default React.memo(IMS_items_master_form_item_price_list_details_sgm)
IMS_items_master_form_item_price_list_details_sgm.displayName = 'IMS_items_master_form_item_price_list_details_sgm'