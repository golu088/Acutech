import * as React from "react";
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
  Tooltip,
  Typography,
} from "@mui/joy";
import { useQuery } from "@tanstack/react-query";
import { AnimatePresence, motion } from "framer-motion";
import { FormProvider, useForm } from "react-hook-form";
import SearchIcon from "@mui/icons-material/Search";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import { Components, Virtuoso } from "react-virtuoso";
import { useRouter } from "next/navigation";
import { GetTestComponentListEP } from "@acutech_WEP_MASTER/DMS/dms_test_componentsWEB/dms_test_componentsWEB";
import { deepOrange } from "@mui/material/colors";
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
type MUIComponentsItemProps = {
  children?: React.ReactNode;
} & ListItemProps;
const MUIComponents = {
  List: MUIComponentsList,

  Item: ({ children, ...props }: MUIComponentsItemProps) => {
    return (
      <List>
        <ListItem
          component="div"
          {...props}
          style={{ margin: 0, paddingBlock: 0 }}
        >
          {children}
        </ListItem>
        <ListDivider sx={{ marginBlockEnd: 0 }} inset={"gutter"} />
      </List>
    );
  },
} as Components;
type IonHandleItemClick = {
  onHandleItemClick: (pCultureID: number) => void;
};
interface IData {
  txt_search_key: string;
  ddl_status: boolean;
}
interface IProps {
  onHandleItemClick: (pComponentID: number) => void;
  test_component_id: number | null;
}
const Dms_components_details_navigator_sgm = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const onHandleItemClick = props?.onHandleItemClick;
  const initValue: IData = {
    txt_search_key: "",
    ddl_status: true,
  };
  const router = useRouter();
  const formMethods = useForm<IData>({
    mode: "onBlur",
    defaultValues: initValue,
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
  const fetchJsonData = async () => {
    const response = await fetch("/dummyjson/ageGenderJson.json");
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    return response.json();
  };

  const {
    isLoading: isAgeGenderLoading,
    error: ageGenderError,
    data: getAgeGenderData,
    isFetching: isAgeGenderFetching,
    isError: isAgeGenderError,
    refetch: refetchAgeGender,
  } = useQuery({
    queryKey: ["AgeGenderListKey"],
    queryFn: fetchJsonData,
  });
  console.log("fetchJsonData", getAgeGenderData);

  const {
    isLoading: isTestComponentDetailsLoading,
    error: TestComponentDetailsError,
    data: GetTestComponentDetails,
    isFetching: isTestComponentDetailsFetching,
    isError: isTestComponentDetailsError,
    refetch: refetchingTestComponentDetailsList,
  } = useQuery({
    queryKey: ["GetComponentDetailsListKey"],
    queryFn: async () => {
      const vValues = getValues();
      return await GetTestComponentListEP(
        "",
        "",
        vValues.txt_search_key,
        vValues.ddl_status
      );
    },
  });
  console.log("GetTestComponentDetails", GetTestComponentDetails?.data);

  React.useImperativeHandle(
    ref,
    () => ({
      refresh: async () => {
        return refetchingTestComponentDetailsList();
      },
    }),
    [refetchingTestComponentDetailsList]
  );

  const handleOnSearchClick = () => {
    refetchingTestComponentDetailsList();
  };
  const handleClear = () => {
    reset({ txt_search_key: "", ddl_status: true });
    refetchingTestComponentDetailsList();
  };
  React.useEffect(() => {
    if (isTestComponentDetailsLoading || isTestComponentDetailsFetching) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: "Loading...",
        navFlag: "LOAD",
        forceKey: +new Date(),
      }));
    } else if (isTestComponentDetailsError === true) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: `Something Went Wrong`,
        navFlag: "ERROR",
        forceKey: +new Date(),
      }));
    } else if (isTestComponentDetailsFetching === false) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: `Count : ${
          GetTestComponentDetails.data ? GetTestComponentDetails.data.length : 0
        }`,
        navFlag: "LOADED",
        forceKey: +new Date(),
      }));
    }
  }, [
    isTestComponentDetailsLoading,
    isTestComponentDetailsFetching,
    GetTestComponentDetails,
  ]);
  const [selectedIndex, setSelectedIndex] = React.useState<number>();
  const handleOnEdit = React.useCallback(
    (data: {
      reference_id: number;
      culture_test_header_id: number;
      reference_type: string;
    }) => {
      router.push(
        `/DMS/dms_components_master?test_component_id=${data?.reference_id}&flag=${data?.reference_type}`
      );
      if (onHandleItemClick) {
        onHandleItemClick(data?.reference_id);
      }
    },
    []
  );

  // throw new CustomPageLoadError("SAN", "Oh no! Something went wrong.")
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
                {segmentProperties.navLabel}{" "}
              </Typography>
            </AnimatePresence>
          </Stack>
          <ListDivider inset="gutter" sx={{ my: 1 }}></ListDivider>
          <Grid container sx={containerSpacing2CSS}>
            <Grid sm={12}>
              <InputRF
                name="txt_search_key"
                label="Search Key"
                endDecorator={
                  <SelectRF name="ddl_status">
                    <Option value={true}>Active</Option>
                    <Option value={false}>Inactive</Option>
                  </SelectRF>
                }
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
                  loading={isTestComponentDetailsFetching}
                  variant="soft"
                  color="warning"
                  sx={{ flexGrow: 1 }}
                  startDecorator={<SearchIcon></SearchIcon>}
                >
                  Search
                </Button>
                <IconButton variant="soft" color="danger" onClick={handleClear}>
                  <ClearAllIcon></ClearAllIcon>
                </IconButton>
              </Stack>
            </Grid>
          </Grid>
        </Box>

        <Virtuoso
          className="scrollbox"
          data={GetTestComponentDetails?.data ?? []}
          components={MUIComponents}
          style={{ flexGrow: 1 }}
          itemContent={(index) => {
            const component_details = GetTestComponentDetails?.data[index];
            const vAgeGender = getAgeGenderData?.data.find(
              (item: { reference_id: string }) =>
                item.reference_id === component_details.reference_id
            );
            console.log("component_details..", vAgeGender);

            const isSelected =
              (Number(selectedIndex) || props?.test_component_id) ===
              Number(component_details.reference_id);

            return (
              <ListItemButton
                onClick={() => {
                  handleOnEdit(component_details);
                  setSelectedIndex(component_details?.reference_id);
                }}
                sx={{
                  backgroundColor: isSelected ? "#DDE7EE" : "transparent",
                }}
              >
                <ListItemDecorator sx={{ "--ListItemDecorator-size": "36px" }}>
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
                    {component_details?.test_component_code
                      ? component_details?.test_component_code
                          ?.charAt(0)
                          .toUpperCase()
                      : ""}
                  </Avatar>
                </ListItemDecorator>

                <ListItemContent>
                  <Typography level="title-sm">
                    {" "}
                    {component_details?.test_component_code}
                  </Typography>
                  <Stack
                    direction={"row"}
                    columnGap={1}
                    justifyContent={"flex-start"}
                  >
                    <Chip
                      //size="sm"
                      variant="outlined"
                      sx={{
                        background: "var(--Main-Header-Background)",
                        "--Chip-radius": "5px",
                        "--Chip-minHeight": "18px",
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
                        {component_details?.reference_type_display_name}
                      </Typography>
                    </Chip>
                    {vAgeGender?.genderList?.map(
                      (x: { gender_code: string; AgeRangeList: [] }) => (
                        <Box key={x.gender_code}>
                          <Tooltip
                            variant="outlined"
                            arrow
                            title={
                              <Box
                                sx={{
                                  display: "flex",
                                  justifyContent: "start",
                                  marginTop: "2px",
                                  marginBottom: "2px",
                                }}
                              >
                                <Stack
                                  display="flex"
                                  pl={0.5}
                                  alignItems="flex-start"
                                  spacing={0.2}
                                >
                                  <Stack direction={"column"}>
                                    {x?.AgeRangeList?.map(
                                      (
                                        item: {
                                          age_from: number;
                                          age_from_stream: string;
                                          age_to: number;
                                          age_to_stream: string;
                                        },
                                        index
                                      ) => (
                                        <Typography
                                          key={index}
                                          level="title-sm"
                                          sx={{ color: "#000000" }}
                                          // fontWeight={"bold"}
                                        >
                                          {`age from ${item.age_from} ${item?.age_from_stream} To ${item?.age_to} ${item?.age_to_stream}`}
                                        </Typography>
                                      )
                                    )}
                                  </Stack>
                                </Stack>
                              </Box>
                            }
                          >
                            <Grid xs={1}>
                              <Chip
                                sx={{
                                  background: "#0e7490",
                                  color: "white",
                                  display: "flex",
                                  opacity: "0.75",
                                  "--Chip-radius": "5px",
                                  "--Chip-minHeight": "13px",
                                }}
                              >
                                <Typography
                                  level="body-sm"
                                  noWrap
                                  textColor={"common.white"}
                                  fontSize={"9px"}
                                  lineHeight={1}
                                  justifySelf={"center"}
                                  sx={{
                                    paddingTop: "2px",
                                    paddingBottom: "2px",
                                  }}
                                >
                                  {x?.gender_code?.charAt(0)}
                                </Typography>
                              </Chip>
                            </Grid>
                          </Tooltip>
                        </Box>
                      )
                    )}
                  </Stack>
                </ListItemContent>
              </ListItemButton>
            );
          }}
        />
      </Stack>
    </FormProvider>
  );
};
export default React.memo(Dms_components_details_navigator_sgm);
Dms_components_details_navigator_sgm.displayName =
  "Dms_components_details_navigator_sgm";
