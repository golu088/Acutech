"use client";
import {
  Avatar,
  Box,
  Button,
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
import { IPatientIds } from "./IRegistrationForm";
import {
  iconSize_13px,
  iconSize_14px,
  iconSize_15px,
} from "@acutech_appearance/iconSize";
import AvatarAT from "@acutech_lib/AvatarAT/AvatarAT";
import { useMediaQuery } from "@mui/material";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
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
  onHandleItemClick: (patient_id: number, ssn: string) => void;
  clearCheck: boolean;
  patientIds: IPatientIds;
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
  dt_from_date: Date | null;
  dt_to_date: Date | null;
  swt_filter_type: boolean;
}
const initValues: IData = {
  txt_search_key: "",
  ddl_status: true,
  swt_filter_type: false,
  dt_from_date: new Date(
    new Date().getFullYear(),
    new Date().getMonth(),
    new Date().getDate(),
    0,
    1,
    0,
    0,
  ),
  dt_to_date: new Date(),
};
const Fds_patient_registration_nav_sgm = ({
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
  React.useEffect(() => {
    if (props?.patientIds?.patient_id !== 0) {
      setSelectedIndex(props?.patientIds?.patient_id);
    } else {
      setSelectedIndex(0);
    }
    // if (props?.clearCheck === true) {
    //   setSelectedIndex(undefined);
    // }
  }, [props?.clearCheck, props?.patientIds]);
  const {
    isLoading: isPatientDataLoading,
    data: patientlistData,
    isLoading: patientDataLoading,
    error: patientDataError,
    isFetching: ispatientDataFetching,
    isError: isPatientDataError,
    isRefetching: isPatientDataRefetching,
    refetch: refetchPatientData,
  } = useQuery({
    queryKey: ["listKey"],
    queryFn: async () => {
      const vValues = getValues();
      return await GetPatientListDetailsEP(
        null,
        "LIST",
        0,
        "",
        vValues?.swt_filter_type === true
          ? ""
          : vValues.dt_from_date
          ? format(vValues?.dt_from_date as Date, "yyyy-MM-dd HH:mm:ss")
          : "",
        vValues?.swt_filter_type === true
          ? ""
          : vValues.dt_to_date
          ? format(vValues?.dt_to_date as Date, "yyyy-MM-dd HH:mm:ss")
          : "",
        vValues.txt_search_key,
        vValues.ddl_status,
        "",
      );
    },
  });
  const handleOnSearchClick = () => {
    refetchPatientData();
  };
  const handleOnClearClick = () => {
    reset(initValues);
    refetchPatientData();
  };
  console.log("selectedIndex", selectedIndex);

  const theme = useTheme();
  const md = useMediaQuery(theme.breakpoints.up("md"));
  React.useEffect(() => {
    if (isPatientDataLoading || ispatientDataFetching) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: "Loading...",
        navFlag: "LOAD",
        forceKey: +new Date(),
      }));
    } else if (isPatientDataError === true) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: `Something Went Wrong`,
        navFlag: "ERROR",
        forceKey: +new Date(),
      }));
    } else if (ispatientDataFetching === false) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: `Count : ${
          patientlistData.data ? patientlistData.data.length : 0
        }`,
        navFlag: "LOADED",
        forceKey: +new Date(),
      }));
    }
  }, [isPatientDataLoading, ispatientDataFetching, patientlistData]);
  const handleOnEdit = React.useCallback(
    (data: IList) => {
      router.push(
        `/FDS/fds_patient_registration_form?patient_id=${data?.patient_id}&registration_id=${data?.SSN}`,
      );
      console?.log("patient_id---", data?.patient_id);
      props.onHandleItemClick &&
        props.onHandleItemClick(data?.patient_id, data?.SSN);
    },
    [router, props?.onHandleItemClick],
  );
  React.useImperativeHandle(
    ref,
    () => ({
      refresh: async () => {
        return refetchPatientData();
      },
    }),
    [refetchPatientData],
  );
  const vValue = watch("swt_filter_type");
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
            <Grid xs={12} container>
              <Grid sm={6}>
                <DateTimePickerRF
                  name="dt_from_date"
                  title={"From Date"}
                  variant="outlined"
                  format={"dd/MM/yyyy HH:mm"}
                  ampm={false}
                  disabled={vValue === true ? true : false}
                ></DateTimePickerRF>
              </Grid>
              <Grid sm={6}>
                <DateTimePickerRF
                  name="dt_to_date"
                  title={"To Date"}
                  // label="To"
                  variant="outlined"
                  format={"dd/MM/yyyy HH:mm"}
                  ampm={false}
                  disabled={vValue === true ? true : false}
                ></DateTimePickerRF>
              </Grid>
            </Grid>
            <Grid sm={5}>
              <SwitchRF
                name="swt_filter_type"
                startDecorator={"Between"}
                endDecorator={"All"}
                size="sm"
                sx={{
                  alignSelf: "center",
                }}
              ></SwitchRF>
            </Grid>
            <Grid sm={4.5}>
              <InputRF
                name="txt_search_key"
                label={md ? "" : "Search Key"}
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
                  loading={ispatientDataFetching}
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
          </Grid>
        </Box>

        <Virtuoso
          className="scrollbox"
          data={patientlistData?.data ?? []}
          components={MUIComponents}
          style={{ flexGrow: 1 }}
          itemContent={(index) => {
            const patientdata = patientlistData?.data[index];
            const isSelected =
              selectedIndex === Number(patientdata?.patient_id);

            return (
              <ListItemButton
                onClick={() => {
                  handleOnEdit(patientdata);
                  setSelectedIndex(Number(patientdata?.patient_id));
                }}
                sx={{
                  backgroundColor: isSelected ? "#DDE7EE" : "transparent",
                }}
              >
                <ListItemDecorator sx={{ "--ListItemDecorator-size": "20px" }}>
                  {/* <Avatar
                    sx={{
                      bgcolor: deepOrange[500],
                      color: "#ffffff",
                      width: 30,
                      height: 30,
                      fontSize: "12px",
                      fontWeight: 400,
                      alignItems: "center",
                    }}
                  >
                    {patientdata?.full_name
                      ? patientdata?.full_name
                          ?.split(" ")[1]
                          .charAt(0)
                          .toUpperCase()
                      : ""}
                  </Avatar> */}
                  {/* <AvatarAT
                    size="sm"
                    uniqueKey={patientdata?.patient_id}
                    reference_id={patientdata?.patient_id}
                    flag="PATIENT"
                    // value={patientdata?.full_name}
                    displayValue={patientdata?.avtar}
                    // badgeColor="success"
                    badgeContent={
                      patientdata?.swt_is_abha_verified === true ? (
                        <CheckCircleIcon sx={iconSize_13px} color="success" />
                      ) : null
                    }
                    tooltipText={
                      patientdata?.swt_is_abha_verified === true
                        ? "Verified"
                        : ""
                    }
                  ></AvatarAT> */}
                  {index + 1}
                </ListItemDecorator>
                <ListItemContent>
                  <Typography level="title-sm">
                    {patientdata?.full_name} | {patientdata?.age?.split(" ")[0]}{" "}
                    | {patientdata?.gender?.charAt(0)?.toUpperCase()}
                  </Typography>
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
                        <span>
                          {patientdata?.patient_registration_date
                            ? `${new Date(
                                patientdata?.patient_registration_date,
                              ).toLocaleDateString("en-GB")}`
                            : ""}{" "}
                        </span>
                      </Tooltip>
                      <Tooltip arrow title={"UHID No."}>
                        <span>
                          {patientdata?.SSN ? `| ${patientdata?.SSN}` : ""}{" "}
                        </span>
                      </Tooltip>
                      <Tooltip arrow title={"City"}>
                        <span>
                          {" "}
                          {patientdata?.city_name
                            ? `| ${patientdata?.city_name}`
                            : ""}{" "}
                        </span>
                      </Tooltip>
                    </Typography>
                    {/* <Typography
                      level="body-sm"
                      sx={{
                        display: "flex",

                        // alignItems: "flex-end",
                      }}
                    >
                      {patientdata?.swt_is_abha_verified === true ? (
                        <Tooltip title={"ABHA Verified"}>
                          <CheckCircleIcon sx={iconSize_15px} color="success" />
                        </Tooltip>
                      ) : (
                        // <Tooltip title={"ABHA Unverified"}>
                        //   <CancelIcon sx={iconSize_15px} color="error" />
                        // </Tooltip>
                        <React.Fragment></React.Fragment>
                      )}
                    </Typography> */}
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

export default React.memo(Fds_patient_registration_nav_sgm);
Fds_patient_registration_nav_sgm.displayName =
  "Fds_patient_registration_nav_sgm";
