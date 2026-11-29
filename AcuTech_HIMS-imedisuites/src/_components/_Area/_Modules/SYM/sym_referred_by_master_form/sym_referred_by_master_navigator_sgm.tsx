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
// import { GetDiseaseListEP } from '@acutech_WEP_MASTER/HCS/hcs_diseasesWEB/hcs_diseaseWEB';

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
      <div>
        <ListItem component="div" {...props} style={{ margin: 0 }}>
          {children}
        </ListItem>
        <ListDivider inset={"gutter"} />
      </div>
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

type IonHandleItemClick = {
  // selectNav: number | null | undefined;
  // onHandleItemClick: (pDiseaseID: number, index: number | null) => void
};
const SYM_referred_by_master_navigator_sgm = ({
  ref,
  ...props
}: IonHandleItemClick & {
  ref?: React.RefObject<unknown>;
}) => {
  // const onHandleItemClick = props?.onHandleItemClick
  // const selectNav = props?.selectNav
  // console.log("selectNav", selectNav);

  const router = useRouter();
  const formMethods = useForm({
    mode: "onBlur",
    // defaultValues: defaultValue,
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

  const handleOnSearchClick = () => {
    // refetchdiseaseList();
  };
  const handleOnEdit = React.useCallback(
    (data: { disease_id: number }, index: number) => {
      // router.push(
      //     `/HCS/hcs_disease_form?disease_id=${data.disease_id}`
      // );
      // if (onHandleItemClick) {
      //     onHandleItemClick(data.disease_id, index)
      // }
    },
    [],
  );

  // throw new CustomPageLoadError("SAN", "Oh no! Something went wrong.")
  const referredBYJson = [
    {
      referredByName: "Amit Kumar ",
      referredByCode: "6545435",
      referredByType: "Doctor",
    },
    {
      referredByName: "SANATAN PRADHAN",
      referredByCode: "3454645",
      referredByType: "Self",
    },
    {
      referredByName: "SANTOSH KUMAR KANHAR",
      referredByCode: "3454354",
      referredByType: "Other",
    },
    {
      referredByName: "SANATAN PRADHAN",
      referredByCode: "4354353",
      referredByType: "Hospital",
    },
    {
      referredByName: "MAHESH MAHARANA",
      referredByCode: "345435",
      referredByType: "Doctor",
    },
    {
      referredByName: "MAHESH MAHARANA",
      referredByCode: "76867865",
      referredByType: "Other",
    },
    {
      referredByName: "SANATAN PRADHAN",
      referredByCode: "657567",
      referredByType: "Doctor",
    },
  ];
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
              <InputRF name="txt_search_key" label="Search Key"></InputRF>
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
                  //  onClick={handleOnSearchClick}
                  // loading={isDiseaseListFetching}
                  variant="soft"
                  color="warning"
                  sx={{ flexGrow: 1 }}
                  startDecorator={<SearchIcon></SearchIcon>}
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
          data={referredBYJson ?? []}
          components={MUIComponents}
          style={{ flexGrow: 1 }}
          itemContent={(index) => {
            const referredBy = referredBYJson[index];
            return (
              <ListItemButton
                // onClick={() => handleOnEdit(referredBy, index)}
                style={
                  {
                    // backgroundColor: selectNav === index ? '#0E7490' : 'inherit', // Change background color if row is selected
                  }
                }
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
                    {`${referredBy?.referredByName ? referredBy?.referredByName?.charAt(0).toUpperCase() : ""}`}
                  </Avatar>
                </ListItemDecorator>

                <ListItemContent>
                  <Typography level="title-sm">
                    {referredBy?.referredByName}
                  </Typography>

                  <Stack direction={"row"} columnGap={1}>
                    <Typography level="body-sm" noWrap>
                      {referredBy?.referredByCode}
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
                        {referredBy?.referredByType}
                      </Typography>
                    </Chip>
                    {/* )} */}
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
export default React.memo(SYM_referred_by_master_navigator_sgm);
SYM_referred_by_master_navigator_sgm.displayName =
  "SYM_referred_by_master_navigator_sgm";
