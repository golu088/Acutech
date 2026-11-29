import * as React from "react"
import { Box, Button, DialogActions, Grid, IconButton, Modal, ModalDialog, Stack, Tooltip } from "@mui/joy";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { ColDef, GetRowIdFunc, GetRowIdParams, ICellEditorParams, ICellRendererParams } from "ag-grid-community";
import InputRF from "@acutech_lib/InputRF";
import { AgGridReact } from "ag-grid-react";
import SaveIcon from "@mui/icons-material/Save";
import SwitchAG from "@acutech_lib/CustomAgGridElements/SwitchAG";
import SwitchRender from "@acutech_lib/CustomAgGridElements/SwitchRender";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import { Padding } from "@mui/icons-material";
import SwitchRF from "@acutech_lib/SwitchRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { GetGenericMedicineNameEP, InsertUpdateGenericMedicineEP } from "@acutech_WEP_MASTER/EMR/emr_medicine_generic_masterWEB/emr_medicine_generic_masterWEB";
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-toastify";
import CloseIcon from "@mui/icons-material/Close";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import EditIcon from "@mui/icons-material/Edit";
interface IDefaultValue {
   // reference_id: string;
   generic_id:number
    txt_description:string;
    swt_Status:boolean;
    txt_generic_power:string;
    txt_generic_name:string;
    txt_generic_code:string



}
interface Iprops {
    isopen: boolean
    handleGetModelData?: (vPatientData: any) => void;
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
              sx={{ minWidth: '25px', minHeight: '27px' }}
            >
              <EditIcon sx={{ ...iconSize_15px }} />
            </IconButton>
          </Tooltip>
        </React.Fragment>
  
      </Box>
    );
  };
  
