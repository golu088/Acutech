"use client";
import {
  Grid,
  Stack,
  Option,
  Button,
  Box,
  Typography,
  Avatar,
  IconButton,
  Modal,
  ModalDialog,
  DialogTitle,
  Divider,
  Chip,
  useTheme,
  Tooltip,
  Link,
  Checkbox,
} from "@mui/joy";
import * as React from "react";
import { format, isValid } from "date-fns";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import SelectRF from "@acutech_lib/SelectRF";
import { AgGridReact } from "ag-grid-react";
import CloseIcon from "@mui/icons-material/Close";
import SaveAltIcon from "@mui/icons-material/SaveAlt";
import {
  ColDef,
  GetRowIdParams,
  ICellRendererParams,
  ITooltipParams,
  ValueGetterParams,
} from "ag-grid-community";
import InputAG, {
  enumAGFieldTypes,
} from "@acutech_lib/CustomAgGridElements/InputAG";
import TextAreaCellRender from "@acutech_lib/CustomAgGridElements/TextAreaCellRender";
import {
  IClickFacility,
  Idata,
  IFacilities,
  IIPSetupformData,
  IPDataData,
  IPEntry,
  IPLGridSetup,
  IPopData,
  IpopupReData,
  IPriceform,
  IPriceListSetupFilterTabsDetails,
  ISegIds,
  ISetupEntryTabsDetails,
  ISetupPriceTabsDetails,
  ISetupPriceTempleteTabsDetails,
} from "./Ibms_item_price_list_entry_form";
import { FormProvider, useForm } from "react-hook-form";
import InputRF from "@acutech_lib/InputRF";
import { useMediaQuery } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import EditIcon from "@mui/icons-material/Edit";
import Bms_price_set_up_segment from "./bms_price_set_up_segment";
import { toast } from "react-toastify";
import ToggleButtonGroupRF from "@acutech_lib/ToggleButtonGroupRF";
import { GetDepartmentGroupsEP } from "@acutech_WEP_GLOBAL/SYM/sym_department_groupsWEB/sym_department_groupsWEB";
import { useQuery } from "@tanstack/react-query";
import { GetDepartmentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/sym_departmentsWEB";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import {
  GetItemPriceListFacilityWiseEP,
  GetItemPriceListWithFacilityEP,
  InsertUpdatePriceListEP,
} from "@acutech_WEP_MASTER/BMS/bms_price_listsWEB/bms_price_listsWEB";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { GetFacilitiesEP } from "@acutech_WEP_GLOBAL/HCS/hcs_facilityWEB/hcs_facilitiesWEB";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { v4 as uuidv4 } from "uuid";
import { GetUomEP } from "@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/SYM_UomWEB";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { useAgGridAutoHeight } from "@acutech_hooks/useAgGridAutoHeight";
import UpdateButtonContainer, {
  buttonCodes,
} from "@acutech_CONTAINTER/UpdateButtonContainer";
import { checkTransformCode } from "@acutech_utils/appConstants";
interface Iprops {
  tab_item_price_list_filter_details: IPriceListSetupFilterTabsDetails;
  tab_setup_price_details_templete?: ISetupPriceTempleteTabsDetails;
  tab_item_setup_price?: ISetupPriceTabsDetails;
  price_list_id: number;
  pricelistIds: ISegIds;
  isFormmLoading: boolean;
  tab_setup_entry_form_details?: ISetupEntryTabsDetails;
  handleRefetch: () => Promise<void>;
  priceformRef: React.RefObject<IPriceform | null>;
  updatePriceListId: number;
}

interface IFacilityCodeName1 {
  [key: string]: number | null;
  Default: number | null;
  // OPD: number | null;
}
const getDefaultFacilityData = ({
  facilityId,
  facilityCode,
  price,
  item_price_list_id,
}: {
  facilityId: number | null;
  facilityCode: string;
  price: number;
  item_price_list_id: number;
}) => {
  return {
    reference_id: uuidv4(),
    item_price_list_id: item_price_list_id,
    facility_id: facilityId,
    facility_code: facilityCode,
    txt_price: price,
    ddl_uom: 47,
    swt_discount_allowed: false,
    txt_discount_percentage: 0,
    ddl_overwrite: "NO",
    dt_start_date: format(new Date(), "yyyy-MM-dd HH:mm:ss"),
    dt_end_date: null,
    swt_status: true,
  };
};
const UomDetailsRenderer = (name: ICellRendererParams) => (
  <Box
    sx={{
      display: "flex",
      justifyContent: "start",
      marginTop: "2px",
      marginBottom: "2px",
    }}
    px={1}
  >
    <Grid
      container
      pl={0.5}
      spacing={0.5}
      alignItems="flex-start"
      // rowGap={"10px"}
    >
      <Grid xs={12}>
        {(name?.data?.uom_code ? true : false) && (
          <Tooltip arrow title={"UOM Code"}>
            <Box lineHeight={0.5}>
              <Typography
                color="danger"
                sx={{
                  fontSize: { xs: "0.715rem", sm: "0.715rem" },
                  fontWeight: "bold",
                }}
                lineHeight={1}
              >
                {name?.data?.uom_code ?? ""}
              </Typography>
            </Box>
          </Tooltip>
        )}
      </Grid>
      <Grid xs={12}>
        {(name?.data?.uom_group_name ? true : false) && (
          <Tooltip arrow title={"UOM Group name"}>
            <Typography
              color="neutral"
              lineHeight={0.5}
              level="title-md"
              sx={{ fontSize: { xs: "0.685rem", sm: "0.685rem" } }}
            >
              {name?.data?.uom_group_name ?? ""}
            </Typography>
          </Tooltip>
        )}
      </Grid>
    </Grid>
    {/* <Stack display="flex" pl={0.5} alignItems="flex-start" spacing={0.5}>
      <Typography
        color="danger"
        sx={{
          fontSize: { xs: "0.715rem", sm: "0.715rem" },
          fontWeight: "bold",
        }}
        lineHeight={1.5}
      >
        {name?.data?.uom_group_name}
      </Typography>

      <Box lineHeight={0.5}>
        <Typography
          color="neutral"
          lineHeight={0.5}
          level="title-md"
          sx={{ fontSize: { xs: "0.685rem", sm: "0.685rem" } }}
        >
          {name?.data?.uom_code}
        </Typography>
      </Box>
    </Stack> */}
  </Box>
);

