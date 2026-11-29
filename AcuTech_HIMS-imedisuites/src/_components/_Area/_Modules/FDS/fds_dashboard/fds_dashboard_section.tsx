"use client";
import * as React from "react";
import {
  Layout,
  Responsive,
  ResponsiveProps,
  WidthProvider,
} from "react-grid-layout";
import "react-grid-layout/css/styles.css";
import "react-resizable/css/styles.css";
import { Box, Button, IconButton, Stack, Typography } from "@mui/joy";
import SaveIcon from "@mui/icons-material/Save";
import { CustomPageLoadError } from "@acutech_utils/uErrors/CustomPageLoadError";
import { useQuery } from "@tanstack/react-query";
import {
  GetUserFormRuleEP,
  IInsertUpdateUserColumnRulesEP,
  InsertUpdateUserColumnRulesEP,
} from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import {
  IRuleFilterValue,
  ISegmentColumnValue,
} from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";
import {
  headerBoxFluid1CSS,
  headerStackFluid1CSS,
} from "@acutech_appearance/customStyle";
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import ReplayIcon from "@mui/icons-material/Replay";
import { v4 as uuidv4 } from "uuid";
import { toast } from "react-toastify";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import {
  IFdsDashboardColumnDetails,
  IFdsDashboardColumnList,
  IFdsDashboardTabDetails,
} from "./ifds_dashboard_section";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";

import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import ButtonContainer from "@acutech_CONTAINTER/ButtonContainer";
import Fds_dashboard_filter from "./fds_dashboard_filter";
import Loader1 from "../../../../_Layouts/Loader1";
import Fds_dashboard_new_registration_sgm from "./fds_dashboard_new_registration_sgm";
import { GetDashboardStatistics01EP } from "@acutech_WEP_GLOBAL/FDS/fds_dashboardWEB/fds_dashboardWEB";
import StaticLayoutSet1, {
  ISaveFlag,
  IStatic1OnHandleProps,
  StaticCardViewType,
} from "../../../../_Layouts/StaticLayoutSet1";
import Fds_dashboard_opd_consultation_sgm from "./fds_dashboard_opd_consultation_sgm";
import { ICustomLayout, ILayoutRes } from "../../../../Interface/IDashboard";
import Hcs_dashboard_admission_sgm from "@acutech_modules/HCS/hcs_dashboard/hcs_dashboard_admission_sgm";
import Hcs_dashboard_beds_sgm from "@acutech_modules/HCS/hcs_dashboard/hcs_dashboard_beds_sgm";
import Bms_dashboard_opd_bill_amt from "@acutech_modules/BMS/bms_dashboard/bms_dashboard_opd_bill_amt";
import Bms_dashboard_dues_amt from "@acutech_modules/BMS/bms_dashboard/bms_dashboard_dues_amt";
import { format } from "date-fns";
import { useMediaQuery, useTheme } from "@mui/material";
import Bms_dashbord_collection_detail_sgm from "@acutech_modules/BMS/bms_dashboard/bms_dashbord_collection_detail_sgm";
import Hcs_dashboard_discharge_sgm from "@acutech_modules/HCS/hcs_dashboard/hcs_dashboard_discharge_sgm";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";

ChartJS.register(
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Title,
  Tooltip,
  Legend,
);

