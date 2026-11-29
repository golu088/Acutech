import {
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
  Stack,
  Typography,
} from "@mui/joy";
import * as React from "react";
import { useRouter } from "next/navigation";

import { FormProvider, useForm } from "react-hook-form";
import SearchIcon from "@mui/icons-material/Search";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import { Components, Virtuoso } from "react-virtuoso";
import { AnimatePresence, motion } from "framer-motion";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { AV_FadeInOut } from "@acutech_utils/AnimationVariant";
import InputRF from "@acutech_lib/InputRF";
import { GetAdvanceBookingListEP } from "@acutech_WEP_FORMS/EMR/emr_employee_advance_bookingWEB/emr_employee_advance_bookingWEB";
import { useQuery } from "@tanstack/react-query";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import { format } from "date-fns";
interface IProps {
  advBookingIds: {
    advance_booking_number: string;
    advance_booking_id: number;
  };
}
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
const Emr_opd_advance_booking_navigator_seg = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const initValues = {
    txt_search_key: "",
    ddl_status: true,
    dt_from_date: new Date(
      new Date().getFullYear(),
      new Date().getMonth(),
      new Date().getDate(),
      0,
      1,
      0,
      0,
    ),
    dt_to_date: new Date(
      new Date().getFullYear(),
      new Date().getMonth(),
      new Date().getDate() + 7,
      23,
      59,
      0,
      0,
    ),
  };
  const formMethods = useForm({
    mode: "onBlur",
    defaultValues: initValues,
  });
  const router = useRouter();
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

  const [selectedIndex, setSelectedIndex] = React.useState<number>();
  React.useEffect(() => {
    if (props?.advBookingIds?.advance_booking_id) {
      setSelectedIndex(props?.advBookingIds?.advance_booking_id);
    }
  }, [props?.advBookingIds?.advance_booking_id]);
  const {
    data: advBookingData,
    isLoading: advBookingLoading,
    error: advBookingError,
    isFetching: isadvBookingFetching,
    isError: isadvBookingError,
    isRefetching: isadvBookingRefetching,
    refetch: refetchadvBooking,
  } = useQuery({
    queryKey: ["advBookingList"],
    queryFn: async () => {
      const vValues = getValues();
      return await GetAdvanceBookingListEP(
        "",
        vValues?.dt_from_date
          ? format(vValues?.dt_from_date as Date, "yyyy-MM-dd HH:mm:ss")
          : "",
        vValues?.dt_to_date
          ? format(vValues?.dt_to_date as Date, "yyyy-MM-dd HH:mm:ss")
          : "",
        vValues?.txt_search_key,
        true,
        0,
        "",
        0,
        5,
        1,
        "",
      );
    },
  });
  const handleOnSearchClick = () => {
    refetchadvBooking();
  };
  const handleOnClearClick = () => {
    reset(initValues);
    refetchadvBooking();
  };
  React.useImperativeHandle(
    ref,
    () => ({
      refresh: async () => {
        return refetchadvBooking();
      },
    }),
    [refetchadvBooking],
  );
  const handleOnEdit = React.useCallback(
    (data: { advance_booking_number: string; advance_booking_id: number }) => {
      router.push(
        `/EMR/emr_opd_advance_booking?advance_booking_id=${data?.advance_booking_id}&advance_booking_number=${data?.advance_booking_number}`,
      );
    },
    [
      router,
      // props.patientsIdsCallback,
    ],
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
            <Grid sm={6}>
              <DateTimePickerRF
                name="dt_from_date"
                title="From Date"
                variant="outlined"
                format={"dd/MM/yyyy HH:mm"}
                ampm={false}
              />
            </Grid>
            <Grid sm={6}>
              <DateTimePickerRF
                name="dt_to_date"
                title="To Date"
                variant="outlined"
                format={"dd/MM/yyyy HH:mm"}
                ampm={false}
              />
            </Grid>
            <Grid sm={6}>
              <InputRF
                name="txt_search_key"
                title="Search Key"
                autoComplete="off"
              ></InputRF>
            </Grid>
            <Grid sm={6} display={"flex"} alignItems={"flex-end"}>
              <Stack
                sx={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignContent: "flex-end",
                  alignItems: "flex-end",
                  columnGap: 1,
                }}
              >
                <Button
                  variant="soft"
                  color="warning"
                  sx={{ flexGrow: 1 }}
                  startDecorator={<SearchIcon />}
                  title={"Search"}
                  onClick={() => handleOnSearchClick()}
                  loading={isadvBookingFetching || advBookingLoading}
                >
                  {"Search"}
                </Button>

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
          data={advBookingData?.data ?? []}
          components={MUIComponents}
          style={{ flexGrow: 1 }}
          itemContent={(index) => {
            const advBookingNavData = advBookingData?.data[index];
            const isSelected =
              selectedIndex === advBookingNavData.advance_booking_id;

            return (
              <ListItemButton
                onClick={() => {
                  handleOnEdit(advBookingNavData);
                  setSelectedIndex(advBookingNavData?.advance_booking_id);
                }}
                sx={{
                  backgroundColor: isSelected
                    ? "var(--Highlighter-Background)"
                    : "transparent",
                }}
              >
                <ListItemDecorator sx={{ "--ListItemDecorator-size": "20px" }}>
                  {" "}
                  {index + 1}
                </ListItemDecorator>
                <ListItemContent>
                  <Typography level="title-sm">
                    {advBookingNavData?.patient_name} |{" "}
                    {advBookingNavData?.age?.split(" ")[0]} |{" "}
                    {advBookingNavData?.gender?.charAt(0)?.toUpperCase()}
                  </Typography>
                  <Typography level="body-sm" noWrap>
                    {advBookingNavData?.advance_booking_number}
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
export default React.memo(Emr_opd_advance_booking_navigator_seg);
Emr_opd_advance_booking_navigator_seg.displayName =
  "Emr_opd_advance_booking_navigator_seg";
