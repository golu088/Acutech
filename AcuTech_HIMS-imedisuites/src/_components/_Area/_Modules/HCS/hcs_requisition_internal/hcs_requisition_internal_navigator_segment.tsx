import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import { AV_FadeInOut } from "@acutech_utils/AnimationVariant";
import {
  Box,
  Button,
  Chip,
  Grid,
  IconButton,
  List,
  ListDivider,
  ListItem,
  ListItemButton,
  ListItemContent,
  ListItemDecorator,
  ListItemProps,
  Option,
  Stack,
  Tooltip,
  Typography,
} from "@mui/joy";
import { AnimatePresence, motion } from "framer-motion";
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import SearchIcon from "@mui/icons-material/Search";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import { Components, Virtuoso } from "react-virtuoso";
import { useRouter } from "next/navigation";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import { iconSize_13px, iconSize_15px } from "@acutech_appearance/iconSize";
import Hcs_requisition_internal_nav_tab_segment from "./hcs_requisition_internal_nav_tab_segment";
import {
  IPatientReqDetailsTabDetails,
  IStatus,
} from "./Ihcs_requisition_internal_section";
import { useQuery } from "@tanstack/react-query";
import { GetRequisitionListEP } from "@acutech_WEP_FORMS/HCS/hcs_requisition_headersWEB/hcs_requisition_headersWEB";
import { GetStatusValueEP } from "@acutech_WEP_GLOBAL/SYM/SYM_StatusWEB/SYM_StatusWEB";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import {
  GlobalDateTimeFormat,
  isParseDateFormatter,
} from "@acutech_utils/appConstants";
type MUIComponentsListProps = {
  style?: React.CSSProperties;
  children: React.ReactNode;
};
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
type MUIComponentsItemProps = {
  children?: React.ReactNode;
} & ListItemProps;
const MUIComponents = {
  List: MUIComponentsList,

  Item: ({ children, ...props }: MUIComponentsItemProps) => {
    return (
      <React.Fragment>
        <ListItem
          component="div"
          {...props}
          style={{ margin: 0, paddingBlock: 0 }}
        >
          {children}
        </ListItem>
        <ListDivider sx={{ marginBlockEnd: 0 }} inset={"gutter"} />
      </React.Fragment>
    );
  },
} as Components;

