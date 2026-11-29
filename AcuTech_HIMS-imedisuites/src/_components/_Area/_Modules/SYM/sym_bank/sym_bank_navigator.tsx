import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import { AV_FadeInOut } from "@acutech_utils/AnimationVariant";
import { GetCultureTestHeadersListEP } from "@acutech_WEP_MASTER/DMS/dms_culture_test_component_listWEP/dms_test_culture_component_listWEP";
import { GetBankList } from "@acutech_WEP_MASTER/SYM/sym_banksWEB/sym_banksWEB";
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
import { useQuery } from "@tanstack/react-query";
import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/navigation";
import React from "react";
import { FormProvider, useForm } from "react-hook-form";
import { Components, Virtuoso } from "react-virtuoso";
import { IBankList } from "./ISym_bank";
import { INavigator } from "./sym_bank_sec";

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
        <ListItem component="div" {...props} style={{ margin: 0 }}>
          {children}
        </ListItem>
        <ListDivider inset={"gutter"} />
      </React.Fragment>
    );
  },
} as Components;
type IonHandleItemClick = {
  onHandleItemClick?: (pCultureID: number) => void;
  ref: React.RefObject<unknown>;
};
interface INavigatorForm {
  txt_search_key: string;
  ddl_status: boolean;
}
const initValues: INavigatorForm = {
  txt_search_key: "",
  ddl_status: true,
};
const Sym_bank_navigator = ({ onHandleItemClick, ref }: IonHandleItemClick) => {
  const [selectedIndex, setSelectedIndex] = React.useState<Number>();
  const router = useRouter();
  const formMethods = useForm<INavigatorForm>({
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
    data: bankList,
    isLoading: isbankListLoading,
    error: bankListError,
    isFetching: isbankListFetching,
    isError: isbankListError,
    isRefetching: isbankListRefetching,
    refetch: refetchbankList,
  } = useQuery({
    queryKey: ["bankListKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const vValues = getValues();
      let res = await GetBankList(vValues?.txt_search_key, watch("ddl_status"));

      if (res) {
        return res.data;
      } else {
        return {};
      }
    },
  });
  const [data, setData] = React.useState<IBankList[]>();
  const handleOnSearchClick = () => {
    refetchbankList();
  };
  const handleClear = () => {
    reset({
      txt_search_key: "",
    });
    refetchbankList();
  };
  React.useImperativeHandle(
    ref,
    () => ({
      getData: async () => {
        refetchbankList();
      },
    }),
    [refetchbankList],
  );

  React.useEffect(() => {
    setSegmentProperty((prev) => ({
      ...prev,
      navLabel: `Count : ${bankList ? bankList.length : 0}`,
      navFlag: "LOADED",
      forceKey: +new Date(),
    }));
  }, [bankList]);

  const handleOnEdit = React.useCallback(
    (index: number, sym_bank_data: IBankList) => {
      setSelectedIndex(index);
      sym_bank_data?.bank_id;
      router.push(`/SYM/sym_bank?bank_details_id=${sym_bank_data?.bank_id}`);
      if (onHandleItemClick) {
        onHandleItemClick(index);
      }
    },
    [],
  );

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
              <InputRF name="txt_search_key" placeholder="Search Key"></InputRF>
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
                  loading={isbankListFetching}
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
                  onClick={() => handleClear()}
                >
                  <ClearAllIcon></ClearAllIcon>
                </IconButton>
              </Stack>
            </Grid>
          </Grid>
        </Box>

        <Virtuoso
          className="scrollbox"
          // data={GetCultureTestHeadersList?.data ?? []}
          data={bankList ?? []}
          components={MUIComponents}
          style={{ flexGrow: 1 }}
          itemContent={(index) => {
            const sym_bank_data = bankList && bankList[index];
            return (
              <ListItemButton
                onClick={() => handleOnEdit(index, sym_bank_data)}
                sx={{
                  backgroundColor:
                    selectedIndex === index ? "#DDE7EE" : "transparent",
                }}
              >
                <ListItemDecorator sx={{ "--ListItemDecorator-size": "26px" }}>
                  <Typography level="title-sm">{index + 1}</Typography>
                </ListItemDecorator>

                <ListItemContent>
                  <Typography level="title-sm" noWrap>
                    {sym_bank_data?.bank_name}
                  </Typography>
                  <Typography level="body-sm">
                    {sym_bank_data?.bank_type}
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
export default React.memo(Sym_bank_navigator);
Sym_bank_navigator.displayName = "  Sym_bank_navigator ";