const itemDetailsRenderer = (name: ICellRendererParams) => (
  <Tooltip
    variant="outlined"
    arrow
    title={
      <Box
        sx={{
          display: "flex",
          justifyContent: "start",
          marginTop: "2px",
          marginBottom: "2px",
          width: "20vw",
        }}
        // px={1}
      >
        <Avatar
          aria-label="Username"
          sx={{
            background: "#556cd6 ",
            width: 28,
            height: 28,
            mt: "2px",
            fontSize: "1.5rem",
            color: "white",
            ml: "2px",
          }}
        >
          {name?.data?.item_name
            ? name?.data?.item_name.replace(/[^A-Za-z0-9]/g, "").charAt(0)
            : ""}
        </Avatar>
        <Grid container pl={0.5} spacing={0.5} alignItems="flex-start">
          {(name?.data?.item_name ? true : false) && (
            <Grid xs={8}>
              <Typography
                color="danger"
                sx={{
                  fontSize: { xs: "0.715rem", sm: "0.715rem" },
                  fontWeight: "bold",
                }}
                lineHeight={1}
              >
                {name?.data?.item_name ?? ""}
              </Typography>
            </Grid>
          )}
          {(name?.data?.department_name ? true : false) && (
            <Grid xs={4}>
              <Typography
                variant="soft"
                color="success"
                sx={{
                  fontSize: { xs: "0.715rem", sm: "0.715rem" },
                  fontWeight: "bold",
                }}
                lineHeight={1}
              >
                Active
              </Typography>
            </Grid>
          )}
          {(name?.data?.item_code ? true : false) && (
            <Grid xs={12}>
              <Box lineHeight={0.5}>
                <Typography
                  color="neutral"
                  lineHeight={0.5}
                  level="title-md"
                  sx={{ fontSize: { xs: "0.685rem", sm: "0.685rem" } }}
                >
                  {name?.data?.item_code ?? ""}
                </Typography>
              </Box>
            </Grid>
          )}

          {(name?.data?.department_name ? true : false) && (
            <Grid xs={6}>
              <Box lineHeight={1}>
                <Typography
                  color="neutral"
                  lineHeight={1}
                  level="title-md"
                  sx={{ fontSize: { xs: "0.685rem", sm: "0.685rem" } }}
                >
                  {name?.data?.department_name ?? ""}
                </Typography>
              </Box>
            </Grid>
          )}
          {/* {(name?.data?.department_name ? true : false) && (
      <Grid xs={6}>
          <Box lineHeight={1}>
            <Typography
              color="neutral"
              lineHeight={1}
              level="title-md"
              sx={{ fontSize: { xs: "0.685rem", sm: "0.685rem" } }}
            >
            {name?.data?.department_name}
            </Typography>
          </Box>
      </Grid>
        )} */}
          {/* <Grid xs={12}>
            <Box lineHeight={0.5}>
              <Typography
                color="neutral"
                lineHeight={0.5}
                level="title-md"
                sx={{ fontSize: { xs: "0.685rem", sm: "0.685rem" } }}
              >
                <Link level="body-xs">View More</Link>
              </Typography>
            </Box>
          </Grid> */}
        </Grid>
        {/* </Stack> */}
      </Box>
    }
  >
    <Box
      sx={{
        display: "flex",
        justifyContent: "start",
        marginTop: "2px",
        marginBottom: "2px",
      }}
    >
      <Grid container spacing={0.5} alignItems="flex-start">
        <Grid xs={12}>
          {(name?.data?.item_name ? true : false) && (
            <Typography
              color="danger"
              sx={{
                fontSize: { xs: "0.715rem", sm: "0.715rem" },
                fontWeight: "bold",
              }}
              lineHeight={1}
            >
              {name?.data?.item_name ?? ""}
            </Typography>
          )}
        </Grid>
        {/* <Grid xs={12}>
          {(name?.data?.item_code ? true : false) && (
            <Box lineHeight={0.5}>
              <Typography
                color="neutral"
                lineHeight={0.5}
                level="title-md"
                sx={{ fontSize: { xs: "0.685rem", sm: "0.685rem" } }}
              >
                {name?.data?.item_code ?? ""}
              </Typography>
            </Box>
          )}
        </Grid> */}
        <Grid xs={12}>
          {(name?.data?.department_name ? true : false) && (
            <Box lineHeight={0.5}>
              <Typography
                color="neutral"
                lineHeight={0.5}
                level="title-md"
                sx={{ fontSize: { xs: "0.685rem", sm: "0.685rem" } }}
              >
                {name?.data?.department_name ?? ""}
              </Typography>
            </Box>
          )}
        </Grid>
      </Grid>
      {/* </Stack> */}
    </Box>
  </Tooltip>
);
const initValues: IIPSetupformData = {
  ddl_department: [],
  ddl_sort_by: "",
  ddl_department_group: [],
  txt_search_key: "",
  tgl_btn_view: "NOT DEFINED",
};

