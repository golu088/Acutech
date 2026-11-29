"use client";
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
  ListItemProps,
  Option,
  Stack,
  Tooltip,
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
import { Component } from "ag-grid-community";
import { GetStatusValueEP } from "@acutech_WEP_GLOBAL/SYM/SYM_StatusWEB/SYM_StatusWEB";
import { GetItemListEP } from "@acutech_WEP_MASTER/IMS/ims_item_listWEB/ims_item_listWEB";
interface IinitValues {
  from_date: Date | null;
  to_date: Date | null;
  ddl_item_status: string;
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
  onHandleItemClick: (Item_id: number) => void;
  sectionProperty: boolean;
}
interface MUIComponentsListRef {
  ref: () => void;
  // Add any other methods or properties that you want to expose on the ref
}

// const MUIComponentsList = ({
//   ref: listRef,
//   style,
//   children,
//   ...props
// }: IGridComponent & {
//   ref: React.RefObject<HTMLUListElement>;
// }) => {
//   return (
//     <List
//       size="sm"
//       style={{ padding: 0, ...style, margin: 0 }}
//       component="div"
//       sx={{ "--ListItemDecorator-size": "36px" }}
//       slotProps={{
//         root: {
//           ref: listRef,
//         },
//       }}
//     >
//       {children}
//     </List>
//   );
// };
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
// const MUIComponents = {
//   List: MUIComponentsList,

//   Item: ({ children, ...props }: IGridComponent) => {
//     return (
//       // <React.Fragment>
//       //     <ListItem component="div" {...props} style={{ margin: 0 }}>
//       //         <ListItemButton onClick={() => alert('You clicked')}>
//       //             {children}
//       //         </ListItemButton>
//       //     </ListItem>
//       //     <ListDivider inset={'gutter'} />
//       // </React.Fragment>
//       (<React.Fragment>
//         <ListItem component="div" {...props} style={{ margin: 0 }}>

//           {children}

//         </ListItem>
//         <ListDivider inset={'gutter'} />
//       </React.Fragment>)
//     );
//   },

//   // Group: ({ children, style, ...props }) => {
//   //     return (
//   //         <ListSubheader
//   //             component="div"
//   //             {...props}
//   //             style={{
//   //                 ...style,
//   //                 backgroundColor: 'var(--ifm-color-content-inverse)',
//   //                 margin: 0,
//   //             }}
//   //         >
//   //             {children}
//   //         </ListSubheader>
//   //     )
//   // },
// } as Components;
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
} as Components;

const Ims_items_master_navigator_sgm = ({
  onHandleItemClick,
  sectionProperty,
}: IProp) => {
  const router = useRouter();

  const initValues: IinitValues = {
    from_date: null,
    to_date: null,
    ddl_item_status: "",

    txt_search_key: "",
  };

  const formMethods = useForm({
    defaultValues: initValues,
  });
  const { getValues, reset, setValue: frmSetValue } = formMethods;
  const [segmentProperties, setSegmentProperty] = React.useState({
    navFlag: "LOADED",
    navLabel: "Searching..",
    forceKey: +new Date(),
  });
  const {
    isLoading: isItemListLoading,
    error: isItemListError,
    data: ItemList,
    isError: isItemError,
    isRefetching: isRefetching,
    isFetching: isItemListFetching,
    refetch: itemListRefetch,
  } = useQuery({
    queryKey: ["ItemList"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let Vvalue = getValues();
      let json_filter = "";
      if (Vvalue.ddl_item_status != "" && Vvalue.ddl_item_status != null) {
        json_filter = `{"status_id":"${Vvalue.ddl_item_status}"}`;
      }

      return await GetItemListEP(
        Vvalue.from_date?.toLocaleString() ?? "",
        Vvalue.to_date?.toLocaleString() ?? "",
        Vvalue.txt_search_key,
        true,
        json_filter?.toString() ?? ""
      );
    },
  });
  const Vvalue = getValues();
  console.log("ddl_item_status", Vvalue.ddl_item_status);

  const {
    isLoading: isItemStatusLoading,
    error: itemStatusError,
    data: itemStatusList,
    isFetching: isItemStatusFetching,
  } = useQuery({
    queryKey: ["n_item_status"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetStatusValueEP("STATUS"),
  });
  const handleOnSearchClick = () => {
    itemListRefetch();
  };
  React.useEffect(() => {
    if (sectionProperty) {
      itemListRefetch();
    }
  }, [sectionProperty]);

  React.useEffect(() => {
    if (isItemListLoading || isItemListFetching) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: "Loading...",
        navFlag: "LOAD",
        forceKey: +new Date(),
      }));
    } else if (isItemError === true) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: `Something Went Wrong`,
        navFlag: "ERROR",
        forceKey: +new Date(),
      }));
    } else if (isItemListFetching === false) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: `Count : ${ItemList?.data ? ItemList.data.length : 0}`,
        navFlag: "LOADED",
        forceKey: +new Date(),
      }));
    }
  }, [isItemListLoading, isItemListFetching, ItemList]);

  const handleOnEdit = React.useCallback((data: { item_id: number }) => {
    router.push(`/IMS/ims_items_master_form?Item_id=${data.item_id}`);

    onHandleItemClick && onHandleItemClick(data?.item_id);
  }, []);
  const handleOnClear = () => {
    reset(initValues);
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
          <Grid container sx={containerSpacing2CSS}>
            <Grid sm={6}>
              <SelectRF
                placeholder="-Select-"
                label={"Item Status"}
                name="ddl_item_status"
              >
                <Option key={0} value={0}>
                  {"-Select-"}
                </Option>
                {!isItemStatusLoading && itemStatusList.data
                  ? itemStatusList?.data.map((data: any) => (
                      <Option key={data.id} value={data.id?.toString()}>
                        {data.value}
                      </Option>
                    ))
                  : null}
              </SelectRF>
            </Grid>
            <Grid sm={6}>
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
                  loading={isItemListFetching}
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
          data={ItemList?.data}
          components={MUIComponents}
          style={{ flexGrow: 1 }}
          itemContent={(index) => {
            let user: any = [];
            if (ItemList?.data[index]) {
              user = ItemList?.data[index];
            }
            return (
              <React.Fragment>
                <ListItemButton onClick={() => handleOnEdit(user)}>
                  <ListItemDecorator
                    sx={{ "--ListItemDecorator-size": "20px" }}
                  >
                    {/* <Avatar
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
                      {user?.item_name
                        ? user?.item_name?.charAt(0).toUpperCase()
                        : ""}
                    </Avatar> */}
                       {index + 1}
                  </ListItemDecorator>

                  <ListItemContent>
                    <Typography level="title-sm"> {user.item_name} </Typography>
                    <Stack direction={"row"} columnGap={1}>
                      <Typography level="body-sm">{user?.item_code}</Typography>
                      {user?.department_display_name && (
                        <Chip
                          //size="sm"
                          variant="outlined"
                          sx={{
                            background: "var(--Main-Header-Background)",
                            "--Chip-radius": "5px",
                            "--Chip-minHeight": "-200px",
                          }}
                        >
                          <Tooltip title="Department">
                            <Typography
                              level="body-sm"
                              noWrap
                              textColor={"common.white"}
                              fontSize={"10px"}
                              lineHeight={1}
                              justifySelf={"center"}
                            >
                              {user?.department_display_name}
                            </Typography>
                          </Tooltip>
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
export default React.memo(Ims_items_master_navigator_sgm);
Ims_items_master_navigator_sgm.displayName = "Ims_items_master_navigator_sgm";
