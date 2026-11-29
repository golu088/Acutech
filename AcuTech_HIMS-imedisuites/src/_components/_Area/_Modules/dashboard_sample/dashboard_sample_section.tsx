//@ts-nocheck
//@ts-ignore
import * as React from "react";
import {
  Layout,
  Responsive,
  ResponsiveProps,
  WidthProvider,
} from "react-grid-layout";
import "react-grid-layout/css/styles.css";
import "react-resizable/css/styles.css";
import { Box, Button, IconButton, Stack, Tooltip } from "@mui/joy";
import {
  IAdditonalProps,
  IDashboardTabDetails,
  IFieldType,
  ILayoutRes,
  IStatistics01,
} from "./idashboard_sample";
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
  ISegmentTabs,
} from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";
import LayoutSet2 from "../../../_Layouts/LayoutSet2";
import { SxProps } from "@mui/material";
import ToggleButtonGroupRF from "@acutech_lib/ToggleButtonGroupRF";
import {
  headerStackFluid1CSS,
  toggleButton1CSS,
} from "@acutech_appearance/customStyle";
import TableRowsIcon from "@mui/icons-material/TableRows";
import LegendToggleIcon from "@mui/icons-material/LegendToggle";
import { FormProvider, useForm } from "react-hook-form";
import dynamic from "next/dynamic";
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import ButtonContainer, {
  buttonCodes,
} from "@acutech_CONTAINTER/ButtonContainer";
import ReplayIcon from "@mui/icons-material/Replay";
import { v4 as uuidv4 } from "uuid";
import { toast } from "react-toastify";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { ItemTypes } from "@acutech_lib/DraggableWrapper";

const Dashboard_sample_line_chart = dynamic(() =>
  import("./dashboard_sample_line_chart")
);

const Dashboard_sample_pie_chart = dynamic(() =>
  import("./dashboard_sample_pie_chart")
);

const Dashboard_sample_table_view = dynamic(() =>
  import("./dashboard_sample_table_view")
);

type IListProps = Layout & IAdditonalProps;

const ResponsiveReactGridLayout = WidthProvider(Responsive);

const accSx: SxProps = {
  height: "100%",
  "& .MuiAccordionDetails-root": {
    height: "100%",
    "& .MuiBox-root": {
      height: "100%",
    },
  },
};
interface IDefaultValue {
  tgl_btn_view_type_code: IFieldType;
}

