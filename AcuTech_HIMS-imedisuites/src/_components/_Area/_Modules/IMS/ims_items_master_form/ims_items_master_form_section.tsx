"use client";
import * as React from "react";
import {
  Box,
  Button,
  Grid,
  IconButton,
  Stack,
  Tab,
  TabList,
  TabPanel,
  Tabs,
  tabClasses,
} from "@mui/joy";
import { v4 as uuidv4 } from "uuid";
import { containerSpacing1CSS } from "@acutech_appearance/customStyle";
import Ims_Items_master_form_items_details_segment from "./ims_items_master_form_items_details_segment";
import ReplayIcon from "@mui/icons-material/Replay";

import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import Ims_items_master_form_uom_setup_segment from "./ims_items_master_form_uom_setup_segment";
import { IDefaultValue, IRegistrationFormTab } from "./Iims_items_master_form";
import Ims_items_master_form_uom_price_lists_setup_segment from "./ims_items_master_form_uom_price_lists_setup_segment";
import Ims_items_master_form_characteristics_segment from "./ims_items_master_form_characteristics_segment";
import Ims_items_master_form_quantity_level_segment from "./ims_items_master_form_quantity_level_segment";
import Ims_items_master_form_auto_po_setup_segment from "./ims_items_master_form_auto_po_setup_segment";
import Ims_items_master_form_item_price_list_segment from "./ims_items_master_form_item_price_list_segment";
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import ButtonContainer from "@acutech_CONTAINTER/ButtonContainer";
import NavigatorContainer, {
  AppNavSample,
} from "@acutech_CONTAINTER/NavigatorContainer";
import { SxProps } from "@mui/joy/styles/types";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import Ims_items_master_form_rack_setup_sgm from "./ims_items_master_form_rack_setup_sgm";
import Ims_items_master_category_sgm from "./ims_items_master_category_sgm";
import Ims_items_master_form_e_commerce_sgm from "./ims_items_master_form_e_commerce_sgm";
import { useQuery } from "@tanstack/react-query";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import Loader1 from "../../../../_Layouts/Loader1";
import { toast } from "react-toastify";
import {
  GetItemDetailsEP,
  InsertUpdateItemsEP,
} from "@acutech_WEP_MASTER/IMS/ims_itemsWEB/ims_itemsWEB";
import { useMediaQuery } from "@mui/material";
import { CustomPageLoadError } from "@acutech_utils/uErrors/CustomPageLoadError";
import { ErrorBoundary } from "react-error-boundary";
import Ims_items_master_navigator_sgm from "./ims_items_master_navigator_sgm";
import Ims_items_master_form_additional_details_segment from "./ims_items_master_form_additional_details_segment";
import Ims_items_master_composition_sgm from "./ims_items_master_composition_sgm";
import { GetUserPermissionEP } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/sym_user_permissionsWEB";

export type IPData = {
  isValidated: boolean;
  params: JSON;
};

type IitemBasicDetails = {
  getData(): IPData;
  clearAll: () => void;
};

type IuomSetup = {
  getData(Vada?: boolean): IPData | undefined;
  clearAll: () => void;
};
type IuomPricSetup = {
  getData(Vada?: boolean): IPData | undefined;
  clearAll: () => void;
};
type Icomposition = {
  getData(): IPData;
  clearAll: () => void;
};
type IautoPoSetup = {
  getData(): IPData;
  clearAll: () => void;
};
type IpriceList = {
  getData(): IPData;
  clearAll: () => void;
};
type Iadditional = {
  getData(): IPData;
  clearAll: () => void;
};

type Icharacteristics = {
  getData(): IPData;
  clearAll: () => void;
};
type Icategory = {
  getData(): IPData;
  clearAll: () => void;
};
type IqhoLevel = {
  getData(): IPData;
  clearAll: () => void;
};
type Iecommerce = {
  getData(): IPData;
  clearAll: () => void;
};
type Icatalog = {
  getData(): IPData;
  clearAll: () => void;
};
type IrackSetup = {
  getData(): IPData;
  clearAll: () => void;
};
interface Iprops {
  itemId: number;
}

