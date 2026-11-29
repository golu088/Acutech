import { containerSpacing2CSS, CSSbuttonStyle1, CSSSubTiltle1, CSSTiltle1, CSSTiltle2 } from "@acutech_appearance/customStyle";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import { AV_FadeInOut } from "@acutech_utils/AnimationVariant";
import {
  Box,
  Button,
  Grid, IconButton,
  List,
  ListDivider,
  ListItem, ListItemProps,
  Option,
  Stack,
  Tooltip,
  Typography
} from "@mui/joy";
import { AnimatePresence, motion } from "framer-motion";
import React from "react";
import { FormProvider, useForm } from "react-hook-form";
import SearchIcon from "@mui/icons-material/Search";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import { Components } from "react-virtuoso";
import { useRouter } from "next/navigation";
import { GetMoneyReceiptListEP } from "@acutech_WEP_FORMS/BMS/bms_receiptsWEB/bms_receiptsWEB";
import { useQuery } from "@tanstack/react-query";
import { GetStatusValueEP } from "@acutech_WEP_GLOBAL/SYM/SYM_StatusWEB/SYM_StatusWEB";
import { GetAllUsersEP } from "@acutech_WEP_GLOBAL/SYM/sym_user_login_web_page_activityWEB/sym_user_login_web_page_activityWEB";
import { GetReceiptModesEP } from "@acutech_WEP_GLOBAL/BMS/bms_receipt_modesWEB/bms_receipt_modesWEB";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { AgGridReact } from "ag-grid-react";
import { ColDef, ICellRendererParams, RowClassRules, RowStyle } from "ag-grid-community";
import { GlobalDateFormat, GlobalTimeFormat } from "@acutech_utils/appConstants";
import { format, parseISO } from "date-fns";
import PatientChipAT from "@acutech_lib/PatientChipAT";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import dayjs from "dayjs";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import SwitchRF from "@acutech_lib/SwitchRF";
type MUIComponentsListProps = {
  style?: React.CSSProperties;
  children: React.ReactNode;
};
type MUIComponentsItemProps = {
  children?: React.ReactNode;
} & ListItemProps;
const MUIComponentsList = ({
  ref: listRef,
  style,
  children,
}: MUIComponentsListProps & {
  ref: React.RefObject<HTMLDivElement>;
}) => {
  return (
    <List
      size="sm"
      style={
        {
          padding: 0,
          ...style,
          margin: 0,
          "--ListItemDecorator-size": "56px",
        } as React.CSSProperties
      }
      component="div"
      ref={listRef}
    >
      {children}
    </List>
  );
};

MUIComponentsList.displayName = "MUIComponentsList";
const MUIComponents = {
  List: MUIComponentsList,

  Item: ({ children, ...props }: MUIComponentsItemProps) => {
    return (
      <React.Fragment>
        <ListItem component="div" {...props} style={{ margin: 0 }}>
          {children}
        </ListItem>
        <ListDivider inset={"gutter"} />
      </React.Fragment>
    );
  },
} as Components;

type IonHandleItemClick = {
  receiptId: number;
  toggle?: string;
  onHandleItemClick: (
    billing_header_id: number,
    patient_id: number,
    receipt_type: string
  ) => void;
  getTransTypeList?: [{
    label: string;
    code: string;
  }]
};

interface IinitValues {
  to_date: Date | null;
  from_date: Date | null;
  txt_search_key: string;
  ddl_receipt_mode_id: string | null;
  ddl_receipt_user_id: string | null;
  ddl_status: string;
  dt_to_date: Date | string | null;
  dt_from_date: Date | string | null;
  swt_filter_type?: boolean
}

const now = new Date();

