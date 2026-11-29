"use client";
import {
  Avatar,
  Box,
  Button,
  Checkbox,
  Grid,
  IconButton,
  List,
  ListDivider,
  ListItem,
  ListItemButton,
  ListItemContent,
  ListItemDecorator,
  Option,
  Stack,
  Tooltip,
  Typography,
  useTheme,
} from "@mui/joy";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import { FormProvider, useForm } from "react-hook-form";
import SearchIcon from "@mui/icons-material/Search";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import { Components, Virtuoso } from "react-virtuoso";
import * as React from "react";
import { useRouter } from "next/navigation";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import { AV_FadeInOut } from "@acutech_utils/AnimationVariant";
import { AnimatePresence, motion } from "framer-motion";
import { deepOrange } from "@mui/material/colors";
import { useQuery } from "@tanstack/react-query";
import { GetPatientListDetailsEP } from "@acutech_WEP_FORMS/FDS/fds_patientsWEB/fds_patientsWEB";
import DatePickerRF from "@acutech_lib/DatePickerRF";

import {
  iconSize_13px,
  iconSize_14px,
  iconSize_15px,
} from "@acutech_appearance/iconSize";
import AvatarAT from "@acutech_lib/AvatarAT/AvatarAT";
import { useMediaQuery } from "@mui/material";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import FilterAltIcon from "@mui/icons-material/FilterAlt";

import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import {
  GlobalDateFormat,
  isParseDateFormatter,
} from "@acutech_utils/appConstants";
import { format } from "date-fns";
import SwitchRF from "@acutech_lib/SwitchRF";
type MUIComponentsListProps = {
  style?: React.CSSProperties;
  children: React.ReactNode;
};

interface IList {
  patient_id: number;
  full_name: string;
  SSN: string;
  patient_registration_date: Date | null;
  age_gender: string;
  status: boolean | null;
}

interface IProps {
  onHandleItemClick?: (patient_id: number, ssn: string) => void;
  clearCheck?: boolean;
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
} as Components;
interface IData {
  txt_search_key: string;
  ddl_status: boolean;

