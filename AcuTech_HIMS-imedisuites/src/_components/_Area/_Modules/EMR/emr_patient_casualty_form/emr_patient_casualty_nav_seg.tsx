"use client";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import { AV_FadeInOut, AV_flipUpMap } from "@acutech_utils/AnimationVariant";
import {
  Avatar,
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
import { useQuery } from "@tanstack/react-query";
import { AnimatePresence, motion } from "framer-motion";
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import SearchIcon from "@mui/icons-material/Search";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import { Components, Virtuoso } from "react-virtuoso";
import { useRouter } from "next/navigation";
import { deepOrange } from "@mui/material/colors";
import {
  getImageFormat,
  GlobalDateTimeFormat,
  isParseDateFormatter,
} from "@acutech_utils/appConstants";
import { GetPatientAdmissionListsEP } from "@acutech_WEP_FORMS/EMR/emr_patient_encountersWEB/emr_patient_encountersWEB";
import { IAdmission } from "@acutech_WEP_FORMS/EMR/emr_patient_encountersWEB/Iemr_patient_encountersWEB";
import AvatarAT from "@acutech_lib/AvatarAT/AvatarAT";
import { GetStatusValueEP } from "@acutech_WEP_GLOBAL/SYM/SYM_StatusWEB/SYM_StatusWEB";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import {
  iconSize_13px,
  iconSize_14px,
  iconSize_15px,
} from "@acutech_appearance/iconSize";
import LogoutIcon from "@mui/icons-material/Logout";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import { GetPatientCasualtyListEP } from "@acutech_WEP_FORMS/EMR/emr_casualty_patient_detailWEB/emr_casualty_patient_detailWEB";
import SwitchRF from "@acutech_lib/SwitchRF";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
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
type Iclkick = {
  // onHandleItemClick: (pSponsorID: number) => void;
  sectionProperty: boolean;
  checkSelected: boolean;
  patientId?: number;
  patientCasualtyId: number;
};
interface IinitValues {
  txt_search_key: string;
  swt_status: number;
  dt_from_date: Date | null;
  dt_to_date: Date | null;
  swt_filter_type?: boolean;
}
const initValues: IinitValues = {
  txt_search_key: "",
  swt_status: 455,
  dt_from_date: null,
  dt_to_date: null,
  swt_filter_type: true,
};

const Emr_patient_casualty_nav_seg = ({
  // onHandleItemClick,
  ref,
  sectionProperty,
  checkSelected,
  patientId,
  patientCasualtyId,
}: Iclkick & {
  ref: React.RefObject<unknown>;
}) => {
  const [selectedIndex, setSelectedIndex] = React.useState<Number>();
  const [texts, setTexts] = React.useState([]);
  const [currentTextIndex, setCurrentTextIndex] = React.useState(0);

  const router = useRouter();
  const formMethods = useForm({
    mode: "onBlur",
    defaultValues: initValues,
  });
  React.useEffect(() => {
    if (patientCasualtyId !== 0) {
      setSelectedIndex(patientCasualtyId);
    } else {
      setSelectedIndex(0);
    }
    // if (props?.clearCheck === true) {
    //   setSelectedIndex(undefined);
    // }
  }, [patientCasualtyId]);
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

  const {
    isLoading: isCasualtyLoading,
    error: CasualtyError,
    data: Casualtylist,
    isFetching: isCasualtyFetching,
    isError: isCasualtyError,
    isRefetching: isCasualtyRefetching,
    refetch: refetchCasualty,
  } = useQuery({
    queryKey: ["PatientCasualtyListKey"],
    queryFn: async () => {
      const vValues = getValues();
      return await GetPatientCasualtyListEP(
        "",
        "",
        vValues.txt_search_key ?? "",
        "",
        true,
        5,
        1,
      );
    },
  });

  const statusId = watch("swt_status");
  const { data: Status } = useQuery({
    queryKey: ["Status"],
    queryFn: async () => {
      const vValues = getValues();
      return await GetStatusValueEP("EMR_IPD_ENCOUNTER_STATUS");
    },
  });
  const statusCodeobj = Status?.data?.find(
    (x: { id: number }) => x.id === statusId,
  );
  const statusCode = statusCodeobj?.code;
  const swtchvalue = watch("swt_filter_type");
  const handleOnSearchClick = () => {
    refetchCasualty();
  };

  React.useEffect(() => {
    if (isCasualtyLoading || isCasualtyFetching) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: "Loading...",
        navFlag: "LOAD",
        forceKey: +new Date(),
      }));
    } else if (isCasualtyError === true) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: `Something Went Wrong`,
        navFlag: "ERROR",
        forceKey: +new Date(),
      }));
    } else if (isCasualtyFetching === false) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: `Count : ${Casualtylist.data ? Casualtylist.data.length : 0}`,
        navFlag: "LOADED",
        forceKey: +new Date(),
      }));
    }
    // setSegmentProperty((prev) => ({ ...prev, navLabel: `Count : ${sponsorlist.data ? sponsorlist.data.length : 0}`, navFlag: "LOADED" }));
  }, [isCasualtyLoading, isCasualtyFetching, Casualtylist]);

  const handleOnEdit = React.useCallback(
    (data: { casualty_patient_detail_id: number }) => {
      router.push(
        `/EMR/emr_patient_casuality_detail?casualty_patient_detail_id=${data.casualty_patient_detail_id}`,
      );
      // if (onHandleItemClick) {
      //     onHandleItemClick(data.patient_encounter_id);
      // }
    },
    [],
  );
  React.useImperativeHandle(
    ref,
    () => ({
      refresh: async () => {
        return refetchCasualty();
      },
    }),
    [refetchCasualty],
  );
  const handleOnClearClick = () => {
    reset(initValues);
    refetchCasualty();
  };
  React.useEffect(() => {
    if (sectionProperty) {
      refetchCasualty();
    }
  }, [sectionProperty]);

  React.useEffect(() => {
    if (Casualtylist?.data?.length > 0) {
      const newTexts = Casualtylist.data.map((x: IAdmission) => [
        x?.billing_number || "",
        isParseDateFormatter(
          x?.encounter_date as Date,
          GlobalDateTimeFormat(),
        ) || "",
        x?.patient_admission_number || "",
      ]);
      setTexts(newTexts);
    }
  }, [Casualtylist]);

  React.useEffect(() => {
    if (texts.length > 0) {
      const interval = setInterval(() => {
        setCurrentTextIndex((prevIndex) => (prevIndex + 1) % 3);
      }, 4000);

      return () => clearInterval(interval);
    }
  }, [texts]);

  //  throw new Error('Oh no! Something went wrong.', {
  //       cause: "www",

  //   })
  //throw new CustomPageLoadError("SAN", "Oh no! Something went wrong.")
  return (
    <FormProvider {...formMethods}>
      <Stack sx={{ flexDirection: "column", flexGrow: 1, height: "100%" }}>
        <Box
          sx={{ borderRadius: "sm", background: "#d0ecf4", px: 0.5, py: 0.45 }}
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
            {/* <Grid sm={7}>
              <InputRF name="txt_search_key" autoComplete="off"></InputRF>
            </Grid>
            <Grid sm={5}>
              <Stack
                sx={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  columnGap: 1,
                }}
              >
                <Button
                  onClick={handleOnSearchClick}
                  loading={isCasualtyFetching}
                  variant="soft"
                  color="warning"
                  sx={{ flexGrow: 1 }}
                  startDecorator={<SearchIcon />}
                >
                  Search
                </Button>
                <IconButton
                  variant="soft"
                  color="danger"
                  onClick={handleOnClearClick}
                >
                  <ClearAllIcon />
                </IconButton>
              </Stack>
            </Grid> */}
            {statusCode !== "ADMITTED" && swtchvalue === false && (
              <Grid sm={6}>
                <DateTimePickerRF
                  name="dt_from_date"
                  label={null}
                  variant="outlined"
                  // formControlSx={{
                  //     "& .MuiInput-root": {
                  //         width: "100%",
                  //     },
                  //     "& .MuiSvgIcon-root": {
                  //         width: "16px",
                  //     },
                  //     "& .MuiInput-endDecorator": {
                  //         width: "18px",
                  //     },
                  //     "& .MuiInputAdornment-root": {
                  //         marginLeft: "0px",
                  //     },
                  // }}
                  format={"dd/MM/yyyy HH:mm"}
                  ampm={false}
                ></DateTimePickerRF>
              </Grid>
            )}
            {statusCode !== "ADMITTED" && swtchvalue === false && (
              <Grid sm={6}>
                <DateTimePickerRF
                  name="dt_to_date"
                  label={null}
                  variant="outlined"
                  // formControlSx={{
                  //     "& .MuiInput-root": {
                  //         width: "100%",
                  //     },
                  //     "& .MuiSvgIcon-root": {
                  //         width: "16px",
                  //     },
                  //     "& .MuiInput-endDecorator": {
                  //         width: "18px",
                  //     },
                  //     "& .MuiInputAdornment-root": {
                  //         marginLeft: "0px",
                  //     },
                  // }}
                  format={"dd/MM/yyyy HH:mm"}
                  ampm={false}
                ></DateTimePickerRF>
              </Grid>
            )}
            <Grid sm={4}>
              <SelectRF name="swt_status">
                {Status?.data?.map(
                  (data: { code: string; id: number; value: string }) => (
                    <Option key={data.id} value={data.id}>
                      {data.value}
                    </Option>
                  ),
                )}
              </SelectRF>
            </Grid>
            <Grid sm={8}>
              <InputRF
                name="txt_search_key"
                label={null}
                autoComplete="off"
                placeholder="Search"
              ></InputRF>
            </Grid>
            <Grid sm={12}>
              <Stack
                sx={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  columnGap: 1,
                }}
              >
                <SwitchRF
                  name="swt_filter_type"
                  startDecorator={"Between"}
                  endDecorator={"All"}
                  size="sm"
                  sx={{
                    alignSelf: "center",
                  }}
                ></SwitchRF>
                <Button
                  onClick={handleOnSearchClick}
                  loading={isCasualtyFetching}
                  variant="soft"
                  color="warning"
                  sx={{ flexGrow: 1, height: "20px" }}
                  startDecorator={<SearchIcon sx={{ ...iconSize_14px }} />}
                >
                  Search
                </Button>
                <IconButton
                  variant="soft"
                  color="danger"
                  sx={{ minHeight: "unset", height: "23px" }}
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
          data={Casualtylist?.data ?? []}
          components={MUIComponents}
          style={{ flexGrow: 1 }}
          itemContent={(index) => {
            const casualtyData = Casualtylist.data[index];
            const isSelected =
              selectedIndex === casualtyData?.casualty_patient_detail_id;
            const currentText = texts[index]
              ? texts[index][currentTextIndex]
              : "";

            return (
              // <ListItemButton
              //   onClick={() => {
              //     handleOnEdit(casualtyData);
              //     setSelectedIndex(casualtyData?.casualty_patient_detail_id);
              //   }}
              //   // #DDE7EE  BDCBCD
              //   sx={{
              //     backgroundColor: isSelected ? "#DDE7EE" : "transparent",
              //   }}
              // >
              //   <ListItemDecorator sx={{ "--ListItemDecorator-size": "20px" }}>
              //     {index + 1}
              //   </ListItemDecorator>
              //   <ListItemContent>
              //     <Typography level="title-sm">
              //       {casualtyData?.patient_name}
              //     </Typography>
              //     <Typography
              //       level="body-sm"
              //       sx={{
              //         display: "flex",

              //         alignItems: "flex-end",
              //       }}
              //     >
              //       {casualtyData?.age}
              //     </Typography>
              //   </ListItemContent>
              // </ListItemButton>

              <ListItemButton
                onClick={() => {
                  handleOnEdit(casualtyData);
                  setSelectedIndex(casualtyData?.casualty_patient_detail_id);
                }}
                sx={{
                  backgroundColor: isSelected
                    ? "var(--Highlighter-Background)"
                    : "transparent",

                  transition: "background-color 0.2s ease-in-out !important",

                  // backgroundColor: isSelected ? "var(--Highlighter-Background)" : "transparent"
                }}
              >
                <ListItemDecorator sx={{ "--ListItemDecorator-size": "20px" }}>
                  {index + 1}
                </ListItemDecorator>
                <ListItemContent>
                  <Typography
                    level="title-sm"
                    sx={{ display: "flex", gap: 0.1, flexWrap: "wrap" }}
                  >
                    <Tooltip arrow title={"Name"}>
                      <span> {casualtyData?.patient_name}</span>
                    </Tooltip>

                    <span>|</span>

                    <Tooltip arrow title={"Age"}>
                      <span>{casualtyData?.age}</span>
                    </Tooltip>

                    <span>|</span>

                    <Tooltip arrow title={"Gender"}>
                      <span>
                        {casualtyData?.gender?.charAt(0).toUpperCase()}
                      </span>
                    </Tooltip>
                  </Typography>
                  {/* <Box sx={{ position: 'relative', width: '100%' }}> */}
                  {/* <Tooltip
                    sx={{
                      backgroundColor: "white",
                      padding: 0,
                    }}
                    arrow
                    title={<BedToolTip patient={Admision} />}
                  > */}
                  <Stack
                    direction="row"
                    columnGap={0.1}
                    // onMouseEnter={() => setHoveredIndex(index)}
                    // onMouseLeave={() => setHoveredIndex(null)}
                    sx={{
                      alignItems: "center",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      width: "100%",
                      position: "relative",
                    }}
                  >
                    {/* <Tooltip arrow title="Customer Code">
                      <Typography level="body-sm" noWrap sx={{ flexShrink: 0 }}>
                        {casualtyData?.customer_code}
                      </Typography>
                    </Tooltip>

                    <Typography level="body-sm" sx={{ px: 0.1 }}>
                      |
                    </Typography> */}

                    <Tooltip arrow title="Casualty Number">
                      <Typography level="body-sm" noWrap sx={{ flexShrink: 0 }}>
                        {casualtyData?.casual_number}
                      </Typography>
                    </Tooltip>

                    <Typography level="body-sm" sx={{ px: 0.1 }}>
                      |
                    </Typography>

                    {/* Date display */}
                    {/* <div style={{ position: 'relative', flexGrow: 1 }}> */}
                    <Tooltip arrow title="Casualty Date">
                      <Typography
                        level="body-sm"
                        sx={{
                          px: 0.1,
                          //maxWidth: hoveredIndex === index ? "none" : "120px",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          // whiteSpace:
                          //   hoveredIndex === index ? "normal" : "nowrap",
                          flexShrink: 0,
                        }}
                      >
                        {isParseDateFormatter(
                          casualtyData?.casualty_date as Date,
                          GlobalDateTimeFormat(),
                        )}
                      </Typography>
                    </Tooltip>
                  </Stack>
                  {/* </Tooltip> */}
                </ListItemContent>
              </ListItemButton>
            );
          }}
        />
      </Stack>
    </FormProvider>
  );
};
export default React.memo(Emr_patient_casualty_nav_seg);
Emr_patient_casualty_nav_seg.displayName = "Emr_patient_casualty_nav_seg";