interface IinitValues {
  txt_search_key: string;
  ddl_status: string;
  dt_to_date: Date | null;
  dt_from_date: Date | null;
}
const initValues: IinitValues = {
  txt_search_key: "",
  ddl_status: "",
  dt_to_date: new Date(),
  dt_from_date: new Date(),
};
interface IProp {
  navClickShowback: (testType: string) => void;
  tab_nav_details_tab?: IPatientReqDetailsTabDetails | undefined;
  sectionProperty: boolean;
  onHandleItemClick: (request_number: number) => void;
  requisition_header_id?: number | undefined;
  tooglebtn?: string;
}
const Hcs_requisition_internal_navigator_segment = (props: IProp) => {
  const tab_nav_details_tab = props?.tab_nav_details_tab;
  const [tabValues, setTabValues] = React.useState<string>(
    "Return_To_Medicine"
  );

  React.useEffect(() => {
    setTabValues(props?.tooglebtn ?? "Return_To_Medicine");
    requisitionRefetch();
  }, [props?.tooglebtn]);

  const [selectedIndex, setSelectedIndex] = React.useState<Number>();
  const tabValue = React.useCallback(
    (tabValue: string) => {
      setTabValues(tabValue);
      requisitionRefetch();
    },
    [tabValues]
  );

  console.log("tabValues", tabValues);
  const column = tab_nav_details_tab?.columns;
  const router = useRouter();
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
  console.log("json_filter", getValues());
  const {
    isLoading: isRequisitionListLoading,
    error: isRequisitionListError,
    data: RequisitionList,
    isError: isRequisitionError,
    isRefetching: isRefetching,
    isFetching: isRequisitionFetching,
    refetch: requisitionRefetch,
  } = useQuery({
    queryKey: ["Requisition"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let Vvalue = getValues();
      let json_filter = "";
      if (Vvalue.ddl_status != "" && Vvalue.ddl_status != null) {
        json_filter = `{"status_id":"${Vvalue.ddl_status}"}`;
      }

      return await GetRequisitionListEP(
        true,
        5,
        1,
        Vvalue?.txt_search_key,
        Vvalue?.dt_from_date?.toDateString() ?? "",
        Vvalue.dt_to_date?.toDateString() ?? "",
        tabValues,
        json_filter?.toString() ?? ""
      );
    },
  });
  React.useEffect(() => {
    debugger;
    if (props?.sectionProperty == true) {
      requisitionRefetch();
    }
  }, [props?.sectionProperty]);
  const [segmentProperties, setSegmentProperty] = React.useState({
    navFlag: "LOADED",
    navLabel: "Searching..",
    forceKey: +new Date(),
  });
  const [hoveredIndex, setHoveredIndex] = React.useState<number | null>(null);
  const {
    isLoading: isrequisitionStatusLoading,
    error: requisitionStatusError,
    data: requisitionStatusList,
    isFetching: isrequisitionStatusFetching,
  } = useQuery({
    queryKey: ["RETURN_TO_MEDICINE_STATUS"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetStatusValueEP("RETURN_TO_MEDICINE_STATUS"),
  });

  const handleOnEdit = React.useCallback(
    (data: { requisition_header_id: string }) => {
      router.push(
        `/HCS/hcs_requisition_internal?requisition_header_id=${
          data.requisition_header_id
        }&flag=${encodeURIComponent(tabValues)}`
      );

      props?.onHandleItemClick &&
        props?.onHandleItemClick(Number(data.requisition_header_id));
    },
    [tabValues]
  );

  React.useEffect(() => {
    if (tabValues) {
      props.navClickShowback(tabValues);
    }
  }, [tabValues]);
  const handleOnClearClick = () => {
    reset(initValues);
    requisitionRefetch();
  };

  const handleOnSearchClick = () => {
    requisitionRefetch();
  };
  React.useEffect(() => {
    if (
      props?.requisition_header_id !== null &&
      props?.requisition_header_id != undefined &&
      props?.requisition_header_id > 0
    ) {
      setSelectedIndex(props?.requisition_header_id);
    } else {
      setSelectedIndex(undefined);
    }
  }, [props?.requisition_header_id]);

  React.useEffect(() => {
    if (isRequisitionListLoading || isRequisitionFetching) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: "Loading...",
        navFlag: "LOAD",
        forceKey: +new Date(),
      }));
    } else if (isRequisitionError === true) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: `Something Went Wrong`,
        navFlag: "ERROR",
        forceKey: +new Date(),
      }));
    } else if (isRequisitionFetching === false) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: `Count : ${
          RequisitionList?.data ? RequisitionList.data.length : 0
        }`,
        navFlag: "LOADED",
        forceKey: +new Date(),
      }));
    }
  }, [isRequisitionListLoading, isRequisitionFetching, RequisitionList]);
  console.log("tab_nav_details_tab", props?.tab_nav_details_tab);
  return (
    <FormProvider {...formMethods}>
      <Stack sx={{ flexDirection: "column", flexGrow: 1, height: "100%" }}>
        <Box
          sx={{ borderRadius: "sm", background: "#d0ecf4", px: 0.5, py: 0.45 }}
          about="Nav Header"
        >
          <Stack sx={{ flexDirection: "row", justifyContent: "space-between" }}>
            <Typography level="title-sm" color="primary">
              {tab_nav_details_tab?.tab_display_name_1}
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
          <Hcs_requisition_internal_nav_tab_segment
            tabValue={tabValue}
            lbl_tab_list={props?.tab_nav_details_tab}
            tabdefalut={props?.tooglebtn}
          />
          <ListDivider inset="gutter" sx={{ my: 1 }}></ListDivider>
          <Grid container sx={containerSpacing2CSS}>
            {column?.dt_from_date?.column_visibility && (
              <Grid sm={6}>
                <DateTimePickerRF
                  name="dt_from_date"
                  label={null}
                  variant="outlined"
                  format={"dd/MM/yyyy HH:mm"}
                  ampm={false}
                ></DateTimePickerRF>
              </Grid>
            )}
            {column?.dt_to_date?.column_visibility && (
              <Grid sm={6}>
                <DateTimePickerRF
                  name="dt_to_date"
                  label={null}
                  variant="outlined"
                  format={"dd/MM/yyyy HH:mm"}
                  ampm={false}
                ></DateTimePickerRF>
              </Grid>
            )}
            {column?.txt_search_key?.column_visibility && (
              <Grid sm={7}>
                <InputRF
                  name="txt_search_key"
                  //  label={column?.txt_search_key?.column_display_name_1}
                  autoComplete="off"
                  endDecorator={
                    <SelectRF name="ddl_status">
                      <Option key={0} value={""}>
                        {"-Select-"}
                      </Option>
                      {!isrequisitionStatusLoading &&
                      requisitionStatusList?.data
                        ? requisitionStatusList?.data.map((data: IStatus) => (
                            <Option key={data.value} value={data.value}>
                              {data.value}
                            </Option>
                          ))
                        : null}
                    </SelectRF>
                  }
                ></InputRF>
              </Grid>
            )}
            <Grid sm={5}>
              <Stack
                sx={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  columnGap: 1,
                }}
              >
                {column?.btn_search?.column_visibility && (
                  <Button
                    onClick={handleOnSearchClick}
                    variant="soft"
                    color="warning"
                    loading={isRequisitionFetching}
                    sx={{
                      flexGrow: 1,
                      fontSize: "11px",
                      minHeight: "0px",
                      height: "25px",
                      alignSelf: "center",
                    }}
                    startDecorator={<SearchIcon sx={{ ...iconSize_13px }} />}
                  ></Button>
                )}
                {column?.btn_clear?.column_visibility && (
                  <IconButton
                    variant="soft"
                    color="danger"
                    onClick={handleOnClearClick}
                    title={column?.btn_clear?.column_tool_tip ?? ""}
                  >
                    <ClearAllIcon />
                  </IconButton>
                )}
              </Stack>
            </Grid>
          </Grid>
        </Box>

        <Virtuoso
          className="scrollbox"
          data={RequisitionList?.data ?? []}
          components={MUIComponents}
          style={{ flexGrow: 1 }}
          itemContent={(index) => {
            const Requisition = RequisitionList.data[index];
            // const isSelected = selectedIndex === index;
            //console.log("sponsor", sponsor);

            const isSelected =
              selectedIndex === Requisition?.requisition_header_id;
            return (
              <React.Fragment>
                <ListItemButton
                  onClick={() => {
                    handleOnEdit(Requisition ?? { request_number: "0" });
                    setSelectedIndex(Requisition?.requisition_header_id); // Set the selected index
                  }}
                  // sx={{
                  //   backgroundColor: isSelected
                  //     ? "#DDE7EE"
                  //     : Requisition?.code==="BILLED"
                  //     ? "transparent"
                  //     : "#f0867aff",
                  // }}
                  // sx={{
                  //   backgroundColor: isSelected
                  //     ? "var(--Highlighter-Background)" // Selected state
                  //     : Requisition?.code === "BILLED"
                  //     ? "#f0ad7a"
                  //     : Requisition?.code === "REJECTED"
                  //     ? "#f0868eff" // Light medium red
                  //     : Requisition?.code === "CANCELLED"
                  //     ? "#f08651ff" // Light red
                  //     : "transparent", // Default background
                  // }}
                  sx={{
                    backgroundColor: isSelected
                      ? "var(--Highlighter-Background)" // Selected state
                      : Requisition?.code === "BILLED"
                      ? Requisition?.label_color
                      : Requisition?.code === "REJECTED"
                      ? Requisition?.label_color
                      : Requisition?.code === "CANCELLED"
                      ? Requisition?.label_color
                      : "transparent", // Default background
                  }}
                >
                  <ListItemDecorator
                    sx={{ "--ListItemDecorator-size": "20px" }}
                  >
                    {index + 1}
                  </ListItemDecorator>

                  {/* <ListItemContent>
                    <Typography level="title-sm">
                      {Requisition?.full_name}
                    </Typography>
                    <Stack direction={"row"} columnGap={1}>
                      <Typography level="body-sm">
                        {Requisition?.admission_number}
                      </Typography>
                      {Requisition?.requisition_number && (
                        <Chip
                          //size="sm"
                          variant="outlined"
                          sx={{
                            background: "var(--Main-Header-Background)",
                            "--Chip-radius": "5px",
                            "--Chip-minHeight": "-200px",
                          }}
                        >
                          <Typography
                            level="body-sm"
                            noWrap
                            textColor={"common.white"}
                            fontSize={"10px"}
                            lineHeight={1}
                            justifySelf={"center"}
                          >
                            {Requisition?.requisition_number}
                          </Typography>
                        </Chip>
                      )}
                    </Stack>
                  </ListItemContent> */}
                  {tabValues == "STORE_REQUISITION" ? (
                    <ListItemContent>
                      <Typography
                        level="title-sm"
                        sx={{ display: "flex", gap: 0.1, flexWrap: "wrap" }}
                      >
                        <Tooltip arrow title={"Department From"}>
                          <span>{Requisition?.department_name}</span>
                        </Tooltip>

                        <span>|</span>

                        <Tooltip arrow title={"Req By"}>
                          <span>{Requisition?.employee_name}</span>
                        </Tooltip>
                      </Typography>
                      {/* <Box sx={{ position: 'relative', width: '100%' }}> */}
                      <Stack
                        direction="row"
                        columnGap={0.1}
                        onMouseEnter={() => setHoveredIndex(index)}
                        onMouseLeave={() => setHoveredIndex(null)}
                        sx={{
                          alignItems: "center",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          width: "100%",
                          position: "relative", // Ensure the stack is positioned relative for absolute children
                        }}
                      >
                        {/* <Tooltip arrow title="Admission Number">
                          <Typography
                            level="body-sm"
                            noWrap
                            sx={{ flexShrink: 0 }}
                          >
                            {Requisition?.admission_number}
                          </Typography>
                        </Tooltip>

                        <Typography level="body-sm" sx={{ px: 0.1 }}>
                          |
                        </Typography> */}

                        <Tooltip arrow title="Requisition Number">
                          <Typography
                            level="body-sm"
                            noWrap
                            sx={{ flexShrink: 0 }}
                          >
                            {Requisition?.requisition_number}
                          </Typography>
                        </Tooltip>

                        {/* <Typography level="body-sm" sx={{ px: 0.1 }}>
                        |
                      </Typography>

                      <Tooltip arrow title="Bed Number">
                        <Typography
                          level="body-sm"
                          noWrap
                          sx={{ flexShrink: 0 }}
                        >
                          {Admision?.bed_number}
                        </Typography>
                      </Tooltip> */}

                        <Typography level="body-sm" sx={{ px: 0.1 }}>
                          |
                        </Typography>

                        {/* Date display */}
                        <div style={{ position: "relative", flexGrow: 1 }}>
                          <Tooltip arrow title="Requisition Date">
                            <Typography
                              level="body-sm"
                              sx={{
                                px: 0.1,
                                maxWidth:
                                  hoveredIndex === index ? "none" : "120px",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace:
                                  hoveredIndex === index ? "normal" : "nowrap",
                                flexShrink: 0,
                              }}
                            >
                              {isParseDateFormatter(
                                Requisition?.requisition_date as Date,
                                GlobalDateTimeFormat()
                              )}
                            </Typography>
                          </Tooltip>

                          {/* <AnimatePresence>
                          {hoveredIndex === index && (
                            <motion.div
                              initial={{ opacity: 0, y: -10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -10 }}
                              transition={{ duration: 0.3 }}
                              style={{
                                position: "absolute",
                                backgroundColor: "white",
                                padding: "2px 6px",
                                borderRadius: 4,
                                boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
                                whiteSpace: "normal",
                                zIndex: 999,
                                top: "100%",
                                left: "0", // Align with the date text
                                width: "max-content",
                                maxWidth: 200,
                                display: "block", // Change to block to ensure it takes a new line
                              }}
                            >
                              <Typography
                                level="body-sm"
                                sx={{ whiteSpace: "normal" }}
                              >
                                {isParseDateFormatter(
                                  Admision?.in_time as Date,
                                  GlobalDateTimeFormat()
                                )}
                              </Typography>
                            </motion.div>
                          )}
                        </AnimatePresence> */}
                        </div>
                      </Stack>

                      {/* </Box> */}
                    </ListItemContent>
                  ) : (
                    <ListItemContent>
                      <Typography
                        level="title-sm"
                        sx={{ display: "flex", gap: 0.1, flexWrap: "wrap" }}
                      >
                        <Tooltip arrow title={"Name"}>
                          <span>{Requisition?.full_name}</span>
                        </Tooltip>

                        <span>|</span>

                        <Tooltip arrow title={"Age"}>
                          <span>{Requisition?.age}</span>
                        </Tooltip>

                        <span>|</span>

                        <Tooltip arrow title={"Gender"}>
                          <span>
                            {Requisition?.gender?.charAt(0).toUpperCase()}
                          </span>
                        </Tooltip>
                      </Typography>
                      {/* <Box sx={{ position: 'relative', width: '100%' }}> */}
                      <Stack
                        direction="row"
                        columnGap={0.1}
                        onMouseEnter={() => setHoveredIndex(index)}
                        onMouseLeave={() => setHoveredIndex(null)}
                        sx={{
                          alignItems: "center",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          width: "100%",
                          position: "relative", // Ensure the stack is positioned relative for absolute children
                        }}
                      >
                        <Tooltip arrow title="Admission Number">
                          <Typography
                            level="body-sm"
                            noWrap
                            sx={{ flexShrink: 0 }}
                          >
                            {Requisition?.admission_number}
                          </Typography>
                        </Tooltip>

                        <Typography level="body-sm" sx={{ px: 0.1 }}>
                          |
                        </Typography>

                        <Tooltip arrow title="Requisition Number">
                          <Typography
                            level="body-sm"
                            noWrap
                            sx={{ flexShrink: 0 }}
                          >
                            {Requisition?.requisition_number}
                          </Typography>
                        </Tooltip>

                        {/* <Typography level="body-sm" sx={{ px: 0.1 }}>
                        |
                      </Typography>

                      <Tooltip arrow title="Bed Number">
                        <Typography
                          level="body-sm"
                          noWrap
                          sx={{ flexShrink: 0 }}
                        >
                          {Admision?.bed_number}
                        </Typography>
                      </Tooltip> */}

                        <Typography level="body-sm" sx={{ px: 0.1 }}>
                          |
                        </Typography>

                        {/* Date display */}
                        <div style={{ position: "relative", flexGrow: 1 }}>
                          <Tooltip arrow title="Requisition Date">
                            <Typography
                              level="body-sm"
                              sx={{
                                px: 0.1,
                                maxWidth:
                                  hoveredIndex === index ? "none" : "120px",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace:
                                  hoveredIndex === index ? "normal" : "nowrap",
                                flexShrink: 0,
                              }}
                            >
                              {isParseDateFormatter(
                                Requisition?.requisition_date as Date,
                                GlobalDateTimeFormat()
                              )}
                            </Typography>
                          </Tooltip>
                        </div>
                      </Stack>

                      {/* </Box> */}
                    </ListItemContent>
                  )}
                </ListItemButton>
              </React.Fragment>
            );
          }}
        />
      </Stack>
    </FormProvider>
  );
};
export default React.memo(Hcs_requisition_internal_navigator_segment);
Hcs_requisition_internal_navigator_segment.displayName =
  "Hcs_requisition_internal_navigator_segment";
