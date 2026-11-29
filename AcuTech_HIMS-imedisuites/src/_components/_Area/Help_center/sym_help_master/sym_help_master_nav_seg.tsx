"use client";
import { containerSpacing2CSS, CSSSubTiltle1, CSSTiltle1 } from "@acutech_appearance/customStyle";
import { iconSize_13px, iconSize_15px } from "@acutech_appearance/iconSize";
import InputRF from "@acutech_lib/InputRF";
import { AV_FadeInOut } from "@acutech_utils/AnimationVariant";
import {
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
  Stack,
  Tooltip,
  Typography,
} from "@mui/joy";
import { AnimatePresence, motion } from "framer-motion";
import * as React from "react";
import { Components, Virtuoso } from "react-virtuoso";
import SearchIcon from "@mui/icons-material/Search";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import { IHelpMasterColumnTabDetails } from "./Isym_help_master_sec";
import { useQuery } from "@tanstack/react-query";
import { GetHelpContentMasterListEP } from "@acutech_WEP_MASTER/SYM/sym_help_masterWEB/sym_help_masterWEB";
import { FormProvider, useForm } from "react-hook-form";
import { useRouter } from "next/navigation";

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
interface IProp {
  tab_help_master_nav?: IHelpMasterColumnTabDetails;
  sectionProperty: boolean;
  ContentId: number;
  checkSelected: boolean;
}
interface IinitValues {
  txt_search_key: string;
  dt_from_date: Date | null;
  dt_to_date: Date | null;

}
const initValues: IinitValues = {
  txt_search_key: "",
  dt_from_date: null,
  dt_to_date: null,
};
const Sym_help_master_nav_seg = ({ tab_help_master_nav, sectionProperty, ContentId, checkSelected }: IProp) => {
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
  const columns = tab_help_master_nav?.columns;
  const [selectedIndex, setSelectedIndex] = React.useState<number>();
  const {
    isLoading: isHelpContentMasterListLoading,
    error: HelpContentMasterListError,
    data: HelpContentMasterList,
    isFetching: isHelpContentMasterListFetching,
    isError: isHelpContentMasterListError,
    isRefetching: isHelpContentMasterListRefetching,
    refetch: refetchHelpContentMasterList,
  } = useQuery({
    queryKey: ["HelpContentMasterList"],
    queryFn: async () => {
      const vValues = getValues();
      return await GetHelpContentMasterListEP(
        "",
        vValues.txt_search_key ?? '',
        "", "",
        true,

        5,
        1
      );
    },
  });
  const handleOnSearchClick = () => {
    refetchHelpContentMasterList();
  };

  React.useEffect(() => {
    if (isHelpContentMasterListLoading || isHelpContentMasterListFetching) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: "Loading...",
        navFlag: "LOAD",
        forceKey: +new Date(),
      }));
    } else if (isHelpContentMasterListError === true) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: `Something Went Wrong`,
        navFlag: "ERROR",
        forceKey: +new Date(),
      }));
    } else if (isHelpContentMasterListFetching === false) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: `Count : ${HelpContentMasterList.data ? HelpContentMasterList.data.length : 0}`,
        navFlag: "LOADED",
        forceKey: +new Date(),
      }));
    }
  }, [isHelpContentMasterListLoading, isHelpContentMasterListFetching, HelpContentMasterList]);

  const handleOnEdit = React.useCallback((data: { content_id: number }) => {
    router.push(
      `/help_center/sym_help_master?help_content_detail_id=${data.content_id}`
    );
  }, []);

  const handleOnClearClick = () => {
    reset(initValues);
    refetchHelpContentMasterList();
  };
  React.useEffect(() => {
    if (sectionProperty) {
      refetchHelpContentMasterList();
    }
  }, [sectionProperty]);
  React.useEffect(() => {
    if (ContentId !== null && Number(ContentId) > 0) {
      setSelectedIndex(ContentId);
    }
    if (checkSelected === true) {
      setSelectedIndex(undefined);
    }
  }, [checkSelected, ContentId]);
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
            {columns?.txt_search_key?.column_visibility && (
              <Grid sm={6}>
                <InputRF
                  name="txt_search_key"
                  label={null}
                  autoComplete="off"
                  placeholder="Search"
                ></InputRF>
              </Grid>
            )}


            <Grid sm={6}>
              <Stack
                sx={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  columnGap: 1,
                }}
              >
                {columns?.btn_search?.column_visibility && (
                  <Button
                    onClick={handleOnSearchClick}
                    variant="soft"
                    color="warning"
                    loading={isHelpContentMasterListLoading || isHelpContentMasterListFetching}
                    sx={{
                      flexGrow: 1,
                      fontSize: '11px',
                      minHeight: '0px',
                      height: '25px',
                      alignSelf: 'center',


                    }}
                    startDecorator={<SearchIcon sx={{ ...iconSize_13px }} />}
                  >

                  </Button>
                )}
                {columns?.btn_clear?.column_visibility && (
                  <IconButton
                    variant="soft"
                    color="danger"
                    onClick={handleOnClearClick}
                    sx={{
                      fontSize: '11px',
                      minHeight: '0px',
                      height: '25px',
                      alignSelf: 'center',
                    }}
                  >
                    <ClearAllIcon sx={{ ...iconSize_15px }} />
                  </IconButton>
                )}

              </Stack>
            </Grid>
          </Grid>
        </Box>

        <Virtuoso
          className="scrollbox"
          data={HelpContentMasterList?.data ?? []}
          components={MUIComponents}
          style={{ flexGrow: 1 }}
          itemContent={(index) => {
            const patientdata = HelpContentMasterList?.data[index];
            const isSelected = selectedIndex === Number(patientdata?.content_id);

            return (
              <ListItemButton
                onClick={() => {
                  handleOnEdit(patientdata);
                  setSelectedIndex(Number(patientdata?.content_id));
                }}
                sx={{
                  backgroundColor: isSelected ? "var(--Highlighter-Background)" : "transparent"
                }}
              >
                <ListItemDecorator sx={{ "--ListItemDecorator-size": "20px" }}>
                  {index + 1}
                </ListItemDecorator>
                <ListItemContent>
                  <Typography sx={{
                    ...CSSTiltle1,
                    display: "flex",
                    gap: "5px",
                  }}>
                    {patientdata?.content_display_name
                      && (
                        <Tooltip arrow title={"Content Display Name"}>
                          <span> {patientdata?.content_display_name} </span>
                        </Tooltip>
                      )}
                    {patientdata?.content_code && (
                      <>
                        {" | "}
                        <Tooltip arrow title={"Content Code"}>
                          <span>{patientdata?.content_code}</span>
                        </Tooltip>
                      </>
                    )}

                  </Typography>

                  <Typography sx={{
                    ...CSSSubTiltle1,
                    display: "flex",
                    gap: "5px",
                  }}>
                    {patientdata?.content_type
                      && (
                        <Tooltip arrow title={"Content Type"}>
                          <span> {patientdata?.content_type} </span>
                        </Tooltip>
                      )}
                    {patientdata?.content_type && (
                      <>
                        {" | "}
                        <Tooltip arrow title={"Status"}>
                          <span>{patientdata?.status ? "Active" : "False"}</span>
                        </Tooltip>
                      </>
                    )}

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
export default React.memo(Sym_help_master_nav_seg);
Sym_help_master_nav_seg.displayName = "Sym_help_master_nav_seg";
