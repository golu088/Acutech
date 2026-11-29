import * as React from "react";
import { AV_FadeInOut } from "@acutech_utils/AnimationVariant";
import {
  Avatar,
  Badge,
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
  Option,
  Stack,
  Typography,
} from "@mui/joy";
import { AnimatePresence, motion } from "framer-motion";

import { Components, Virtuoso } from "react-virtuoso";

import { useQuery } from "@tanstack/react-query";
import { deepOrange } from "@mui/material/colors";
import { FormProvider, useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import SearchIcon from "@mui/icons-material/Search";
import ClearAllIcon from "@mui/icons-material/ClearAll";

import { GetStatusValueEP } from "@acutech_WEP_GLOBAL/SYM/SYM_StatusWEB/SYM_StatusWEB";
import { GetOTListEP } from "@acutech_WEP_FORMS/HCS/hcs_ot_requestWEB/hcs_ot_requestWEB";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import { IPatientRequest, IStatus } from "./IOtBookingRequestForm";
interface IinitValues {
  dt_from_date: Date | null;
  dt_to_date: Date | null;
  ddl_ot_status: string;
  txt_search_key: string;
}

interface INavigationContainerProps {
  children?: React.ReactNode;
}
interface IGridComponent {
  style: React.CSSProperties;
  children: React.ReactNode;
}
interface IProp {
  onHandleItemClick: (request_number: number) => void;
  sectionProperty: boolean;
  checkSelected: boolean;
}
interface MUIComponentsListRef {
  ref: () => void;
  // Add any other methods or properties that you want to expose on the ref
}
const MUIComponentsList = React.forwardRef(
  (
    { style, children, ...props }: IGridComponent,
    listRef: React.ForwardedRef<HTMLUListElement>
  ) => {
    return (
      <List
        size="sm"
        style={{ padding: 0, ...style, margin: 0 }}
        component="div"
        sx={{ "--ListItemDecorator-size": "36px" }}
        slotProps={{
          root: {
            ref: listRef,
          },
        }}
      >
        {children}
      </List>
    );
  }
);

MUIComponentsList.displayName = "MUIComponentsList";
const MUIComponents = {
  List: MUIComponentsList,

  Item: ({ children, ...props }: IGridComponent) => {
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

const HCS_ot_booking_request_navigator_segment = ({
  onHandleItemClick,
  sectionProperty,
  checkSelected,
}: IProp) => {
  const router = useRouter();

  const initValues: IinitValues = {
    dt_from_date: new Date(),
    dt_to_date: new Date(),
    ddl_ot_status: "",

    txt_search_key: "",
  };

  const formMethods = useForm({
    defaultValues: initValues,
  });
  const [selectedIndex, setSelectedIndex] = React.useState<Number>();
  const { getValues, reset, setValue: frmSetValue } = formMethods;
  const [segmentProperties, setSegmentProperty] = React.useState({
    navFlag: "LOADED",
    navLabel: "Searching..",
    forceKey: +new Date(),
  });
  const {
    isLoading: isOTListLoading,
    error: isOTListListError,
    data: OTListList,
    isError: OTListError,
    isRefetching: isRefetching,
    isFetching: isOTListFetching,
    refetch: otListRefetch,
  } = useQuery({
    queryKey: ["OTListList_nev"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let Vvalue = getValues();
      let json_filter = "";
      if (Vvalue.ddl_ot_status != "" && Vvalue.ddl_ot_status != null) {
        json_filter = `{"status_code":"${Vvalue.ddl_ot_status}"}`;
      }

      return await GetOTListEP(
        true,
        5,
        1,
        Vvalue?.txt_search_key,
        Vvalue?.dt_from_date?.toDateString() ?? "",
        Vvalue.dt_to_date?.toDateString() ?? "",
        Vvalue?.ddl_ot_status
      );
    },
  });

  console.log("OTListList", OTListList);

  const Vvalue = getValues();
  console.log("ddl_ot_status", Vvalue.ddl_ot_status);

  const {
    isLoading: isRequestStatusLoading,
    error: requestStatusError,
    data: requestStatusList,
    isFetching: isrequestStatusFetching,
  } = useQuery({
    queryKey: ["OT_REQUEST_STATUS"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetStatusValueEP("OT_REQUEST_STATUS"),
  });
  const handleOnSearchClick = () => {
    otListRefetch();
  };
  React.useEffect(() => {
    debugger;
    if (sectionProperty == true) {
      otListRefetch();
    }
  }, [sectionProperty]);

  React.useEffect(() => {
    if (isOTListLoading || isOTListFetching) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: "Loading...",
        navFlag: "LOAD",
        forceKey: +new Date(),
      }));
    } else if (OTListError === true) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: `Something Went Wrong`,
        navFlag: "ERROR",
        forceKey: +new Date(),
      }));
    } else if (isOTListFetching === false) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: `Count : ${OTListList?.data ? OTListList.data.length : 0}`,
        navFlag: "LOADED",
        forceKey: +new Date(),
      }));
    }
  }, [isOTListLoading, isOTListFetching, OTListList]);

  const handleOnEdit = React.useCallback((data: { request_number: string }) => {
    router.push(
      `/HCS/hcs_ot_booking_request_form?request_number=${data.request_number}`
    );

    onHandleItemClick && onHandleItemClick(Number(data.request_number));
  }, []);

  const handleOnClear = () => {
    reset(initValues);
  };
  React.useEffect(() => {
    if (checkSelected === true) {
      setSelectedIndex(undefined);
    }
  }, [checkSelected]);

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
                {segmentProperties.navLabel}{" "}
              </Typography>
            </AnimatePresence>
          </Stack>
          <ListDivider inset="gutter" sx={{ my: 1 }}></ListDivider>
          <Grid container sx={containerSpacing2CSS}>
            <Grid sm={6}>
              <DatePickerRF
                name="dt_from_date"
                label={"From Date"}
                format="dd/MM/yyyy"
                inputFormat="dd/MM/yyyy"
                formControlSx={{
                  "& .MuiInput-root": {
                    width: "100%",
                  },
                }}
              ></DatePickerRF>
            </Grid>

            <Grid sm={6}>
              <DatePickerRF
                name="dt_to_date"
                label={"To Date"}
                format="dd/MM/yyyy"
                inputFormat="dd/MM/yyyy"
                formControlSx={{
                  "& .MuiInput-root": {
                    width: "100%",
                  },
                }}
              ></DatePickerRF>
            </Grid>

            <Grid sm={4.5}>
              <SelectRF
                placeholder="-Select-"
                label={" Status"}
                name="ddl_ot_status"
              >
                <Option key={0} value={""}>
                  {"-Select-"}
                </Option>
                {!isRequestStatusLoading && requestStatusList?.data
                  ? requestStatusList?.data.map((data: IStatus) => (
                      <Option key={data.value} value={data.value}>
                        {data.value}
                      </Option>
                    ))
                  : null}
              </SelectRF>
            </Grid>
            <Grid sm={7.5}>
              <InputRF
                name="txt_search_key"
                label="Search Key"
                // endDecorator={
                //   <SelectRF name="ddl_status">
                //     <Option value={1}>Active</Option>
                //     <Option value={0}>Inactive</Option>
                //   </SelectRF>
                // }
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
                <Button
                  onClick={handleOnSearchClick}
                  loading={isOTListFetching}
                  variant="soft"
                  color="warning"
                  sx={{ flexGrow: 1 }}
                  startDecorator={<SearchIcon></SearchIcon>}
                >
                  Search
                </Button>
                <IconButton
                  variant="soft"
                  color="danger"
                  onClick={handleOnClear}
                >
                  <ClearAllIcon></ClearAllIcon>
                </IconButton>
              </Stack>
            </Grid>
          </Grid>
        </Box>
        <Virtuoso
          className="scrollbox"
          data={OTListList?.data}
          components={MUIComponents}
          style={{ flexGrow: 1 }}
          itemContent={(index) => {
            let user: IPatientRequest | undefined = undefined;

            if (OTListList?.data[index]) {
              user = OTListList?.data[index];
            }
            console.log("iuser", user);
            const isSelected = selectedIndex === user?.ot_request_id;
            return (
              <React.Fragment>
                <ListItemButton
                  onClick={() => {
                    handleOnEdit(user ?? { request_number: "0" });
                    setSelectedIndex(user?.ot_request_id); // Set the selected index
                  }}
                  sx={{
                    backgroundColor: isSelected
                      ? "#DDE7EE"
                      : user?.approval_flag === "APPROVED"
                      ? "#f0ad7a"
                      : "transparent",
                  }}
                >
                  <ListItemDecorator
                    sx={{ "--ListItemDecorator-size": "36px" }}
                  >
                    <Avatar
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
                      {user?.first_name
                        ? user?.first_name?.charAt(0).toUpperCase()
                        : ""}
                      {user?.middle_name
                        ? user?.middle_name?.charAt(0).toUpperCase()
                        : ""}
                    </Avatar>
                  </ListItemDecorator>

                  <ListItemContent>
                    <Typography level="title-sm">
                      {user?.full_name_salutation}
                    </Typography>
                    <Stack direction={"row"} columnGap={1}>
                      <Typography level="body-sm">
                        {user?.ssn_number}
                      </Typography>
                      {user?.request_number && (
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
                            {user?.request_number}
                          </Typography>
                        </Chip>
                      )}
                    </Stack>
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
export default React.memo(HCS_ot_booking_request_navigator_segment);
HCS_ot_booking_request_navigator_segment.displayName =
  "HCS_ot_booking_request_navigator_segment";
