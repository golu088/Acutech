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
import AvatarAT from "@acutech_lib/AvatarAT/AvatarAT";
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
      <>
        <ListItem component="div" {...props} style={{ margin: 0 }}>
          {children}
        </ListItem>
        <ListDivider inset={"gutter"} />
      </>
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
interface uomDefaultValue {
  ddl_uom_group: string[];
  txt_search_key: string | undefined;
}
const initValues = {
  ddl_uom_group: [],
  txt_search_key: "",
};
const SYM_uom_conversion_master_navigator_segment = ({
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

  const handleOnSearchClick = () => {
    // refetchdiseaseList();
  };
  const [editIndex, setEditIndex] = React.useState<number>();
  const handleOnEdit = React.useCallback((index: number) => {
    setEditIndex(index);
    // router.push(
    //     `/HCS/hcs_disease_form?disease_id=${data.disease_id}`
    // );
    // if (onHandleItemClick) {
    //     onHandleItemClick(data.disease_id, index)
    // }
  }, []);

  // throw new CustomPageLoadError("SAN", "Oh no! Something went wrong.")
  const uom_group = [
    { id: "1", value: "Diagnostics Test" },
    { id: "1", value: "Drugs" },
    { id: "1", value: "Height" },
    { id: "1", value: "Item" },
    { id: "1", value: "Valuem" },
    { id: "1", value: "Weight" },
  ];
  const uom_list = [
    {
      uom_conversion_id: 1,
      sl: "2",
      from_uom_code: "Lt",
      to_uom_code: "Liter",
      uom_status: true,
      uom_conversion_value: "gfsewcvs",
      reverse_conversion_value: "Lt",
      uom_group: "Weight",
    },
    {
      uom_conversion_id: 2,
      sl: "2",
      from_uom_code: "ML",
      to_uom_code: "Mililiter",
      uom_status: true,
      uom_conversion_value: "gfsewcvs",
      reverse_conversion_value: "Lt",
      uom_group: "Weight",
    },
    {
      uom_conversion_id: 3,
      sl: "3",
      from_uom_code: "STRIP 45",
      to_uom_code: "STRIP 45 PCS",
      uom_status: true,
      uom_conversion_value: "gfsewcvs",
      reverse_conversion_value: "Lt",
      uom_group: "Item",
    },
    {
      uom_conversion_id: 4,
      sl: "4",
      from_uom_code: "ELISA",
      to_uom_code: "Anti",
      uom_status: true,
      uom_conversion_value: "gfsewcvs",
      reverse_conversion_value: "Lt",
      uom_group: "Diagnostics Test",
    },
    {
      uom_conversion_id: 5,
      sl: "4",
      from_uom_code: "KG",
      to_uom_code: "KiloGram",
      uom_status: true,
      uom_conversion_value: "gfsewcvs",
      reverse_conversion_value: "Lt",
      uom_group: "Weight",
    },
    {
      uom_conversion_id: 6,
      sl: "4",
      from_uom_code: "Strip-10",
      to_uom_code: "Unit of 10 items",
      uom_status: true,
      uom_conversion_value: "gfsewcvs",
      reverse_conversion_value: "Lt",
      uom_group: "Item",
    },
    {
      uom_conversion_id: 7,
      sl: "4",
      from_uom_code: "Pack-15",
      to_uom_code: "packet-15",
      uom_status: true,
      uom_conversion_value: "gfsewcvs",
      reverse_conversion_value: "Lt",
      uom_group: "Item",
    },
    {
      uom_conversion_id: 8,
      sl: "4",
      from_uom_code: "cu micron",
      to_uom_code: "cu micron",
      uom_status: true,
      uom_conversion_value: "gfsewcvs",
      reverse_conversion_value: "Lt",
      uom_group: "Diagnostics Test",
    },
    {
      uom_conversion_id: 9,
      sl: "4",
      from_uom_code: "million/cumm",
      to_uom_code: "million/cumm",
      uom_status: true,
      uom_conversion_value: "gfsewcvs",
      reverse_conversion_value: "Lt",
      uom_group: "Diagnostics Test",
    },
    {
      uom_conversion_id: 10,
      sl: "4",
      from_uom_code: "million/cumm",
      to_uom_code: "million/cumm",
      uom_status: true,
      uom_conversion_value: "gfsewcvs",
      reverse_conversion_value: "Lt",
      uom_group: "Diagnostics Test",
    },
    {
      uom_conversion_id: 11,
      sl: "4",
      from_uom_code: "million/cumm",
      to_uom_code: "million/cumm",
      uom_status: true,
      uom_conversion_value: "gfsewcvs",
      reverse_conversion_value: "Lt",
      uom_group: "Diagnostics Test",
    },
    {
      uom_conversion_id: 12,
      sl: "4",
      from_uom_code: "million/cumm",
      to_uom_code: "million/cumm",
      uom_status: true,
      uom_conversion_value: "gfsewcvs",
      reverse_conversion_value: "Lt",
      uom_group: "Diagnostics Test",
    },
    {
      uom_conversion_id: 13,
      sl: "4",
      from_uom_code: "million/cumm",
      to_uom_code: "million/cumm",
      uom_status: true,
      uom_conversion_value: "gfsewcvs",
      reverse_conversion_value: "Lt",
      uom_group: "Diagnostics Test",
    },
    {
      uom_conversion_id: 14,
      sl: "4",
      from_uom_code: "million/cumm",
      to_uom_code: "million/cumm",
      uom_status: true,
      uom_conversion_value: "gfsewcvs",
      reverse_conversion_value: "Lt",
      uom_group: "Diagnostics Test",
    },
    {
      uom_conversion_id: 15,
      sl: "4",
      from_uom_code: "million/cumm",
      to_uom_code: "million/cumm",
      uom_status: true,
      uom_conversion_value: "gfsewcvs",
      reverse_conversion_value: "Lt",
      uom_group: "Diagnostics Test",
    },
    {
      uom_conversion_id: 16,
      sl: "4",
      from_uom_code: "million/cumm",
      to_uom_code: "million/cumm",
      uom_status: true,
      uom_conversion_value: "gfsewcvs",
      reverse_conversion_value: "Lt",
      uom_group: "Diagnostics Test",
    },
  ];
  const handleOnClear = async () => {
    setValue("txt_search_key", "");
  };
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
          <Grid container sx={containerSpacing2CSS} xs={12}>
            <Grid sm={12} xs={12}>
              <SelectRF name="ddl_uom_group" title="UOM Group" multiple>
                {uom_group?.map((x, index) => (
                  <Option key={index} value={x?.value ?? ""}>
                    {x?.value}
                  </Option>
                ))}
              </SelectRF>
            </Grid>
            <Grid sm={7}>
              <InputRF name="txt_search_key"></InputRF>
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
          data={uom_list ?? []}
          components={MUIComponents}
          style={{ flexGrow: 1 }}
          itemContent={(index) => {
            const uomData = uom_list[index];
            return (
              <ListItemButton
                onClick={() => handleOnEdit(index)}
                style={{
                  backgroundColor: editIndex === index ? "#DDE7EE" : "inherit", // Change background color if row is selected
                }}
              >
                <ListItemDecorator sx={{ "--ListItemDecorator-size": "26px" }}>
                  <Typography level="title-sm">{index + 1}</Typography>
                </ListItemDecorator>

                <ListItemContent>
                  <Typography level="title-sm">
                    {uomData?.from_uom_code}
                  </Typography>

                  <Stack direction={"row"} columnGap={1}>
                    <Typography level="body-sm" noWrap>
                      {uomData?.to_uom_code}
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
                        {uomData?.uom_group}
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
export default React.memo(SYM_uom_conversion_master_navigator_segment);
SYM_uom_conversion_master_navigator_segment.displayName =
  "SYM_uom_conversion_master_navigator_segment";