const ResponsiveReactGridLayout = WidthProvider(Responsive);
interface IProps {
  userPermission: IPermissionData | undefined;
}
const Fds_dashboard_section = (props: IProps) => {
  const { SessionUser, isAuthLoading } = useCheckAuthentication();
  const [filterProp, setFilterProp] = React.useState({
    from_date: new Date(),
    to_date: new Date(),
  });

  const [sectionProperty, setSectionProperties] = React.useState({
    isNewLoading: false,
    isSavingLoading: false,
    sectionKey: uuidv4(),
  });
  const [formTabDataRes, setFormTabData] = React.useState<
    IFdsDashboardColumnList[]
  >();

  const theme = useTheme();
  const isMobileOrTablet = useMediaQuery(theme.breakpoints.down("md"));
  // const screenSize = React.useMemo(() => {
  //   if (useMediaQuery(theme.breakpoints.only("xs"))) return "xs";
  //   if (useMediaQuery(theme.breakpoints.only("sm"))) return "sm";
  //   if (useMediaQuery(theme.breakpoints.only("md"))) return "md";
  //   if (useMediaQuery(theme.breakpoints.only("lg"))) return "lg";
  //   return "xl"; // Default
  // }, [theme]);
  // const screenSize = useMediaQuery(theme?.breakpoints.only("xs"))
  //   ? "xs"
  //   : useMediaQuery(theme?.breakpoints.only("sm"))
  //   ? "sm"
  //   : useMediaQuery(theme?.breakpoints.only("md"))
  //   ? "md"
  //   : useMediaQuery(theme?.breakpoints.only("lg"))
  //   ? "lg"
  //   : "xl"; // Default to xl if none match
  // console.log("screenSize", screenSize);

  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isFormFetching,
    isError: isFormError,
    isRefetching: isFormRefetching,
    refetch,
  } = useQuery<{ [index: string]: ICustomLayout[] } | null>({
    queryKey: [
      "DashboardDataQuery-fds_dashboard",
      sectionProperty.sectionKey,
      isMobileOrTablet,
    ],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("fds_dashboard");

      if (res) {
        const data = res?.data[0];

        setFormTabData(data?.tabs ?? []);
        const filterdData =
          data &&
          data?.tabs?.filter(
            (item: IFdsDashboardTabDetails) => item?.tab_visibility === true,
          );

        const rr: { [index: string]: ICustomLayout[] } = {
          lg:
            filterdData &&
            filterdData?.map((item: IFdsDashboardTabDetails, index: number) => {
              const filterOption: IRuleFilterValue =
                item?.tab_filter_values && item?.tab_filter_values !== ""
                  ? JSON.parse(item?.tab_filter_values)
                  : undefined;

              const t: ICustomLayout = {
                x: filterOption?.x as number,
                y: filterOption?.y as number,
                minH: filterOption?.min_height as number,
                minW: filterOption?.min_width as number,
                w: filterOption?.width as number,
                h: filterOption?.height as number,
                i: index?.toString(),
                static: isMobileOrTablet ? true : filterOption?.is_static,
                segment_code: item?.tab_internal_control_id,
                sequence: item?.tab_sequence_no as number,
                title: item?.tab_display_name_1 as string,
                filter_option: filterOption,
                columns: item?.columns as ISegmentColumnValue[] | undefined,
                default_mode: item?.tab_default_mode as string,
                column_form_rule_id: data?.column_form_rule_id ?? 0,
                tab_column_rule_id: item?.tab_column_rule_id as number,
              };

              return t;
            }),
        };

        return rr ?? [];
      } else {
        return {};
      }
    },
  });

  console.log("isMobileOrTablet-", isMobileOrTablet);

  if (isFormError) {
    throw new CustomPageLoadError(
      "SERVER_ERROR",
      "E0001",
      "DashboardDataQuery",
      "Dashboard_sample_section",
      null,
      "System error message",
      "Custom",
      "Oh no! Something went wrong.",
    );
  }

  const [layouts, setLayouts] = React.useState<{
    [index: string]: ICustomLayout[];
  }>();

  React.useEffect(() => {
    if (formData) {
      setLayouts(formData);
    }
  }, [formData]);

  const [currentBreakpoint, setCurrentBreakpoint] = React.useState<string>(
    "lg",
  );
  const [compactType, setCompactType] = React.useState<
    "vertical" | "horizontal"
  >("vertical");
  const [mounted, setMounted] = React.useState(true);

  const [toolbox, setToolbox] = React.useState<{ [index: string]: any[] }>({
    lg: [],
  });

  const onBreakpointChange = (breakpoint: any) => {
    setCurrentBreakpoint(breakpoint);
    setToolbox({
      ...toolbox,
      [breakpoint]: toolbox[breakpoint] || toolbox[currentBreakpoint] || [],
    });
  };

  const onLayoutChange = (
    layout: Layout[],
    newLayouts: { [key: string]: Layout[] },
  ) => {
    setLayouts((prevLayouts) => {
      const updatedLayouts = { ...prevLayouts };

      Object.keys(newLayouts).forEach((bp) => {
        updatedLayouts[bp] = newLayouts[bp].map((newItem) => {
          const existingItem =
            prevLayouts &&
            prevLayouts[bp]?.find((item) => item?.i === newItem?.i);

          return {
            ...newItem,
            segment_code: existingItem?.segment_code,
            sequence: existingItem?.sequence ?? 0,
            title: existingItem?.title as string,
            filter_option: existingItem?.filter_option as IRuleFilterValue,
            columns: existingItem?.columns,
            default_mode: existingItem?.default_mode as string,
            column_form_rule_id: existingItem?.column_form_rule_id as number,
            tab_column_rule_id: existingItem?.tab_column_rule_id as number,
          };
        });
      });

      return updatedLayouts;
    });
  };

  const defaultProps: ResponsiveProps = {
    className: "layout",
    rowHeight: 30,
    cols: { lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 },
    breakpoints: { lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 },
    containerPadding: [0, 0],
  };

  console.log("onHandleSaveButton", layouts, "--", formData);

  const onHandleSaveButton = async ({
    internalControlId,
    index,
    flag,
    isHide,
    isPin,
  }: {
    internalControlId?: string;
    index?: number;
    flag?: ISaveFlag;
    isPin?: boolean;
    isHide?: boolean;
  }) => {
    let xRes: ILayoutRes[] = [];
    // debugger;
    // console.log("screenSize", screenSize);
    // const sType = screenSize;

    // let vLayout = layouts?.lg;
    // if (sType === "xs") {
    //   vLayout = layouts?.xs;
    // } else if (sType === "sm") {
    //   vLayout = layouts?.sm;
    // } else if (sType === "md") {
    //   vLayout = layouts?.md;
    // } else {
    //   vLayout = layouts?.lg;
    // }

    layouts &&
      layouts?.lg?.forEach((x: ICustomLayout) => {
        const columFormRuleId = x?.column_form_rule_id;

        const vTab =
          formTabDataRes &&
          formTabDataRes?.find(
            (d) => d?.tab_column_rule_id === x?.tab_column_rule_id,
          );
        let tabVisibilty = vTab?.tab_visibility ?? true;

        let isStatic = x?.static as boolean;

        if (
          flag === "HIDE" &&
          internalControlId === vTab?.tab_internal_control_id
        ) {
          tabVisibilty = isHide as boolean;
        }

        if (
          flag === "PIN" &&
          internalControlId === vTab?.tab_internal_control_id
        ) {
          isStatic = isPin as boolean;
        }

        const filterOption: IRuleFilterValue = {
          min_height: x?.minH,
          min_width: x?.minW,
          height: x?.h,
          width: x?.w ?? 0,
          max_height: x?.maxH ?? 0,
          max_width: x?.maxW ?? 0,
          is_static: isStatic,
          is_expanded: x?.filter_option?.is_expanded,
          x: x?.x,
          y: x?.y,
          card_type: x?.filter_option?.card_type,
        };

        const tabDt: ILayoutRes = {
          column_form_rule_id: columFormRuleId,
          column_not_null: false,
          filter_values: filterOption,
          column_rule_id: x?.tab_column_rule_id,
          column_visibility: tabVisibilty,
          default_mode: x?.default_mode ?? "",
          display_name_1: vTab?.tab_display_name_1 ?? "",
          tool_tip: null,
          is_header: vTab?.tab_is_header ?? false,
          is_tab: vTab?.tab_is_tab ?? false,
          status_new: true,
          internal_control_id: vTab?.tab_internal_control_id ?? "",
          internal_label_id: vTab?.tab_internal_label_id as string,
          internal_tab_id: vTab?.internal_tab_id as string,
          tab_name: vTab?.tab_name ?? "",
          sequence: vTab?.tab_sequence_no ?? 0,
        };

        xRes?.push(tabDt);

        x?.columns?.forEach((y: ISegmentColumnValue) => {
          const yData: ILayoutRes = {
            column_form_rule_id: columFormRuleId,
            column_not_null: false,
            filter_values: null,
            column_rule_id: y?.column_rule_id,
            column_visibility: y?.column_visibility,
            default_mode: y?.default_mode ?? "",
            display_name_1: y?.column_display_name_1 ?? "",
            tool_tip: y?.column_tool_tip ?? "",
            is_header: true,
            is_tab: false,
            status_new: true,
            internal_control_id: y?.column_internal_control_id,
            internal_label_id: y?.column_internal_label_id,
            internal_tab_id: null,
            tab_name: y?.column_table_name,
            sequence: y?.column_sequence_no,
          };

          xRes.push(yData);
        });
      });

    try {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: true,
      }));

      const vObj: IInsertUpdateUserColumnRulesEP = {
        dashboard_json: JSON.stringify(xRes),
        status: true,
        user_id: SessionUser.user_id ?? 0,
        org_id: SessionUser?.org_id,
        installation_id: SessionUser?.installation_id,
      };

      const res = await InsertUpdateUserColumnRulesEP(vObj);

      if (res) {
        const action = res?.action;
        toast[action as "success"](res?.title);

        if (res?.action === "success") {
          if (flag === "HIDE" || flag === "PIN") {
            setSectionProperties((prev) => ({
              ...prev,
              sectionKey: uuidv4(),
            }));
          }
        }
      } else {
        toast.error("Something went wrong. Please try again");
      }

      console.log("layouts-data", xRes);
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
      }));
    }
  };

  const onHandleSearchClick = React.useCallback(
    (fromDate: Date, toDate: Date) => {
      setFilterProp({
        from_date: fromDate,
        to_date: fromDate,
      });
    },
    [],
  );

  if (
    isAuthLoading === true ||
    (isFormLoading === true && isFormError === false)
  ) {
    return (
      <Loader1
        msg={isFormLoading === true ? "Loading..." : "Checking Authorization"}
      ></Loader1>
    );
  }

  const getSegmentByTabName = (
    tab_details: IFdsDashboardTabDetails,
    item: ICustomLayout,
    onHandleSaveButton: (data: IStatic1OnHandleProps) => void,
  ): React.ReactNode => {
    const tabName = tab_details?.tab_name;

    if (tabName === "tab_new_registration") {
      return (
        <Fds_dashboard_new_registration_sgm
          tab_details={tab_details}
          item={item}
          onHandleSaveButton={onHandleSaveButton}
          fromDate={filterProp?.from_date}
          toDate={filterProp?.to_date}
          isMobileOrTablet={isMobileOrTablet}
        ></Fds_dashboard_new_registration_sgm>
      );
    } else if (tabName === "tab_opd_consultation") {
      return (
        <Fds_dashboard_opd_consultation_sgm
          tab_details={tab_details}
          item={item}
          onHandleSaveButton={onHandleSaveButton}
          fromDate={filterProp?.from_date}
          toDate={filterProp?.to_date}
          isMobileOrTablet={isMobileOrTablet}
        ></Fds_dashboard_opd_consultation_sgm>
      );
    } else if (tabName === "tab_admission") {
      return (
        <Hcs_dashboard_admission_sgm
          tab_details={tab_details}
          item={item}
          onHandleSaveButton={onHandleSaveButton}
          fromDate={filterProp?.from_date}
          toDate={filterProp?.to_date}
          isMobileOrTablet={isMobileOrTablet}
        ></Hcs_dashboard_admission_sgm>
      );
    } else if (tabName === "tab_beds") {
      return (
        <Hcs_dashboard_beds_sgm
          tab_details={tab_details}
          item={item}
          onHandleSaveButton={onHandleSaveButton}
          fromDate={filterProp?.from_date}
          toDate={filterProp?.to_date}
          isMobileOrTablet={isMobileOrTablet}
        ></Hcs_dashboard_beds_sgm>
      );
    } else if (tabName === "tab_opd_billing_amount") {
      return (
        <Bms_dashboard_opd_bill_amt
          tab_details={tab_details}
          item={item}
          onHandleSaveButton={onHandleSaveButton}
          fromDate={filterProp?.from_date}
          toDate={filterProp?.to_date}
          isMobileOrTablet={isMobileOrTablet}
        ></Bms_dashboard_opd_bill_amt>
      );
    } else if (tabName === "tab_opd_duse") {
      return (
        <Bms_dashboard_dues_amt
          tab_details={tab_details}
          item={item}
          onHandleSaveButton={onHandleSaveButton}
          fromDate={filterProp?.from_date}
          toDate={filterProp?.to_date}
          isMobileOrTablet={isMobileOrTablet}
        ></Bms_dashboard_dues_amt>
      );
    } else if (tabName === "tab_collection_detail") {
      return (
        <Bms_dashbord_collection_detail_sgm
          tab_details={tab_details}
          item={item}
          onHandleSaveButton={onHandleSaveButton}
          fromDate={filterProp?.from_date}
          toDate={filterProp?.to_date}
          isMobileOrTablet={isMobileOrTablet}
        ></Bms_dashbord_collection_detail_sgm>
      );
    } else if (tabName === "tab_discharge_detail") {
      return (
        <Hcs_dashboard_discharge_sgm
          tab_details={tab_details}
          item={item}
          onHandleSaveButton={onHandleSaveButton}
          fromDate={filterProp?.from_date}
          toDate={filterProp?.to_date}
          isMobileOrTablet={isMobileOrTablet}
        ></Hcs_dashboard_discharge_sgm>
      );
    } else {
      return (
        <StaticLayoutSet1
          card_type={"LIGHT_RED"}
          topToolBarVisible={false}
          card_header_title={tab_details?.tab_display_name_1 ?? ""}
        >
          <Stack
            sx={{
              height: "100%",
              justifyContent: "center",
              alignItems: "center",
            }}
            spacing={3}
          >
            <Typography level="body-md" color="danger">
              Segment Not Available
            </Typography>

            <IconButton>
              <ErrorOutlineIcon
                color="error"
                sx={{
                  fontSize: "60px",
                }}
              ></ErrorOutlineIcon>
            </IconButton>

            <Typography level="body-sm" color="danger" fontWeight={"bolder"}>
              Incorrect Tab Name
            </Typography>
          </Stack>
        </StaticLayoutSet1>
      );
    }
  };

  return (
    <React.Fragment>
      {isFormError ? (
        <Button
          sx={{ alignSelf: "center", my: 1, mx: 1 }}
          startDecorator={<ReplayIcon></ReplayIcon>}
          variant="soft"
          loading={isFormLoading || isFormFetching || isFormRefetching}
          color="warning"
          onClick={() => {
            setSectionProperties((prev) => ({
              ...prev,
              sectionKey: uuidv4(),
            }));
          }}
        >
          Reload
        </Button>
      ) : (
        <Stack sx={{ flexDirection: "row", gap: "12px" }}>
          <Stack sx={{ flexDirection: "column", gap: "12px", flexGrow: 1 }}>
            <ActionContainer renderFilters={undefined} renderMain={undefined}>
              <Stack about="actionstack" sx={headerStackFluid1CSS}>
                <Box about="fluidbox" sx={headerBoxFluid1CSS}>
                  <Fds_dashboard_filter
                    onHandleSearchClick={onHandleSearchClick}
                  ></Fds_dashboard_filter>
                </Box>

                {!isMobileOrTablet && true && (
                  <ButtonContainer
                    P_ButtonSet={{
                      isSaveVisible: false,
                      isNewVisible: false,
                      isSaveandNewVisible: false,
                      isSaveandOPDVisible: false,
                      isPrintVisible: false,
                      isWhoVisible: false,
                      isAuditVisible: false,
                    }}
                  >
                    {props?.userPermission?.add_allowed && (
                      <Button
                        loading={sectionProperty?.isSavingLoading}
                        size="sm"
                        color="primary"
                        loadingPosition="center"
                        onClick={() => {
                          onHandleSaveButton({});
                        }}
                        startDecorator={<SaveIcon fontSize="small" />}
                        variant="solid"
                      >
                        Save Layout
                      </Button>
                    )}
                  </ButtonContainer>
                )}
              </Stack>
            </ActionContainer>

            <Box
              key={sectionProperty.sectionKey}
              sx={{
                "& .react-resizable-handle": {
                  zIndex: 99999,
                },
              }}
            >
              <ResponsiveReactGridLayout
                {...defaultProps}
                layouts={layouts}
                measureBeforeMount={false}
                useCSSTransforms={mounted}
                compactType={compactType}
                preventCollision={!compactType}
                onLayoutChange={onLayoutChange}
                onBreakpointChange={onBreakpointChange}
                isDroppable
                draggableCancel=".draggableCancel"
                isDraggable={!isMobileOrTablet}
                isResizable={!isMobileOrTablet}
              >
                {layouts?.lg?.map((item: ICustomLayout, index: number) => {
                  const tabObj =
                    formTabDataRes &&
                    formTabDataRes?.find(
                      (x) => x?.tab_column_rule_id === item?.tab_column_rule_id,
                    );

                  const keyValuePair:
                    | IFdsDashboardColumnDetails
                    | undefined = tabObj?.columns?.reduce(
                    (
                      acc: IFdsDashboardColumnDetails,
                      item: ISegmentColumnValue,
                    ) => {
                      acc[
                        item.column_internal_control_id as keyof IFdsDashboardColumnDetails
                      ] = item;
                      return acc;
                    },
                    {} as IFdsDashboardColumnDetails,
                  );

                  const data = {
                    ...tabObj,
                    columns: keyValuePair,
                  };

                  console.log("keyValuePair-", data);

                  return (
                    <Box key={item?.i} className={item?.static ? "static" : ""}>
                      {getSegmentByTabName(
                        data as IFdsDashboardTabDetails,
                        item,
                        onHandleSaveButton,
                      )}
                    </Box>
                  );
                })}
              </ResponsiveReactGridLayout>
            </Box>
          </Stack>
        </Stack>
      )}
    </React.Fragment>
  );
};

export default React.memo(Fds_dashboard_section);
Fds_dashboard_section.displayName = "Fds_dashboard_section";
