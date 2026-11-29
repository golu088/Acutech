import * as React from "react"
import { containerSpacing2CSS, toggleButton1CSS } from "@acutech_appearance/customStyle";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import SwitchRF from "@acutech_lib/SwitchRF";
import ToggleButtonGroupRF from "@acutech_lib/ToggleButtonGroupRF";
import { Box, Button, Grid, IconButton, Stack, Tooltip } from "@mui/joy";

import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import Ims_items_master_form_item_price_list_setup_popup_segment from "./ims_items_master_form_item_price_list_setup_popup_segment";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { IPopFacility, IRegistrationFormTabDetails } from "./Iims_items_master_form";
import { toast } from "react-toastify";
import Ims_items_master_form_item_price_list_details_sgm from "./ims_items_master_form_item_price_list_details_sgm";
import { useQuery } from "@tanstack/react-query";
import { AgGridReact } from "ag-grid-react";
import { ColDef, ICellRendererParams } from "ag-grid-community";
import EditIcon from "@mui/icons-material/Edit";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import { GlobalDateTimeFormat, isParseDateFormatter } from "@acutech_utils/appConstants";
import { GetItemPriceListFacilityWiseEP } from "@acutech_WEP_MASTER/BMS/bms_price_listsWEB/bms_price_listsWEB";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";

interface IDefaultValue {
  reference_id: string
  tgl_btn_case?: string | undefined;



}
type IFacility = {
  data: IPopFacility
}
interface Iprops {
  tab_price_list: IRegistrationFormTabDetails | undefined
  tab_price_setup: IRegistrationFormTabDetails | undefined
  itemDetails: { txt_item_id: number, txt_item_name: string }
}
const ActionCellRenderer = (props: ICellRendererParams) => {
  const editingCells = props.api.getEditingCells();
  const isCurrentRowEditing = editingCells.some(
    (cell) => cell.rowIndex === props.node.rowIndex
  );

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
            sx={{ minWidth: '25px', minHeight: '27px' }}
          >
            <EditIcon sx={{ ...iconSize_15px }} />
          </IconButton>
        </Tooltip>
      </React.Fragment>

    </Box>
  );
};

