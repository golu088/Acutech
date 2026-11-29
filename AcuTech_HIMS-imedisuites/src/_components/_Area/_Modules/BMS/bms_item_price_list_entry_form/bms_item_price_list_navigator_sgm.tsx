import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import { AV_FadeInOut } from "@acutech_utils/AnimationVariant";
import { deepOrange } from "@mui/material/colors";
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
  Option,
  Stack,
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
import { GetPriceNameListEP } from "@acutech_WEP_MASTER/BMS/bms_price_listsWEB/bms_price_listsWEB";
interface IList {
  effective_date_from: string | null;
  effective_date_to: string | null;
  price_list_code: string | null;
  price_list_display_name: string | null;
  price_list_id: number;
  price_list_name: string;
  status: boolean;
}
type MUIComponentsListProps = {
  style?: React.CSSProperties;
  children: React.ReactNode;
};
interface IProp {
  onHandleItemClick: (price_list_id: number) => void;
  clearCheck: boolean;
  price_list_id?: number | null;
}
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
const initValues = {
  txt_search_key: "",
  ddl_status: true,
};
const Bms_item_price_list_navigator_sgm = ({
  ref,
  ...props
}: IProp & {
  ref: React.RefObject<unknown>;
}) => {
  const [selectedIndex, setSelectedIndex] = React.useState<number>();
  const router = useRouter();
  const formMethods = useForm({
    mode: "onBlur",
    defaultValues: initValues,
  });
  React.useEffect(() => {
    if (props.price_list_id !== null && props.price_list_id) {
      setSelectedIndex(props.price_list_id);
    }
    if (props?.clearCheck === true) {
      setSelectedIndex(undefined);
    }
  }, [props?.clearCheck, props?.price_list_id]);
  console.log("props?.clearCheck", props?.clearCheck);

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
    isLoading: isitemPriceLoading,
    data: itemPricelistData,
    isLoading: itemPriceListLoading,
    error: itemPriceListError,
    isFetching: isitemPriceListFetching,
    isError: isitemPriceListError,
    isRefetching: isitemPriceListRefetching,
    refetch: refetchitemPriceList,
  } = useQuery({
    queryKey: ["listKey"],
    queryFn: async () => {
      const vValues = getValues();
      return await GetPriceNameListEP(
        null,
        "",
        "",
        vValues.txt_search_key,
        vValues.ddl_status
      );
    },
  });
  console.log("itemPricelistData", itemPricelistData);
  const handleOnSearchClick = () => {
    refetchitemPriceList();
  };
  const handleOnClearClick = () => {
    reset(initValues);
    refetchitemPriceList();
  };
  React.useEffect(() => {
    if (isitemPriceLoading || isitemPriceListFetching) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: "Loading...",
        navFlag: "LOAD",
        forceKey: +new Date(),
      }));
    } else if (isitemPriceListError === true) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: `Something Went Wrong`,
        navFlag: "ERROR",
        forceKey: +new Date(),
      }));
    } else if (isitemPriceListFetching === false) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: `Count : ${
          itemPricelistData.data ? itemPricelistData.data.length : 0
        }`,
        navFlag: "LOADED",
        forceKey: +new Date(),
      }));
    }
  }, [isitemPriceLoading, isitemPriceListFetching, itemPricelistData]);
  const handleOnEdit = React.useCallback((data: { price_list_id: number }) => {
    router.push(
      `/BMS/bms_item_price_list_entry_form?price_list_id=${data?.price_list_id}`
    );

    // props.onHandleItemClick && props.onHandleItemClick(data?.price_list_id);
  }, []);
  React.useImperativeHandle(
    ref,
    () => ({
      refresh: async () => {
        return refetchitemPriceList();
      },
    }),
    [refetchitemPriceList]
  );
  // throw new CustomPageLoadError("SAN", "Oh no! Something went wrong.");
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
              <InputRF
                name="txt_search_key"
                label="Search Key"
                autoComplete="off"
                // endDecorator={
                //   <SelectRF name="ddl_status">
                //     <Option value={true}>Active</Option>
                //     <Option value={false}>Inactive</Option>
                //   </SelectRF>
                // }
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
                  loading={isitemPriceListFetching || isitemPriceLoading}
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
          data={itemPricelistData?.data ?? []}
          components={MUIComponents}
          style={{ flexGrow: 1 }}
          itemContent={(index) => {
            const itemPricedata = itemPricelistData.data[index];
            const isSelected = selectedIndex === itemPricedata.price_list_id;
            console.log("itemPricedata", selectedIndex);
            return (
              <ListItemButton
                onClick={() => {
                  handleOnEdit(itemPricedata);
                  setSelectedIndex(itemPricedata?.price_list_id);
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
                    {itemPricedata?.price_list_name}
                  </Typography>
                  <Typography level="body-sm" noWrap>
                    {itemPricedata?.price_list_code}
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
export default React.memo(Bms_item_price_list_navigator_sgm);
Bms_item_price_list_navigator_sgm.displayName =
  "Bms_item_price_list_navigator_sgm";