const initValues: IinitValues = {
  to_date: null,
  from_date: null,
  txt_search_key: "",
  ddl_status: "All",
  swt_filter_type: false,
  // dt_from_date: new Date(
  //   new Date().getFullYear(),
  //   new Date().getMonth(),
  //   new Date().getDate() - 15,
  //   0,
  //   1,
  //   0,
  //   0
  // ),

  dt_from_date: new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
    0,  // hours
    1,  // minutes
    0,  // seconds
    0   // milliseconds
  ),

  dt_to_date: new Date(),
  // dt_from_date: null,
  // dt_to_date: null,
  ddl_receipt_mode_id: null,
  ddl_receipt_user_id: null,
};
interface IUser {
  user_id: number;
  user_name_new: string;
  employee_id: number | null;
  user_type: string;
  user_display_name: string;
  avtar: string;
  user_name: string;
}
const linkBillingNumber = (
  props: ICellRendererParams,
  onHandleItemClick: (billing_header_id: number, patient_id: number, receipt_type: string) => void,
  handleOnEdit: (receipt_id: number, pay_for: string) => void
) => {
  const handleClick = (data: { billing_header_id: number, patient_id: number, receipt_type: string, receipt_id: number, pay_for: string }) => {
    onHandleItemClick(data?.billing_header_id, data?.patient_id, data?.receipt_type);
    handleOnEdit(data?.receipt_id, data?.pay_for)
  };
  return (
    <Button
      variant="plain"
      size="sm"

      sx={{ ...CSSbuttonStyle1 }}
      onClick={() => handleClick(props?.data)}
    >
      {props?.data?.receipt_number}
    </Button>
  );
};
const Bms_money_receipts_navigator_segment = React.forwardRef(
  ({ receiptId, onHandleItemClick, toggle, getTransTypeList }: IonHandleItemClick, ref) => {
    const gridRef = React.useRef<AgGridReact<any>>(null);
    const [selectedIndex, setSelectedIndex] = React.useState<number | null>(null);
    const router = useRouter();
    const formMethods = useForm({
      defaultValues: initValues,
    });
    const columnPaddding = { paddingLeft: 4, paddingRight: 4 };
    console.log("receiptIdnavigator", getTransTypeList);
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
    const watchswitch = watch("swt_filter_type")
    const [segmentProperties, setSegmentProperty] = React.useState({
      navFlag: "LOADED",
      navLabel: "Searching..",
      forceKey: +new Date(),
    });

    const {
      data: GetMoneyReceiptList,
      refetch: refetchMoneyReceiptList,
      isFetching: isMoneyReceiptFetching,
      isLoading: listLoding,
      isError: isListError,
    } = useQuery({
      queryKey: ["moneyReceiptKey"],
      refetchOnWindowFocus: false,
      enabled: !!getTransTypeList?.length,
      queryFn: async () => {
        const vValues = getValues();
        const pay_for = getTransTypeList
          ?.map(x => x.code === "corporate" ? "COMP" : x.code)
          .join(",");
        const jFilter = {
          receipt_mode_id: vValues?.ddl_receipt_mode_id,
          receipt_user_id: vValues?.ddl_receipt_user_id,
          pay_for: pay_for
        };
        const jsonFilter = {
          filter_option: vValues?.ddl_status,
          receipt_mode_id: vValues?.ddl_receipt_mode_id,
          receipt_user_id: vValues?.ddl_receipt_user_id,
          pay_for: pay_for
        };
        return await GetMoneyReceiptListEP(
          vValues?.swt_filter_type === false ? format(vValues.dt_from_date as Date, 'yyyy-MM-dd HH:mm:ss') : '',
          vValues?.swt_filter_type === false ? format(vValues.dt_to_date as Date, 'yyyy-MM-dd HH:mm:ss') : '',
          vValues?.txt_search_key,
          vValues?.ddl_status === "All"
            ? JSON.stringify(jFilter)
            : JSON.stringify(jsonFilter),
          true
        );
      },
    });


    // console.log("GetSupplierDetails*", GetMoneyReceiptList?.data);

    const { data: getStatusValue } = useQuery({
      queryKey: ["statusValueKey"],
      refetchOnWindowFocus: false,
      queryFn: async () => {
        return await GetStatusValueEP("BMS_RECEIPT_STATUS");
      },
    });
    const handleOnSearchClick = async () => {
      await refetchMoneyReceiptList();
    };
    const handleOnClearClick = async () => {
      reset(initValues);
      await refetchMoneyReceiptList();
    };
    React.useEffect(() => {
      if (listLoding || isMoneyReceiptFetching) {
        setSegmentProperty((prev) => ({
          ...prev,
          navLabel: "Loading...",
          navFlag: "LOAD",
          forceKey: +new Date(),
        }));
      } else if (isListError === true) {
        setSegmentProperty((prev) => ({
          ...prev,
          navLabel: `Something Went Wrong`,
          navFlag: "ERROR",
          forceKey: +new Date(),
        }));
      } else if (isMoneyReceiptFetching === false) {
        setSegmentProperty((prev) => ({
          ...prev,
          // navLabel: `Count : 0`,
          navLabel: `Count : ${GetMoneyReceiptList.data ? GetMoneyReceiptList.data.length : 0}`,
          navFlag: "LOADED",
          forceKey: +new Date(),
        }));
      }
    }, [listLoding, isMoneyReceiptFetching, GetMoneyReceiptList]);

    React.useImperativeHandle(
      ref,
      () => ({
        getData: async () => {
          return await refetchMoneyReceiptList();
        },
      }),
      [refetchMoneyReceiptList]
    );

    const handleOnEdit = React.useCallback((receipt_id: number, pay_for: string) => {
      if (receipt_id) {
        router.push(
          `/BMS/bms_payment_receipt_cash?receipt_id=${receipt_id}&pay_for=${pay_for === "REG" ? "REG" : pay_for
          }`
        );
      }
    }, []);
    const [adFilter, setAdFilter] = React.useState(false);
    const gValue = getValues();
    const { data: userData } = useQuery({
      queryKey: ["ReciptuserIdKey", gValue.dt_from_date, gValue.dt_to_date],
      refetchOnWindowFocus: false,
      queryFn: async () => {
        const vDataa = {
          flag: "MONEY_RECEIPT",
          from_date: gValue.dt_from_date,
          to_date: gValue.dt_to_date,
        };
        return await GetAllUsersEP(0, true, 1, 5, JSON.stringify(vDataa));
      },
    });
    // console.log("userData", userData);
    const { data: getReceiptMode, refetch: refechReceiptMode } = useQuery({
      queryKey: ["receiptModeKey", gValue.dt_from_date, gValue.dt_to_date],
      queryFn: async () => {
        const sData = {
          from_date: gValue.dt_from_date,
          to_date: gValue.dt_to_date,
        };
        return await GetReceiptModesEP(
          0,
          "",
          "MONEY_RECEIPT",
          true,
          5,
          1,
          JSON.stringify(sData)
        );
      },
    });

    const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
      {
        headerName: "Sl#",
        headerTooltip: "Serial Number",
        // hide: columns?.lbl_sl_no?.column_visibility !== true,
        field: "sl_no",
        minWidth: 35,
        maxWidth: 35,
        flex: 1,
        colId: 'slNoCol',
        sortable: false,
        filter: false,
        headerComponentParams: { style: columnPaddding },
        valueGetter: (params: any) => params.node.rowIndex + 1,
        cellStyle: { textAlign: "center" },
        // headerComponent: CustomHeader,
      },
      {
        headerName: "Receipt Dt",
        headerTooltip: "Receipt Date and Time",
        // hide: columns?.lbl_appointment_date?.column_visibility !== true,
        field: "receipt_date",
        sortable: true,

        minWidth: 100,
        maxWidth: 120,
        flex: 1,
        // headerComponent: CustomHeader,

        cellRenderer: (params: ICellRendererParams) => {
          const dateValue = params?.data?.receipt_date;
          return dateValue ? (
            <>
              <Typography sx={{ ...CSSTiltle1 }}>
                {format(parseISO(dateValue), GlobalDateFormat())}
              </Typography>
              <Typography sx={{ ...CSSSubTiltle1 }}>
                {format(parseISO(dateValue), GlobalTimeFormat())}
              </Typography>
            </>
          ) : (
            ""
          );
        },

        tooltipValueGetter: (params) => {
          const dateValue = params?.data?.receipt_date;
          return dateValue
            ? `${dayjs(dateValue).format("DD-MM-YYYY")} ${dayjs(dateValue).format("HH:mm:ss")}`
            : "";
        },

        // valueGetter: (params) => {
        //   try {
        //     const data = params?.data;
        //     const appDate =
        //       data?.receipt_date && data?.receipt_date !== ""
        //         ? format(parseISO(data?.receipt_date), GlobalDateTimeFormat())
        //         : "";
        //     return appDate ?? "";
        //   } catch (error) {
        //     return "";
        //   }
        // },
        // tooltipValueGetter: (params) => {
        //   try {
        //     const data = params?.data;
        //     const appDate =
        //       data?.receipt_date && data?.receipt_date !== ""
        //         ? format(parseISO(data?.receipt_date), GlobalDateTimeFormat())
        //         : "";
        //     return appDate ?? "";
        //   } catch (error) {
        //     return "";
        //   }
        // },
      },
      {
        headerName: "Receipt No.",
        headerTooltip: "Receipt Number",
        // hide: columns?.lbl_sl_no?.column_visibility !== true,
        field: "receipt_number",
        minWidth: 100,
        maxWidth: 150,
        flex: 1,
        sortable: true,
        headerComponentParams: { style: columnPaddding },
        cellStyle: { textAlign: "center" },
        cellRenderer: (params: ICellRendererParams) => {
          return (
            <Typography sx={{ ...CSSTiltle2, alignItems: "start", textAlign: "start" }}>
              <>
                {linkBillingNumber(params, onHandleItemClick, handleOnEdit)}
              </>
            </Typography>

          )
        }
        // cellRenderer: (params: ICellRendererParams) =>
        //   linkBillingNumber(params, onHandleItemClick, handleOnEdit),
        // headerComponent: CustomHeader,
      },
      {
        headerName: "Reg/Adm#",
        headerTooltip: "Receipt Number",
        // hide: columns?.lbl_sl_no?.column_visibility !== true,
        field: "admn_no",
        minWidth: 90,
        maxWidth: 110,
        sortable: true,
        flex: 1,
        headerComponentParams: { style: columnPaddding },
        cellStyle: { textAlign: "center" },
        // headerComponent: CustomHeader,
        cellRenderer: (params: ICellRendererParams) => {
          const dateValue = params?.data?.pay_for;
          return dateValue ? (
            <>
              <Typography sx={{ ...CSSTiltle1, alignItems: "start", textAlign: "start" }}>
                {params?.data?.admn_no ? params?.data?.admn_no : params?.data?.txt_reg_no}
              </Typography>

            </>
          ) : (
            ""
          );
        },
      },
      {
        headerName: "Patient/Sponsor Details",
        headerTooltip: "Patient/Sponsor Details",
        sortable: true,
        // hide: columns?.lbl_patient_details?.column_visibility !== true,

        cellRenderer: (params: ICellRendererParams) => {
          if (!params?.data) return null; // safely handle undefined

          const payFor = params.data.pay_for;

          if (payFor === "COMP") {
            // Show Typography details for COMP
            return (
              // <>
              //   <Typography sx={{ ...CSSTiltle1, alignItems: "center" }}>
              //     {params.data.customer_name ?? ""} | {params.data.customer_type_code ?? ""}
              //   </Typography>
              //   <Typography sx={{ ...CSSSubTiltle1, alignItems: "center" }}>
              //     {params.data.customer_location_name ?? ""}
              //   </Typography>
              // </>
              <Tooltip arrow title={params?.data?.customer_type_code}>
                <Stack
                  display="flex"
                  paddingBlockEnd="2px"
                  justifyContent="space-evenly"
                  alignItems="flex-start"
                  spacing={0.5}
                >
                  <Typography
                    sx={{
                      fontSize: { xs: "0.715rem", sm: "0.715rem" },
                      fontWeight: "bold",
                      color: "#C2185B",
                    }}
                    lineHeight={1}
                  >
                    {params?.data?.customer_name}
                  </Typography>

                  <Box lineHeight={0.5} display="flex" alignItems="center" gap={0.5}>
                    <Typography
                      lineHeight={0.5}
                      level="title-md"
                      sx={{ fontSize: { xs: "0.685rem", sm: "0.685rem" } }}
                    >
                      Customer # :
                    </Typography>

                    <Typography lineHeight={0.5}
                      level="title-md"
                      sx={{ fontSize: { xs: "0.585rem", sm: "0.585rem" } }}>
                      {params?.data?.customer_number}
                    </Typography>

                    <Typography lineHeight={0.5}
                      level="title-md"
                      sx={{ fontSize: { xs: "0.585rem", sm: "0.585rem" } }}>
                      |
                    </Typography>

                    <Typography lineHeight={0.5}
                      level="title-md"
                      sx={{ fontSize: { xs: "0.585rem", sm: "0.585rem" } }}>
                      {params?.data?.customer_location_name}
                    </Typography>
                  </Box>
                </Stack>
              </Tooltip>

            );
          } else {
            return (
              // <Box>
              <PatientChipAT
                patient_id={params.data.patient_id ?? null}
                patient={params.data.patient_visitor_details ?? null}
              />
              // </Box>
            );
          }
        },

        valueGetter: (params) => {
          if (!params?.data) return "";
          return params.data.patient_name ?? "";
        },
        filter: false,
        minWidth: 180,
        maxWidth: 240,
        flex: 1,
      },
      {
        headerName: "Reference#",
        headerTooltip: "Reference Number",
        // hide: columns?.lbl_sl_no?.column_visibility !== true,
        field: "billing_number",
        sortable: true,
        minWidth: 120,
        maxWidth: 140,
        flex: 1,
        headerComponentParams: { style: columnPaddding },
        cellStyle: { textAlign: "start" },
        cellRenderer: (params: ICellRendererParams) => {

          return (
            <>
              <Typography sx={{ ...CSSTiltle1, alignItems: "start", textAlign: "start" }}>
                {params?.data?.billing_number}
              </Typography>

            </>
          )
        },
        // headerComponent: CustomHeader,
      },
      {
        headerName: "Receipt Amount",
        headerTooltip: "Receipt Amount",
        // hide: columns?.lbl_sl_no?.column_visibility !== true,
        field: "receipt_amount",
        minWidth: 90,
        sortable: true,
        maxWidth: 110,
        flex: 1,
        headerComponentParams: { style: columnPaddding },
        cellStyle: { textAlign: "right" },
        valueFormatter: (params) => `${params.value?.toFixed(2) ?? 0}`,
        // headerComponent: CustomHeader,
        cellRenderer: (params: ICellRendererParams) => {

          return (
            <>
              <Typography sx={{ ...CSSTiltle1, textAlign: "right" }}>
                {params?.data?.receipt_amount}
              </Typography>

            </>
          )
        },
      },
      {
        headerName: "Mode",
        headerTooltip: "Mode",
        // hide: columns?.lbl_sl_no?.column_visibility !== true,
        field: "receipt_mode",
        minWidth: 80,
        sortable: true,
        maxWidth: 100,
        flex: 1,
        headerComponentParams: { style: columnPaddding },
        cellStyle: { textAlign: "start" },
        cellRenderer: (params: ICellRendererParams) => {

          return (
            <>
              <Typography sx={{ ...CSSTiltle1, alignItems: "start", textAlign: "start" }}>
                {params?.data?.receipt_mode}
              </Typography>

            </>
          )
        },
        // headerComponent: CustomHeader,
      },
      {
        headerName: "User",
        headerTooltip: "User",
        // hide: columns?.lbl_sl_no?.column_visibility !== true,
        field: "receiver_name",
        minWidth: 120,
        maxWidth: 160,
        sortable: true,
        flex: 1,
        headerComponentParams: { style: columnPaddding },
        cellStyle: { textAlign: "start" },
        cellRenderer: (params: ICellRendererParams) => {

          return (
            <>
              <Typography sx={{ ...CSSTiltle1, alignItems: "start", textAlign: "start" }}>
                {params?.data?.receiver_name}
              </Typography>

            </>
          )
        },
        tooltipValueGetter: (params) => {
          const dateValue = params?.data?.receiver_name;
          return dateValue
            ? dateValue
            : "";
        },
        // headerComponent: CustomHeader,
      },

    ]);
    React.useEffect(() => {
      if (receiptId > 0) {
        setSelectedIndex(receiptId)
      } else {
        setSelectedIndex(null)
      }
    }, [receiptId])

    React.useEffect(() => {
      debugger;
      if (gridRef.current && gridRef.current.api) {
        const api = gridRef.current.api;

        // Clear previous selection
        api.deselectAll();

        // If props-based receiptId > 0, select that row
        if (selectedIndex && selectedIndex > 0) {
          // console.log("API99", api)
          api.forEachNode((node) => {
            // console.log("API99", node.data.receipt_id, node.data.receipt_id === selectedIndex)
            if (node.data.receipt_id === selectedIndex) {
              node.setSelected(true);
            }
          });
        }
      }
    }, [gridRef, selectedIndex, GetMoneyReceiptList?.data])
    const getRowStyle = (params: any): RowStyle | undefined => {
      const isCancel =
        params.data?.status === "Cancelled";
      const isSelected = params.node?.isSelected();

      if (isCancel && isSelected) {
        return {
          backgroundColor: "#CC4444",
          cursor: "not-allowed",
          color: "#fff !important",

        };
      }
      if (isCancel) {
        return {
          backgroundColor: "#CC4444",
          cursor: "not-allowed",
        };
      }
      return undefined;
    };
    const rowClassRules: RowClassRules = {
      "row-cancelled": (params: any) =>
        params.data?.status === "Cancelled",

      "row-selected-normal": (params: any) =>
        params.node.isSelected() &&
        params.data?.status !== "Cancelled",
    };
    return (
      <FormProvider {...formMethods}>
        <LayoutSet1 title={"Navigators"}
          // containerSx={{ pl: "unset", pr: "unset" }}
          toolbar={
            <AnimatePresence mode="wait">
              <Typography
                component={motion.p}
                initial="enter"
                animate="center"
                exit="exit"
                level="title-sm"
                key={segmentProperties.forceKey}
                variants={AV_FadeInOut}
                color={
                  segmentProperties.navFlag === "ERROR" ? "danger" : "neutral"
                }
              >
                {segmentProperties.navLabel}{" "}
              </Typography>
            </AnimatePresence>
          }
        >
          <Grid container sx={containerSpacing2CSS}>
            <Grid sm={1.6}>
              <SwitchRF
                sx={{
                  marginTop: 1.5,
                  transform: "scale(0.95)",
                }}


                name="swt_filter_type"
                startDecorator={"Between"}
                endDecorator={"All"}
                size="sm"
              // sx={{
              //   alignSelf: "center",
              // }}
              ></SwitchRF>
            </Grid>
            {watchswitch === false && (
              <>
                <Grid sm={2.1}>
                  <DateTimePickerRF name="dt_from_date" label={"From"}
                    format={"dd/MM/yyyy HH:mm"}
                    ampm={false}
                  ></DateTimePickerRF>
                </Grid>
                <Grid sm={2.1}>
                  <DateTimePickerRF name="dt_to_date" label={"To"}
                    format={"dd/MM/yyyy HH:mm"}
                    ampm={false}
                  ></DateTimePickerRF>
                </Grid></>)}
            <Grid sm={!watchswitch ? 1.5 : 2.5}>
              <SelectRF name={"ddl_receipt_mode_id"} label={"Pay Mode"}>
                <Option value={null}>--Select All--</Option>
                {getReceiptMode?.data?.map(
                  (
                    x: {
                      display_name: string;
                      receipt_mode_code: string;
                      receipt_mode_id: number;
                    },
                    index: number
                  ) => (
                    <Option key={x?.receipt_mode_id} value={x?.receipt_mode_id}>
                      {x?.display_name}
                    </Option>
                  )
                )}
              </SelectRF>
            </Grid>
            <Grid sm={!watchswitch ? 1.5 : 2.5}>
              <SelectRF name={"ddl_receipt_user_id"} label={"User"}>
                <Option value={null}>--Select All--</Option>
                {userData?.data?.map((x: IUser, index: number) => (
                  <Option key={x?.user_id} value={x?.user_id}>
                    {x?.user_display_name}
                  </Option>
                ))}
              </SelectRF>
            </Grid>

            <Grid sm={!watchswitch ? 2.1 : 3.5}>
              <InputRF
                name="txt_search_key"
                label="Search Key"
                endDecorator={
                  <SelectRF name="ddl_status">
                    <Option value="All">All</Option>
                    {getStatusValue?.data?.map(
                      (x: { code: string; value: string }, index: number) => (
                        <Option key={x?.code} value={x?.code}>
                          {x?.value}
                        </Option>
                      )
                    )}
                  </SelectRF>
                }
              ></InputRF>
            </Grid>
            <Grid sm={!watchswitch ? 1 : 1}>
              <Stack
                sx={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  columnGap: 0.5,
                  marginTop: 1
                }}
              >
                {/* <Button
                           onClick={handleOnSearchClick}
                           loading={isPaymentReturnFetching}
                           variant="soft"
                           color="warning"
                           sx={{ flexGrow: 1 }}
                           startDecorator={<SearchIcon></SearchIcon>}
                         >
                           Search
                         </Button> */}
                <IconButton
                  onClick={handleOnSearchClick}
                  loading={isMoneyReceiptFetching}
                  variant="soft"
                  color="warning"

                >
                  <SearchIcon></SearchIcon>
                </IconButton>
                <IconButton
                  variant="soft"
                  color="danger"
                  onClick={handleOnClearClick}
                >
                  <ClearAllIcon></ClearAllIcon>
                </IconButton>
              </Stack>
            </Grid>
            <Grid xs={12} >
              <Box
                className="ag-theme-balham"
                height={toggle !== "corporate" ? "calc(59.5vh - 90px )" : "calc(100vh - 90px )"}
                sx={{
                  "& .ag-row.row-cancelled": {
                    backgroundColor: "#CC4444 !important",
                  },

                  "& .ag-row.row-cancelled .ag-cell, & .ag-row.row-cancelled .ag-cell *": {
                    color: "#fff !important",
                    backgroundColor: "#CC4444 !important",
                  },

                  "& .ag-row.row-cancelled.ag-row-selected .ag-cell, & .ag-row.row-cancelled.ag-row-selected .ag-cell *": {
                    color: "#fff !important",
                    backgroundColor: "#CC4444 !important",
                  },

                  "& .ag-row.row-cancelled:hover .ag-cell, & .ag-row.row-cancelled:hover .ag-cell *": {
                    color: "#fff !important",
                    backgroundColor: "#CC4444 !important",
                  },
                }}
              >
                <AgGridReact<any>
                  // rowData={[]}
                  rowData={GetMoneyReceiptList?.data ?? []}
                  columnDefs={columnDefs}
                  ref={gridRef}
                  rowSelection="single"
                  gridOptions={{
                    theme: agGridThemeAT,
                    rowClassRules: rowClassRules,

                  }}
                  loading={listLoding || isMoneyReceiptFetching}


                  // onGridReady={(params) => {
                  //   params.api.deselectAll();
                  // }}
                  getRowId={(params) => params.data.receipt_id}
                  onRowClicked={(event) => {
                    setSelectedIndex(event.data.receipt_id);
                    event.api.refreshCells({ force: true });
                    // console.log("Clicked ReceiptId:", event.data.receipt_id);
                  }}
                  getRowStyle={getRowStyle}
                  onSortChanged={(e) => e.api.refreshCells({ columns: ['slNoCol'], force: true })}
                  onFilterChanged={(e) => e.api.refreshCells({ columns: ['slNoCol'], force: true })}
                ></AgGridReact>
              </Box>
            </Grid>
          </Grid>
        </LayoutSet1>

      </FormProvider>
    );
  }
);
export default React.memo(Bms_money_receipts_navigator_segment);
Bms_money_receipts_navigator_segment.displayName =
  "Bms_money_receipts_navigator_segment";
