import * as React from "react"
import { containerSpacing1CSS, containerSpacing2CSS, skeleton1CSS } from "@acutech_appearance/customStyle";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import { Box, Button, Card, CardContent, DialogActions, DialogTitle, Divider, Grid, IconButton, Modal, ModalDialog, Option, Skeleton, Stack, Tab, tabClasses, TabList, Tabs, Tooltip, Typography } from "@mui/joy";

import { FormProvider, useFieldArray, useForm } from "react-hook-form"
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import SaveIcon from "@mui/icons-material/Save";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import SwitchRF from "@acutech_lib/SwitchRF";
import { set } from "lodash";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { IRegistrationFormTabDetails } from "./Iims_items_master_form";
import { InfoOutlined } from "@mui/icons-material";
import { useQuery } from "@tanstack/react-query";
import { GetFacilitiesEP } from "@acutech_WEP_GLOBAL/HCS/hcs_facilityWEB/hcs_facilitiesWEB";
import { SxProps, useMediaQuery } from "@mui/material";
import { GetPriceListEP } from "@acutech_WEP_GLOBAL/BMS/bms_price_listsWEB/bms_price_listsWEB";
import { GetUomEP } from "@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/SYM_UomWEB";
import CloseIcon from "@mui/icons-material/Close";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";

import { toast } from "react-toastify";
import { InsertUpdateItemPriceListEP } from "@acutech_WEP_MASTER/BMS/bms_item_price_listsWEB/bms_item_price_listsWEB";
//import { InsertUpdateItemPriceListEP } from "@acutech_WEP_MASTER/BMS/bms_price_listsWEB/bms_price_listsWEB";

interface IDefaultValue {


  lbl_facility_name: string;
  ddl_facility_id: number | null
  txt_price_amount: string;
  ddl_price_uom: number;
  dt_effective_date_from: Date | null
  dt_effective_date_to: Date | null
  swt_is_discount_allowed: boolean
  txt_max_disc_allowed: string
  swt_is_overwrite_allowed: boolean
  swt_price_status: boolean
  item_price_list_id: number | null
  ddl_overwrite:null


}
interface PriceListItem {
  item_price_list_id: number;
  price_list_id: number;
  item_id: number;
  price_list_name: string;
  price_amount: number;
  uom_code: string;
  price_uom_id: number;
  effective_date_from: string;
  effective_date_to: string;
  effective_date_from_v: string;
  effective_date_to_v: string;
  is_discount_allowed: boolean;
  ddl_overwrite: string;
  max_discount_allowed: number;
  facility_name: string;
  tense: string;
  status_new: boolean;
}
interface QuickCode {
  quick_code_set_id: number;
  quick_code_value_id: number;
  value: string;
  description: string;
}
interface IpriceList {
  item_price_list: IDefaultValue[];
  ddl_price_list_id: number;
  item_id: number;
  item_name: string;
}
interface IProps {
  isModelOpen: boolean
  handleGetModelData?: (vPatientData: any) => void;
  tab_price_setup: IRegistrationFormTabDetails | undefined
  itemDetails: { txt_item_id: number, txt_item_name: string }
  editable: any
}

