"use client";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import { AV_FadeInOut } from "@acutech_utils/AnimationVariant";
import { GetSponsorListEP } from "@acutech_WEP_MASTER/BMS/bms_sponsorsWEB/bms_sponsorWEB";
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
import { getImageFormat } from "@acutech_utils/appConstants";
import AvatarAT from "@acutech_lib/AvatarAT/AvatarAT";
import { iconSize_15px } from "@acutech_appearance/iconSize";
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

  // Group: ({ children, style, ...props }) => {
  //     return (
  //         <ListSubheader
  //             component="div"
  //             {...props}
  //             style={{
  //                 ...style,
  //                 backgroundColor: 'var(--ifm-color-content-inverse)',
  //                 margin: 0,
  //             }}
  //         >
  //             {children}
  //         </ListSubheader>
  //     )
  // },
} as Components;
type Iclkick = {
  onHandleItemClick: (pSponsorID: number) => void;
  sectionProperty: boolean;
  checkSelected: boolean;
  sec_sponsor_id: number;
};
interface IinitValues {
  txt_search_key: string;
  swt_status: boolean;
}
const initValues: IinitValues = {
  txt_search_key: "",
  swt_status: true,
};
const BMS_sponsor_master_navigator_sgm = ({
  onHandleItemClick,
  sectionProperty,
  checkSelected,
  sec_sponsor_id,
}: Iclkick) => {
  const [selectedIndex, setSelectedIndex] = React.useState<Number>();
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

  const {
    isLoading: isSponsorListLoading,
    error: sponsorListError,
    data: sponsorlist,
    isFetching: isSponsorListFetching,
    isError: isSponsorListError,
    isRefetching: isSponsorListRefetching,
    refetch: refetchSponsorList,
  } = useQuery({
    queryKey: ["SponsorListKey"],
    queryFn: async () => {
      const vValues = getValues();
      return await GetSponsorListEP(
        "",
        "",
        vValues.txt_search_key,
        vValues.swt_status,
        5,
        1
      );
    },
  });
  console.log("checkSelected", checkSelected);

  const handleOnSearchClick = () => {
    refetchSponsorList();
  };

  React.useEffect(() => {
    if (isSponsorListLoading || isSponsorListFetching) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: "Loading...",
        navFlag: "LOAD",
        forceKey: +new Date(),
      }));
    } else if (isSponsorListError === true) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: `Something Went Wrong`,
        navFlag: "ERROR",
        forceKey: +new Date(),
      }));
    } else if (isSponsorListFetching === false) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: `Count : ${sponsorlist.data ? sponsorlist.data.length : 0}`,
        navFlag: "LOADED",
        forceKey: +new Date(),
      }));
    }
    // setSegmentProperty((prev) => ({ ...prev, navLabel: `Count : ${sponsorlist.data ? sponsorlist.data.length : 0}`, navFlag: "LOADED" }));
  }, [isSponsorListLoading, isSponsorListFetching, sponsorlist]);

  const handleOnEdit = React.useCallback((data: { sponsor_id: number }) => {
    router.push(
      `/BMS/bms_sponsor_master_details?sponsor_id=${data.sponsor_id}`
    );
    if (onHandleItemClick) {
      onHandleItemClick(data.sponsor_id);
    }
  }, []);
  const handleOnClearClick = () => {
    reset(initValues);
    refetchSponsorList();
  };
  React.useEffect(() => {
    if (sectionProperty) {
      refetchSponsorList();
    }
  }, [sectionProperty]);

  React.useEffect(() => {
    if (sec_sponsor_id !== null && sec_sponsor_id) {
      setSelectedIndex(sec_sponsor_id);
    }
    if (checkSelected === true) {
      setSelectedIndex(undefined);
    }
  }, [checkSelected, sec_sponsor_id]);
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
            <Grid sm={10}>
              <InputRF
                name="txt_search_key"
                label="Search Key"
                autoComplete="off"
                endDecorator={
                  <SelectRF name="swt_status">
                    <Option value={true}>Active</Option>
                    <Option value={false}>Inactive</Option>
                  </SelectRF>
                }
              ></InputRF>
            </Grid>
            <Grid sm={1}>
              <Stack
                sx={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  columnGap: 0.1,
                  marginTop: 1

                }}
              >
                {/* <Button
                  onClick={handleOnSearchClick}
                  loading={isSponsorListFetching}
                  variant="soft"
                  color="warning"
                  sx={{ flexGrow: 1 }}
                  startDecorator={<SearchIcon />}
                >
                  Search
                </Button> */}
                <IconButton
                  onClick={handleOnSearchClick}
                  loading={isSponsorListFetching}
                  variant="soft"
                  color="warning"
                >
                  <SearchIcon sx={{ ...iconSize_15px }} />
                </IconButton>
                <IconButton
                  variant="soft"
                  color="danger"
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
          data={sponsorlist?.data ?? []}
          components={MUIComponents}
          style={{ flexGrow: 1 }}
          itemContent={(index) => {
            const sponsor = sponsorlist.data[index];
            // const isSelected = selectedIndex === index;
            console.log("sponsor", sponsor);

            const isSelected = selectedIndex === sponsor?.sponsor_id;
            return (
              <ListItemButton
                onClick={() => {
                  handleOnEdit(sponsor);
                  setSelectedIndex(sponsor?.sponsor_id); // Set the selected index
                }}
                sx={{
                  backgroundColor: isSelected ? "var(--Highlighter-Background)" : "transparent",
                }}
              >
                {/* <ListItemDecorator sx={{ "--ListItemDecorator-size": "36px" }}>
                  <AvatarAT
                    size="sm"
                    uniqueKey={sponsor?.sponsor_id}
                    reference_id={sponsor?.sponsor_id}
                    flag="SPONSOR"
                    // value={patientdata?.full_name}
                    displayValue={sponsor?.sponsor_name}
                    // badgeColor="success"
                    badgeContent={null}
                    tooltipText={''}
                  ></AvatarAT>
                </ListItemDecorator> */}

                <ListItemDecorator sx={{ "--ListItemDecorator-size": "20px" }}>
                  {index + 1}
                </ListItemDecorator>
                <ListItemContent>
                  <Typography level="title-sm">
                    {sponsor?.sponsor_display_name}
                  </Typography>
                  <Stack direction={"row"} columnGap={0.1}>
                    <Typography level="title-sm" sx={{ display: 'flex', gap: 0.1, flexWrap: 'wrap' }}>
                      <Tooltip arrow title={"Sponsor Number"}>
                        <span> {sponsor?.sponsor_number}</span>
                      </Tooltip>
                      {sponsor?.sponsor_type_name && (
                        <>
                          <span>|</span>
                          <Tooltip arrow title={"Sponsor Type"}>
                            <Chip color="primary" size="sm">{sponsor?.sponsor_type_name}</Chip>
                          </Tooltip>
                          {/* <Tooltip arrow title={"Sponsor Type"}>
                            <span>{sponsor?.sponsor_type_name}</span>
                          </Tooltip> */}
                        </>
                      )}

                    </Typography>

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
export default React.memo(BMS_sponsor_master_navigator_sgm);
BMS_sponsor_master_navigator_sgm.displayName =
  "BMS_sponsor_master_navigator_sgm";