const IMS_items_master_form_section = (props: Iprops) => {
  const [itemId, setitemId] = React.useState<number>(props?.itemId);
  const isXs = useMediaQuery("(max-width:600px)");
  const isSmallDevice = React.useMemo(() => {
    return isXs;
  }, [isXs]);

  const itemBasicDetailsRef = React.useRef<IitemBasicDetails>(null);
  const uomSetupRef = React.useRef<IuomSetup>(null);
  const uomPricSetupRef = React.useRef<IuomPricSetup>(null);
  const compositionRef = React.useRef<Icomposition>(null);
  const autoPoSetupRef = React.useRef<IautoPoSetup>(null);
  const priceListRef = React.useRef<IpriceList>(null);
  const additionalRef = React.useRef<Iadditional>(null);
  const characteristicsRef = React.useRef<Icharacteristics>(null);
  const categoryRef = React.useRef<Icategory>(null);
  const qhoLevelRef = React.useRef<IqhoLevel>(null);
  const ecommerceRef = React.useRef<Iecommerce>(null);
  const catalogRef = React.useRef<Icatalog>(null);
  const rackSetupRef = React.useRef<IrackSetup>(null);
  const [value, setValue] = React.useState(0);
  const [UomList, setUomList] = React.useState<any[]>([]);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };
  React.useEffect(() => {
    if (props?.itemId > 0) {
      setitemId(props?.itemId), ItemDetailsref();
    }
  }, [props?.itemId]);
  console.log("itemId", itemId);

  const [sectionProperty, setSectionProperties] = React.useState({
    isSavingLoading: false,
    isNewLoading: false,
    isNavigator: false,
    uom_group_id: 0,
    isQOH: false,
    uom_id: 0,
    product_family: "",
  });
  const handleGetUOMSeteupList = React.useCallback(
    async (Vuom: IDefaultValue) => {
      UomList.push({
        txt_setup_uom: Vuom.txt_setup_uom,
        ddl_setup_uom_id: Vuom.ddl_setup_uom_id,
        swt_is_saleable_uom: Vuom.swt_is_saleable_uom,
        swt_is_purchasable_uom: Vuom.swt_is_purchasable_uom,
        swt_is_primary_uom: Vuom.swt_is_primary_uom,
        swt_is_conversion_allowed_uom: Vuom.swt_is_conversion_allowed_uom,
        swt_uom_status: Vuom.swt_uom_status,
      });
      setUomList((prev) => [...UomList]);
    },
    []
  );
  const handleOnSubheaderButtonClick = async (flag: string, value: string) => {
    if (flag == "SAVE") {
      handleOnSave();
    }

    if (flag === "NEW") {
      clearAll();
    }
  };
  const handleOnSave = async () => {
    const itemBasicDetails = await itemBasicDetailsRef.current?.getData();
    if (!itemBasicDetails?.isValidated) {
      return;
    }
    const uomSetup = await uomSetupRef.current?.getData();
  if (!uomSetup?.isValidated) {
      return;
    }
    const uomPricSetup = await uomPricSetupRef.current?.getData();
    const autoPoSetup = await autoPoSetupRef.current?.getData();
    const priceList = await priceListRef.current?.getData();
    const additional = await additionalRef.current?.getData();
    const characteristics = await characteristicsRef.current?.getData();
    const category = await categoryRef.current?.getData();
    const qhoLevel = await qhoLevelRef.current?.getData();
    const ecommerce = await ecommerceRef.current?.getData();
    const catalog = await catalogRef.current?.getData();
    const rackSetup = await rackSetupRef.current?.getData();
    const vreference_id = uuidv4();
    const json_ims_item = [
      {
        ...itemBasicDetails?.params,
        ...autoPoSetup?.params,
        ...additional?.params,
        ...characteristics?.params,
        ...category?.params,
        ...qhoLevel?.params,
        ...ecommerce?.params,
        reference_id: vreference_id,
      },
    ];


    const vuomlist: any = { ...uomSetup?.params };
    const json_item_uom = vuomlist.uomList?.map((item: any) => ({
      ...item,
      reference_id: vreference_id,
    }));

    const vuompricelist: any = uomPricSetup;
    const json_item_uom_price = vuompricelist?.map((item: any) => ({
      ...item,
      ...itemBasicDetails?.params,
      reference_id: vreference_id,
    }));
    console.log("uom_price_setup", uomPricSetup)
   // console.log("img_profile_image", json_item_uom_price[0]?.img_profile_image)


    const requesty = {
      flag_for: "",
      json_ims_item: JSON.stringify(json_ims_item),
      json_item_uom: JSON.stringify(json_item_uom ?? []),
      json_item_uom_price: JSON.stringify(json_item_uom_price ?? []),
      item_image:json_item_uom_price?.[0]?.img_profile_image,
      web_page_url: "IMS/ims_quick_item_master",
      status: true,
      user_id: 1,
      session_id: "1",
      language_id: 1,
      location_id: 1,
      installation_id: 1,
      org_id: 5,
      json_filter: "",
    };

    try {
      setSectionProperties((prev) => ({ ...prev, isSavingLoading: true }));

      await InsertUpdateItemsEP(requesty).then(async (res) => {
        if (res.action == "success") {
          let action = res.action;

          if (res?.data?.item_id != null) {
            
            setitemId(res?.data?.item_id);
            ItemDetailsref();
          }
          setSectionProperties((prev) => ({
            ...prev,
            isSavingLoading: false,
            isNavigator: true,
          }));
          toast[action as "success"](res?.title);
        } else {
          toast.error(
            //"Somethig went wrong. Please try Again.111",

            res?.response?.data?.title
          );
          setSectionProperties((prev) => ({ ...prev, isSavingLoading: false }));
        }

        setSectionProperties((prev) => ({ ...prev, isSavingLoading: false }));
      });
    } catch (error) {
      setSectionProperties((prev) => ({ ...prev, isSavingLoading: false }));
      //setSegmentProperty({ ...segmentProperties, isSaving: false });
      toast.error("Somethig went wrong. Please try Again");
    }
  };
  const clearAll = async () => {
    setSectionProperties((prev) => ({
      ...prev,
      isNewLoading: true,
      isNavigator: false,
       uom_group_id: 0,
    isQOH: false,
    uom_id: 0,
    product_family: "",
    }));

    setitemId(0);

    itemBasicDetailsRef.current?.clearAll();
    uomSetupRef.current?.clearAll();
    uomPricSetupRef.current?.clearAll();
    autoPoSetupRef.current?.clearAll();
    priceListRef.current?.clearAll();
    additionalRef.current?.clearAll();
    characteristicsRef.current?.clearAll();
    categoryRef.current?.clearAll();
    qhoLevelRef.current?.clearAll();
    ecommerceRef.current?.clearAll();
    catalogRef.current?.clearAll();
    rackSetupRef.current?.clearAll();
    compositionRef.current?.clearAll();


    window.history.replaceState(null, "", window.location.pathname);
    setSectionProperties((prev) => ({ ...prev, isNewLoading: false }));
  };

  console.log("UomListS", UomList);
  console.log("itemId", itemId);

  const onHandleItemClick = React.useCallback(async (item_id: number) => {
      setitemId(0);
    await Promise.all([
      itemBasicDetailsRef.current?.clearAll(),
      uomSetupRef.current?.clearAll(),
      uomPricSetupRef.current?.clearAll(),
      autoPoSetupRef.current?.clearAll(),
      priceListRef.current?.clearAll(),
      additionalRef.current?.clearAll(),
      characteristicsRef.current?.clearAll(),
      categoryRef.current?.clearAll(),
      qhoLevelRef.current?.clearAll(),
      ecommerceRef.current?.clearAll(),
      catalogRef.current?.clearAll(),
      rackSetupRef.current?.clearAll(),
      compositionRef.current?.clearAll(),

    ]);
    setitemId(item_id);
    setSectionProperties((prev) => ({ ...prev, isNavigator: false }));
    //employeeRef()
  }, []);
  //////////////////// tab//////

  const [listType, setListType] = React.useState("Additional");
  const [listSetupType, setListSetupType] = React.useState("UOM Setup");

  console.log("listSetupType", listSetupType);
   const {
        isLoading: isUserpremissionLoading,
        error: Userpremissionerror,
        data: UserPremissionDetails,
        isFetching: isUserPremissionFetching,
        isError: isUserPremissionError,
        refetch: Userpremissionref,
      } = useQuery({
        queryKey: ["ims_items_master_form"],
        // enabled: Number(patientId) > 0,
        refetchOnWindowFocus: false,
        queryFn: async () => {
          return await GetUserPermissionEP(
            "IMS/ims_items_master_form",
            true,
            5,
            1,
            ""
          );
        },
      });
      console.log("UserPremissionDetailsOT",UserPremissionDetails)
  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isFormFetching,

    isRefetching: isFormRefetching,
    refetch: formref,
    isError: isFormError,
  } = useQuery({
    queryKey: ["item_master"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let formName = "ims_items_master_form";

      const res = await GetUserFormRuleEP(formName);

      if (res.data) {
        return res.data[0];
      }
      return {};
    },
  });
  if (isFormError) {
    throw new CustomPageLoadError(
      "SERVER_ERROR",
      "E0001",
      "ItemFormDataQuery",
      "ims_items_master_form",
      null,
      "System error message",
      "Custom",
      "Oh no! Something went wrong."
    );
  }
  const segmentColValues:
    | IRegistrationFormTab
    | undefined = React.useMemo(() => {
      const segmentValues: IRegistrationFormTab = {};
      if (!isFormError && formData) {
        for (const [key, value] of Object.entries(formData)) {
          if (Array.isArray(value)) {
            for (const f_tabs of value) {
              segmentValues[
                (f_tabs.tab_internal_control_id as unknown) as "tab_Item_basic_details"
              ] = f_tabs;

              for (const c_tabs of Object.entries(f_tabs)) {
                var ccl = new Map();
                if (Array.isArray(c_tabs[1])) {
                  for (const f_ccl of c_tabs[1]) {
                    ccl.set(f_ccl.column_internal_control_id, f_ccl);
                  }

                  segmentValues[
                    (f_tabs?.tab_internal_control_id as unknown) as "tab_Item_basic_details"
                  ]!.columns = Object.fromEntries(ccl);
                }
              }
            }
          }
        }

        return {
          ...segmentValues,
        };
      }
    }, [formData]);
  const {
    isLoading: isItemDetailsLoading,
    error: ItemDetailsError,
    data: ItemDetailsList,
    refetch: ItemDetailsref,
    isFetching: ItemDetailsFetching,
  } = useQuery({
    queryKey: ["ItemDetails", itemId],
    refetchOnWindowFocus: false,

    enabled: itemId > 0,
    queryFn: async () => await GetItemDetailsEP(itemId, true),
  });
  const columns = segmentColValues?.tab_additional_details?.columns;
  const tabList = [
    columns?.lbl_additional?.column_visibility
      ? {
        tab_name: columns?.lbl_additional?.column_display_name_1,
        sequence: columns?.lbl_additional?.column_sequence_no,
      }
      : null,
    columns?.lbl_characteristics?.column_visibility
      ? {
        tab_name: columns?.lbl_characteristics?.column_display_name_1,
        sequence: columns?.lbl_characteristics?.column_sequence_no,
      }
      : null,
    columns?.lbl_category?.column_visibility
      ? {
        tab_name: columns?.lbl_category?.column_display_name_1,
        sequence: columns?.lbl_category?.column_sequence_no,
      }
      : null,
    columns?.lbl_qoh_level?.column_visibility
      ? {
        tab_name: columns?.lbl_qoh_level?.column_display_name_1,
        sequence: columns?.lbl_qoh_level?.column_sequence_no,
      }
      : null,
    columns?.lbl_e_commerce?.column_visibility
      ? {
        tab_name: columns?.lbl_e_commerce?.column_display_name_1,
        sequence: columns?.lbl_e_commerce?.column_sequence_no,
      }
      : null,
    columns?.lbl_catalog?.column_visibility
      ? {
        tab_name: columns?.lbl_catalog?.column_display_name_1,
        sequence: columns?.lbl_catalog?.column_sequence_no,
      }
      : null,
    columns?.lbl_rack_setup?.column_visibility
      ? {
        tab_name: columns?.lbl_rack_setup?.column_display_name_1,
        sequence: columns?.lbl_rack_setup?.column_sequence_no,
      }
      : null,

          columns?.lbl_composition?.column_visibility
      ? {
        tab_name: columns?.lbl_composition?.column_display_name_1,
        sequence: columns?.lbl_composition?.column_sequence_no,
      }
      : null,
  ].filter(Boolean);
  console.log("tabList", tabList);

  tabList.sort((a, b) => {
    if (!a || !b) return 0;
    return a.sequence - b.sequence;
  });

  const columns1 = segmentColValues?.tab_uom_and_price_setup?.columns;

  const tabsetupList = [
    columns1?.lbl_uom_setup?.column_visibility
      ? {
        tab_name: columns1.lbl_uom_setup.column_display_name_1,
        sequence: columns1.lbl_uom_setup.column_sequence_no,
      }
      : null,
    columns1?.lbl_auto_po_setup?.column_visibility
      ? {
        tab_name: columns1.lbl_auto_po_setup.column_display_name_1,
        sequence: columns1.lbl_auto_po_setup.column_sequence_no,
      }
      : null,
    columns1?.lbl_uom_price_list_setup?.column_visibility
      ? {
        tab_name: columns1.lbl_uom_price_list_setup.column_display_name_1,
        sequence: columns1.lbl_uom_price_list_setup.column_sequence_no,
      }
      : null,


    columns1?.lbl_price_list?.column_visibility
      ? {
        tab_name: columns1.lbl_price_list.column_display_name_1,
        sequence: columns1.lbl_price_list.column_sequence_no,
      }
      : null,
  ].filter(Boolean);
  tabsetupList.sort((a, b) => {
    if (!a || !b) return 0;
    return a.sequence - b.sequence;
  });

  const pLink = {
    textAlign: "left",
    backgroundColor: "transparent",
    margin: 0,
    padding: 0,
    border: "none",
    cursor: "pointer",
    userSelect: "none",
  };

  const tabViewNav: SxProps = {
    background: "#ffffff",
    color: " #06b6d4",
    //width: "1rem",
    boxShadow:
      "0 3px 1px -2px rgba(0, 0, 0, 0.2), 0 2px 2px 0 rgba(0, 0, 0, 0.14), 0 1px 5px 0 rgba(0, 0, 0, 0.12)",
    borderRadius: 0,
    ...pLink,
    minWidth: "20px",
    width: "20px",
  };

  const tabSx = {
    overflowX: "auto",
    overflowY: "hidden",
    scrollBehavior: "smooth",
    scrollbarWidth: "none",
    overscrollBehavior: "contain auto",
    position: "relative",
    width: "100%",
  };

  const ref = React.useRef<HTMLDivElement>(null);

  const [isTabOverflow, setIsTabOverflow] = React.useState<boolean | null>(
    false
  );

  React.useEffect(() => {
    const vIsTabOverflow =
      ref.current &&
      (ref.current.offsetHeight < ref.current.scrollHeight ||
        ref.current.offsetWidth < ref.current.scrollWidth);
    setIsTabOverflow(vIsTabOverflow);
  }, [ref.current]);

  const handleprimary = React.useCallback(
    async (vdata: {
      uom_group_id: number;
      uom_id: number;
      product_family: string;
    }) => {
      setSectionProperties((prev) => ({
        ...prev,
        uom_group_id: vdata?.uom_group_id,
        uom_id: vdata?.uom_id,
        product_family: vdata?.product_family,
      }));
    },
    []
  );
  const handlistockable = React.useCallback(
    async (swt_is_stockable_item: boolean) => {
      setSectionProperties((prev) => ({
        ...prev,
        isQOH: swt_is_stockable_item,
      }));
    },
    []
  );
  console.log("tabsetupList", tabsetupList);

  if (isFormLoading === true && isFormError === false) {
    return (
      <Loader1
        msg={isFormLoading === true ? "Loading..." : "Checking.."}
      ></Loader1>
    );
  }

  return (
    <React.Fragment>
      {isFormError ? (
        <Button
          sx={{ alignSelf: "center", my: 1, mx: 1 }}
          startDecorator={<ReplayIcon></ReplayIcon>}
          variant="soft"
          loading={isFormLoading || isFormFetching || isFormRefetching}
          color="warning"
          onClick={() => {
            setSectionProperties((prev) => ({ ...prev, sectionKey: uuidv4() }));
          }}
        >
          Reload
        </Button>
      ) : (
        <Stack sx={{ flexDirection: "row", gap: "12px" }}>
          <Stack sx={{ flexDirection: "column", gap: "12px" }}>
            <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
              <ActionContainer renderFilters={undefined} renderMain={undefined}>
                {/* <Divider></Divider> */}

                <Stack
                  sx={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "flex-end",
                  }}
                >
                  <ButtonContainer
                    P_label={""}
                    P_ButtonSet={{
                      isNewVisible: true,
                      isNewLoading: sectionProperty?.isNewLoading,
                      isSaveVisible: UserPremissionDetails?.data?.add_allowed,
                      isSaveLoading: sectionProperty?.isSavingLoading,
                    }}
                    handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
                  ></ButtonContainer>
                </Stack>
              </ActionContainer>
            </ErrorBoundary>
            <Grid container sx={containerSpacing1CSS}>
              {segmentColValues?.tab_Item_basic_details?.tab_visibility && (
                <Grid
                  xs={12}
                  sm={12}
                  md={12}
                  sx={{
                    order:
                      segmentColValues?.tab_Item_basic_details?.tab_sequence_no,
                  }}
                >
                  <Ims_Items_master_form_items_details_segment
                    ref={itemBasicDetailsRef}
                    ItemDetailsList={ItemDetailsList?.data}
                    tab_Item_basic_details={
                      segmentColValues?.tab_Item_basic_details
                    }
                    handleprimary={handleprimary}
                  ></Ims_Items_master_form_items_details_segment>
                </Grid>
              )}

              {segmentColValues?.tab_uom_and_price_setup?.tab_visibility && (
                <Grid
                  xs={12}
                  sm={12}
                  md={12}
                  sx={{
                    order:
                      segmentColValues?.tab_uom_and_price_setup
                        ?.tab_sequence_no,
                  }}
                >
                  <LayoutSet1
                    title={
                      segmentColValues?.tab_uom_and_price_setup
                        ?.tab_display_name_1
                    }
                  >
                    <Tabs
                      value={listSetupType}
                      onChange={(event, value) => {
                        setListSetupType(value as string);
                      }}
                      sx={{
                        ...tabSx,
                        display: "flex",
                        justifyContent: "space-between",
                      }}
                      slotProps={{ root: { ref: ref } }}
                      orientation={isSmallDevice ? "vertical" : "horizontal"}
                    >
                      {isTabOverflow && (
                        <IconButton
                          size="sm"
                          sx={{
                            left: "0",
                            ...tabViewNav,
                            padding: 0,
                          }}
                          onClick={() => {
                            if (ref.current) {
                              ref.current.scrollLeft -= 500;
                            }
                          }}
                        >
                          <ChevronLeftIcon fontSize="small"></ChevronLeftIcon>
                        </IconButton>
                      )}

                      <TabList
                        disableUnderline
                        tabFlex={1}
                        sx={{
                          [`& .${tabClasses.root}`]: {
                            fontSize: "sm",
                            fontWeight: "lg",
                            [`&[aria-selected="true"]`]: {
                              color: "primary.500",
                              bgcolor: "background.surface",
                            },
                            [`&.${tabClasses.focusVisible}`]: {
                              outlineOffset: "-4px",
                            },
                          },
                          "--Tabs-spacing": "0.65rem",
                        }}
                      >
                        {/* <Stack
                      sx={{
                        flexDirection: 'row',
                        overflow: "hidden",
                        position: "relative",
                        width: "auto"
                      }}> */}
                        {isTabOverflow && (
                          <IconButton
                            size="sm"
                            sx={{
                              left: "0",
                              ...tabViewNav,
                              padding: 0,
                            }}
                            onClick={() => {
                              if (ref.current) {
                                ref.current.scrollLeft -= 500;
                              }
                            }}
                          >
                            <ChevronLeftIcon fontSize="small"></ChevronLeftIcon>
                          </IconButton>
                        )}

                        {tabsetupList?.map((item, index) =>
                          item?.tab_name === "Price List" || item?.tab_name === "UOM Price List Setup" ? (
                            itemId > 0 && (
                              (
                                // Show Price List when purchasable = 1
                                (ItemDetailsList?.data?.swt_is_purchasable_item === false &&
                                  item?.tab_name === "Price List") ||

                                // Show UOM Price List Setup when purchasable = 0
                                (ItemDetailsList?.data?.swt_is_purchasable_item === true &&
                                  item?.tab_name === "UOM Price List Setup")
                              )
                            ) ? (
                              <Tab
                                key={index}
                                indicatorInset
                                value={item?.tab_name}
                                sx={{ flex: "none", scrollSnapAlign: "start" }}
                                variant="soft"
                                disableIndicator
                              >
                                {item?.tab_name}
                              </Tab>
                            ) : null
                          ) : (
                            <Tab
                              key={index}
                              indicatorInset
                              value={item?.tab_name}
                              sx={{ flex: "none", scrollSnapAlign: "start" }}
                              variant="soft"
                              disableIndicator
                            >
                              {item?.tab_name}
                            </Tab>
                          )
                        )}
                        {isTabOverflow && (
                          <IconButton
                            size="sm"
                            sx={{
                              right: "0",
                              ...tabViewNav,
                            }}
                            onClick={() => {
                              if (ref.current) {
                                ref.current.scrollLeft += 500;
                              }
                            }}
                          >
                            <ChevronRightIcon fontSize="small"></ChevronRightIcon>
                          </IconButton>
                        )}
                        {/* </Stack> */}
                      </TabList>

                      {tabsetupList?.map((item, index) => (
                        <TabPanel
                          key={index}
                          value={item?.tab_name}
                          keepMounted
                        >
                          {item?.tab_name === "UOM Setup" && (
                            <Ims_items_master_form_uom_setup_segment
                              ref={uomSetupRef}
                              handleGetUOMSeteupList={handleGetUOMSeteupList}
                              uom_group_id={
                                sectionProperty?.uom_group_id ??
                                ItemDetailsList?.data?.ddl_uom_group_id
                              }
                              uom_id={sectionProperty?.uom_id}
                              product_family={sectionProperty?.product_family}
                              uomList={ItemDetailsList?.data?.uomList ?? []}
                              itemId={itemId}
                              tab_uom_setup={segmentColValues?.tab_uom_setup}
                            ></Ims_items_master_form_uom_setup_segment>
                          )}
                          {item?.tab_name === "UOM Price List Setup" && itemId > 0 && (
                            <Ims_items_master_form_uom_price_lists_setup_segment
                              ref={uomPricSetupRef}
                              UomList={UomList}
                              tab_uom_price_list_setup={
                                segmentColValues?.tab_uom_price_list_setup
                              }
                              uomPriceList={ItemDetailsList?.data?.uompricList ?? []}
                            ></Ims_items_master_form_uom_price_lists_setup_segment>
                          )}
                          {item?.tab_name === "Auto PO Setup" && (
                            <Ims_items_master_form_auto_po_setup_segment
                              ref={autoPoSetupRef}
                              tab_auto_po_setup={
                                segmentColValues?.tab_auto_po_setup
                              }
                              autoPodata={{
                                atc_supplier:
                                  ItemDetailsList?.data?.atc_supplier,
                                txt_supplier_item:
                                  ItemDetailsList?.data?.txt_supplier_item,
                                txt_po_qty: ItemDetailsList?.data?.txt_po_qty,
                                txt_po_price:
                                  ItemDetailsList?.data?.txt_po_price,
                                swt_is_generate_po:
                                  ItemDetailsList?.data?.swt_is_generate_po,
                                ddl_supplier_location:
                                  ItemDetailsList?.data?.ddl_supplier_location,
                                supplier_item_id:
                                  ItemDetailsList?.data?.supplier_item_id,
                                ddl_po_uom: ItemDetailsList?.data?.ddl_po_uom,
                              }}
                            />
                          )}
                          {item?.tab_name === "Price List" && itemId > 0 && (
                            <Ims_items_master_form_item_price_list_segment
                           // segment_permission={UserPremissionDetails?.data ?? ''}
                              ref={priceListRef}
                              tab_price_list={segmentColValues?.tab_price_list}
                              tab_price_setup={
                                segmentColValues?.tab_price_setup
                              }
                              itemDetails={{
                                txt_item_id: ItemDetailsList?.data?.txt_item_id ?? itemId,
                                txt_item_name:
                                  ItemDetailsList?.data?.txt_item_name,
                              }}
                            ></Ims_items_master_form_item_price_list_segment>
                          )}
                        </TabPanel>
                      ))}
                    </Tabs>
                  </LayoutSet1>
                </Grid>
              )}

              {segmentColValues?.tab_additional_details?.tab_visibility && (
                <Grid
                  xs={12}
                  sm={12}
                  md={12}
                  sx={{
                    order:
                      segmentColValues?.tab_additional_details?.tab_sequence_no,
                  }}
                >
                  <LayoutSet1
                    title={
                      segmentColValues?.tab_additional_details
                        ?.tab_display_name_1
                    }
                  >
                    <Tabs
                      value={listType}
                      onChange={(event, value) => {
                        setListType(value as string);
                      }}
                      sx={{
                        ...tabSx,
                        display: "flex",
                        justifyContent: "space-between",
                      }}
                      slotProps={{ root: { ref: ref } }}
                      orientation={isSmallDevice ? "vertical" : "horizontal"}
                    >
                      {/* <Stack
                      sx={{
                        flexDirection: 'row',
                        overflow: "hidden",
                        position: "relative",
                        width: '100%'
                      }}> */}
                      {isTabOverflow && (
                        <IconButton
                          size="sm"
                          sx={{
                            left: "0",
                            ...tabViewNav,
                            padding: 0,
                          }}
                          onClick={() => {
                            if (ref.current) {
                              ref.current.scrollLeft -= 500;
                            }
                          }}
                        >
                          <ChevronLeftIcon fontSize="small"></ChevronLeftIcon>
                        </IconButton>
                      )}
                      <TabList
                        disableUnderline
                        tabFlex={1}
                        sx={{
                          [`& .${tabClasses.root}`]: {
                            fontSize: "sm",
                            fontWeight: "lg",
                            [`&[aria-selected="true"]`]: {
                              color: "primary.500",
                              bgcolor: "background.surface",
                            },
                            [`&.${tabClasses.focusVisible}`]: {
                              outlineOffset: "-4px",
                            },
                          },
                          "--Tabs-spacing": "0.65rem",
                        }}
                      >
                        {tabList?.map((item, index) =>
                          item?.tab_name === "QOH Level" ? (
                            sectionProperty?.isQOH && (
                              <Tab
                                key={index}
                                indicatorInset
                                value={item?.tab_name}
                                sx={{ flex: "none", scrollSnapAlign: "start" }}
                                variant="soft"
                                disableIndicator
                              >
                                {item?.tab_name}
                              </Tab>
                            )
                          ) : (
                            item?.tab_name === "Composition" ? (
                             itemId > 0  && (<Tab
                              key={index}
                              indicatorInset
                              value={item?.tab_name}
                              sx={{ flex: "none", scrollSnapAlign: "start" }}
                              variant="soft"
                              disableIndicator
                            >
                              {item?.tab_name}
                            </Tab>)):
                            <Tab
                              key={index}
                              indicatorInset
                              value={item?.tab_name}
                              sx={{ flex: "none", scrollSnapAlign: "start" }}
                              variant="soft"
                              disableIndicator
                            >
                              {item?.tab_name}
                            </Tab>
                          )
                        )}
                      </TabList>
                      {isTabOverflow && (
                        <IconButton
                          size="sm"
                          sx={{
                            right: "0",
                            ...tabViewNav,
                          }}
                          onClick={() => {
                            if (ref.current) {
                              ref.current.scrollLeft += 500;
                            }
                          }}
                        >
                          <ChevronRightIcon fontSize="small"></ChevronRightIcon>
                        </IconButton>
                      )}
                      {/* </Stack> */}
                      <TabPanel keepMounted value="Additional">
                        <Ims_items_master_form_additional_details_segment
                          tab_additional={segmentColValues?.tab_additional}
                          ref={additionalRef}
                          additionalData={{
                            ddl_company_id:
                              ItemDetailsList?.data?.ddl_company_id,
                            txt_item_description:
                              ItemDetailsList?.data?.txt_item_description ?? "",
                            txt_sms_code:
                              ItemDetailsList?.data?.txt_sms_code ?? "",
                            atc_customer:
                              ItemDetailsList?.data?.atc_customer ?? "",
                              ddl_service_in_new_line:
                              ItemDetailsList?.data?.ddl_service_in_new_line ?? "",
                              ddl_billing_frequency:
                              ItemDetailsList?.data?.ddl_billing_frequency ?? "",
                          }}
                        ></Ims_items_master_form_additional_details_segment>
                      </TabPanel>
                      <TabPanel keepMounted value="Characteristics">
                        <Ims_items_master_form_characteristics_segment
                          tab_characteristics={
                            segmentColValues?.tab_characteristics
                          }
                          ItemDetailsList={ItemDetailsList?.data}
                          ref={characteristicsRef}
                          handlistockable={handlistockable}
                        ></Ims_items_master_form_characteristics_segment>
                      </TabPanel>
                      <TabPanel keepMounted value="QOH Level">
                        {sectionProperty?.isQOH && (
                          <Ims_items_master_form_quantity_level_segment
                            tab_qoh_level={segmentColValues?.tab_qoh_level}
                            QOHdata={{
                              txt_minimum: ItemDetailsList?.data?.txt_minimum,
                              txt_critical: ItemDetailsList?.data?.txt_critical,
                              txt_reorder: ItemDetailsList?.data?.txt_reorder,
                              txt_maximum: ItemDetailsList?.data?.txt_maximum,
                              ddl_reorder_uom: ItemDetailsList?.data?.ddl_reorder_uom,
                              ddl_min_uom: ItemDetailsList?.data?.ddl_min_uom,
                              ddl_critical_uom: ItemDetailsList?.data?.ddl_critical_uom,
                              ddl_max_uom: ItemDetailsList?.data?.ddl_max_uom,
                            }}
                            ref={qhoLevelRef}
                          ></Ims_items_master_form_quantity_level_segment>
                        )}
                      </TabPanel>
                      <TabPanel keepMounted value="Rack Setup">
                        <Ims_items_master_form_rack_setup_sgm
                          tab_rack_setup={segmentColValues?.tab_rack_setup}
                          ref={rackSetupRef}
                        ></Ims_items_master_form_rack_setup_sgm>
                      </TabPanel>
                      <TabPanel keepMounted value="Category">
                        <Ims_items_master_category_sgm
                          tab_category={segmentColValues?.tab_category}
                          ref={categoryRef}
                        ></Ims_items_master_category_sgm>
                      </TabPanel>
                      <TabPanel value="E-Commerce">
                        <Ims_items_master_form_e_commerce_sgm
                          ref={ecommerceRef}
                          ecommercedata={{
                            txt_long_description:
                              ItemDetailsList?.data?.txt_long_description,
                            txt_warrenty_support:
                              ItemDetailsList?.data?.txt_warrenty_support,
                          }}
                        ></Ims_items_master_form_e_commerce_sgm>
                      </TabPanel>
                      <TabPanel value="Composition">
                         {/* {item?.tab_name === "UOM Price List Setup" && itemId > 0 && ( */}
                            <Ims_items_master_composition_sgm
                              ref={compositionRef}
                             // UomList={UomList}
                              tab_uom_price_list_setup={
                                segmentColValues?.tab_uom_price_list_setup
                              }
                                 itemDetails={{
                                txt_item_id: ItemDetailsList?.data?.txt_item_id,
                                txt_item_name:
                                  ItemDetailsList?.data?.txt_item_name,
                                  medicine_id:ItemDetailsList?.data?.medicine_id
                              }}
                              compositionsList={ItemDetailsList?.data?.compositionsList ?? []}
                            ></Ims_items_master_composition_sgm>
                          {/* )} */}
                          </TabPanel>
                    </Tabs>
                  </LayoutSet1>
                </Grid>
              )}
            </Grid>
          </Stack>

          <NavigatorContainer>
            {" "}
            <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
              {" "}
              <Ims_items_master_navigator_sgm
                onHandleItemClick={onHandleItemClick}
                sectionProperty={sectionProperty.isNavigator}
              ></Ims_items_master_navigator_sgm>{" "}
            </ErrorBoundary>
          </NavigatorContainer>
        </Stack>
      )}
    </React.Fragment>
  );
};
export default React.memo(IMS_items_master_form_section);
IMS_items_master_form_section.displayName = "IMS_items_master_form_section";