const ListItemI = ({
  item,
  onHandleModeCharge,
  countData,
}: {
  item: IListProps;
  onHandleModeCharge: (item: IListProps) => void;
  countData: IStatistics01;
}) => {
  const defaultValue: IDefaultValue = {
    tgl_btn_view_type_code:
      (item?.default_mode as IFieldType) ?? "tgl_btn_graphics",
  };

  const formMethods = useForm<IDefaultValue>({
    mode: "onBlur",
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

  const vViewTypeCode: IFieldType = watch("tgl_btn_view_type_code");

  console.log("tgl_btn_view_type_code-", item);

  const getIcon = (type: IFieldType) => {
    if (type === "tgl_btn_graphics") {
      return <LegendToggleIcon fontSize="small" />;
    } else if (type === "tgl_btn_table") {
      return (
        <TableRowsIcon
          sx={{
            fontSize: "16px",
          }}
        />
      );
    }
  };

  const filteredColumn:
    | ISegmentColumnValue[]
    | undefined = React.useMemo(() => {
      const filtered =
        item &&
        item?.columns?.filter(
          (x: ISegmentColumnValue) => x?.column_visibility === true
        );
      return filtered?.sort(
        (a: ISegmentColumnValue, b: ISegmentColumnValue) =>
          a?.column_sequence_no - b?.column_sequence_no
      );
    }, [item]);

  React.useEffect(() => {
    onHandleModeCharge &&
      onHandleModeCharge({ ...item, default_mode: vViewTypeCode });
  }, [vViewTypeCode]);

  return (
    <FormProvider {...formMethods}>
      <LayoutSet2
        title={item?.title ?? ""}
        expanded={true}
        containerClassName="draggableCancel"
        box1ClassName="draggableCancel"
        disabledExpendable={true}
        accordionSx={{
          ...accSx,
          "& #layoutset_box1": {
            overflow: "scroll",
          },
          "& .MuiAccordionDetails-content": {
            padding: 0,
            "& #layoutset_box1": {
              padding: 0,
            },
          },
        }}
        toolbar={
          <ToggleButtonGroupRF
            className="draggableCancel"
            name={"tgl_btn_view_type_code"}
            color="primary"
            variant="soft"
            togglesx={{
              ...toggleButton1CSS,
            }}
            completelyHideLabel ={true}
          >
            {filteredColumn?.map((x: ISegmentColumnValue) => {
              return (
                <Tooltip
                  key={x?.column_rule_id}
                  title={x?.column_tool_tip}
                  arrow
                >
                  <IconButton
                    size="sm"
                    value={x?.column_internal_control_id}
                    sx={{
                      minHeight: "23px",
                    }}
                  >
                    {getIcon(x?.column_internal_control_id as IFieldType)}
                  </IconButton>
                </Tooltip>
              );
            })}
          </ToggleButtonGroupRF>
        }
      >
        {item.segment_code === "tab_pie_chart" ? (
          <React.Fragment>
            {vViewTypeCode === "tgl_btn_graphics" ? (
              <Dashboard_sample_pie_chart
                countData={countData}
              ></Dashboard_sample_pie_chart>
            ) : (
              <Dashboard_sample_table_view></Dashboard_sample_table_view>
            )}
          </React.Fragment>
        ) : item.segment_code === "tgl_btn_table" ? (
          <React.Fragment>
            {vViewTypeCode === "tgl_btn_graphics" ? (
              <Dashboard_sample_line_chart
                countData={countData}
              ></Dashboard_sample_line_chart>
            ) : (
              <Dashboard_sample_table_view></Dashboard_sample_table_view>
            )}
          </React.Fragment>
        ) : item.segment_code === "tab_table_view" ? (
          <Dashboard_sample_table_view></Dashboard_sample_table_view>
        ) : (
          <React.Fragment>
            {vViewTypeCode === "tgl_btn_graphics" ? (
              <Dashboard_sample_line_chart
                countData={countData}
              ></Dashboard_sample_line_chart>
            ) : (
              <Dashboard_sample_table_view></Dashboard_sample_table_view>
            )}
          </React.Fragment>
        )}
      </LayoutSet2>
    </FormProvider>
  );
};

const exampleData: IStatistics01 = {
  new_consult: {
    count: 3674,
    chart_list: [
      {
        date: "2023-03-31",
        count: 1,
      },
      {
        date: "2023-04-01",
        count: 7,
      },
      {
        date: "2023-04-03",
        count: 14,
      },
      {
        date: "2023-04-04",
        count: 19,
      },
      {
        date: "2023-04-05",
        count: 16,
      },
    ],
  },
  revisit_consult: {
    count: 391,
    chart_list: [
      {
        date: "2023-04-01",
        count: 2,
      },
      {
        date: "2023-04-04",
        count: 4,
      },
      {
        date: "2023-04-05",
        count: 2,
      },
      {
        date: "2023-04-07",
        count: 2,
      },
      {
        date: "2023-04-08",
        count: 2,
      },
    ],
  },
  services: {
    count: 2940,
    chart_list: [
      {
        date: "2023-03-31",
        count: 14,
      },
      {
        date: "2023-04-01",
        count: 7,
      },
      {
        date: "2023-04-02",
        count: 4,
      },
      {
        date: "2023-04-03",
        count: 11,
      },
      {
        date: "2023-04-04",
        count: 14,
      },
    ],
  },
  registration: {
    count: 5342,
    chart_list: [
      {
        date: "2023-03-10",
        count: 1,
      },
      {
        date: "2023-03-12",
        count: 1,
      },
      {
        date: "2023-03-13",
        count: 1,
      },
      {
        date: "2023-03-14",
        count: 1,
      },
      {
        date: "2023-03-16",
        count: 1,
      },
    ],
  },
};

const Dashboard_sample_section = () => {
  const { SessionUser, isAuthLoading } = useCheckAuthentication();

  const [countData, setCountData] = React.useState<IStatistics01>(exampleData);

  const [sectionProperty, setSectionProperties] = React.useState({
    isNewLoading: false,
    isSavingLoading: false,
    sectionKey: uuidv4(),
  });
  const [formTabDataRes, setFormTabData] = React.useState<ISegmentTabs[]>();

  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isFormFetching,
    isError: isFormError,
    isRefetching: isFormRefetching,
    refetch,
  } = useQuery<{ [index: string]: IListProps[] } | null>({
    queryKey: ["DashboardDataQuery", sectionProperty.sectionKey],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("dashboard_sample");

      if (res) {
        const data = res?.data[0];
        setFormTabData(data?.tabs ?? []);
        const filterdData =
          data &&
          data?.tabs?.filter(
            (item: IDashboardTabDetails) => item?.tab_visibility === true
          );

        const rr: { [index: string]: IListProps[] } = {
          lg:
            filterdData &&
            filterdData?.map((item: IDashboardTabDetails, index: number) => {
              const filterOption: IRuleFilterValue =
                item?.tab_filter_values && item?.tab_filter_values !== ""
                  ? JSON.parse(item?.tab_filter_values)
                  : undefined;

              const t: IListProps = {
                x: filterOption?.x as number,
                y: filterOption?.y as number,
                minH: filterOption?.min_height as number,
                minW: filterOption?.min_width as number,
                w: filterOption?.width as number,
                h: filterOption?.height as number,
                i: index?.toString(),
                static: filterOption?.is_static,
                segment_code: item?.tab_internal_control_id as IFieldType,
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

  if (isFormError) {
    throw new CustomPageLoadError(
      "SERVER_ERROR",
      "E0001",
      "DashboardDataQuery",
      "Dashboard_sample_section",
      null,
      "System error message",
      "Custom",
      "Oh no! Something went wrong."
    );
  }

  const [layouts, setLayouts] = React.useState<{
    [index: string]: IListProps[];
  }>();

  React.useEffect(() => {
    if (formData) {
      setLayouts(formData);
    }
  }, [formData]);

  const [currentBreakpoint, setCurrentBreakpoint] = React.useState<string>(
    "lg"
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
    newLayouts: { [key: string]: Layout[] }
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

  console.log("layouts", layouts);

  const defaultProps: ResponsiveProps = {
    className: "layout",
    rowHeight: 30,
    cols: { lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 },
    breakpoints: { lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 },
    containerPadding: [0, 0],
  };

  const onHandleSaveButton = async () => {
    let xRes: ILayoutRes[] = [];

    layouts &&
      layouts?.lg?.forEach((x: IListProps) => {
        const columFormRuleId = x?.column_form_rule_id;

        const vTab =
          formTabDataRes &&
          formTabDataRes?.find(
            (d) => d?.tab_column_rule_id === x?.tab_column_rule_id
          );

        const filterOption: IRuleFilterValue = {
          min_height: x?.minH,
          min_width: x?.minW,
          height: x?.h,
          width: x?.w ?? 0,
          max_height: x?.maxH ?? 0,
          max_width: x?.maxW ?? 0,
          is_static: x?.static as false,
          is_expanded: x?.filter_option?.is_expanded,
          x: x?.x,
          y: x?.y,
        };

        const tabDt: ILayoutRes = {
          column_form_rule_id: columFormRuleId,
          column_not_null: false,
          filter_values: filterOption,
          column_rule_id: x?.tab_column_rule_id,
          column_visibility: vTab?.tab_visibility ?? true,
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

        xRes.push(tabDt);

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

        // if (action === "success") {
        //   setSectionProperties((prev) => ({
        //     ...prev,
        //     sectionKey: uuidv4(),
        //   }));
        // }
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

  const onHandleModeChange = React.useCallback(
    (item: IListProps) => {
      const itemToUpdate = layouts?.lg?.find(
        (x: IListProps) => x.tab_column_rule_id === item?.tab_column_rule_id
      );
      if (itemToUpdate) {
        Object.assign(itemToUpdate, item);
      }
    },
    [layouts?.lg]
  );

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
                  <Button
                    loading={sectionProperty?.isSavingLoading}
                    size="sm"
                    color="primary"
                    loadingPosition="center"
                    onClick={() => {
                      onHandleSaveButton();
                    }}
                    startDecorator={<SaveIcon fontSize="small" />}
                    variant="solid"
                  >
                    Save Layout
                  </Button>
                </ButtonContainer>
              </Stack>
            </ActionContainer>

            <Box key={sectionProperty.sectionKey}>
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
              >
                {layouts?.lg?.map((item: IListProps, index: number) => {
                  return (
                    <Box key={item?.i} className={item?.static ? "static" : ""}>
                      <ListItemI
                        onHandleModeCharge={onHandleModeChange}
                        item={item}
                        countData={countData}
                      ></ListItemI>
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

export default React.memo(Dashboard_sample_section);
Dashboard_sample_section.displayName = "Dashboard_sample_section";
