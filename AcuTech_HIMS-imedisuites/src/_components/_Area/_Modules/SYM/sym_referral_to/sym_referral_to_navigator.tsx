import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { iconSize_14px } from "@acutech_appearance/iconSize";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import { AV_FadeInOut } from "@acutech_utils/AnimationVariant";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import SearchIcon from "@mui/icons-material/Search";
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
import { deepOrange } from "@mui/material/colors";
import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/navigation";
import React from "react";
import { FormProvider, useForm } from "react-hook-form";
import { Components, Virtuoso } from "react-virtuoso";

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
  onHandleItemClick?: (pReferralID: number) => void;
};
const Sym_referral_to_navigator = React.forwardRef(
  ({ onHandleItemClick }: IonHandleItemClick, ref) => {
    const [selectedIndex, setSelectedIndex] = React.useState<Number>();
    const router = useRouter();
    const formMethods = useForm({
      mode: "onBlur",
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

    let referralList = [
      {
        referral_to_id: 1,
        name: "VIVEKANAND LAB",
        code: "VIVEK",
        status: true,
        type: "LAB",
      },
      {
        referral_to_id: 2,
        name: "Outsource Lab",
        code: "OUT",
        status: true,
        type: "LAB",
      },
      {
        referral_to_id: 3,
        name: "AMRI",
        code: "AMRI",
        status: true,
        type: "LAB",
      },
      {
        referral_to_id: 4,
        name: "APOLLO HOSPITAL",
        code: "APOLLO",
        status: true,
        type: "LAB",
      },
      {
        referral_to_id: 5,
        name: "ASISH HISTO PATHOLOGY",
        code: "ASISH",
        status: true,
        type: "LAB",
      },
      {
        referral_to_id: 6,
        name: "ASTHA DIAGNOSTIC AND RESEARCH CENTRE",
        code: "ASTHA",
        status: true,
        type: "LAB",
      },
      {
        referral_to_id: 7,
        name: "VIVEKANAND LAB",
        code: "VIVEK",
        status: true,
        type: "LAB",
      },
      {
        referral_to_id: 8,
        name: "Outsource Lab",
        code: "OUT",
        status: true,
        type: "LAB",
      },
      {
        referral_to_id: 9,
        name: "AMRI",
        code: "AMRI",
        status: true,
        type: "LAB",
      },
      {
        referral_to_id: 10,
        name: "APOLLO HOSPITAL",
        code: "APOLLO",
        status: true,
        type: "LAB",
      },
      {
        referral_to_id: 11,
        name: "ASISH HISTO PATHOLOGY",
        code: "ASISH",
        status: true,
        type: "LAB",
      },
      {
        referral_to_id: 12,
        name: "ASTHA DIAGNOSTIC AND RESEARCH CENTRE",
        code: "ASTHA",
        status: true,
        type: "LAB",
      },
    ];

    const handleOnSearchClick = () => {};
    // React.useImperativeHandle(
    // 	ref,
    // 	() => ({
    // 		getData: async () => {
    // 			refetchCultureList();

    // 		},
    // 	}),
    // 	[refetchCultureList]
    // )

    React.useEffect(() => {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: `Count : ${referralList ? referralList.length : 0}`,
        navFlag: "LOADED",
        forceKey: +new Date(),
      }));
    }, []);

    const handleOnEdit = React.useCallback(
      (index: number, referralData: { referral_to_id: number }) => {
        console.log("referralData", referralData);

        setSelectedIndex(index);
        router.push(
          `/SYM/sym_referral_to?referral_to_id=${referralData?.referral_to_id}`,
        );
        if (onHandleItemClick) {
          onHandleItemClick(referralData?.referral_to_id);
        }
      },
      [onHandleItemClick],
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
            // data={GetCultureTestHeadersList?.data ?? []}
            data={referralList ?? []}
            components={MUIComponents}
            style={{ flexGrow: 1 }}
            itemContent={(index) => {
              // const culture = GetCultureTestHeadersList.data[index]
              const referralData = referralList[index];
              return (
                <React.Fragment>
                  <ListItemButton
                    onClick={() => handleOnEdit(index, referralData)}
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
                        {/* {culture?.test_component_print_name} */}
                        {referralData?.name}
                      </Typography>
                      <Stack direction={"row"} columnGap={1}>
                        <Typography level="body-sm">
                          {/* {culture?.culture_code} */}
                          {referralData?.code}
                        </Typography>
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
                            {referralData?.type}
                          </Typography>
                        </Chip>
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
  },
);
export default React.memo(Sym_referral_to_navigator);
Sym_referral_to_navigator.displayName = "  Sym_referral_to_navigator ";