const IMS_items_master_form_item_price_list_segment = (
  {
    ref,
    ...props
  }: Iprops & {
    ref: React.RefObject<unknown>;
  }
) => {
  const columns = props?.tab_price_list?.columns
  const [isModelOpen, setModelOpen] = React.useState<boolean>(false);
  const [editable, seteditable] = React.useState({});
  //const [facilityData, setFacilityData] = React.useState<IFacility[]>([]);

  const gridRef = React.useRef<AgGridReact | any>(null);
  const actionCellRendererMemo = React.useCallback(
    (props: ICellRendererParams) => ActionCellRenderer(props),
    []
  );

  const defaultValue: IDefaultValue = {
    reference_id: "",
    tgl_btn_case: "all_active"




  }
  const formMethods = useForm({
    defaultValues: defaultValue,


  });
  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    control,
    register,

    formState: { isValid: fromIsValid },
  } = formMethods;
  const {
    data: popupFacilityData,
    isError: popFacilityError,
    isLoading: isPopuploading,
    refetch: refetchpopupFacilityData,
    isRefetching: popupFacilityDataRefeching,
  } = useQuery({
    queryKey: ["itempopupFacilityKey", props?.itemDetails?.txt_item_id],
    queryFn: async () => {
      return await GetItemPriceListFacilityWiseEP(
        'ITEM_MASTER',
        props?.itemDetails?.txt_item_id,
        0,
        0,
        true,
        0,
        null,
        0,
        1,
        5,
        0,
        null
      );
    },
  });

  const [facilityData, setFacilityData] = React.useState<any[]>([]);
  console.log("itemFacilityData1", facilityData, popupFacilityData?.data)
  ////////////////////////////////////ag-grid///////////////
  console.log("facilityData")
  const [rowData, setRowData] = React.useState<any[]>([]);
  console.log("rowData", rowData)
  ////////////////////////////////////ag-grid column//////////////////////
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
      headerName: `${"Price "}`,
      maxWidth: 150,

      field: "price_amount",
      cellDataType: "",

      //cellEditor: InputAG,
      //cellRenderer: TextAreaCellRender,
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      cellRendererParams: {
        default_value: "price_amount",
        children: [],
      },
      pinned: "left",

    },
    {
      headerName: `${"facility_name"}`,
      maxWidth: 150,

      field: "facility_name",
      cellDataType: "",

      //cellEditor: InputAG,
      //cellRenderer: TextAreaCellRender,
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      cellRendererParams: {
        default_value: "facility_name",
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
      valueFormatter: (p) => {
        return isParseDateFormatter(p.value as Date, GlobalDateTimeFormat());
      }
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

      },
      valueFormatter: (p) => {
        return isParseDateFormatter(p.value as Date, GlobalDateTimeFormat());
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
      valueFormatter: (p) => p.value = true ? 'Yes' : 'No'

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
      valueFormatter: (p) => p.value = true ? 'Active' : 'Inactive'

    },
    {
      headerName: `${"Action"}`,
      field: `IconButton`,
      cellDataType: "IconButton",
      icons: { EditIcon },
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

  //////////////////////////////////// end ag-grid column/////////////////////

  const onCellClicked = React.useCallback((params: any) => {
    const action = params.event.target.dataset.action;
    setModelOpen(true)
    console.log(
      "paramsparams",
      params?.data
    );
    seteditable(params?.data)
    //editable.length=0
   // editable.push(params?.data)

  }, []);



  //  React.useEffect(()=>{
  //   if(gridRef.current?.api){
  //     gridRef.current?.api?.setGridOption('rowData', []);
  //     setRowData([]);      
  //   }  
  //
  //   setRowData(facilityData )
  // },[facilityData ,gridRef.current]);

  /////////////////////////////////// filter////////////////////
  const Vbutton = watch("tgl_btn_case")

  React.useEffect(() => {

    if (Vbutton === 'current_active') {

      //refetchpopupFacilityData()
      //rowData.length = 0
      facilityData.length = 0
      if (popupFacilityData?.data && popupFacilityData?.data?.tense_with_data) {
      const vcurrentdata = popupFacilityData?.data?.tense_with_data?.filter((x: any) => x.tense === 'PRESENT');



      setFacilityData([...vcurrentdata])
      facilityData?.push(...vcurrentdata)
      facilityData?.push(...vcurrentdata)
      }

    }
    else if (Vbutton === 'feature_only') {

      facilityData.length = 0
      if (popupFacilityData?.data && popupFacilityData?.data?.tense_with_data) {

      const vcurrentdata = popupFacilityData?.data?.tense_with_data?.filter((x: any) => x.tense === 'FUTURE');



      setFacilityData([...vcurrentdata])
      facilityData?.push(...vcurrentdata)
      facilityData?.push(...vcurrentdata)
      }

    } else if (Vbutton === 'all_active') {
      facilityData.length = 0
      if (popupFacilityData?.data && popupFacilityData?.data?.tense_with_data) {
        setFacilityData([...popupFacilityData?.data?.tense_with_data])
        facilityData?.push(...popupFacilityData?.data?.tense_with_data)
        facilityData?.push(...popupFacilityData?.data?.tense_with_data)
      }

    }


  }, [Vbutton, popupFacilityData?.data])

  ///////////////////////////////// end filter //////////////////////////////


  const handleGetModelData = React.useCallback(async (vData: any) => {

    setModelOpen(vData.isModelOpen)
    // setSegmentProperty((prev) => ({ ...prev, patient_encounter_id: vPatientData.patient_encounter_id, patient_id: vPatientData.patient_id }));
  refetchpopupFacilityData()
  seteditable({})

  }, []);
  const handleGridData = React.useCallback(async (vData: any) => {

    setModelOpen(true)



  }, []);

  const handleonEdit = () => {

  }
  return (
    <FormProvider {...formMethods}>
      <Grid container sx={containerSpacing2CSS}  >





        <Grid xs={12} sm={8.5} sx={{}}>

          <ToggleButtonGroupRF
            name={"tgl_btn_case"}
            title={""}
            variant={"soft"}
            color="primary"


          >
            {columns?.btn_current_active?.column_visibility && (
              <Button
                size='sm'
                sx={{
                  ...toggleButton1CSS,
                  order: columns?.btn_current_active?.column_sequence_no
                }}
                value="current_active"
              >
                {columns?.btn_current_active?.column_display_name_1}
              </Button>
            )}

            {columns?.btn_future_only?.column_visibility && (
              <Button
                size='sm'
                sx={{
                  ...toggleButton1CSS,
                  order: columns?.btn_future_only?.column_sequence_no
                }}
                value="feature_only"
              >
                {columns?.btn_future_only?.column_display_name_1}
              </Button>
            )}

            {columns?.btn_all?.column_visibility && (
              <Button
                size='sm'
                sx={{
                  ...toggleButton1CSS,
                  order: columns?.btn_all?.column_sequence_no
                }}
                value="all_active"
              >
                {columns?.btn_all?.column_display_name_1}
              </Button>
            )}
          </ToggleButtonGroupRF>

        </Grid>
        {columns?.btn_new?.column_visibility && (
          <Grid xs={10} sm={3} md={3} sx={{
            // order: columns?.btn_new?.column_sequence_no,
            justifyContent: "flex-end",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end"
          }}  >
            <Tooltip title={columns?.btn_new?.column_tool_tip}>
              <Button size="sm" onClick={() => {
                setModelOpen(true)

              }}>  {columns?.btn_new?.column_display_name_1}</Button>
            </Tooltip>
          </Grid>
        )}


        {columns?.btn_new?.column_visibility && (

          <Grid xs={12} sm={12} md={12}>
               <Box className="ag-theme-balham" sx={{ height: "calc(100vh - 230px )" }}>
                <AgGridReact
                  // rowData={facilityData.length>0 ?facilityData:popupFacilityData?.data?.tense_with_data }
                  rowData={facilityData ?? popupFacilityData?.data?.tense_with_data}
                  //getRowId={getRowId}
                  ref={gridRef}
                  columnDefs={columnDefs}
                  // suppressRowClickSelection={true}
                  // reactiveCustomComponents
                  singleClickEdit
                  context={{ onCellClicked }}
                  onCellClicked={onCellClicked}
                // onCellDoubleClicked={onCellDoubleClicked}
                //onCellValueChanged={onCellValueChanged}
                // onRowDataUpdated={onCellValueChanged}
                // onFirstDataRendered={onCellValueChanged}
                 gridOptions={{
                            theme: agGridThemeAT,
                          }}
                ></AgGridReact>
                </Box>
            
          </Grid>



        )
        }




        <Grid xs={12} sm={12} md={12}>

          <Ims_items_master_form_item_price_list_setup_popup_segment itemDetails={props?.itemDetails} editable={editable} isModelOpen={isModelOpen} handleGetModelData={handleGetModelData} tab_price_setup={props?.tab_price_setup}></Ims_items_master_form_item_price_list_setup_popup_segment>


        </Grid>


      </Grid></FormProvider>


  );


}
export default React.memo(IMS_items_master_form_item_price_list_segment);

IMS_items_master_form_item_price_list_segment.displayName = 'IMS_items_master_form_item_price_list_segment'