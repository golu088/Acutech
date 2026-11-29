import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import { AV_FadeInOut } from "@acutech_utils/AnimationVariant";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import SearchIcon from "@mui/icons-material/Search";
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
  ListItemProps,
  Option,
  Stack,
  Typography,
} from "@mui/joy";
import { deepOrange } from "@mui/material/colors";
import { AnimatePresence, motion } from "framer-motion";
import React from "react";
import { FormProvider, useForm } from "react-hook-form";
import { Components, Virtuoso } from "react-virtuoso";
import { IRefferralLocationDefault } from "./sym_referral_to_location_seg";
import { iconSize_14px } from "@acutech_appearance/iconSize";

type MUIComponentsListProps = {
  style?: React.CSSProperties;
  children: React.ReactNode;
};
const MUIComponentsList = React.forwardRef<
  HTMLDivElement,
  MUIComponentsListProps
>(({ style, children }, listRef) => {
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
});

MUIComponentsList.displayName = "MUIComponentsList";
type MUIComponentsItemProps = {
  children?: React.ReactNode;
} & ListItemProps;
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
  setEditIndex: React.Dispatch<React.SetStateAction<number | null>>;
  locationList: IRefferralLocationDefault[];
  onHandleItemClick?: (pCultureID: number) => void;
  referral_to_id: number | null;
};
interface INavigator {
  ddl_account_type: string;
}
const initValues: INavigator = {
  ddl_account_type: "",
};
const Sym_referral_to_location_navigator = React.forwardRef(
  (
    {
      onHandleItemClick,
      referral_to_id,
      locationList,
      setEditIndex,
    }: IonHandleItemClick,
    ref,
  ) => {
    const [selectedIndex, setSelectedIndex] = React.useState<Number | null>(
      null,
    );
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

    const handleOnSearchClick = () => {};

    React.useEffect(() => {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: `Count : ${locationList ? locationList.length : 0}`,
        navFlag: "LOADED",
        forceKey: +new Date(),
      }));
    }, [referral_to_id, locationList?.length]);

    const handleOnEdit = React.useCallback(
      (
        index: number,
        referralToLocationData: { referral_to_location_id: number | null },
      ) => {
        setSelectedIndex(index);
        setEditIndex(index);
        const url = new URL(window.location.href);
        const urlData =
          referralToLocationData?.referral_to_location_id?.toString() ?? "";
        url.searchParams.set("referral_to_location_id", urlData);
        window.history.pushState({}, "", url.toString());
      },
      [referral_to_id],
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
            <Stack
              sx={{ flexDirection: "row", justifyContent: "space-between" }}
            >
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
                <InputRF
                  name="txt_search_key"
                  placeholder="Search Key"
                ></InputRF>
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
                    //  loading={isCultureListFetching}
                    variant="soft"
                    color="warning"
                    sx={{ flexGrow: 1 }}
                    startDecorator={
                      <SearchIcon sx={iconSize_14px}></SearchIcon>
                    }
                  >
                    Search
                  </Button>
                  <IconButton variant="soft" color="danger">
                    <ClearAllIcon></ClearAllIcon>
                  </IconButton>
                </Stack>
              </Grid>
            </Grid>
          </Box>

          <Virtuoso
            className="scrollbox"
            data={locationList ?? []}
            components={MUIComponents}
            style={{ flexGrow: 1 }}
            itemContent={(index) => {
              const referralLocation = locationList && locationList[index];
              return (
                <React.Fragment>
                  <ListItemButton
                    onClick={() => handleOnEdit(index, referralLocation)}
                    sx={{
                      backgroundColor:
                        selectedIndex === index ? "#DDE7EE" : "transparent",
                    }}
                  >
                    <ListItemDecorator
                      sx={{ "--ListItemDecorator-size": "26px" }}
                    >
                      <Typography level="title-sm">{index + 1}</Typography>
                    </ListItemDecorator>

                    <ListItemContent>
                      <Typography level="title-sm" noWrap>
                        {referralLocation?.txt_referral_location_name}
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
  },
);
export default React.memo(Sym_referral_to_location_navigator);
Sym_referral_to_location_navigator.displayName =
  "  Sym_referral_to_location_navigator ";