  ddl_provider_type: string;
  ddl_type: string[];
  swt_status: boolean;
}
const initValues: IData = {
  txt_search_key: "",
  ddl_status: true,
  ddl_provider_type: "",
  swt_status: false,
  ddl_type: [],
};
const Ems_provider_fee_setup_nav_seg = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const [selectedIndex, setSelectedIndex] = React.useState<number>();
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
  const [segmentProperties, setSegmentProperty] = React.useState({
    navFlag: "LOADED",
    navLabel: "Searching..",
    forceKey: +new Date(),
  });
  const [clickFilter, setClickFilter] = React.useState(false);

  const handleOnSearchClick = () => {};
  const handleOnClearClick = () => {
    reset(initValues);
  };
  console.log("selectedIndex", selectedIndex);

  const theme = useTheme();
  const md = useMediaQuery(theme.breakpoints.up("md"));
  //   React.useEffect(() => {
  //     if (isPatientDataLoading || ispatientDataFetching) {
  //       setSegmentProperty((prev) => ({
  //         ...prev,
  //         navLabel: "Loading...",
  //         navFlag: "LOAD",
  //         forceKey: +new Date(),
  //       }));
  //     } else if (isPatientDataError === true) {
  //       setSegmentProperty((prev) => ({
  //         ...prev,
  //         navLabel: `Something Went Wrong`,
  //         navFlag: "ERROR",
  //         forceKey: +new Date(),
  //       }));
  //     } else if (ispatientDataFetching === false) {
  //       setSegmentProperty((prev) => ({
  //         ...prev,
  //         navLabel: `Count : ${
  //           patientlistData.data ? patientlistData.data.length : 0
  //         }`,
  //         navFlag: "LOADED",
  //         forceKey: +new Date(),
  //       }));
  //     }
  //   }, [isPatientDataLoading, ispatientDataFetching, patientlistData]);
  const handleOnEdit = React.useCallback(
    (data: IList) => {
      router.push(``);
      console?.log("patient_id---", data?.patient_id);
      props.onHandleItemClick &&
        props.onHandleItemClick(data?.patient_id, data?.SSN);
    },
    [router, props?.onHandleItemClick],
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
          <ListDivider inset="gutter" sx={{ my: 1 }}></ListDivider>
          <Grid container sx={containerSpacing2CSS}>
            {clickFilter === true && (
              <Grid sm={3}>
                <SwitchRF
                  name="swt_status"
                  startDecorator=""
                  endDecorator=""
                ></SwitchRF>
              </Grid>
            )}{" "}
            {clickFilter === true && (
              <Grid sm={9}>
                <SelectRF name={"ddl_type"} multiple>
                  <Option value={"IPD"} label={"IPD"}>
                    <Checkbox overlay label={"IPD"}></Checkbox>
                  </Option>{" "}
                  <Option value={"OPD"} label={"OPD"}>
                    <Checkbox overlay label={"OPD"}></Checkbox>
                  </Option>{" "}
                  <Option value={"ADV_B"} label={"Adavnce Booking"}>
                    <Checkbox overlay label={"Adavnce Booking"}></Checkbox>
                  </Option>
                </SelectRF>
              </Grid>
            )}
            <Grid sm={8}>
              <InputRF
                name="txt_search_key"
                label={md ? "" : "Search Key"}
                startDecorator={
                  <SelectRF
                    name="ddl_provider_type"
                    placeholder="Provider Type"
                  >
                    <Option value="">{"Select"}</Option>
                  </SelectRF>
                }
                autoComplete="off"
                placeholder={"Search Key"}
              ></InputRF>
            </Grid>
            <Grid sm={2.5}>
              <Stack
                sx={{
                  flexDirection: "row",
                  justifyContent: "space-around",
                  // columnGap: 1,
                }}
              >
                <IconButton
                  onClick={handleOnSearchClick}
                  loading={false}
                  variant="soft"
                  color="warning"
                  sx={{ height: "20px" }}
                  title="Search"
                  // startDecorator={}
                >
                  <SearchIcon sx={{ ...iconSize_15px }} />
                </IconButton>
                <IconButton
                  variant="soft"
                  color="danger"
                  sx={{ minHeight: "unset", height: "23px" }}
                  title="Erase"
                  onClick={handleOnClearClick}
                >
                  <ClearAllIcon sx={{ ...iconSize_15px }} />
                </IconButton>
              </Stack>
            </Grid>
            <Grid sm={1.5} display={"flex"} alignItems={"flex-end"}>
              <IconButton
                onClick={() => setClickFilter(!clickFilter)}
                variant="soft"
                color={clickFilter === true ? "primary" : "neutral"}
              >
                <Stack direction={"row"}>
                  <FilterAltIcon sx={iconSize_14px} />
                  <KeyboardArrowDownIcon
                    sx={
                      clickFilter
                        ? { transform: "rotate(180deg)", ...iconSize_14px }
                        : { transform: "0deg", ...iconSize_14px }
                    }
                  />
                </Stack>
              </IconButton>
            </Grid>
          </Grid>
        </Box>

        <Virtuoso
          className="scrollbox"
          data={[]}
          components={MUIComponents}
          style={{ flexGrow: 1 }}
          itemContent={(index) => {
            return (
              <ListItemButton
                onClick={() => {}}
                // sx={{
                //   backgroundColor: isSelected ? "#DDE7EE" : "transparent",
                // }}
              >
                <ListItemDecorator sx={{ "--ListItemDecorator-size": "20px" }}>
                  {index + 1}
                </ListItemDecorator>
                <ListItemContent>
                  <Typography level="title-sm"></Typography>
                  <Typography
                    level="body-sm"
                    noWrap
                    sx={{
                      display: "flex",
                      columnGap: "25px",
                      alignItems: "flex-end",
                    }}
                  >
                    <Typography
                      level="body-sm"
                      sx={{
                        display: "flex",

                        alignItems: "flex-end",
                      }}
                    >
                      <Tooltip arrow title={"Registration Date"}>
                        <span></span>
                      </Tooltip>
                      <Tooltip arrow title={"UHID No."}>
                        <span></span>
                      </Tooltip>
                      <Tooltip arrow title={"City"}>
                        <span></span>
                      </Tooltip>
                    </Typography>
                  </Typography>
                </ListItemContent>
              </ListItemButton>
            );
          }}
        />
      </Stack>
    </FormProvider>
  );
};

export default React.memo(Ems_provider_fee_setup_nav_seg);
Ems_provider_fee_setup_nav_seg.displayName = "Ems_provider_fee_setup_nav_seg";
