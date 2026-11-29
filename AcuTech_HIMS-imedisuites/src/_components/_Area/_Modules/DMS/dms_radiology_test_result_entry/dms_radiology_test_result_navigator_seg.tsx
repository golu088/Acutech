"use client";
import {
  Avatar,
  Box,
  Grid,
  List,
  ListDivider,
  ListItem,
  ListItemButton,
  ListItemContent,
  Stack,
  Typography,
  Option,
  Button,
  IconButton,
  Checkbox,
  Sheet,
  Tooltip,
  Link,
  ListItemDecorator,
} from "@mui/joy";
import { deepOrange } from "@mui/material/colors";
import InfoIcon from "@mui/icons-material/Info";
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import { Components, Virtuoso } from "react-virtuoso";
import { AnimatePresence, motion } from "framer-motion";
import { AV_FadeInOut } from "@acutech_utils/AnimationVariant";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import SearchIcon from "@mui/icons-material/Search";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import {
  GlobalDateFormat,
  isParseDateFormatter,
} from "@acutech_utils/appConstants";
import Dms_radiology_test_result_nav_tabs_seg from "./dms_radiology_test_result_nav_tabs_seg";
import Dms_info_floating_seg from "./dms_info_floating_seg";
import {
  IFloadingRefs,
  INavigatorData,
  INavigatorItem,
  IRadioNavigatorTabDetails,
} from "./Idms_radiology_test_result_entry_section";
import PatientChipAT from "@acutech_lib/PatientChipAT";
import { useRouter } from "next/navigation";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import {
  GetRadiologyIPDPatientEP,
  GetRadiologyOPDPatientEP,
} from "@acutech_WEP_FORMS/DMS/dms_radiology_resultsWEB/dms_radiology_resultsWEB";
import { format } from "date-fns";
import { useQuery } from "@tanstack/react-query";
import { GetStatusValueEP } from "@acutech_WEP_GLOBAL/SYM/SYM_StatusWEB/SYM_StatusWEB";
import { GetDepartmentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/sym_departmentsWEB";
import { GetPatientSavingStatusResultEP } from "@acutech_WEP_FORMS/DMS/dms_patient_test_resultWEB/dms_patient_test_resultWEB";

const initValues = {
  txt_search_key: "",
  ddl_status: true,
  dt_from_date: new Date(
    new Date().getFullYear(),
    new Date().getMonth(),
    new Date().getDate() - 6,
    0,
    1,
    0,
    0,
  ),
  dt_to_date: new Date(),
  ddl_category: [],
  ddl_entry_status: [],
  ddl_result_status: [],
};
type MUIComponentsListProps = {
  style?: React.CSSProperties;
  children: React.ReactNode;
};
interface IProp {
  tab_radiology_navigator_list?: IRadioNavigatorTabDetails;
  billingNo: {
    billing_num: string | number | null;
    bill_type: string | null;
    billing_header_no: string | number | null;
    billing_date: string | null;
    patient_test_result_id: string | null | number;
  };
}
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
      style={{ padding: 0, ...style, margin: 0 } as React.CSSProperties}
      sx={{ "--ListItemDecorator-size": "56px" }}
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

  Item: ({ children, ...props }) => {
    return (
      <React.Fragment>
        <ListItem
          component="div"
          {...props}
          style={{ margin: 0, paddingBlock: 0 }}
        >
          <ListItemButton>{children}</ListItemButton>
        </ListItem>
        <ListDivider sx={{ marginBlockEnd: 0 }} inset={"gutter"} />
      </React.Fragment>
    );
  },

  // Group: ({ children, style, ...props }) => {
  //     return (
  //         <ListSubheader
  //             component="div"
  //             {...props}
  //             style={{
  //                 ...style,
  //                 backgroundColor: 'var(--ifm-color-content-inverse)',
  //                 margin: 0,
  //             }}
  //         >
  //             {children}
  //         </ListSubheader>
  //     )
  // },
} as Components;

