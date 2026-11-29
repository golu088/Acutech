import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import { AV_FadeInOut } from "@acutech_utils/AnimationVariant";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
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
import React from "react";
import { FormProvider, useForm } from "react-hook-form";
import { Components, Virtuoso } from "react-virtuoso";
import { IQuickCode } from "./ISym_bank";
import { ISym_account_details } from "./sym_bank_account_details_seg";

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
  setEditIndex: React.Dispatch<React.SetStateAction<number | null>>;
  onHandleItemClick?: (pCultureID: number) => void;
  account_data?: ISym_account_details[];
  setReference?: React.Dispatch<React.SetStateAction<string>>;
  bank_details_id?: number | null;
};
interface INavigator {
  ddl_account_type: string;
  txt_search_key: string;
  ddl_status: boolean | null;
}
const initValues: INavigator = {
  ddl_account_type: "",
  txt_search_key: "",
  ddl_status: null,
};
const Sym_bank_account_navigator = ({
  onHandleItemClick,
  account_data,
  bank_details_id,
  setEditIndex,
}: IonHandleItemClick) => {
  const [selectedIndex, setSelectedIndex] = React.useState<Number>();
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

  const { data: accountTypeData } = useQuery({
    queryKey: ["accountTypeDataKey"],
    queryFn: async () => {
      let res = await GetQuickCodesEP("SYM_ACCOUNT_TYPE", true, 5, 1);
      if (res) {
        return res.data;
      } else {
        return {};
      }
    },
  });

  let accountType = watch("ddl_account_type");
  const [show, setShow] = React.useState(false);
  const [accountDetailsData, setAccountDetailsData] = React.useState<
    ISym_account_details[]
  >(account_data ?? []);
  const filterData = () => {
    debugger;
    console.log("h....", accountDetailsData);
    let keyword = getValues("txt_search_key");
    let status = getValues("ddl_status");
    let accountType = getValues("ddl_account_type");

    let data;

    const keywordWords = keyword ? keyword.trim().split(/\s+/) : [];

    if (keyword !== "") {
      if (status === false) {
        if (accountType != null && accountType !== "") {
          data = account_data?.filter(
            (x) =>
              keywordWords.every((word) =>
                x?.txt_account_holder_name
                  ?.toLowerCase()
                  .includes(word.toLowerCase()),
              ) &&
              x?.swt_status === false &&
              x?.ddl_account_type === accountType,
          );
        } else {
          data = account_data?.filter(
            (x) =>
              keywordWords.every((word) =>
                x?.txt_account_holder_name
                  ?.toLowerCase()
                  .includes(word.toLowerCase()),
              ) && x?.swt_status === false,
          );
        }
      } else if (status === true) {
        if (accountType != null && accountType !== "") {
          data = account_data?.filter(
            (x) =>
              keywordWords.every((word) =>
                x?.txt_account_holder_name
                  ?.toLowerCase()
                  .includes(word.toLowerCase()),
              ) &&
              x?.swt_status === true &&
              x?.ddl_account_type === accountType,
          );
        } else {
          data = account_data?.filter(
            (x) =>
              keywordWords.every((word) =>
                x?.txt_account_holder_name
                  ?.toLowerCase()
                  .includes(word.toLowerCase()),
              ) && x?.swt_status === true,
          );
        }
      } else {
        if (accountType != null && accountType !== "") {
          data = account_data?.filter(
            (x) =>
              keywordWords.every((word) =>
                x?.txt_account_holder_name
                  ?.toLowerCase()
                  .includes(word.toLowerCase()),
              ) &&
              (x?.swt_status === true || x?.swt_status === false) &&
              x?.ddl_account_type === accountType,
          );
        } else {
          data = account_data?.filter(
            (x) =>
              keywordWords.every((word) =>
                x?.txt_account_holder_name
                  ?.toLowerCase()
                  .includes(word.toLowerCase()),
              ) &&
              (x?.swt_status === true || x?.swt_status === false),
          );
        }
      }
    } else {
      if (!status && !accountType) {
        data = account_data?.filter((x) => x?.swt_status === false) ?? [];
      } else if (status === false) {
        if (accountType != null && accountType !== "") {
          data = account_data?.filter(
            (x) =>
              x?.swt_status === false && x?.ddl_account_type === accountType,
          );
        } else {
          data = account_data?.filter(
            (x) => x?.swt_status === true || x?.swt_status === false,
          );
        }
      } else if (status === true) {
        if (accountType != null && accountType !== "") {
          data = account_data?.filter(
            (x) =>
              x?.swt_status === true && x?.ddl_account_type === accountType,
          );
        } else {
          data = account_data?.filter((x) => x?.swt_status === true);
        }
      } else if (accountType != null && accountType !== "") {
        data = account_data?.filter((x) => x?.ddl_account_type === accountType);
      } else {
        data = account_data;
      }
    }
    return data || [];
  };

  const handleOnSearchClick = () => {
    let data = filterData();
    setAccountDetailsData(data);
    setShow(true);
  };
  const handleClear = () => {
    setShow(false);
    reset({
      txt_search_key: "",
    });
  };

  React.useEffect(() => {
    setSegmentProperty((prev) => ({
      ...prev,
      navLabel: `Count : ${account_data ? account_data.length : 0}`,
      navFlag: "LOADED",
      forceKey: +new Date(),
    }));
  }, [account_data]);
  const handleOnEdit = React.useCallback(
    (index: number, sym_bank_data: ISym_account_details | null | undefined) => {
      setSelectedIndex(index);
      setEditIndex(index);
      const url = new URL(window.location.href);
      if (sym_bank_data?.bank_account_id !== null) {
        url.searchParams.set(
          "account_id",
          sym_bank_data &&
            sym_bank_data.bank_account_id !== undefined &&
            sym_bank_data.bank_account_id !== 0
            ? sym_bank_data.bank_account_id.toString()
            : "",
        );
      }

      window.history.pushState({}, "", url.toString());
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
                  // loading={isAccountDetailsListLoading}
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
            <Grid sm={12}>
              <SelectRF name="ddl_account_type" placeholder={"Account Type"}>
                {accountTypeData?.map((x: IQuickCode) => (
                  <Option key={x?.quick_code_value_id} value={x?.code}>
                    {x?.description}
                  </Option>
                ))}
              </SelectRF>
            </Grid>
          </Grid>
        </Box>

        <Virtuoso
          className="scrollbox"
          data={!show ? account_data : (accountDetailsData ?? [])}
          components={MUIComponents}
          style={{ flexGrow: 1 }}
          itemContent={(index) => {
            const accountData = !show
              ? account_data && account_data[index]
              : accountDetailsData
                ? accountDetailsData[index]
                : null;
            return (
              <ListItemButton
                onClick={() => handleOnEdit(index, accountData)}
                sx={{
                  backgroundColor:
                    selectedIndex === index ? "#DDE7EE" : "transparent",
                }}
              >
                <ListItemDecorator sx={{ "--ListItemDecorator-size": "36px" }}>
                  <Typography level="title-sm">{index + 1}</Typography>
                </ListItemDecorator>

                <ListItemContent>
                  <Typography level="title-sm" noWrap>
                    {accountData?.txt_account_holder_name}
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
export default React.memo(Sym_bank_account_navigator);
Sym_bank_account_navigator.displayName = "  Sym_bank_account_navigator ";