const Ims_items_master_form_generic_model_sgm = (props: Iprops) => {
    const [isModelOpen, setModelOpen] = React.useState<boolean>(false);
    const gridRef = React.useRef<AgGridReact | any>(null);
    const [segmentProperty, setSegmentProperties] = React.useState({

        isSavingLoading: false,
       
        isNavigator:false
    });
    const actionCellRendererMemo = React.useCallback(
        (props: ICellRendererParams) => ActionCellRenderer(props),
        []
      );
    const defaultValue: IDefaultValue = {
        txt_description:"",
        swt_Status:true,
        txt_generic_power:"",
        txt_generic_name:"",
        txt_generic_code:"",
        generic_id:0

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
        setFocus,
        control,
        register,

        formState: { isValid: fromIsValid },
    } = formMethods;
    const { isLoading: isGenericNameLoading, error: genericNameError, data: genericNameList,
        isFetching: genericNameFetching ,refetch:genericNameref
       } = useQuery({
            queryKey: ['Item_Generic'],
            refetchOnWindowFocus: false,
            queryFn: async () => await GetGenericMedicineNameEP(0, true,)
        });



    const [columnDefs, setColumnDefs] = React.useState<ColDef[

    ]>([
        {
            headerName: `${"Sl No."}`,
            field: "sl_no",
            maxWidth: 60,
            valueGetter: (params: any) => params.node.rowIndex + 1,
            //pinned: "left",
        },
        {
            headerName: `${"Generic Code"}`,
            maxWidth: 130,

            field: "generic_code",
            cellDataType: "",

            //cellEditor: InputAG,
            //cellRenderer: TextAreaCellRender,
            cellStyle: { paddingLeft: 0, paddingRight: 0 },
            cellRendererParams: {
                default_value: "generic_code",
                children: [],
            },

        },



        {
            headerName: `${"Generic Name"}`,
            field: "generic_name",
            maxWidth: 250,
            minWidth: 250,
            // width:200,
            cellStyle: { paddingLeft: 0, paddingRight: 0 },


            cellEditorParams: { children: [] },
            cellRendererParams: {

                default_value: "generic_name",
            },

        },





        {
            headerName: `${"Generic Power"}`,
            field: "power",
            cellDataType: "",

            maxWidth: 110,
            //editable: true,
            // cellEditor: InputAG,
            // cellRenderer: TextAreaCellRender,



            cellStyle: { paddingLeft: 0, paddingRight: 0 },
            cellRendererParams: {
                default_value: "power",

                children: [],

            },

        },


        {
            headerName: `${"Description"}`,
            field: "description",
            cellDataType: "",

            maxWidth: 250,
            // editable: true,
            //cellEditor: InputAG,
            //cellRenderer: TextAreaCellRender,



            cellStyle: { paddingLeft: 0, paddingRight: 0 },
            cellRendererParams: {
                default_value: "description",

                children: [],

            },

        },


        {
            headerName: `${"Status"}`,
            field: "status",
            cellDataType: "",
      
            maxWidth: 100,
            // editable: true,
            //cellEditor: InputAG,
            //cellRenderer: TextAreaCellRender,
      
      
      
            cellStyle: { paddingLeft: 0, paddingRight: 0 },
            cellRendererParams: {
              default_value: "status",
      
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
    const onCellClicked = React.useCallback((params: any) => {
        const action = params.event.target.dataset.action;
        console.log(
          "paramsparams",
          params?.data
        );
    
    reset({"generic_id":params?.data?.generic_id,
        "swt_Status":params?.data?.status,
        "txt_description":params?.data?.description,
        "txt_generic_code":params?.data?.generic_code,
        "txt_generic_name":params?.data?.generic_name,
        "txt_generic_power":params?.data?.power,



    })
      }, []);
    const [rowData, setRowData] = React.useState<any[]>([


    ]);

    let params: IDefaultValue = defaultValue;
    const handleSave = async () => {
     await handleSubmit(
        (param: IDefaultValue) => {
            params = param;
        },
        (param: FieldErrors<IDefaultValue>) => {
           // setshouldFocusErrors(value)
            //if(value){
            //isValidated=false;
            const fieldError = Object.keys(param)[0] as unknown as IDefaultValue;
            const eProperty = fieldError as unknown as keyof FieldErrors<IDefaultValue>;

            toast.error(param[eProperty]?.message);
            //}




        }
    )();
    const json_emr_generic=[{...params}]
        const requesty = {
          flag_for:"",
       
          json_emr_generic:JSON.stringify(
            json_emr_generic
          ),
          //emp_image: imgdata.emp_image,
          web_page_url: 'IMS/ims_quick_item_master',
          status: true,
          "user_id": 1,
          "session_id": "1",
          "language_id": 0,
          "location_id": 0,
          "installation_id": 0,
          "org_id": 5,
          json_filter: ""
      };
    
      try {
    
        setSegmentProperties((prev) => ({ ...prev, isSavingLoading: true }))
    
    
          await InsertUpdateGenericMedicineEP(requesty).then(async (res) => {
              if (res.action == "success") {
                  let action = res.action;
    
                 
                  setSegmentProperties((prev) => ({ ...prev, isSavingLoading: false }))
                  toast[action as "success"](res?.title);
                  genericNameref()
              } else {
                  toast.error(
                      //"Somethig went wrong. Please try Again.111",
    
                      res?.title,
    
                  );
                  setSegmentProperties((prev) => ({ ...prev, isSavingLoading: false }))
              }
    
              setSegmentProperties((prev) => ({ ...prev, isSavingLoading: false }))
          });
      } catch (error) {
        setSegmentProperties((prev) => ({ ...prev, isSavingLoading: false }))
          //setSegmentProperty({ ...segmentProperties, isSaving: false });
          toast.error("Somethig went wrong. Please try Again");
      }
    
      }


    // const getRowId = React.useMemo<GetRowIdFunc>(() => {
    //     return (params: GetRowIdParams) => {
    //         return `${params.data.item_id}_${params.data.patient_investigation_id}_${params.data.patient_investigation_result_id}`;
    //     };
    // }, []);
    React.useEffect(() => {
        setModelOpen(props?.isopen)
        // setRowData((prev) => [...rowData]);
        //       setRowData([{

        //   sl_no: 1,

        // }])
        reset({...defaultValue})
            if (genericNameList?.data?.length>0) {
      setRowData(genericNameList?.data);
     
    }
    }, [props?.isopen,genericNameList?.data])
    console.log("genericNameList1",rowData)

    const handlePopdata=()=>{
        setModelOpen(false)
        if (props.handleGetModelData) {

            props.handleGetModelData({ isModelOpen: false });
          }
    }
    return (



        <Modal open={isModelOpen}
         onClose={() => handlePopdata()}
         

        >
            <ModalDialog size="md" layout="center" sx={{ padding: "unset", margin: "unset" }}>
                <LayoutSet1 title={"Add Generic"} sx={{overflow:"auto"}} >
                    <FormProvider {...formMethods}>
                        <Grid container sx={containerSpacing2CSS} >
                            <Grid md={2} sm={4} xs={12}>
                                <InputRF label={"Generic Code"} name="txt_generic_code"
                                // rules={fieldValidations('ITEM_NAME')}
                                //isRequired={columns?.txt_item_name?.column_not_null}
                                >

                                </InputRF>
                            </Grid>
                            <Grid md={5} sm={5} xs={12}>
                                <InputRF label={"Generic Name"} name="txt_generic_name"
                                // rules={fieldValidations('ITEM_NAME')}
                                //isRequired={columns?.txt_item_name?.column_not_null}
                                >

                                </InputRF>
                            </Grid>

                            <Grid md={2.5} sm={3} xs={12}>
                                <InputRF label={"Generic Power"} name="txt_generic_power"
                                // rules={fieldValidations('ITEM_NAME')}
                                //isRequired={columns?.txt_item_name?.column_not_null}
                                >

                                </InputRF>
                            </Grid>
                            <Grid xs={5.5} sm={3} md={2.2} sx={{
   // order: columns?.swt_uom_status?.column_sequence_no,
                               justifyContent: "center",
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center"
                            }}  >
                    <Tooltip title={""}>
                        <Stack spacing={0.5} sx={{display:"flex", justifyContent:"flex-" ,alignItems: "center"}} >
                            <FormLabelAT  >{"Status"}</FormLabelAT>
                            <SwitchRF size='sm' name="swt_Status"
                                startDecorator={"Inactve"} endDecorator={"Active"}
                            ></SwitchRF>
                        </Stack>
                        </Tooltip>
                    </Grid>
                            <Grid md={12} sm={12} xs={12}>
                                <TextAreaRF label={"Description"} name="txt_description"
                                // rules={fieldValidations('ITEM_NAME')}
                                //isRequired={columns?.txt_item_name?.column_not_null}
                                >

                                </TextAreaRF>
                            </Grid>
                    

                            <Grid md={12} sm={12} xs={12} sx={{paddingTop:"10px"}}>
                                <Box className="ag-theme-balham" //id="UOMListGrid"
                                    style={{ width: "60vw", height: "200px", }}
                                    >
                                    <AgGridReact
                                        rowData={rowData}
                                        //getRowId={getRowId}
                                        ref={gridRef}
                                        onCellClicked={onCellClicked}
                                        context={{ onCellClicked }}
                                        columnDefs={columnDefs}
                                        suppressRowClickSelection={true}
                                        reactiveCustomComponents
                                        singleClickEdit
                                    ></AgGridReact>
                                </Box>
                            </Grid>

                        </Grid>

                    </FormProvider>





                    <DialogActions>


                        <Tooltip title={""}>

                            <Button size="sm"
                            onClick={handleSave}
                            startDecorator={<SaveIcon></SaveIcon>}
                                fullWidth>{"Save"}</Button>
                        </Tooltip>
                        <Tooltip title={""}>
                            
                            <Button size="sm"
                            color="danger"
                            variant="soft"
                            startDecorator={<CloseIcon fontSize="small" />}
                            onClick={handlePopdata}
                                fullWidth>{"Close"}</Button>
                        </Tooltip>

                    </DialogActions>

                </LayoutSet1>

            </ModalDialog>

        </Modal>



    )
}
export default React.memo(Ims_items_master_form_generic_model_sgm)
Ims_items_master_form_generic_model_sgm.displayName = 'Ims_items_master_form_generic_model_sgm'

function setshouldFocusErrors(value: any) {
    throw new Error("Function not implemented.");
}