const Bms_item_price_list_setup = ({
  ref,
  ...props
}: Iprops & {
  ref: React.RefObject<unknown>;
}) => {
  const [validProperties, setValidProperties] = React.useState({
    isAction: "",
    isValid: true,
  });
  const [updateProperties, setupdateProperties] = React.useState({
    isDisable: false,
    isCancel: false,
    isEditing: false,
  });
  const [sectionProperties, setSectionProperties] = React.useState({
    isNewLoading: false,
    issaving: false,
    isNewLoading1: false,
    isSavingLoading1: false,
    isSavingLoading2: false,
    isNewLoading2: false,
    sectionKey: uuidv4(),
    isNavigator: false,
    isNavigator1: false,
    iscopy: false,
  });
  const UpdateButtonRef = React.useRef(null);
  const theme = useTheme();
  const sm = useMediaQuery(theme.breakpoints.up("md"));
  const tab_item_price_list_filter_details =
    props?.tab_item_price_list_filter_details;
  const columns = props?.tab_item_price_list_filter_details?.columns;
  const [isModelOpen, setModelOpen] = React.useState<boolean>(false);
  const formMethods = useForm<IIPSetupformData>({
    defaultValues: initValues,
  });

  const { handleSubmit, getValues, reset, watch, setValue } = formMethods;
  const SortByOptions = [
    { value: "item_name ASC", label: "ITEM NAME [A-Z]" },
    { value: "item_name DESC", label: "ITEM NAME [Z-A]" },
  ];
  const gridRef = React.useRef<AgGridReact>(null);
  const containerRef = React.useRef<HTMLDivElement>(null);

  const { updateAgGridContainerHeight } = useAgGridAutoHeight({
    containerRef,
    gridRef,
    minHeight: 100,
    maxHeight: 385,
  });
  React.useEffect(() => {
    if (Number(props?.price_list_id) > 0) {
      setValue("tgl_btn_view", "DEFINED");
    } else {
      setValue("tgl_btn_view", "NOT DEFINED");
    }
  }, [Number(props?.price_list_id)]);

  const { data: DepartmentGroup } = useQuery({
    queryKey: ["DepartmentGroupKey"],
    queryFn: async () => {
      return await GetDepartmentGroupsEP(0, true, 5, 1);
    },
  });
  const departmentgroupWatch = watch("ddl_department_group");
  const departmentgroupIDS = departmentgroupWatch
    ? Number([departmentgroupWatch])
    : 0;
  const { data: Departments } = useQuery({
    queryKey: ["DepartmentsKey", departmentgroupIDS],
    queryFn: async () => {
      return await GetDepartmentsEP(
        0,
        1,
        true,
        5,
        1,
        "",
        departmentgroupWatch.toString(),
      );
    },
  });
  const [originalItemFacilityData, setOriginalItemFacilityData] =
    React.useState<IPLGridSetup[]>([]);
  const {
    data: Facility,
    refetch: refetchItemPriceListtWithFacility,
    isFetching: isitemPriceListFetching,
    isLoading: isitemPriceListLoading,
    isRefetching: isRefechingData,
  } = useQuery({
    queryKey: ["FacilityKey"],

    queryFn: async () => {
      const vValues = getValues();
      const rews = await GetItemPriceListWithFacilityEP(
        vValues.tgl_btn_view,
        Number(props?.price_list_id),
        vValues.ddl_department_group.toString(),
        vValues.ddl_department.toString(),
        vValues.ddl_sort_by ?? "",
        vValues.txt_search_key,
        true,
        0,
        null,
        0,
        1,
        5,
        0,
        null,
      );
      setOriginalItemFacilityData(rews?.data);
      return rews;
    },
  });
  const handleOnSearchClick = () => {
    refetchItemPriceListtWithFacility();
  };
  const onClearAllClick = () => {
    if (props.price_list_id === 0) {
      reset(initValues);
    } else {
      reset({
        ddl_department: [],
        ddl_sort_by: "",
        ddl_department_group: [],
        txt_search_key: "",
        tgl_btn_view: "DEFINED",
      });
    }
    refetchItemPriceListtWithFacility();
  };
  const [popupApi, setPopupApi] = React.useState([
    {
      item_id: 0,
      facility_id: 0,
      facility_code: "",
      price_list_id: 0,
    },
  ]);
  const [checkData, setCheckData] = React.useState<IClickFacility>();
  const onDefaultEndDecoratorClick = (param: IClickFacility) => {
    setCheckData(param);
    popupApi.splice(0, popupApi.length);
    popupApi.push({
      item_id: Number(param?.data?.item_id),
      facility_id: Number(param?.param?.facility_id),
      facility_code: param?.param?.facility_code,
      price_list_id: Number(props?.price_list_id),
    });
    setPopupApi(popupApi);
    handleMode();
    gridRef?.current!.api.stopEditing(true);
  };

  const popupRef = React.useRef<IPopData>(null);

  const {
    data: popupFacilityData,
    isError: popFacilityError,
    isLoading: isPopuploading,
    refetch: refetchpopupFacilityData,
    isRefetching: popupFacilityDataRefeching,
  } = useQuery({
    queryKey: ["popupFacilityKey"],
    queryFn: async () => {
      return await GetItemPriceListFacilityWiseEP(
        "PRICE_LIST_MASTER",
        popupApi[0]?.item_id,
        Number(props?.price_list_id),
        popupApi[0]?.facility_id,
        true,
        0,
        null,
        0,
        1,
        5,
        0,
        null,
      );
    },
  });

  const handleMode = () => {
    setModelOpen(true);
    refetchpopupFacilityData();
  };

  let rows = [...new Array(Facility?.data?.length)].map(
    (item: IPLGridSetup, index: number) => {
      const igridData: IPLGridSetup = Facility?.data && Facility?.data[index];
      if (igridData) {
        const GData = {
          reference_id: uuidv4(),
          series_no: igridData?.series_no ?? 0,
          item_id: igridData?.item_id ?? "",
          item_display_name: igridData?.item_display_name ?? "",
          item_code: igridData?.item_code ?? "",
          item_name: igridData?.item_name ?? "",
          uom_code: igridData?.uom_code ?? "",
          uom_display_name: igridData?.uom_display_name ?? "",
          Default: igridData?.Default ?? "",
          ICU: igridData?.ICU ?? "",
          NICU: igridData?.NICU ?? "",
          AC_DELUXE_ROOM: igridData?.AC_DELUXE_ROOM ?? "",
          CASUALTY: igridData?.CASUALTY ?? "",
          DELUXE_PRIVATE_CABIN: igridData?.DELUXE_PRIVATE_CABIN ?? "",
          ECONOMY_BED: igridData?.ECONOMY_BED ?? "",
          Emergency: igridData?.Emergency ?? "",
          GENERAL_BED: igridData?.GENERAL_BED ?? "",
          HDU: igridData?.HDU ?? "",
          PRIVATE_CABIN: igridData?.PRIVATE_CABIN ?? "",
          SEMI_PRIVATE: igridData?.SEMI_PRIVATE ?? "",
          TWIN_SHARING_NON_AC: igridData?.TWIN_SHARING_NON_AC ?? "",
          VR_Bed: igridData?.VR_Bed ?? "",
          OPD: igridData?.OPD ?? "",
          primary_uom_id: igridData?.primary_uom_id ?? "",
          department_display_name: igridData?.department_display_name ?? "",
          department_name: igridData?.department_name ?? "",
          uom_group_name: igridData?.uom_group_name ?? "",
        };
        return GData;
      }
      const defaultData: IPLGridSetup = {
        reference_id: uuidv4(),
        series_no: 0,
        item_id: "",
        item_display_name: "",
        item_code: "",
        item_name: "",
        uom_code: "",
        uom_display_name: "",
        Default: "",
        ICU: "",
        NICU: "",
        AC_DELUXE_ROOM: "",
        CASUALTY: "",
        DELUXE_PRIVATE_CABIN: "",
        ECONOMY_BED: "",
        Emergency: "",
        GENERAL_BED: "",
        HDU: "",
        PRIVATE_CABIN: "",
        SEMI_PRIVATE: "",
        TWIN_SHARING_NON_AC: "",
        VR_Bed: "",
        OPD: "",
        primary_uom_id: "",
        department_display_name: "",
        department_name: "",
        uom_group_name: "",
      };
      return defaultData;
    },
  );

  const [dataRows, setDataRows] = React.useState<IPLGridSetup[]>([...rows]);
  console.log("popupApi", sm);

  const UomDetailsRendererMemo = React.useCallback(
    (props: ICellRendererParams) => UomDetailsRenderer(props),
    [],
  );
  const itemDetailsRendererMemo = React.useCallback(
    (props: ICellRendererParams) => itemDetailsRenderer(props),
    [],
  );
  const {
    data: HeaderFacilityData,
    refetch: refetchFacilityHeader,
    isFetching: isFacilityHeaderFetching,
    isLoading: isFacilityHeaderLoading,
  } = useQuery({
    queryKey: ["FacilityHeaderKey"],
    queryFn: async () => {
      return await GetFacilitiesEP(true);
    },
  });
  const vFacilityList = React.useMemo(() => {
    let facilityMap: IFacilityCodeName1 = {} as IFacilityCodeName1;
    if (HeaderFacilityData?.data) {
      for (const facility of HeaderFacilityData?.data) {
        facilityMap[facility.facility_code] = facility.facility_id;
      }
    }
    facilityMap.Default = 0;
    console.log("facilityMap", facilityMap);

    return facilityMap;
  }, [HeaderFacilityData?.data]);

  const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
    {
      headerName: `${columns?.lbl_series_no?.column_display_name_1}`,
      field: "tbl_series_no",
      minWidth: 80,
      maxWidth: 100,
      editable: false,
      valueGetter: "node.rowIndex + 1",
      hide: !columns?.lbl_series_no?.column_visibility,
      pinned: "left",
      cellStyle: { marginLeft: 0, paddingBlock: "auto" },
      checkboxSelection: true,
      colId: `${columns?.lbl_series_no?.column_sequence_no}`,
    },
    {
      headerName: `${columns?.lbl_item_details?.column_display_name_1}`,
      field: "tbl_item_details",
      minWidth: 180,
      editable: false,
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      hide: !columns?.lbl_item_details?.column_visibility,
      pinned: sm ? "left" : null,
      // filter: true,
      // filter: "agTextColumnFilter",

      cellRenderer: (params: ICellRendererParams) => {
        return itemDetailsRendererMemo(params);
      },
      colId: `${columns?.lbl_item_details?.column_sequence_no}`,
    },
    {
      headerName: `${columns?.lbl_uom_details?.column_display_name_1}`,
      field: "uom_details",
      minWidth: 100,
      maxWidth: 100,
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      editable: false,
      hide: !columns?.lbl_uom_details?.column_visibility,
      pinned: sm ? "left" : null,
      cellRenderer: (params: ICellRendererParams) => {
        return UomDetailsRendererMemo(params);
      },
      colId: `${columns?.lbl_uom_details?.column_sequence_no}`,
    },

    {
      headerName: "Default",
      field: "Default",
      minWidth: 120,
      cellStyle: { padding: 0 },
      editable: !updateProperties?.isDisable,
      hide: false,
      cellEditor: InputAG,
      cellRenderer: TextAreaCellRender,
      headerTooltip: "Default",
      valueGetter: (params: ValueGetterParams) => {
        const val = params?.data?.Default ? `${params?.data?.Default}` : "";
        return val && val !== "" ? val.split("&")[0].trim() : "";
      },
      tooltipValueGetter: (p: ITooltipParams) => {
        const vall = `${p?.data?.Default}`;
        console.log("ITooltipParams", vall);
        return vall && vall !== "" ? vall.split("&")[2] : "";
      },

      cellRendererParams: {
        default_value: "Default",

        param_data: {
          facility_id: 0,
          facility_code: "Default",
        },
        onCustomValueRender: (params: IPLGridSetup) => {
          return params?.Default ? params.Default.split("&")[0].trim() : "";
        },
        endDecorator: () => {
          return (
            <IconButton
              variant="soft"
              sx={{ height: "100%" }}
              name="onEndDecoratorClick"
              color="neutral"
              size="sm"
            >
              <EditIcon name="onEndDecoratorClick" fontSize="small" />
            </IconButton>
          );
        },
        onEndDecoratorClick: (param: IClickFacility) => {
          onDefaultEndDecoratorClick(param);
        },
      },
    },
  ]);
  console.log("HeaderFacilityData", HeaderFacilityData);

  React.useEffect(() => {
    const headerData: ColDef[] = [];
    HeaderFacilityData?.data?.map(
      (item: {
        facility_id: number;
        facility_code: string;
        facility_name: string;
        display_name: string;
        nursing_charge_id: string | null;
        nursing_charge: string | null;
        bed_charge_id: string | null;
        bed_charge: string | null;
        from_date: string;
        to_date: string | null;
        Creation_date: string;
        Created_by: number;
        Last_update_date: string;
        Last_updated_by: number;
        check_out_time: string | null;
        status: boolean;
      }) => {
        headerData.push({
          headerName: `${item?.display_name}`,
          field: `${item?.facility_code}`,
          minWidth: 120,
          cellStyle: { padding: 0 },
          editable: !updateProperties?.isDisable,
          hide: false,
          cellEditor: InputAG,
          cellRenderer: TextAreaCellRender,
          headerTooltip: `${item?.display_name}`,
          valueGetter: (params: ValueGetterParams) => {
            const data = params?.data;
            const facilityData = data[item?.facility_code];
            const val = `${
              facilityData && facilityData !== "" ? facilityData : ""
            }`;
            return val && val !== "" ? val?.split("&")[0].trim() : "";
          },
          tooltipValueGetter: (p: ITooltipParams) => {
            const dataa = p?.data;
            const facilityData = dataa[item?.facility_code];
            const vall = `${
              facilityData && facilityData !== "" ? facilityData : ""
            }`;
            console.log("cellRendererParams", facilityData);
            return facilityData && facilityData !== ""
              ? facilityData?.split("&")[2]
              : "";
          },
          cellRendererParams: {
            default_value: `${item?.facility_code}`,
            // fieldType: enumAGFieldTypes.FLOAT,
            param_data: {
              facility_id: `${item?.facility_id}`,
              facility_code: `${item?.facility_code}`,
            },
            onCustomValueRender: (params: IPLGridSetup) => {
              const val = params && params[item?.facility_code as "Default"];
              return val && val !== "" ? val?.split("&")[0].trim() : "";
            },
            endDecorator: () => {
              return (
                <IconButton
                  variant="soft"
                  sx={{ height: "100%" }}
                  name="onEndDecoratorClick"
                  color="neutral"
                  size="sm"
                >
                  <EditIcon fontSize="small" />
                </IconButton>
              );
            },
            onEndDecoratorClick: (param: IClickFacility) => {
              onDefaultEndDecoratorClick(param);
            },
          },
        });
      },
    );
    setColumnDefs((prev) => [...prev, ...headerData]);
  }, [HeaderFacilityData, updateProperties?.isDisable]);
  const autoSizeColumns = React.useCallback(() => {
    const api = gridRef.current?.api;
    if (!api) return;

    requestAnimationFrame(() => {
      api.autoSizeAllColumns();
      updateAgGridContainerHeight();
    });
  }, [updateAgGridContainerHeight]);

  React.useEffect(() => {
    if (!dataRows?.length) return;

    autoSizeColumns();
  }, [dataRows, autoSizeColumns]);
  const defaultColDef = React.useMemo<ColDef>(() => {
    return {
      flex: 1,
      editable: !updateProperties?.isDisable,
      enableCellChangeFlash: true,
    };
  }, [updateProperties?.isDisable]);

  const containerStyle = React.useMemo(
    () => ({
      width: "100%",
      height: "100%",
      display: "flex",
      flexDirection: "column",
      flexGrow: "1",
    }),
    [],
  );
  const gridStyle = React.useMemo(
    () => ({ height: "50vh", width: "100%" }),
    [],
  );
  React.useEffect(() => {
    setDataRows([...rows]);
  }, [gridRef.current, Facility]);
  const [popupData, setPopupData] = React.useState<Idata[]>([]);
  const [popupReData, setPopupReData] = React.useState<IpopupReData[]>();
  const [popentryData, setPopEntryData] = React.useState<IPEntry>();

  let flipEntryPopup = false;
  const onSubmitClick = async () => {
    let popCLose: boolean = false;
    let pEntryData = (await popupRef?.current?.getpopEntryData()) as IPEntry;
    setPopEntryData(pEntryData);
    if (pEntryData?.isValidated === true) {
      popCLose = true;
      flipEntryPopup = true;
    } else if (pEntryData?.isValidated === false) {
      popCLose = true;
      flipEntryPopup = false;
    }
    if (popCLose === false) {
      let popupRowData = (await popupRef?.current?.getData()) as IPDataData;
      if (popupRowData.rowData) {
        console.log("popupRowData--", popupRowData.rowData);

        popupRowData.rowData.forEach((dRows) => {
          if (dRows.effective_date_from === null) {
            popCLose = true;
            toast.error(`Start Date is Mandatory`);
          } else if (
            dRows.effective_date_from &&
            isValid(new Date(dRows.effective_date_from)) === false
          ) {
            popCLose = true;
            toast.error("Start Date is an Invalid");
          } else if (
            dRows.effective_date_to &&
            isValid(new Date(dRows.effective_date_to)) === false
          ) {
            popCLose = true;
            toast.error("End Date is an Invalid");
          } else if (
            dRows.effective_date_to &&
            dRows.effective_date_to < dRows.effective_date_from
          ) {
            popCLose = true;
            toast.error(`Start Date can not be greater then End Date`);
          } else {
            popCLose = false;
          }
        });
      }
      if (popCLose === false) {
        setPopupData((prevFinalRowData: Idata[]) => {
          const rowpopupData = popupRowData.rowData;
          const itemID = Number(checkData?.data.item_id);
          const facilityID = Number(checkData?.param?.facility_id);
          const vFindIndex = prevFinalRowData?.findIndex(
            (x) => x.item_id === itemID,
          );

          if (vFindIndex >= 0) {
            const existingFacilities =
              prevFinalRowData[vFindIndex]?.facilities || [];
            rowpopupData?.forEach((rowData) => {
              const referenceID = rowData.reference_id;
              const facilityIndex = existingFacilities.findIndex(
                (x) =>
                  x.facility_id === facilityID &&
                  x.reference_id === referenceID,
              );

              if (facilityIndex >= 0) {
                existingFacilities[facilityIndex] = {
                  ...existingFacilities[facilityIndex],
                  ...rowData,
                  facility_id: facilityID,
                  facility_code: checkData?.param?.facility_code,
                  txt_price: Number(rowData.price_amount ?? ""),
                  ddl_uom: rowData.price_uom_id ?? "",
                  swt_discount_allowed: rowData.is_discount_allowed,
                  txt_discount_percentage:
                    Number(rowData.max_discount_allowed) ?? 0,
                  ddl_overwrite: rowData.ddl_overwrite ?? "",
                  dt_start_date: rowData?.effective_date_from
                    ? format(
                        new Date(rowData?.effective_date_from),
                        "yyyy-MM-dd HH:mm:ss",
                      )
                    : "",
                  dt_end_date: rowData?.effective_date_to
                    ? format(
                        new Date(rowData?.effective_date_to),
                        "yyyy-MM-dd HH:mm:ss",
                      )
                    : "",
                  swt_status: rowData.status_new,
                };
              } else {
                existingFacilities.push({
                  reference_id: rowData.reference_id,
                  item_price_list_id: rowData.item_price_list_id,
                  facility_id: facilityID,
                  facility_code: checkData?.param?.facility_code,
                  txt_price: Number(rowData.price_amount ?? ""),
                  ddl_uom: rowData.price_uom_id ?? "",
                  swt_discount_allowed: rowData.is_discount_allowed,
                  txt_discount_percentage:
                    Number(rowData.max_discount_allowed) ?? 0,
                  ddl_overwrite: rowData.ddl_overwrite ?? "",
                  dt_start_date: rowData?.effective_date_from
                    ? format(
                        new Date(rowData?.effective_date_from),
                        "yyyy-MM-dd HH:mm:ss",
                      )
                    : "",
                  dt_end_date: rowData?.effective_date_to
                    ? format(
                        new Date(rowData?.effective_date_to),
                        "yyyy-MM-dd HH:mm:ss",
                      )
                    : "",
                  swt_status: rowData.status_new,
                });
              }
            });
            const newRowData = [...prevFinalRowData];
            newRowData[vFindIndex] = {
              ...newRowData[vFindIndex],
              facilities: existingFacilities,
            };
            return newRowData;
          } else {
            const newFacilitiesData = rowpopupData?.map((rowData) => ({
              reference_id: rowData.reference_id,
              item_price_list_id: rowData.item_price_list_id,
              facility_id: facilityID,
              facility_code: checkData?.param?.facility_code,
              txt_price: Number(rowData.price_amount ?? ""),
              ddl_uom: rowData.price_uom_id ?? "",
              swt_discount_allowed: rowData.is_discount_allowed,
              txt_discount_percentage:
                Number(rowData.max_discount_allowed) ?? 0,
              ddl_overwrite: rowData.ddl_overwrite ?? "",
              dt_start_date: rowData?.effective_date_from
                ? format(
                    new Date(rowData?.effective_date_from),
                    "yyyy-MM-dd HH:mm:ss",
                  )
                : "",
              dt_end_date: rowData?.effective_date_to
                ? format(
                    new Date(rowData?.effective_date_to),
                    "yyyy-MM-dd HH:mm:ss",
                  )
                : "",
              swt_status: rowData.status_new,
            }));

            const newItemData = {
              item_id: itemID,
              lbl_item_name: checkData?.data?.item_name,
              primary_uom_id: checkData?.data?.primary_uom_id,
              reference_id: uuidv4(),
              price_list_reference_id:
                props?.pricelistIds?.price_list_reference_id,
              price_list_id: Number(props?.pricelistIds.price_list_id),
              facilities: newFacilitiesData,
            };

            return [...prevFinalRowData, newItemData];
          }
        });
        setPopupReData((prev) => {
          const newEntry = {
            item_id: Number(checkData?.data.item_id),
            facility_id: Number(checkData?.param?.facility_id),
            newData: popupRowData.rowData,
            item_price_id: Number(props.price_list_id),
            price_list_id: Number(props?.pricelistIds?.price_list_id),
          };

          if (prev) {
            const existingIndex = prev.findIndex(
              (item) =>
                item.item_id === newEntry.item_id &&
                item.facility_id === newEntry.facility_id,
            );

            if (existingIndex >= 0) {
              const updatedNewData = [...prev[existingIndex]?.newData];

              newEntry?.newData?.forEach((newItem) => {
                const dataIndex = updatedNewData.findIndex(
                  (data) => data.reference_id === newItem.reference_id,
                );

                if (dataIndex >= 0) {
                  updatedNewData[dataIndex] = {
                    ...updatedNewData[dataIndex],
                    ...newItem,
                  };
                } else {
                  updatedNewData.push(newItem);
                }
              });

              const updatedPrev = [...prev];
              updatedPrev[existingIndex] = {
                ...updatedPrev[existingIndex],
                newData: updatedNewData,
              };

              return updatedPrev;
            } else {
              return [...prev, newEntry];
            }
          } else {
            return [newEntry];
          }
        });
        if (popupRowData?.rowData && gridRef.current && gridRef.current.api) {
          console.log("popupRowData?.rowData", popupRowData?.rowData);
          const itemId = popupRowData?.rowData[0]
            ? Number(popupRowData?.rowData[0].item_id)
            : 0;
          const fieldToUpdate = checkData?.param?.facility_code;
          if (fieldToUpdate) {
            const selectedRowData = gridRef.current?.props?.rowData?.find(
              (x) => x.item_id === itemId,
            );
            const price = popupRowData?.rowData[0]?.price_amount;
            updatePrice({
              facilityCode: fieldToUpdate,
              item_id: itemId,
              price: `${Number(price ?? "")}`,
            });
            console.log("selectedRowData", selectedRowData);
          }
        }
      }
    }
    setModelOpen(popCLose);
  };
  const checkFacility = Facility?.data;

  React.useEffect(() => {
    if (isRefechingData) {
      refetchpopupFacilityData();
      gridRef.current?.api?.setGridOption("rowData", []);
      setDataRows(dataRows);
      setPopupReData(undefined);
      setPopupData([]);
    }
    if (checkFacility === null) {
      setDataRows([]);
    }
  }, [gridRef?.current?.api, Facility, isRefechingData]);
  React.useImperativeHandle(
    ref,
    () => ({
      refresh: async () => {
        return refetchItemPriceListtWithFacility();
      },
      refreshpopup: async () => {
        return refetchpopupFacilityData();
      },
      getData: async () => {
        gridRef.current?.api.stopEditing();
        let isValidated = true;
        const param = getRowData();
        return { isValidated, param };
      },
      crearAll: async (p = true) => {
        if (p) {
          gridRef.current?.api.setGridOption("rowData", []);
          setDataRows([]);
          setPopupData([]);
          reset(initValues);
          setupdateProperties((prev) => ({
            ...prev,
            isDisable: false,
            isEditing: false,
          }));
        }
      },
    }),
    [rows, gridRef.current],
  );
  React.useEffect(() => {
    if (props.price_list_id > 0) {
      refetchItemPriceListtWithFacility();
    }
  }, [props.price_list_id]);

  const getRowData = React.useCallback(() => {
    console.log("popUpdateData--2", Facility?.data);
    const rawFetchedData = Facility?.data;
    let isValidated = true;
    const selectedNodes = gridRef?.current?.api?.getSelectedNodes();
    const selectedData = selectedNodes?.map((node) => {
      gridRef.current?.api.stopEditing();
      const rowData = node?.data;
      const facilities: IFacilities[] = [];
      for (const facilityCode of Object.keys(vFacilityList)) {
        const value = rowData[facilityCode];
        const vDefaultPrice = value && value !== "" ? Number(value) : 0;
        const facilityId = vFacilityList
          ? Number(vFacilityList[facilityCode])
          : null;

        const rawValueItemPrice1 = originalItemFacilityData.find(
          (x) => x?.item_id === rowData?.item_id,
        ) as IPLGridSetup;
        const rawValueItemPrice = rawValueItemPrice1[
          facilityCode as keyof IPLGridSetup
        ] as string;
        let item_price_list_id: number = 0;
        if (
          rawValueItemPrice &&
          rawValueItemPrice !== "" &&
          rawValueItemPrice.split("&")[1]
        ) {
          item_price_list_id = Number(rawValueItemPrice.split("&")[1].trim());
        }
        if (facilityId !== null && facilityId >= 0) {
          const param = {
            facilityId: facilityId,
            facilityCode: facilityCode,
            price: vDefaultPrice,
            item_price_list_id: item_price_list_id,
          };
          const vPopupData = popupData?.find(
            (x) => x.item_id === rowData?.item_id,
          );

          if (vPopupData) {
            const matchingFacilities = vPopupData?.facilities?.filter(
              (x) => x.facility_id === facilityId,
            );

            if (matchingFacilities && matchingFacilities.length > 0) {
              facilities.push(...matchingFacilities);
            } else if (vDefaultPrice > 0) {
              facilities.push(getDefaultFacilityData(param) as IFacilities);
            }
          } else if (vDefaultPrice > 0) {
            facilities.push(getDefaultFacilityData(param) as IFacilities);
          }
        }
      }

      return {
        reference_id: uuidv4(),
        price_list_reference_id: props?.pricelistIds?.price_list_reference_id,
        price_list_id: props?.pricelistIds?.price_list_id,
        item_id: rowData?.item_id,
        lbl_item_name: rowData?.item_name,
        primary_uom_id: rowData?.primary_uom_id,
        facilities: facilities,
      };
    });

    return { isValidated, selectedData };
  }, [vFacilityList, popupData, Facility?.data]);

  const getRowId = React.useCallback((params: GetRowIdParams) => {
    return `${params.data?.item_id}`;
  }, []);
  const {
    isLoading: isviewOptionLoading,
    error: viewOptionError,
    data: viewOptionList,
  } = useQuery({
    queryKey: ["viewKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetQuickCodesEP("BMS_PRICE_LIST_DEFINED_STATUS", true, 5, 1);
    },
  });

  React.useEffect(() => {
    if (gridRef.current && gridRef.current?.api) {
      if (
        isitemPriceListFetching ||
        isitemPriceListLoading ||
        isRefechingData
      ) {
        gridRef.current?.api.showLoadingOverlay();
      } else {
        gridRef.current?.api.hideOverlay();
      }
    }
  }, [isitemPriceListFetching, isitemPriceListLoading, gridRef.current]);

  console.log("viewOptionList", viewOptionList);
  let loading = false;
  if (
    popupApi[0]?.item_id === popupApi[1]?.item_id &&
    popupApi[0]?.facility_id === popupApi[1]?.facility_id
  ) {
    loading = false;
  } else {
    loading = popupFacilityDataRefeching;
  }
  React.useEffect(() => {
    if (Number(props.price_list_id) > 0) {
      gridRef?.current!.api?.refreshCells({ force: true });
    }
  }, [Number(props.price_list_id)]);
  const updatePrice = ({
    item_id,
    price,
    facilityCode,
  }: {
    item_id: number;
    price: string;
    facilityCode: string;
  }) => {
    const node = gridRef.current!.api.getRowNode(`${item_id}`);
    let selectedRowData = node?.data;
    if (selectedRowData) {
      selectedRowData[facilityCode] = `${parseFloat(price)}`;
    }

    setTimeout(async () => {
      await gridRef.current!.api.applyTransaction({
        update: [selectedRowData],
      });
    }, 0);
  };
  const { data: UomData, isLoading: isUomLoading } = useQuery({
    queryKey: ["ItemPriceListUomKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetUomEP("Item", 0);
    },
  });
  const { data: overWriteList } = useQuery({
    queryKey: ["ItemPriceListoverWriteKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetQuickCodesEP("OVERWRITE_ALLOWED", true, 5, 1);
    },
  });
  const handleClose = async () => {
    await popupRef?.current?.refresh();
    setModelOpen(false);
  };
  const previewChild = (
    <Grid
      container
      sx={containerSpacing2CSS}
      direction="row"
      justifyContent="flex-end"
      alignItems="flex-end"
    >
      <Grid sm={12} xs={12} md={12}>
        {props.tab_item_setup_price?.tab_visibility && (
          <Bms_price_set_up_segment
            ref={popupRef}
            popupFacility={popupFacilityData?.data}
            tab_setup_entry_form_details={props?.tab_setup_entry_form_details}
            isError={popFacilityError}
            isLoading={loading}
            UomData={UomData?.data}
            overWriteList={overWriteList?.data}
            tab_setup_price_templete_details={
              props.tab_setup_price_details_templete
            }
            tab_item_setup_price={props.tab_item_setup_price}
            popupReData={popupReData}
            popupApi={popupApi[0]}
            popentryData={popentryData}
            flipEntryPopup={flipEntryPopup}
          ></Bms_price_set_up_segment>
        )}
      </Grid>

      <Grid xs={6}>
        <Stack>
          <Button
            // onClick={() => {
            //   setModelOpen(false);
            // }}
            onClick={handleClose}
            variant="soft"
            color="danger"
            startDecorator={<CloseIcon fontSize="small" />}
          >
            Close
          </Button>
        </Stack>
      </Grid>
      <Grid xs={6}>
        <Stack>
          <Button
            onClick={onSubmitClick}
            variant="solid"
            color="primary"
            startDecorator={<SaveAltIcon fontSize="small" />}
          >
            Submit
          </Button>
        </Stack>
      </Grid>
    </Grid>
  );
  const segmentDisable = (
    disabled?: boolean,
    isCancel?: boolean,
    isEditing?: boolean,
  ) => {
    setupdateProperties((prev) => ({
      ...prev,
      isDisable: disabled ?? false,
      isCancel: isCancel ?? false,
      isEditing: isEditing ?? false,
    }));
  };
  React.useEffect(() => {
    if (Number(props?.updatePriceListId) > 0) {
      setupdateProperties((prev) => ({
        ...prev,
        isDisable: true,
        isEditing: false,
      }));
    }
  }, [props?.updatePriceListId]);
  const handleOnUpdateClick = async () => {
    setSectionProperties((prev) => ({
      ...prev,
      isSavingLoading1: true,
    }));
    gridRef.current?.api.stopEditing();
    let isValidated = true;
    const param = getRowData();
    const param1 = await props?.priceformRef?.current?.getData()?.param;
    const priceData = {
      reference_id: param1?.reference_id,
      txt_price_list_id: Number(param1?.txt_price_list_id),
      price_org_assignment_id: param1?.price_org_assignment_id,
      txt_price_list_code: checkTransformCode(param1?.txt_price_list_code),
      txt_price_list_display_name: param1?.txt_price_list_display_name,
      txt_price_list_name: param1?.txt_price_list_name,
      txt_description: param1?.txt_description,
      swt_default_discount_allow: param1?.swt_default_discount_allow,
      txt_default_discount_percentage: Number(
        param1?.txt_default_discount_percentage,
      ),
      swt_status: param1?.swt_status,
    };

    if (param === undefined || param === null || !isValidated) {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading1: false,
      }));
      setupdateProperties((prev) => ({
        ...prev,
        isDisable: false,
        isEditing: true,
      }));

      return;
    }

    const request = {
      flag_for: "",
      json_bms_price_list: JSON.stringify([priceData]),
      json_bms_item_price_lists: JSON.stringify(param.selectedData),
      web_page_url: window.location.pathname.substring(1),
      status: true,
      user_id: 0,
      session_id: "",
      language_id: 0,
      location_id: 1,
      installation_id: 0,
      org_id: 5,
      json_filter: "",
    };
    try {
      setSectionProperties((prev) => ({ ...prev, isSavingLoading1: true }));

      let res = await InsertUpdatePriceListEP(request);
      // console.log("jsonobj", jsonobj);

      toast[res.action as "success" | "error"](res?.title || res?.error);
      if (res?.action === "success") {
        setSectionProperties((prev) => ({
          ...prev,
          isSavingLoading1: false,
          isNavigator: true,
          isNavigator1: true,
        }));
        setupdateProperties((prev) => ({
          ...prev,
          isDisable: true,
          isEditing: false,
        }));

        setValidProperties((x) => ({
          ...x,
          isValid: true,
          isAction: "success",
        }));
        props?.handleRefetch();
        //props?.refreshSaveApis();
      } else {
        setValidProperties((x) => ({
          ...x,
          isValid: false,
          isAction: "",
        }));
      }
    } catch (error) {
      toast.error("Something went wrong during update!");
    } finally {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading1: false,
      }));
    }
  };
  const handleOnSubheaderButtonClick = (flag: buttonCodes, value: string) => {
    if (flag === "UPDATE") {
      handleOnUpdateClick();
    }
  };
  return (
    <FormProvider {...formMethods}>
      <LayoutSet2
        title={tab_item_price_list_filter_details?.tab_display_name_1}
        subtitle=""
        // isLoading={props.isFormmLoading}
        // expanded={true}
        toolbar={
          Number(props?.updatePriceListId) > 0 && (
            <UpdateButtonContainer
              handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
              id={Number(props?.updatePriceListId)}
              P_ButtonSet={{
                isUpdateVisible: true,
                isEditVisible: true,
                // isEditVisible: true,
                isCancelVisible: true,
                isUpdateLoading: sectionProperties.isSavingLoading1,
                // isEditLoading: false,
                // isCancelLoading: false,
              }}
              is_Disable={segmentDisable}
              is_Valid={{
                valid: validProperties?.isValid,
                action: validProperties?.isAction,
              }}
              ref={UpdateButtonRef}
            ></UpdateButtonContainer>
          )
        }
      >
        <Grid container sx={containerSpacing2CSS}>
          {columns?.ddl_department_group?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              md={5.5}
              sx={{ order: columns?.ddl_department_group?.column_sequence_no }}
            >
              <SelectRF
                name={"ddl_department_group"}
                title={columns?.ddl_department_group?.column_tool_tip ?? ""}
                label={columns?.ddl_department_group?.column_display_name_1}
                tabIndex={columns?.ddl_department_group?.column_sequence_no + 1}
                placeholder={
                  columns?.ddl_department_group?.column_place_holder ?? ""
                }
                multiple
                isCheckbox={true}
                disabled={updateProperties?.isDisable}
              >
                {DepartmentGroup?.data?.map(
                  (
                    data: {
                      department_group_id: number;
                      department_group_name: string;
                    },
                    index: number,
                  ) => (
                    <Option
                      key={data?.department_group_id}
                      value={data.department_group_id}
                    >
                      <Checkbox
                        overlay
                        label={data.department_group_name}
                      ></Checkbox>
                    </Option>
                  ),
                )}
              </SelectRF>
            </Grid>
          )}
          {columns?.ddl_department?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              md={6.5}
              sx={{ order: columns?.ddl_department?.column_sequence_no }}
            >
              <SelectRF
                name={"ddl_department"}
                title={columns?.ddl_department?.column_tool_tip ?? ""}
                label={columns?.ddl_department?.column_display_name_1}
                placeholder={columns?.ddl_department?.column_place_holder ?? ""}
                tabIndex={columns?.ddl_department?.column_sequence_no + 1}
                multiple
                disabled={updateProperties?.isDisable}
              >
                {Departments?.data?.map(
                  (
                    data: {
                      department_id: number;
                      department_name: string;
                    },
                    index: number,
                  ) => (
                    <Option
                      key={data?.department_id}
                      value={data.department_id}
                    >
                      <Checkbox overlay label={data.department_name}></Checkbox>
                    </Option>
                  ),
                )}
              </SelectRF>
            </Grid>
          )}
          {/* {columns?.ddl_sort_by?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              md={3}
              sx={{ order: columns?.ddl_sort_by?.column_sequence_no }}
            >
              <SelectRF
                name={"ddl_sort_by"}
                title={columns?.ddl_sort_by?.column_tool_tip ?? ""}
                label={columns?.ddl_sort_by?.column_display_name_1}
                placeholder={columns?.ddl_sort_by?.column_place_holder ?? ""}
                tabIndex={columns?.ddl_sort_by?.column_sequence_no + 1}
              >
                {SortByOptions?.map(
                  (data: { value: string; label: string }, index: number) => (
                    <Option key={index} value={data?.value}>
                      {data?.label}
                    </Option>
                  )
                )}
              </SelectRF>
            </Grid>
          )} */}
          {columns?.tgl_btn_view?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              md={5.5}
              // lg={5}
              sx={{ order: columns?.tgl_btn_view?.column_sequence_no }}
            >
              <ToggleButtonGroupRF
                name="tgl_btn_view"
                title={columns?.tgl_btn_view?.column_tool_tip ?? ""}
                label={columns?.tgl_btn_view?.column_display_name_1}
                tabIndex={columns?.tgl_btn_view?.column_sequence_no + 1}
                variant={"soft"}
                color="primary"
                disabled={updateProperties?.isDisable}
              >
                {viewOptionList?.data?.map(
                  (
                    data: { value: string; description: string },
                    index: number,
                  ) => (
                    <Button key={data?.value} value={data?.value}>
                      {data?.description}
                    </Button>
                  ),
                )}
              </ToggleButtonGroupRF>
            </Grid>
          )}
          {columns?.txt_search_key?.column_visibility && (
            <Grid
              xs={8}
              sm={8}
              md={3.5}
              // lg={4}
              sx={{ order: columns?.txt_search_key?.column_sequence_no }}
            >
              <InputRF
                name="txt_search_key"
                title={columns?.txt_search_key?.column_tool_tip ?? ""}
                label={columns?.txt_search_key?.column_display_name_1}
                placeholder={columns?.txt_search_key?.column_place_holder ?? ""}
                variant="outlined"
                disabled={updateProperties?.isDisable}
                tabIndex={columns?.txt_search_key?.column_sequence_no + 1}
              ></InputRF>
            </Grid>
          )}
          {columns?.btn_search?.column_visibility && (
            <Grid
              xs={4}
              sm={4}
              md={3}
              // lg={3}
              sx={{ order: columns?.btn_search?.column_sequence_no }}
            >
              <Stack marginTop={2} spacing={2} direction="row" height={"28px"}>
                <Button
                  sx={{ padding: "5px 10px" }}
                  size="sm"
                  title="Search"
                  loading={isitemPriceListFetching}
                  variant="soft"
                  color="warning"
                  startDecorator={<SearchIcon />}
                  onClick={handleOnSearchClick}
                  disabled={updateProperties?.isDisable}
                >
                  {columns?.btn_search?.column_display_name_1}
                </Button>
                <IconButton
                  sx={{ padding: "5px 10px" }}
                  variant="soft"
                  color="danger"
                  title="Clear"
                  onClick={onClearAllClick}
                  size="sm"
                  disabled={updateProperties?.isDisable}
                >
                  <ClearAllIcon></ClearAllIcon>
                </IconButton>
              </Stack>
            </Grid>
          )}
        </Grid>
        <Grid md={12} sx={{ order: 6 }}>
          <Box sx={gridStyle}>
            <AgGridReact<IPLGridSetup>
              // rowHeight={40}
              ref={gridRef}
              getRowId={getRowId}
              rowBuffer={5}
              debounceVerticalScrollbar={true}
              rowData={
                isitemPriceListFetching || isitemPriceListLoading
                  ? []
                  : dataRows
              }
              gridOptions={{
                theme: agGridThemeAT,
              }}
              loading={isitemPriceListLoading || isitemPriceListLoading}
              columnDefs={columnDefs}
              defaultColDef={defaultColDef}
              singleClickEdit
              // suppressClickEdit
              rowSelection={"multiple"}
              enableCellSpan={true}
              onModelUpdated={updateAgGridContainerHeight}
            />
          </Box>
        </Grid>
        <Modal
          open={isModelOpen}
          slotProps={{
            root: {
              id: "modal_play",
            },
          }}
        >
          <ModalDialog
            size="md"
            layout="center"
            sx={{
              width: "100%",
              overflow: "auto",
              height: "auto",
              paddingBlock: "6px",
            }}
          >
            <LayoutSet1
              title={props.tab_setup_price_details_templete?.tab_display_name_1}
              subtitle={
                <Chip color="success" size="sm" variant="soft">
                  {popupApi[0].facility_code}
                </Chip>
              }
            >
              {previewChild}
            </LayoutSet1>
          </ModalDialog>
        </Modal>
      </LayoutSet2>
    </FormProvider>
  );
};
export default React.memo(Bms_item_price_list_setup);
Bms_item_price_list_setup.displayName = "Bms_item_price_list_setup";