const IMS_items_master_form_item_price_list_setup_popup_segment = (props: IProps) => {
  const columns = props?.tab_price_setup?.columns
  const [isModelOpen, setModelOpen] = React.useState<boolean>(false);
  const [cureentIndex, setcureentIndex] = React.useState<number>(0);
  const [segmentProperties, setSegmentProperty] = React.useState({
    isright: "",
    isleft: "",
    isSavingLoading: false
  })

  React.useEffect(() => {
    setModelOpen(props?.isModelOpen)

  }, [props?.isModelOpen])
  console.log("isModelOpen", props?.isModelOpen)
  const defaultValue: IpriceList = {
    item_price_list: [{
      lbl_facility_name: "Default",
      ddl_facility_id: null,
      txt_price_amount: "",
      ddl_price_uom: 0,
      dt_effective_date_from: null,
      dt_effective_date_to: null,
      swt_is_discount_allowed: false,
      txt_max_disc_allowed: "",
      swt_is_overwrite_allowed: false,
      swt_price_status: true,
      item_price_list_id: 0,
      ddl_overwrite:null
    }],
    ddl_price_list_id: 0,
    item_id: props?.itemDetails?.txt_item_id,
    item_name: props?.itemDetails?.txt_item_name,





  }
  const formMethods = useForm({
    defaultValues: defaultValue,

  });

  const handlePopdata = () => {
    setModelOpen(false);
    setcureentIndex(0)
    if (props.handleGetModelData) {

      props.handleGetModelData({ isModelOpen: false });
      
    }
    reset();

      if (uomLists?.data) {
    const unitUom = uomLists.data.find(
      (item: any) => item.uom_code === "Unit"
    );

    if (unitUom) {
      setValue("item_price_list.0.ddl_price_uom", unitUom.uom_id);
    }
  }
  }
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
    fields: item_price_list,
    prepend: preAddfacility,
    append: addfacility,

    remove: removeAddfacility,
    update: updateAddfacility,
  } = useFieldArray({
    control,
    name: "item_price_list",
  });

  const {
    data: facilityList,
    refetch: refacilityList,
    isFetching: isfacilityList,
    isLoading: isfacilityListLoading,
  } = useQuery({
    queryKey: ["item_Facility"],
    queryFn: async () => {
      return await GetFacilitiesEP(true);
    },
    enabled: (isModelOpen === true && props?.editable == undefined),
  });
  console.log("editable", props?.editable)

  const { data: PriceList, isLoading: isPriceListListLoading } = useQuery({
    queryKey: ['Item_PriceListKey'],
    queryFn: async () => {
      return await GetPriceListEP(true, 5, 1)
    },
  })
  const { data: overWriteList } = useQuery({
    queryKey: ["ItemMasterListoverWriteKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetQuickCodesEP("OVERWRITE_ALLOWED", true, 5, 1);
    },
  });
  const {
    isLoading: isUomLoading,
    error: uomError,
    data: uomLists,
    isFetching: isuomFetching,
    refetch: uomsetref
  } = useQuery({
    queryKey: ["PRICE_UOM"],

    queryFn: async () => {
      return await GetUomEP("", 0);
    },
  });

  React.useEffect(() => {
  if (uomLists?.data) {
    const unitUom = uomLists.data.find(
      (item: any) => item.uom_code === "Unit"
    );

    if (unitUom) {
      setValue("item_price_list.0.ddl_price_uom", unitUom.uom_id);
    }
  }
}, [uomLists, setValue]);

  const pLink = {
    textAlign: "left",
    backgroundColor: "transparent",
    margin: 0,
    padding: 0,
    border: "none",
    cursor: "pointer",
    userSelect: "none",
  };

  const tabViewNav: SxProps = {
    background: "#ffffff",
    color: " #06b6d4",
    //width: "1rem",
    boxShadow:
      "0 3px 1px -2px rgba(0, 0, 0, 0.2), 0 2px 2px 0 rgba(0, 0, 0, 0.14), 0 1px 5px 0 rgba(0, 0, 0, 0.12)",
    borderRadius: 0,
    ...pLink,
    minWidth: '20px',
    width: '20px'
  };

  const tabSx = {
    overflowX: "auto",
    overflowY: "hidden",
    scrollBehavior: "smooth",
    scrollbarWidth: "none",
    overscrollBehavior: "contain auto",
    position: "relative",
    width: '100%',
  };
  const ref = React.useRef<HTMLDivElement>(null);

  const [isTabOverflow, setIsTabOverflow] = React.useState<boolean | null>(false);
  const [checkLeft, setCheckLeft] = React.useState(false)
  const [checkRight, setCheckRight] = React.useState(false)
  const handleoncardrightrmove = () => {


    const vlist = item_price_list?.length - 1
    const vcureentIndex = cureentIndex
    if (vlist != vcureentIndex) {
      setSegmentProperty((prev) => ({ ...prev, "isright": "50px" }))

      setcureentIndex(cureentIndex + 1)
    }
    //setsectionProperty((prev) => ({ ...prev, "isright":"0px"}))
    setCheckRight(true)
    setTimeout(() => {
      setCheckRight(false)
    }, 100);
  }
  const handleoncardleftrmove = () => {

    if (cureentIndex != 0) {
      setSegmentProperty((prev) => ({ ...prev, "isright": "-50px" }))
      setcureentIndex(cureentIndex - 1)
      //setsectionProperty((prev) => ({ ...prev, "isright":"0px"}))
    }
    setCheckLeft(true)
    setTimeout(() => {
      setCheckLeft(false)
    }, 100);
  }
  const CSSCardSlidingStyleLeft: SxProps = {
    transition: 'transform 0.03s ease-in-out',
    transform: 'translateX(-500px)',



  };
  const CSSCardSlidingStyleRight: SxProps = {
    transition: 'transform 0.03s ease-in-out',
    transform: 'translateX(500px)',



  };
  const isXs = useMediaQuery("(max-width:600px)");
  const handleOnSave = async () => {

    const vdata = getValues();

    const json_bms_item_price_lists = [{
      ...vdata
    }]
    console.log("json_bms_item_price_lists", json_bms_item_price_lists)



    const requesty = {
      flag_for: "",

      json_bms_item_price_lists: JSON.stringify(
        json_bms_item_price_lists
      ),

      //emp_image: imgdata.emp_image,
      web_page_url: 'IMS/ims_quick_item_master',
      status: true,
      "user_id": 1,
      "session_id": "1",
      "language_id": 1,
      "location_id": 1,
      "installation_id": 1,
      "org_id": 5,
      json_filter: ""
    };
    console.log("requesty", requesty)
    try {

      //setSectionProperties((prev) => ({ ...prev, isSavingLoading: true }))


      await InsertUpdateItemPriceListEP(requesty).then(async (res) => {
        if (res.action == "success") {
          let action = res.action;

          if (res?.data?.item_id != null) {
            //ItemDetailsref()
            //setitemId(res?.data?.item_id)


          }
          setSegmentProperty((prev) => ({ ...prev, isSavingLoading: false, isNavigator: true }))
          toast[action as "success"](res?.title);
          handlePopdata()
          reset();
        } else {
          toast.error(
            //"Somethig went wrong. Please try Again.111",

            res?.response?.data?.title,


          );
          setSegmentProperty((prev) => ({ ...prev, isSavingLoading: false }))
        }

        setSegmentProperty((prev) => ({ ...prev, isSavingLoading: false }))
      });
    } catch (error) {

      setSegmentProperty({ ...segmentProperties, isSavingLoading: false });
      toast.error("Somethig went wrong. Please try Again");
    }

  }


  //   React.useEffect(() => {
  //
  //     const vIsTabOverflow = ref.current && (ref.current.offsetHeight < ref.current.scrollHeight || ref.current.offsetWidth < ref.current.scrollWidth);
  //     setIsTabOverflow(vIsTabOverflow);
  //   }, [ref.current,props?.isModelOpen])

  const handleOfFlow = () => {
    const vIsTabOverflow = ref.current && (ref.current.offsetHeight < ref.current.scrollHeight || ref.current.offsetWidth < ref.current.scrollWidth);
    setIsTabOverflow(vIsTabOverflow);
  }
  React.useEffect(() => {
    handleOfFlow()

  }, [ref.current, props?.isModelOpen, facilityList?.data])
  const isSmallDevice = React.useMemo(() => {
    handleOfFlow()
    return isXs

  }, [isXs])

  console.log("isTabOverflow", isTabOverflow)
  React.useEffect(() => {


    {
      facilityList?.data?.map((item: any, index: number) =>
        addfacility({
          lbl_facility_name: item?.display_name,
          ddl_facility_id: item?.facility_id,
          txt_price_amount: "",
          ddl_price_uom: 0,
          item_price_list_id: 0,
          dt_effective_date_from: null,
          dt_effective_date_to: null,
          swt_is_discount_allowed: false,
          txt_max_disc_allowed: "",
          swt_is_overwrite_allowed: false,
          swt_price_status: true,
          ddl_overwrite:null
        })

      )
    }


    //   }



  }, [facilityList?.data])




  //   React.useEffect(() => {
  //  if(props?.editable?.length>0){
  //   item_price_list.length=0
  //   setValue("ddl_price_list_id",price_list_id)
  //     {
  //       props?.editable.map((item: any, index: number) =>
  //         addfacility({
  //           lbl_facility_name: item?.display_name,
  //           ddl_facility_id: item?.facility_id,
  //           txt_price_amount: "",
  //           ddl_price_uom: 0,
  //           item_price_list_id: 0,
  //           dt_effective_date_from: null,
  //           dt_effective_date_to: null,
  //           swt_is_discount_allowed: false,
  //           txt_max_disc_allowed: "",
  //           swt_is_overwrite_allowed: false,
  //           swt_price_status: true
  //         })

  //       )
  //     }


  //       }



  //   }, [props?.editable])

  const toDateObject = (value?: string | Date | null): Date | null => {
  if (!value) return null;
  return value instanceof Date ? value : new Date(value);
};
  React.useEffect(() => {
  if (props?.editable) {
    // clear existing rows
    removeAddfacility();

    setValue("ddl_price_list_id", props.editable.price_list_id);

    addfacility({
      lbl_facility_name: props.editable.facility_name,
      ddl_facility_id: null,
      txt_price_amount: props.editable.price_amount,
      ddl_price_uom: props.editable.price_uom_id,
      item_price_list_id: props.editable.item_price_list_id,
      dt_effective_date_from: toDateObject(props.editable.effective_date_from),
      dt_effective_date_to: props.editable.effective_date_to,
      swt_is_discount_allowed: props.editable.is_discount_allowed,
      txt_max_disc_allowed: props.editable.max_discount_allowed ?? "",
      swt_is_overwrite_allowed:
        props.editable.ddl_overwrite === "YES",
      swt_price_status: props.editable.status_new,
      ddl_overwrite: props.editable.ddl_overwrite
    });
  }
}, [props?.editable]);
  console.log('checkLeft', checkLeft, checkRight);

  return (



    <Modal open={isModelOpen}
      onClose={() => handlePopdata()}


    >
      <ModalDialog size="sm" layout="center" sx={{ padding: "unset", margin: "unset" }}>
        <LayoutSet1 title={"Set Price"}
          sx={{ overflow: "auto" }}
        toolbar={
  <Typography 
    sx={{ 
      fontSize: "12px", 
      fontWeight: "bold", 
      textAlign: "center", 
      width: "100%" 
    }}
  >
    Facility name : Default
  </Typography>
}

        >

          <FormProvider {...formMethods}>


            <Grid container sx={containerSpacing2CSS}>
              {columns?.ddl_price_list_name?.column_visibility && (
                <Grid sm={12} md={12} xs={12} sx={{ order: columns?.ddl_price_list_name?.column_sequence_no }}>
                  <SelectRF name="ddl_price_list_id" label={columns?.ddl_price_list_name?.column_display_name_1}>
                    {
                      !isPriceListListLoading && (PriceList?.data) ? PriceList?.data.map((data: any) =>
                        <Option key={data.price_list_id} value={data.price_list_id}>{data.price_list_name}</Option>
                      ) : null
                    }
                  </SelectRF>
                </Grid>
              )}


            </Grid>
            {isModelOpen && (
              <Box>
                <Stack
                  sx={{
                    flexDirection: 'row',
                    overflow: "hidden",
                    position: "relative",
                    // width: ''
                  }}>

                  {/* {isTabOverflow && facilityList?.data && (
                    <IconButton
                      size="sm"
                      sx={{
                        left: "0",
                        ...tabViewNav,
                        padding: 0
                      }}
                      onClick={() => {
                        if (ref.current) {
                          ref.current.scrollLeft -= 350;
                        }
                      }}
                    >
                      <ChevronLeftIcon fontSize="small"></ChevronLeftIcon>
                    </IconButton>
                  )} */}


                  <Tabs

                    sx={{ ...tabSx, display: 'flex', justifyContent: 'space-between' }}
                    slotProps={{ root: { ref: ref } }}>

                    <TabList
                      size="sm"

                      // sx={{
                      //   //fontSize: '14px',
                      //   display: "flex",
                      //   p: 0.4,
                      //   justifyContent: 'flex-start',
                      //   [`&& .${tabClasses.root}`]: {
                      //     bgcolor: 'transparent',
                      //     '&:hover': {
                      //       bgcolor: 'transparent',
                      //     },
                      //     [`&.${tabClasses.selected}`]: {
                      //       color: 'white',
                      //       backgroundColor: 'var(--Main-Header-Background)',
                      //       borderRadius: 'sm',
                      //       borderStyle: 'none',
                      //     },
                      //   },
                      //   '--Tabs-spacing': '0.55rem'

                      // }}

                    >
                      {item_price_list?.map((item, index) => (
                        <Tab
                          key={item?.id}
                          indicatorInset
                          value={item?.lbl_facility_name}
                          sx={{
                            flex: "none",
                            scrollSnapAlign: "start",
                            order: index,
                            display: "-webkit-inline-flex"

                          }}
                        >

                          <Card

                            variant="plain"
                            size="sm"
                            sx={{ width: "400px" }}


                          >

                            {/* <Typography level="title-lg" startDecorator={<InfoOutlined />}>
                              {item?.lbl_facility_name}
                            </Typography>
                            <Divider inset="none" /> */}
                            <CardContent
                              sx={{
                                display: 'flex',
                                // gridTemplateColumns: 'repeat(2, minmax(80px, 1fr))',
                                gap: 1.5,
                              }}
                            >
                              <Grid container sx={containerSpacing2CSS}>
                                {columns?.txt_price_amount?.column_visibility && (
                                  <Grid xs={6} sx={{ order: columns?.txt_price_amount?.column_sequence_no }}>
                                    <InputRF name={`item_price_list.${index}.txt_price_amount`} type="number" label={columns?.txt_price_amount?.column_display_name_1} autoComplete="off" rules={{

                                    }}></InputRF>
                                  </Grid>
                                )}

                                {columns?.txt_price_uom?.column_visibility && (
                                  <Grid xs={6} sx={{ order: columns?.txt_price_uom?.column_sequence_no }}>
                                    <SelectRF name={`item_price_list.${index}.ddl_price_uom`} label={columns?.txt_price_uom?.column_display_name_1}>
                                      {/* <Option key={0} value={0?.toString()}>{'-Select-'}</Option> */}
                                      {!isUomLoading && (uomLists.data) ? uomLists?.data.map((data: any) =>
                                        <Option key={data.uom_id} value={data.uom_id}>{data.uom_code}</Option>
                                      ) : null}
                                    </SelectRF>
                                  </Grid>
                                )}

                                {columns?.dt_effective_from?.column_visibility && (
                                  <Grid xs={6} sx={{ order: columns?.dt_effective_from?.column_sequence_no }}>
                                    <DatePickerRF name={`item_price_list.${index}.dt_effective_date_from`} label={columns?.dt_effective_from?.column_display_name_1} formControlSx={{
                                      '& .MuiInput-root': {
                                        width: '100%'
                                      }
                                    }}>

                                    </DatePickerRF>
                                  </Grid>
                                )}

                                {columns?.dt_effective_to?.column_visibility && (
                                  <Grid sm={12} md={6} xs={12} sx={{ order: columns?.dt_effective_to?.column_sequence_no }}>
                                    <DatePickerRF name={`item_price_list.${index}.dt_effective_date_to`} label={columns?.dt_effective_to?.column_display_name_1} formControlSx={{
                                      '& .MuiInput-root': {
                                        width: '100%'
                                      }
                                    }}>

                                    </DatePickerRF>
                                  </Grid>
                                )}

                                {columns?.swt_discount_allowed?.column_visibility && (
                                  <Grid xs={3} sm={3} md={6} sx={{ justifyContent: "start", display: "flex", flexDirection: "column", alignItems: "start", order: columns?.swt_discount_allowed?.column_sequence_no }}>
                                    <Tooltip title={columns?.swt_discount_allowed?.column_tool_tip}>
                                      <Stack direction={"column"} sx={{ display: "flex", justifyContent: "center" }}>
                                        <FormLabelAT>{columns?.swt_discount_allowed?.column_display_name_1}</FormLabelAT>
                                        <SwitchRF size='sm' name={`item_price_list.${index}.swt_is_discount_allowed`} startDecorator={"No"} endDecorator={"Yes"}></SwitchRF>
                                      </Stack>
                                    </Tooltip>
                                  </Grid>
                                )}

                                {columns?.txt_max_discount_allowed?.column_visibility && (
                                  <Grid xs={3} sm={3} md={6} sx={{ order: columns?.txt_max_discount_allowed?.column_sequence_no }}>
                                    <Tooltip title={columns?.txt_max_discount_allowed?.column_tool_tip}>
                                      <InputRF name={`item_price_list.${index}.txt_max_disc_allowed`} label={columns?.txt_max_discount_allowed?.column_display_name_1}></InputRF>
                                    </Tooltip>
                                  </Grid>
                                )}

                                {columns?.swt_overwrite_allowed?.column_visibility && (
                                  // <Grid xs={3} sm={3} md={3} sx={{ justifyContent: "center", display: "flex", flexDirection: "column", alignItems: "center", order: columns?.swt_overwrite_allowed?.column_sequence_no }}>
                                  //   <Tooltip title={columns?.swt_overwrite_allowed?.column_tool_tip}>
                                  //     <Stack direction={"column"} sx={{ display: "flex", justifyContent: "center" }}>
                                  //       <FormLabelAT>{columns?.swt_overwrite_allowed?.column_display_name_1}</FormLabelAT>
                                  //       <SwitchRF size='sm' name="swt_is_overwrite_allowed" startDecorator={"No"} endDecorator={"Yes"}></SwitchRF>
                                  //     </Stack>
                                  //   </Tooltip>

                                  // </Grid>
                                  <Grid
                                    xs={3} sm={3} md={6}
                                    sx={{ order: columns?.swt_overwrite_allowed?.column_sequence_no }}
                                  >
                                    <SelectRF
                                      name={`item_price_list.${index}.ddl_overwrite`}
                                      title={columns?.swt_overwrite_allowed?.column_tool_tip ?? ""}
                                      label={columns?.swt_overwrite_allowed?.column_display_name_1}
                                      placeholder={columns?.swt_overwrite_allowed?.column_place_holder ?? ""}
                                      // rules={fieldValidations("OVERWRITE")}
                                      isRequired={columns?.swt_overwrite_allowed?.column_not_null}
                                    >
                                      {overWriteList?.data?.map((item: QuickCode) => (
                                        <Option key={item.quick_code_set_id} value={item.value}>
                                          {item.value}
                                        </Option>
                                      ))}
                                    </SelectRF>
                                  </Grid>
                                )}


                                {columns?.swt_Status?.column_visibility && (
                                  <Grid xs={3} sm={3} md={6} sx={{
                                    order: columns?.swt_Status?.column_sequence_no,
                                    justifyContent: "flex-end",
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "flex-end"
                                  }}  >
                                    <Tooltip title={""}>
                                      <Stack direction={"column"} sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
                                        <FormLabelAT >{columns?.swt_Status?.column_display_name_1}</FormLabelAT>
                                        <SwitchRF size='sm' name={`item_price_list.${index}.swt_price_status`}
                                          startDecorator={"Inactive"} endDecorator={"Active"}
                                        ></SwitchRF>
                                      </Stack>
                                    </Tooltip>
                                  </Grid>
                                )}





                              </Grid>
                            </CardContent>
                            {/* </Skeleton> */}
                          </Card>



                        </Tab>
                      ))}



                    </TabList>

                  </Tabs>

                  {/* {
                    isTabOverflow && (
                      <IconButton
                        size="sm"
                        sx={{
                          right: "0",
                          ...tabViewNav,
                        }}
                        onClick={() => {
                          if (ref.current) {
                            ref.current.scrollLeft += 350
                          }
                        }}
                      >
                        <ChevronRightIcon fontSize="small"></ChevronRightIcon>
                      </IconButton>
                    )
                  } */}

                </Stack >


              </Box>
            )}


          </FormProvider>
          <DialogActions>


            <Tooltip title={""}>

              <Button size="sm"
                onClick={handleOnSave}
                startDecorator={<SaveIcon></SaveIcon>}
                loading={segmentProperties?.isSavingLoading}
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
export default React.memo(IMS_items_master_form_item_price_list_setup_popup_segment)
IMS_items_master_form_item_price_list_setup_popup_segment.displayName = 'IMS_items_master_form_item_price_list_setup_popup_segment'