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


import { useQuery } from "@tanstack/react-query";
import { GetRequisitionListEP } from "@acutech_WEP_FORMS/HCS/hcs_requisition_headersWEB/hcs_requisition_headersWEB";
import { GetStatusValueEP } from "@acutech_WEP_GLOBAL/SYM/SYM_StatusWEB/SYM_StatusWEB";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import {
  GlobalDateTimeFormat,
  isParseDateFormatter,
} from "@acutech_utils/appConstants";
import { IPatientReqDetailsTabDetails } from "@acutech_modules/HCS/hcs_requisition_internal/Ihcs_requisition_internal_section";
import { GetProfileListEP } from "@acutech_WEP_FORMS/SYM/sym_setup_maintenance/sym_setup_maintenanceWEB";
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
  job_profile_master_id?: number | undefined;
  tooglebtn?: string;
}
const Sym_setup_maintenance_navigator_seg = (props: IProp) => {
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
    isLoading: isProfileListLoading,
    error: isProfileListError,
    data: profileList,
    isError: isProfileError,
    isRefetching: isRefetching,
    isFetching: isProfileListFetching,
    refetch: requisitionRefetch,
  } = useQuery({
      queryKey: ["ProfileList"],
      refetchOnWindowFocus: false,
      queryFn: async () => {
      
   
      return await GetProfileListEP();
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


  const handleOnEdit = React.useCallback(
    (data: { job_profile_master_id: string }) => {
      router.push(
        `/SYM/sym_setup_maintenance?job_profile_master_id=${
          data.job_profile_master_id
        }`
      );

      props?.onHandleItemClick &&
        props?.onHandleItemClick(Number(data.job_profile_master_id));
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
      props?.job_profile_master_id !== null &&
      props?.job_profile_master_id != undefined &&
      props?.job_profile_master_id > 0
    ) {
      setSelectedIndex(props?.job_profile_master_id);
    } else {
      setSelectedIndex(undefined);
    }
  }, [props?.job_profile_master_id]);

  React.useEffect(() => {
    if (isProfileListLoading || isProfileListFetching) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: "Loading...",
        navFlag: "LOAD",
        forceKey: +new Date(),
      }));
    } else if (isProfileError === true) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: `Something Went Wrong`,
        navFlag: "ERROR",
        forceKey: +new Date(),
      }));
    } else if (isProfileListFetching === false) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: `Count : ${
          profileList?.data ? profileList.data.length : 0
        }`,
        navFlag: "LOADED",
        forceKey: +new Date(),
      }));
    }
  }, [isProfileListLoading, isProfileListFetching, profileList]);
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
     
          <Grid container sx={containerSpacing2CSS}>
           
            {column?.txt_search_key?.column_visibility && (
              <Grid sm={7}>
                <InputRF
                  name="txt_search_key"
                  //  label={column?.txt_search_key?.column_display_name_1}
                  autoComplete="off"
               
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
                    loading={isProfileListFetching}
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
          data={profileList?.data ?? []}
          components={MUIComponents}
          style={{ flexGrow: 1 }}
          itemContent={(index) => {
            const profile = profileList.data[index];
            // const isSelected = selectedIndex === index;
            //console.log("sponsor", sponsor);

            const isSelected =
              selectedIndex === profile?.job_profile_master_id;
            return (
              <React.Fragment>
                <ListItemButton
                  onClick={() => {
                    handleOnEdit(profile ?? { job_profile_master_id: "0" });
                    setSelectedIndex(profile?.job_profile_master_id); // Set the selected index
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
                
                    <ListItemContent>
                      <Typography
                        level="title-sm"
                        sx={{ display: "flex", gap: 0.1, flexWrap: "wrap" }}
                      >
                        <Tooltip arrow title={"Profile Name"}>
                          <span>{profile?.profile_name}</span>
                        </Tooltip>
                        </Typography>

                     
                    </ListItemContent>
                  
                </ListItemButton>
              </React.Fragment>
            );
          }}
        />
      </Stack>
    </FormProvider>
  );
};
export default React.memo(Sym_setup_maintenance_navigator_seg);
Sym_setup_maintenance_navigator_seg.displayName =
  "Sym_setup_maintenance_navigator_seg";
