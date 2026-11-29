import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import { AV_FadeInOut } from "@acutech_utils/AnimationVariant";
import {
  Avatar,
  Box,
  Button,
  Divider,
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
import { useQuery } from "@tanstack/react-query";
import { AnimatePresence, motion } from "framer-motion";
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import SearchIcon from "@mui/icons-material/Search";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import { Components, Virtuoso } from "react-virtuoso";
import { useRouter } from "next/navigation";
import { GetTabularTestHeadersListEP } from "@acutech_WEP_MASTER/DMS/dms_tabular_test_headersWEB/dms_tabular_test_headersWEB";
import { Iids, IListData } from "./Idms_test_components_tabular_section";
import { CustomPageLoadError } from "@acutech_utils/uErrors/CustomPageLoadError";
type MUIComponentsListProps = {
  style?: React.CSSProperties;
  children: React.ReactNode;
};
interface IProp {
  clearCheck: boolean;
  tabularHeaderId: number | null;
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
        <ListItem component="div" {...props} style={{ margin: 0 }}>
          <ListItemButton>{children}</ListItemButton>
        </ListItem>
        <ListDivider inset={"gutter"} />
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
const Dms_test_components_master_navigator_sgm = ({
  ref,
  ...props
}: IProp & {
  ref: React.RefObject<unknown>;
}) => {
  const [selectedIndex, setSelectedIndex] = React.useState<number>();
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
  const {
    isLoading: istabularLoading,
    data: tabularlistData,
    isLoading: tabularListLoading,
    error: tabularListError,
    isFetching: istabularListFetching,
    isError: istabularListError,
    isRefetching: istabularListRefetching,
    refetch: refetchtabularList,
  } = useQuery({
    queryKey: ["listKey"],
    queryFn: async () => {
      const vValues = getValues();
      return await GetTabularTestHeadersListEP(
        vValues.ddl_status,
        vValues.txt_search_key,
        5,
        1
      );
    },
  });

  const handleOnSearchClick = () => {
    refetchtabularList();
  };
  React.useImperativeHandle(
    ref,
    () => ({
      refresh: async () => {
        return refetchtabularList();
      },
    }),
    [refetchtabularList]
  );
  console.log("tabularlistData", tabularlistData);
  React.useEffect(() => {
    if (istabularLoading || istabularListFetching) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: "Loading...",
        navFlag: "LOAD",
        forceKey: +new Date(),
      }));
    } else if (istabularListError === true) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: `Something Went Wrong`,
        navFlag: "ERROR",
        forceKey: +new Date(),
      }));
    } else if (istabularListFetching === false) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: `Count : ${
          tabularlistData.data ? tabularlistData.data.length : 0
        }`,
        navFlag: "LOADED",
        forceKey: +new Date(),
      }));
    }
  }, [istabularLoading, istabularListFetching, tabularlistData]);

  const handleOnEdit = React.useCallback((data: IListData) => {
    router.push(
      `/DMS/dms_test_components_tabular?tabular_header_id=${data?.tabular_header_id}&test_component_id=${data?.test_component_id}`
    );
  }, []);
  React.useEffect(() => {
    if (props.tabularHeaderId !== null && props.tabularHeaderId) {
      setSelectedIndex(props.tabularHeaderId);
    }
    if (props?.clearCheck === true) {
      setSelectedIndex(undefined);
    }
  }, [props?.clearCheck, props.tabularHeaderId]);
  // throw new Error('Oh no! Something went wrong.', {
  //     cause: "www",

  // })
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
                  loading={istabularListFetching}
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
          data={tabularlistData?.data ?? []}
          components={MUIComponents}
          style={{ flexGrow: 1 }}
          itemContent={(index) => {
            const tabulardata = tabularlistData.data[index];
            const isSelected = selectedIndex === tabulardata.tabular_header_id;
            return (
              <React.Fragment>
                <ListItemButton
                  onClick={() => {
                    handleOnEdit(tabulardata);
                    setSelectedIndex(tabulardata.tabular_header_id);
                  }}
                  sx={{
                    backgroundColor: isSelected ? "#DDE7EE" : "transparent",
                  }}
                >
                  <ListItemDecorator
                    sx={{ "--ListItemDecorator-size": "36px" }}
                  >
                    <Avatar size="sm" src="/static/images/avatar/1.jpg" />
                  </ListItemDecorator>

                  <ListItemContent>
                    <Typography level="title-sm">
                      {tabulardata?.test_component_print_name}
                    </Typography>
                    <Typography level="body-sm" noWrap>
                      {tabulardata?.gender_codes}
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
};
export default React.memo(Dms_test_components_master_navigator_sgm);
Dms_test_components_master_navigator_sgm.displayName =
  "Dms_test_components_master_navigator_sgm";