const Dms_radiology_test_result_navigator_seg = (props: IProp) => {
  const columns = props.tab_radiology_navigator_list?.columns;
  const [page, setPage] = React.useState(0);
  const [segmentProperties, setSegmentProperty] = React.useState({
    navFlag: "LOADED",
    navLabel: "Searching..",
    forceKey: +new Date(),
  });
  const formMethods = useForm({
    mode: "onBlur",
    defaultValues: initValues,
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
  const router = useRouter();
  const [selectedIndex, setSelectedIndex] = React.useState({
    Index: "",
    type: "",
  });
  const [checkIPD, setCheckIPD] = React.useState(1);
  React.useEffect(() => {
    if (checkIPD === 1) {
      setTimeout(() => {
        setCheckIPD(2);
      }, 5000);
    }
    if (checkIPD === 2) {
      setTimeout(() => {
        setCheckIPD(1);
      }, 5000);
    }
  }, [checkIPD]);
  const {
    isLoading: isdepartmentDataLoading,
    error: departmentDataerror,
    data: departmentData,
    isFetching: isdepartmentDataFetching,
    isError: isdepartmentDataError,
    refetch: departmentDataref,
  } = useQuery({
    queryKey: ["radiology_test_result_entry_IPD_nav_GetDepartmentsEP"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetDepartmentsEP(5, 1, true, 5, 1, "", "5");
    },
  });
  const [clickInfoId, setClickInfoId] = React.useState<IFloadingRefs>();
  const [clickInfo, setClickInfo] = React.useState<{
    isPopper: boolean;
    removeIndex: number;
    referenceElement: EventTarget | null;
    bill_header_id: number;
    temp_bill: string;
  }>({
    isPopper: false,
    removeIndex: 0,
    referenceElement: null,
    bill_header_id: 0,
    temp_bill: "",
  });
  const {
    isLoading: savedStatusLoading,
    error: savedStatusError,
    data: savedStatus,
    isFetching: isSavedStatusFetching,
    isError: isSavedStatusError,
    refetch: savedStatusref,
  } = useQuery({
    queryKey: [
      "Radiology_test_result_PatientSavingStatusResult",
      clickInfo?.bill_header_id,
      clickInfo?.temp_bill,
    ],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetPatientSavingStatusResultEP(
        "",
        Number(clickInfo?.bill_header_id),
        tabValue === "IPD" ? clickInfo?.temp_bill : "",
        true,
      );
    },
  });
  const entrySatus = [
    { value: "Saved", label: "Saved" },
    { value: "Not Saved", label: "Not Saved" },
  ];
  const resultEntry = [
    { value: "Pending", label: "Pending" },
    { value: "Approved", label: "Approved" },
    { value: "Disapproved", label: "Disapproved" },
  ];

  const {
    isLoading: isnavigatorOPDListsLoading,
    error: navigatorOPDListserror,
    data: navigatorOPDLists,
    isFetching: isnavigatorOPDListsFetching,
    isError: isnavigatorOPDListsError,
    refetch: navigatorOPDListsref,
  } = useQuery({
    queryKey: ["radiology_test_result_entry_OPD_nav"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let vValues = getValues();
      return await GetRadiologyOPDPatientEP(
        "",
        vValues?.dt_from_date
          ? format(vValues?.dt_from_date as Date, "yyyy-MM-dd HH:mm:ss")
          : "",
        vValues?.dt_to_date
          ? format(vValues?.dt_to_date as Date, "yyyy-MM-dd HH:mm:ss")
          : "",
        vValues?.txt_search_key,
        vValues?.ddl_entry_status.toString(),
        vValues?.ddl_result_status.toString(),
        // props?.profileValue?.profile_defind_value ??
        "",
        5,
        0,
        vValues?.ddl_category?.toString(),
        0,
        0,
        vValues?.ddl_status,
      );
    },
  });

  const {
    isLoading: isnavigatorIPDListsLoading,
    error: navigatorIPDListserror,
    data: navigatorIPDLists,
    isFetching: isnavigatorIPDListsFetching,
    isError: isNavigatorIPDListsError,
    refetch: navigatorIPDListsref,
  } = useQuery({
    queryKey: ["radiology_test_result_entry_IPD_nav"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let vValues = getValues();
      return await GetRadiologyIPDPatientEP(
        "",
        vValues?.dt_from_date
          ? format(vValues?.dt_from_date as Date, "yyyy-MM-dd HH:mm:ss")
          : "",
        vValues?.dt_to_date
          ? format(vValues?.dt_to_date as Date, "yyyy-MM-dd HH:mm:ss")
          : "",
        vValues?.txt_search_key,
        vValues?.ddl_entry_status.toString(),
        vValues?.ddl_result_status.toString(),
        // props?.profileValue?.profile_defind_value ??
        "",
        5,
        0,
        vValues?.ddl_category?.toString(),
        0,
        0,

        vValues?.ddl_status,
      );
    },
  });
  const [tabValue, setTabValue] = React.useState<string>("OPD");
  const navigatorList = React.useMemo(() => {
    const aData =
      tabValue === "OPD"
        ? navigatorOPDLists?.data
        : tabValue === "IPD"
          ? navigatorIPDLists?.data
          : [];
    return aData;
  }, [navigatorOPDLists?.data, navigatorIPDLists?.data, tabValue]);
  React.useEffect(() => {
    if (
      props?.billingNo &&
      props?.billingNo?.billing_num !== null &&
      props?.billingNo?.billing_num !== "" &&
      props?.billingNo?.bill_type &&
      props?.billingNo?.bill_type !== null &&
      navigatorOPDLists?.data &&
      navigatorIPDLists?.data
    ) {
      const fData =
        props?.billingNo?.bill_type === "OPD"
          ? navigatorOPDLists?.data?.find(
              (x: { billing_number: string }) =>
                x?.billing_number === props?.billingNo?.billing_num,
            )
          : props?.billingNo?.bill_type === "IPD"
            ? navigatorIPDLists?.data?.find(
                (x: { billing_number: string }) =>
                  x?.billing_number === props?.billingNo?.billing_num,
              )
            : {};
      setSelectedIndex({
        Index: props?.billingNo?.billing_num?.toString(),
        type: props?.billingNo?.bill_type ?? "",
      });
      // handleOnEditData(fData);
    } else {
      setSelectedIndex({ Index: "", type: "" });
    }
  }, [
    props?.billingNo,
    // handleOnEditData,
    navigatorOPDLists?.data,
    navigatorIPDLists?.data,
  ]);
  const tabValueCallback = React.useCallback((tabValue: string) => {
    setTabValue(tabValue);
  }, []);

  const [clickFilter, setClickFilter] = React.useState(false);
  console.log("tabValue----", navigatorList, tabValue);
  const handleClickInfoCallback = React.useCallback((refid: IFloadingRefs) => {
    setClickInfoId(refid);
  }, []);

  const [clickInfoData, setClickInfoData] = React.useState("");
  const {
    isLoading: issaveStatusListLoading,
    error: saveStatusListerror,
    data: saveStatusList,
    isFetching: issaveStatusListFetching,
    isError: issaveStatusListError,
    refetch: saveStatusListref,
  } = useQuery({
    queryKey: ["DMS_TEST_RESULT_STATUS", "RADIOLOGY"],

    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetStatusValueEP("DMS_TEST_RESULT_STATUS");
    },
  });

  const {
    isLoading: isapprovalStatusListLoading,
    error: approvalStatusListerror,
    data: approvalStatusList,
    isFetching: isapprovalStatusListFetching,
    isError: isapprovalStatusListError,
    refetch: approvalStatusListref,
  } = useQuery({
    queryKey: ["DMS_PATIENT_TEST_RESULT_STATUS", "RADIOLOGY"],

    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetStatusValueEP("DMS_PATIENT_TEST_RESULT_STATUS");
    },
  });
  const [checkCate, setCheckCate] = React.useState(false);
  const handleOnClearClick = () => {
    reset({ ...initValues });
    setCheckCate(false);
    navigatorIPDListsref();
    navigatorOPDListsref();
  };
  React.useEffect(() => {
    if (
      (tabValue === "OPD" && navigatorOPDListserror) ||
      isnavigatorOPDListsFetching
    ) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: "Loading...",
        navFlag: "LOAD",
        forceKey: +new Date(),
      }));
    } else if (
      (tabValue === "IPD" && isnavigatorIPDListsFetching) ||
      navigatorIPDListserror
    ) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: "Loading...",
        navFlag: "LOAD",
        forceKey: +new Date(),
      }));
    } else if (tabValue === "OPD" && isnavigatorOPDListsError) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: `Something Went Wrong`,
        navFlag: "ERROR",
        forceKey: +new Date(),
      }));
    } else if (tabValue === "IPD" && isNavigatorIPDListsError) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: `Something Went Wrong`,
        navFlag: "ERROR",
        forceKey: +new Date(),
      }));
    } else if (tabValue === "OPD" && isnavigatorOPDListsFetching === false) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: `Count : ${
          navigatorOPDLists.data ? navigatorOPDLists.data.length : 0
        }`,
        navFlag: "LOADED",
        forceKey: +new Date(),
      }));
    } else if (tabValue === "IPD" && isnavigatorIPDListsFetching === false) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: `Count : ${
          navigatorIPDLists.data ? navigatorIPDLists.data.length : 0
        }`,
        navFlag: "LOADED",
        forceKey: +new Date(),
      }));
    }
  }, [
    isnavigatorOPDListsFetching,
    navigatorOPDListserror,
    navigatorOPDLists,
    navigatorIPDLists,
  ]);
  const handlOnInfoClose = () => {
    setClickInfo({
      ...clickInfo,
      isPopper: false,
      removeIndex: 0,
      referenceElement: null,
      bill_header_id: 0,
      temp_bill: "",
    });
  };
  const handleOnEdit = React.useCallback(
    (data: INavigatorData) => {
      router.push(
        `/DMS/dms_radiology_test_result_entry?billing_number=${data?.billing_number}&bill_type=${tabValue}&billing_header_id=${data?.billing_header_id}&billing_date=${data?.billing_date}&patient_test_result_id=${data?.patient_test_result_id}`,
      );
    },
    [router, tabValue],
  );
  const navFloatInfo = clickInfo.isPopper && (
    <React.Fragment>
      <Dms_info_floating_seg
        clickInfoData={clickInfoData}
        clickInfo={clickInfo}
        handleClickInfoCallback={handleClickInfoCallback}
        handlOnInfoClose={handlOnInfoClose}
        navigatorList={[]}
        billing_number={clickInfo?.temp_bill}
        isLoading={false}
        NavData={
          tabValue === "OPD"
            ? navigatorOPDLists?.data
            : tabValue === "IPD"
              ? navigatorIPDLists?.data
              : navigatorList
        }
      />
    </React.Fragment>
  );
  return (
    <FormProvider {...formMethods}>
      <Stack sx={{ flexDirection: "column", flexGrow: 1, height: "100%" }}>
        <Box
          sx={{
            borderRadius: "sm",
            background: "#d0ecf4",
            px: 0.5,
            py: 0.45,
          }}
          about="Nav Header"
        >
          <Stack sx={{ flexDirection: "row", justifyContent: "space-between" }}>
            <Typography level="title-sm" color="primary">
              Navigator
            </Typography>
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
                {segmentProperties.navLabel}
              </Typography>
            </AnimatePresence>
          </Stack>
          {columns?.tabs_test_types.column_visibility && (
            <Dms_radiology_test_result_nav_tabs_seg
              tabValueCallback={tabValueCallback}
            />
          )}
          <ListDivider inset="gutter" sx={{ mb: 1 }}></ListDivider>
          <Grid container sx={containerSpacing2CSS}>
            {columns?.dt_from_date.column_visibility && (
              <Grid sm={5}>
                <DateTimePickerRF
                  name="dt_from_date"
                  title={columns?.dt_from_date?.column_display_name_1}
                  format={"dd/MM/yyyy HH:mm"}
                  variant="outlined"
                  ampm={false}
                ></DateTimePickerRF>
              </Grid>
            )}
            {columns?.dt_to_date?.column_visibility && (
              <Grid sm={5}>
                <DateTimePickerRF
                  name="dt_to_date"
                  title={columns?.dt_to_date?.column_display_name_1}
                  format={"dd/MM/yyyy HH:mm"}
                  ampm={false}
                  variant="outlined"
                ></DateTimePickerRF>
              </Grid>
            )}
            {columns?.btn_advance_filter?.column_visibility && (
              <Grid sm={2} display={"flex"} alignItems={"flex-end"}>
                <IconButton
                  onClick={() => setClickFilter(!clickFilter)}
                  variant="soft"
                  color={clickFilter === true ? "primary" : "neutral"}
                >
                  <Stack direction={"row"}>
                    <FilterAltIcon fontSize="small" />
                    <KeyboardArrowDownIcon
                      fontSize="small"
                      sx={
                        clickFilter
                          ? { transform: "rotate(180deg)" }
                          : { transform: "0deg" }
                      }
                    />
                  </Stack>
                </IconButton>
              </Grid>
            )}
            {clickFilter === true && (
              <Grid container sx={containerSpacing2CSS} xs={12}>
                {columns?.ddl_category?.column_visibility && (
                  <Grid xs={12} sm={12}>
                    <SelectRF
                      name="ddl_category"
                      label={columns?.ddl_category?.column_display_name_1}
                      title={columns?.ddl_category?.column_tool_tip ?? ""}
                      placeholder={
                        columns?.ddl_category?.column_place_holder ?? ""
                      }
                      multiple
                    >
                      {departmentData?.data?.map(
                        (
                          dept: {
                            department_name: string;
                            department_id: string;
                          },
                          index: number,
                        ) => (
                          <Option
                            key={dept.department_id}
                            value={dept.department_id}
                            label={dept.department_name}
                          >
                            <Checkbox
                              overlay
                              label={dept.department_name}
                            ></Checkbox>
                          </Option>
                        ),
                      )}
                    </SelectRF>
                  </Grid>
                )}
                {columns?.ddl_entry_status?.column_visibility && (
                  <Grid xs={12} sm={12}>
                    <SelectRF
                      name="ddl_entry_status"
                      label={columns?.ddl_entry_status?.column_display_name_1}
                      title={columns?.ddl_entry_status?.column_tool_tip}
                      placeholder={
                        columns?.ddl_entry_status?.column_place_holder
                      }
                      multiple
                    >
                      {saveStatusList?.data?.map(
                        (
                          data: { description: string; code: string },
                          index: number,
                        ) => (
                          <Option
                            key={data?.code}
                            value={data.code}
                            label={data.description}
                          >
                            <Checkbox
                              overlay
                              label={data.description}
                            ></Checkbox>
                          </Option>
                        ),
                      )}
                    </SelectRF>
                  </Grid>
                )}
                {columns?.ddl_result_status?.column_visibility && (
                  <Grid xs={12} sm={12}>
                    <SelectRF
                      name="ddl_result_status"
                      label={columns?.ddl_result_status?.column_display_name_1}
                      title={columns?.ddl_result_status?.column_tool_tip ?? ""}
                      placeholder={
                        columns?.ddl_result_status?.column_place_holder ?? ""
                      }
                      multiple
                    >
                      {approvalStatusList?.data?.map(
                        (
                          data: { description: string; code: string },
                          index: number,
                        ) => (
                          <Option
                            key={data?.code}
                            value={data.code}
                            label={data.description}
                          >
                            <Checkbox
                              overlay
                              label={data.description}
                            ></Checkbox>
                          </Option>
                        ),
                      )}
                    </SelectRF>
                  </Grid>
                )}
              </Grid>
            )}
            {columns?.txt_search_key?.column_visibility && (
              <Grid sm={7}>
                <InputRF
                  name="txt_search_key"
                  label={columns?.txt_search_key?.column_display_name_1}
                  title={columns?.txt_search_key?.column_tool_tip ?? ""}
                  autoComplete="off"
                ></InputRF>
              </Grid>
            )}
            <Grid sm={5} display={"flex"} alignItems={"flex-end"}>
              <Stack
                sx={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignContent: "flex-end",
                  alignItems: "flex-end",
                  columnGap: 1,
                }}
              >
                {columns?.btn_search?.column_visibility && (
                  <Button
                    variant="soft"
                    color="warning"
                    sx={{ flexGrow: 1 }}
                    startDecorator={<SearchIcon />}
                    title={columns?.btn_search?.column_tool_tip ?? ""}
                    loading={
                      isnavigatorIPDListsLoading ||
                      isnavigatorIPDListsFetching ||
                      isnavigatorOPDListsLoading ||
                      isnavigatorOPDListsFetching
                    }
                    onClick={() => {
                      (navigatorOPDListsref(), navigatorIPDListsref());
                    }}
                  >
                    {columns?.btn_search?.column_display_name_1}
                  </Button>
                )}

                <IconButton
                  variant="soft"
                  color="danger"
                  onClick={handleOnClearClick}
                  title={"Clear"}
                >
                  <ClearAllIcon />
                </IconButton>
              </Stack>
            </Grid>
          </Grid>
        </Box>

        <Virtuoso
          className="scrollbox"
          data={navigatorList ?? []}
          components={MUIComponents}
          style={{ flexGrow: 1 }}
          itemContent={(index) => {
            const listaData = navigatorList[index];
            const isSelected =
              selectedIndex.Index === listaData.billing_number &&
              selectedIndex.type === tabValue;

            return (
              <React.Fragment>
                <ListItemButton
                  sx={{
                    backgroundColor: isSelected
                      ? "#DDE7EE"
                      : listaData?.valuecolor,
                  }}
                  onClick={() => {
                    handleOnEdit(listaData);
                    // handleOnEditData(listaData);
                    setSelectedIndex({
                      Index: listaData?.billing_number,
                      type: tabValue,
                    });
                  }}
                  // sx={{
                  //   backgroundColor: isSelected
                  //     ? "var(--Highlighter-Foreground-Color)"
                  //     : "transparent",
                  //   padding: "4px",
                  // }}
                >
                  <ListItemDecorator
                    sx={{ "--ListItemDecorator-size": "20px" }}
                  >
                    {index + 1}
                  </ListItemDecorator>
                  <ListItemContent sx={{ boxSizing: "border-box" }}>
                    <Grid container sx={{ paddingLeft: "1px" }}>
                      <Grid xs={12}>
                        <Tooltip
                          arrow
                          enterDelay={150}
                          enterNextDelay={100}
                          color="primary"
                          variant="soft"
                          placement="left"
                          title={
                            <PatientChipAT
                              patient_id={listaData?.patient_id}
                              showPopUp={true}
                              patient={{
                                patient_visitor_name: listaData?.patient_name,
                                gender: listaData?.gender,
                                ssn: listaData?.ssn,
                                age: Number(listaData?.age),
                              }}
                            />
                          }
                        >
                          <Typography level={"title-sm"}>
                            {listaData.patient_name} {" | "}
                            {listaData?.age?.split(" ")[0]} |{" "}
                            {listaData?.gender?.charAt(0)?.toUpperCase()}
                          </Typography>
                        </Tooltip>
                      </Grid>

                      <Grid xs={11}>
                        <Typography level="body-sm">
                          <Tooltip arrow title={"Billing Number"}>
                            <span>{listaData?.billing_number} </span>
                          </Tooltip>

                          {listaData.ssn ? (
                            <Tooltip arrow title={"UHID No."}>
                              <span>{" | " + listaData.ssn}</span>
                            </Tooltip>
                          ) : (
                            ""
                          )}
                          {listaData?.billing_date ? (
                            <Tooltip arrow title={"Billing Date"}>
                              <span>{" | " + listaData?.billing_date}</span>
                            </Tooltip>
                          ) : (
                            ""
                          )}
                        </Typography>
                      </Grid>

                      <Grid xs={1}>
                        <Link
                          sx={{
                            color: "#0e7490",
                            display: "flex",
                            opacity: "0.75",
                          }}
                          ref={
                            clickInfo.removeIndex === index
                              ? clickInfoId?.setReference
                              : null
                          }
                          onClick={(
                            event: React.MouseEvent<HTMLAnchorElement>,
                          ) => {
                            event.stopPropagation();
                            setClickInfoData(listaData.opd_bill_no);
                            setClickInfo({
                              ...clickInfo,
                              isPopper: true,
                              removeIndex: index,
                              referenceElement: event.currentTarget,
                              bill_header_id: listaData?.billing_header_id,
                              temp_bill: listaData?.billing_number,
                            });
                          }}
                        >
                          <InfoIcon sx={{ fontSize: "17px" }} />
                        </Link>
                      </Grid>
                    </Grid>
                  </ListItemContent>
                </ListItemButton>
              </React.Fragment>
            );
          }}
        />
      </Stack>{" "}
      {navFloatInfo}
    </FormProvider>
  );
};
export default React.memo(Dms_radiology_test_result_navigator_seg);
Dms_radiology_test_result_navigator_seg.displayName =
  "Dms_radiology_test_result_navigator_seg";
