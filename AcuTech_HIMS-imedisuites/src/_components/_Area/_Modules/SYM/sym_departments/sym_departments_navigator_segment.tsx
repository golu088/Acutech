import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import { AV_FadeInOut } from "@acutech_utils/AnimationVariant";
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
  Typography,
} from "@mui/joy";
import { AnimatePresence, motion } from "framer-motion";
import React from "react";
import { FormProvider, useForm } from "react-hook-form";
import SearchIcon from "@mui/icons-material/Search";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import { Components, Virtuoso } from "react-virtuoso";
import { useRouter } from "next/navigation";
import { deepOrange } from "@mui/material/colors";
import { useQuery } from "@tanstack/react-query";
import { GetDepartmentListEP } from "@acutech_WEP_MASTER/SYM/sym_departmentsWEB/sym_departmentsWEB";
import AvatarAT from "@acutech_lib/AvatarAT/AvatarAT";

type MUIComponentsListProps = {
  style?: React.CSSProperties;
  children: React.ReactNode;
};
type MUIComponentsItemProps = {
  children?: React.ReactNode;
} & ListItemProps;
const MUIComponentsList = ({
  ref: listRef,
  style,
  children,
}: MUIComponentsListProps & {
  ref?: React.RefObject<HTMLDivElement>;
}) => {
  return (
    <List
      size="sm"
      style={
        {
          padding: 0,
          ...style,
          margin: 0,
          "--ListItemDecorator-size": "56px",
        } as React.CSSProperties
      }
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

  Item: ({ children, ...props }: MUIComponentsItemProps) => {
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

type IonHandleItemClick = {
  sectionProperty?: boolean;
  checkSelected?: boolean;
  DepartmentId?: number;
};
interface departmentDefaultValue {
  txt_search_key: string | undefined;
  ddl_status: null | number;
}
const initValues = {
  txt_search_key: "",
  ddl_status: null,
};
const Sym_departments_navigator_segment = ({
  ref,
  ...props
}: IonHandleItemClick & {
  ref?: React.RefObject<unknown>;
}) => {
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

  const [selectedIndex, setSelectedIndex] = React.useState<Number>();

  // const department_list = [
  //   {
  //     sl_no: 1,
  //     department_group: "pthology",
  //     department_code: "pharmacy",
  //     department_name: "PHARMACY",
  //     department_display_name: "PHARMACY",
  //     department_head: "",
  //     status: "Active",
  //   },
  //   {
  //     sl_no: 1,
  //     department_group: "radiology",
  //     department_code: "radiology",
  //     department_name: "RADIOLOGY",
  //     department_display_name: "RADIOLOGY",
  //     department_head: "",
  //     status: "Active",
  //   },
  //   {
  //     sl_no: 1,
  //     department_group: "pthology",
  //     department_code: "operation theatre",
  //     department_name: "OPERATION THEATRE",
  //     department_display_name: "OPERATION THEATRE",
  //     department_head: "",
  //     status: "Active",
  //   },
  //   {
  //     sl_no: 1,
  //     department_group: "radiology",
  //     department_code: "emergency",
  //     department_name: "EMERGENCY",
  //     department_display_name: "EMERGENCY",
  //     department_head: "",
  //     status: "Active",
  //   },
  //   {
  //     sl_no: 1,
  //     department_group: "pthology",
  //     department_code: "nephrology",
  //     department_name: "NEPHROLOGY",
  //     department_display_name: "NEPHROLOGY",
  //     department_head: "",
  //     status: "Active",
  //   },
  //   {
  //     sl_no: 1,
  //     department_group: "radiology",
  //     department_code: "hdu",
  //     department_name: "HDU",
  //     department_display_name: "HDU",
  //     department_head: "",
  //     status: "Active",
  //   },
  //   {
  //     sl_no: 1,
  //     department_group: "pthology",
  //     department_code: "icu",
  //     department_name: "ICU",
  //     department_display_name: "ICU",
  //     department_head: "",
  //     status: "Active",
  //   },
  // ];
  const {
    isLoading: isDepartmentListLoading,
    error: DepartmentListError,
    data: department_list,
    isFetching: isDepartmentFetching,
    isError: isDepartmentError,
    isRefetching: isDepartmentRefetching,
    refetch: refetchDepartmentList,
  } = useQuery({
    queryKey: ["DepartmentList"],
    queryFn: async () => {
      const vValues = getValues();
      return await GetDepartmentListEP(
        vValues.txt_search_key ?? "",
        // vValues.ddl_status ?? 0,
        true,
        5,
        1,
      );
    },
  });
  const handleOnSearchClick = () => {
    refetchDepartmentList();
  };
  React.useImperativeHandle(
    ref,
    () => ({
      reftech: async () => {
        refetchDepartmentList();
      },
    }),
    [],
  );
  React.useEffect(() => {
    if (isDepartmentListLoading || isDepartmentFetching) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: "Loading...",
        navFlag: "LOAD",
        forceKey: +new Date(),
      }));
    } else if (isDepartmentError === true) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: `Something Went Wrong`,
        navFlag: "ERROR",
        forceKey: +new Date(),
      }));
    } else if (isDepartmentFetching === false) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: `Count : ${department_list.data ? department_list.data.length : 0}`,
        navFlag: "LOADED",
        forceKey: +new Date(),
      }));
    }
  }, [isDepartmentListLoading, isDepartmentFetching, department_list]);
  const handleOnClear = async () => {
    reset({ ...initValues });
    refetchDepartmentList();
  };
  const handleOnEdit = React.useCallback((data: { department_id: number }) => {
    router.push(`/SYM/sym_departments?department_id=${data.department_id}`);
    // if (onHandleItemClick) {
    //     onHandleItemClick(data.patient_encounter_id);
    // }
  }, []);
  React.useEffect(() => {
    if (props?.sectionProperty) {
      refetchDepartmentList();
    }
  }, [props?.sectionProperty]);

  React.useEffect(() => {
    if (props?.DepartmentId !== null && Number(props?.DepartmentId) > 0) {
      setSelectedIndex(props?.DepartmentId);
    }
    if (props?.checkSelected === true) {
      setSelectedIndex(undefined);
    }
  }, [props?.checkSelected, props?.DepartmentId]);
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
            <Grid sm={7}>
              <InputRF name="txt_search_key" title="Search Key"></InputRF>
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
                  loading={isDepartmentFetching}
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
          data={department_list?.data ?? []}
          components={MUIComponents}
          style={{ flexGrow: 1 }}
          itemContent={(index) => {
            // const departmentData = department_list[index];
            const departmentData = department_list.data[index];
            const isSelected = selectedIndex === departmentData?.department_id;
            // const currentText = texts[index] ? texts[index][currentTextIndex] : '';
            return (
              // <React.Fragment>
              <ListItemButton
                onClick={() => {
                  handleOnEdit(departmentData);
                  setSelectedIndex(departmentData?.department_id);
                }}
                // #DDE7EE  BDCBCD
                sx={{
                  backgroundColor: isSelected ? "#DDE7EE" : "transparent",
                }}
              >
                <ListItemDecorator sx={{ "--ListItemDecorator-size": "24px" }}>
                  <Typography level="title-sm">{index + 1}</Typography>
                </ListItemDecorator>

                <ListItemContent>
                  <Typography level="title-sm">
                    {departmentData?.txt_department_name}
                  </Typography>

                  <Stack direction={"row"} columnGap={1}>
                    <Typography level="body-sm" noWrap>
                      {departmentData?.txt_department_code}
                    </Typography>
                    {/* {(supplier?.supp && */}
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
                        {departmentData?.department_group_code}
                      </Typography>
                    </Chip>
                    {/* )} */}
                  </Stack>
                </ListItemContent>
              </ListItemButton>
              // </React.Fragment>
            );
          }}
        />
      </Stack>
    </FormProvider>
  );
};
export default React.memo(Sym_departments_navigator_segment);
Sym_departments_navigator_segment.displayName =
  "Sym_departments_navigator_segment";
