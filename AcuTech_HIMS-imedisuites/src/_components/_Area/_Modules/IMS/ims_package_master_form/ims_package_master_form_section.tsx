"use client";
import * as React from "react";
import {
  AccordionDetails,
  AccordionSummary,
  AccordionGroup,
  Stack, Tab, TabList, TabPanel, Tabs, tabClasses,
  Accordion,
  Typography,
  Grid,

} from "@mui/joy";
import { v4 as uuidv4 } from "uuid";
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { ErrorBoundary } from "react-error-boundary";
import typography from "@mui/joy/Typography";

import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import ButtonContainer from "@acutech_CONTAINTER/ButtonContainer";
import NavigatorContainer from "@acutech_CONTAINTER/NavigatorContainer";
import Loader1 from "../../../../_Layouts/Loader1";

import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { GetUserPermissionEP } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/sym_user_permissionsWEB";
import {
  // GetPackageDetailsEP,
  InsertUpdatePackageEP,
} from "@acutech_WEP_MASTER/IMS/ims_packageWEB/ims_packageWEB";

import {
  IRegistrationFormTab,
  IRegistrationFormTabDetails,
} from "./Iims_package_master_form";
import Ims_package_master_form_details_segment, { IDetailsRef } from "./ims_package_master_form_details_segment";
import Ims_package_master_form_items_segment, { IItemsRef } from "./ims_package_master_form_items_segment";
import Ims_package_master_form_price_segment from "./ims_package_master_form_price_segment";
import Ims_package_master_navigator_sgm from "./ims_package_master_navigator_sgm";
import Ims_package_master_form_items_grid_sgm from "./ims_package_master_form_items_price_segment";
import Ims_package_master_form_items_price_segment from "./ims_package_master_form_items_price_segment";
import Ims_package_master_form_item_aggrid_segment from "./ims_package_master_form_item_aggrid_segment";
import Divider from "@mui/joy/Divider";
import { insertAt } from "ckeditor5";
import { GetPackageListAndDetailsEP } from "@acutech_WEP_MASTER/IMS/ims_packageWEB/ims_packageWEB";


interface Iprops {
  packageId: number;
}

const Tab_Items = 0;
const TAB_Items_price = 1;
const EMPTY_PACKAGE_PRICES: any[] = [];

const Ims_package_master_form_section = (props: Iprops) => {
  const [packageId, setPackageId] = React.useState<number>(props?.packageId);
  const [activeTab, setActiveTab] = React.useState<number>(Tab_Items);
  const [priceColDefs, setPriceColDefs] = React.useState<any[]>([]);
  const [itemList, setItemList] = React.useState<any[]>([]);
  const [packageName, setPackageName] = React.useState<string>("");
  const [savedPriceListIds, setSavedPriceListIds] = React.useState<number[]>([]);
  const [isCashVisible, setIsCashVisible] = React.useState<boolean>(true);


  const [sectionProperty, setSectionProperties] = React.useState({
    isSavingLoading: false,
    isNewLoading: false,
    isNavigator: false,
  });

  const [cashPriceList, setCashPriceList] = React.useState<{
    price_list_id: number;
    price_list_name: string;
    price_list_code?: string;
  } | null>(null);

  const itemsPriceSegmentRef = React.useRef<any>(null);
  const detailsSegmentRef = React.useRef<IDetailsRef>(null);
  const itemsSegmentRef = React.useRef<IItemsRef>(null);

  const [priceListStatusById, setPriceListStatusById] =
    React.useState<Record<number, boolean>>({});


  const handlePriceListStatusChange = (id: number, active: boolean) => {
    setPriceListStatusById((prev) => ({ ...prev, [id]: active }));
  };
  React.useEffect(() => {
    if (props?.packageId > 0) setPackageId(props?.packageId);
  }, [props?.packageId]);

  const {
    isLoading: isFormLoading,
    isError: isFormError,
    data: formData,
    isFetching: isFormFetching,
  } = useQuery({
    queryKey: ["ims_package_master_form"],
    refetchOnWindowFocus: false,
    retry: false,
    queryFn: async () => {
      try {
        const res = await GetUserFormRuleEP("ims_package_master_form");
        if (res.data) return res.data[0];
        return {};
      } catch { return {}; }
    },
  });


  const { data: userPermissionDetails } = useQuery({
    queryKey: ["ims_package_master_form_permission"],
    refetchOnWindowFocus: false,
    retry: false,
    queryFn: async () => {
      try {
        return await GetUserPermissionEP("IMS/ims_package_master_form", true, 5, 1, "");
      } catch { return { data: { add_allowed: true } }; }
    },
  });


  const { data: packageDetails, refetch: packageDetailsRefetch } = useQuery({
    queryKey: ["PackageDetails", packageId],
    refetchOnWindowFocus: false,
    enabled: packageId > 0,
    queryFn: () =>
      GetPackageListAndDetailsEP({
        flag: "DETAILS",
        package_id: packageId,
      }),
  });


  const detailsRecord = (packageDetails as any)?.data?.[0];

  const packageHeader = detailsRecord?.json_package?.[0] ?? null;
  const packageItems = detailsRecord?.json_package_item ?? [];
  const packagePrices = Array.isArray(detailsRecord?.json_package_item_price)
    ? detailsRecord.json_package_item_price
    : EMPTY_PACKAGE_PRICES;

  React.useEffect(() => {
    const statusMap: Record<number, boolean> = {};

    for (const row of packagePrices ?? []) {
      for (const price of row.price_list ?? []) {
        statusMap[Number(price.price_list_id)] =
          price.status === true || price.status === "true";
      }
    }

    setPriceListStatusById(statusMap);
  }, [packageId, packagePrices]);
  const segmentColValues: IRegistrationFormTab | undefined = React.useMemo(() => {
    const segmentValues: IRegistrationFormTab = {};
    if (!isFormError && formData && Object.keys(formData).length > 0) {
      for (const [key, value] of Object.entries(formData)) {
        if (Array.isArray(value)) {
          for (const f_tabs of value) {
            segmentValues[f_tabs.tab_internal_control_id as keyof IRegistrationFormTab] = f_tabs;
            for (const c_tabs of Object.entries(f_tabs)) {
              const ccl = new Map();
              if (Array.isArray(c_tabs[1])) {
                for (const f_ccl of c_tabs[1]) ccl.set(f_ccl.column_internal_control_id, f_ccl);
                segmentValues[f_tabs.tab_internal_control_id as keyof IRegistrationFormTab]!.columns = Object.fromEntries(ccl);
              }
            }
          }
        }
      }
      return { ...segmentValues };
    }
    return undefined;
  }, [formData, isFormError]);


  const toPriceNumber = (value: unknown): number | null => {
    if (value === "" || value == null) return null;

    const numberValue = Number(value);
    return Number.isFinite(numberValue) ? numberValue : null;
  };

  const handleItemListChange = (list: any[]) => {
    const priceFields = priceColDefs
      .map((col: any) => col.field)
      .filter((field: string) => field?.startsWith("price_"));

    // console.table(
    //   priceColDefs.map((col: any) => ({
    //     "label": col.headerName,
    //     "field": col.field,
    //   }))
    // ); 

    const updatedList = list.map((row) => {
      const oldRow = itemList.find(
        (item) => item.reference_id === row.reference_id
      );

      if (oldRow) {
        const oldUnitPrice = toPriceNumber(oldRow.txt_unit_price);
        const newUnitPrice = toPriceNumber(row.txt_unit_price);

        const unitPriceChanged = oldUnitPrice !== newUnitPrice;

        return {
          ...oldRow,
          ...row,

          // exiting item ki Unit Price badla ho tabhi Cash ko update hoga 
          ...(unitPriceChanged
            ? { ag_price_cash: newUnitPrice }
            : {}),
        };
      }

      return {
        ...row,

        ag_price_cash: toPriceNumber(row.ag_price_cash ?? row.txt_unit_price),

        ...Object.fromEntries(
          priceFields.map((field: string) => [
            field,
            toPriceNumber(row[field] ?? row.txt_unit_price),
          ])
        ),
      };
    });
    setItemList(updatedList);
  };

  const handleCashPriceChange = (
    reference_id: string,
    value: string
  ) => {
    setItemList((rows) =>
      rows.map((row) =>
        row.reference_id === reference_id
          ? {
            ...row,
            ag_price_cash: toPriceNumber(value),
            txt_unit_price: value,
          }
          : row
      )
    );

    itemsSegmentRef.current?.setUnitPrice(reference_id, value);
  };
  React.useEffect(() => {
    if (!packagePrices.length || !itemList.length) return;

    setItemList((rows) =>
      rows.map((row) => {
        const savedRow =
          packagePrices.find(
            (priceRow: any) =>
              priceRow.package_item_reference_id != null &&
              String(priceRow.package_item_reference_id) ===
              String(row.reference_id)
          ) ??
          packagePrices.find(
            (priceRow: any) =>
              Number(priceRow.atc_item?.item_id) ===
              Number(row.atc_item?.item_id)
          );

        const latestPriceByListId = new Map<number, any>();

        for (const price of savedRow?.price_list ?? []) {
          const listId = Number(price.price_list_id);
          const current = latestPriceByListId.get(listId);

          if (
            !current ||
            Number(price.item_package_price_id ?? 0) >
            Number(current.item_package_price_id ?? 0)
          ) {
            latestPriceByListId.set(listId, price);
          }
        }



        for (const price of savedRow?.price_list ?? []) {
          const listId = Number(price.price_list_id);
          const current = latestPriceByListId.get(listId);

          if (
            !current ||
            Number(price.item_package_price_id ?? 0) >
            Number(current.item_package_price_id ?? 0)
          ) {
            latestPriceByListId.set(listId, price);
          }
        }

        const savedFields = Object.fromEntries(
          [...latestPriceByListId.values()].map((price: any) => {
            const listId = Number(price.price_list_id);
            const listCode = String(
              price.price_list_code ?? price.price_list_name ?? ""
            )
              .trim()
              .toUpperCase();

            const isCash =
              listId === Number(cashPriceList?.price_list_id) ||
              listCode === "CASH";

            return [
              isCash ? "ag_price_cash" : `price_${listId}`,
              price.amount == null
                ? toPriceNumber(row.txt_unit_price)
                : toPriceNumber(price.amount)
            ];
          })
        );
        return { ...row, ...savedFields };
      })
    );
  }, [packagePrices, itemList.length, packageId]);

  const handlePriceColsChange = (cols: any[]) => {
    const previousFields = new Set(priceColDefs.map((col: any) => col.field));


    const newlyAddedFields = cols
      .map((col: any) => col.field)
      .filter(
        (field: string) =>
          field?.startsWith("price_") && !previousFields.has(field)
      );

    setPriceColDefs(cols);

    const isFirstPriceList =
      previousFields.size === 0 && newlyAddedFields.length > 0;

    if (newlyAddedFields.length > 0) {
      setItemList((previousRows) =>
        previousRows.map((row) => ({
          ...row,

          ...(isFirstPriceList &&
            (row.ag_price_cash == null || row.ag_price_cash === "")
            ? { ag_price_cash: toPriceNumber(row.txt_unit_price) }
            : {}),


          ...Object.fromEntries(
            newlyAddedFields.map((field: string) => [
              field,
              toPriceNumber(
                row[field] === "" || row[field] == null
                  ? row.txt_unit_price
                  : row[field]
              )
            ])
          ),
        }))
      );
    }

  };


  const handleOnSubheaderButtonClick = async (flag: string) => {
    if (flag === "SAVE") handleOnSave();
    if (flag === "NEW") clearAll();
  };

  const handleOnSave = async () => {
    if (!detailsSegmentRef.current) {
      toast.error("Form not ready");
      return;
    }

    const details = await detailsSegmentRef.current?.getData();
    const items = await itemsSegmentRef.current?.getData();
    const vreference_id = packageHeader?.reference_id ??
      details?.params?.reference_id ??
      uuidv4();


    const json_package = [{
      ...(details?.params ?? {}),
      package_id: packageId > 0 ? packageId : null,
      reference_id: vreference_id,
    }];

    const packageItems = items?.params?.itemList ?? [];

    const json_package_items = packageItems.map((item: any) => {
      const itemFieldsWithoutPrices = Object.fromEntries(
        Object.entries(item).filter(
          ([key]) =>
            !key.startsWith("price_") &&
            key !== "ag_price_cash" &&
            key !== "price_cash"
        )
      );

      return {
        ...itemFieldsWithoutPrices,
        atc_employee_id: item.atc_employee_id
          ? {
            employee_id: item.atc_employee_id.employee_id,
            employee_name: item.atc_employee_id.employee_name,
            employee_code: item.atc_employee_id.employee_code,
            department_id: item.atc_employee_id.department_id,
            department_name: item.atc_employee_id.department_name,
            department_code: item.atc_employee_id.department_code,
            doctor_id: item.atc_employee_id.doctor_id,
            status: item.atc_employee_id.status ?? null,
          }
          : null,
        header_reference_id: vreference_id,
        reference_id: item.reference_id ?? uuidv4(),
      };
    });


    const priceGridRows =
      itemsPriceSegmentRef.current?.getGridRows?.() ?? [];
    const cashMetadata = cashPriceList;
    if (priceGridRows.length > 0 && !cashPriceList) {
      toast.error("Cash price list has not loaded yet");
      return;
    }

    // check 
    const getExistingPriceId = (row: any, priceListId: number) => {
      const matches = (packagePrices ?? []).filter(
        (savedRow: any) =>
          Number(savedRow.atc_item?.item_id) ===
          Number(row.atc_item?.item_id)
      );

      const savedRow =
        matches.length === 1
          ? matches[0]
          : matches.find(
            (saved: any) =>
              Number(saved.quantity) === Number(row.txt_quantity)
          );

      const matchingPrices = (savedRow?.price_list ?? []).filter(
        (price: any) => Number(price.price_list_id) === priceListId
      );

      const currentPrice = matchingPrices.reduce(
        (latest: any, price: any) =>
          !latest ||
            Number(price.item_package_price_id ?? 0) >
            Number(latest.item_package_price_id ?? 0)
            ? price
            : latest,
        null
      );

      return currentPrice?.item_package_price_id;
    };


    const json_package_items_price = priceGridRows.map((row: any) => ({
      header_reference_id: vreference_id,
      package_item_reference_id: row.reference_id,
      atc_item: row.atc_item,
      quantity: Number(row.txt_quantity),


      price_list: [
        ...(cashMetadata && isCashVisible
          ? [
            {

              price_list_id: cashMetadata.price_list_id,
              item_package_price_id: getExistingPriceId(
                row,
                Number(cashMetadata.price_list_id)
              ),
              price_list_name: cashMetadata.price_list_name,
              amount:
                row.ag_price_cash === "" || row.ag_price_cash == null
                  ? null
                  : Number(row.ag_price_cash),
              status: priceListStatusById[Number(cashMetadata.price_list_id)] ?? true,
            },
          ]
          : []),

        ...priceColDefs
          .filter(
            (col: any) =>
              typeof col.field === "string" && col.field.startsWith("price_")
          )
          .map((col: any) => {
            const field = col.field as string;

            return {
              price_list_id: Number(field.replace("price_", "")),
              item_package_price_id: getExistingPriceId(
                row,
                Number(field.replace("price_", ""))
              ),
              price_list_name: col.headerName,
              amount:
                row[field] === "" || row[field] == null
                  ? null
                  : Number(row[field]),
              status: priceListStatusById[Number(field.replace("price_", ""))] ?? true,
            };
          }),
      ],
    }));




    const webPageUrl =
      typeof window !== "undefined"
        ? `${window.location.origin}${window.location.pathname}`
        : "";

    const requestBody = {
      flag_for: "",
      json_package: JSON.stringify(json_package),
      json_package_item: JSON.stringify(json_package_items),
      json_package_item_price: JSON.stringify(json_package_items_price),
      web_page_url: webPageUrl,
      status: true,
      user_id: 0,
      session_id: "",
      language_id: 0,
      location_id: 0,
      installation_id: 1,
      org_id: 5,
      json_filter: "",
    };


    // console.log(
    //   "JSON preview:",
    //   JSON.stringify(
    //     {
    //       json_package,
    //       json_package_items,
    //       json_package_items_price,
    //     },
    //     null,
    //     2
    //   )
    // );

    if (!details?.isValidated) return;
    if (!items?.isValidated) return;


    try {
      setSectionProperties((prev) => ({ ...prev, isSavingLoading: true }));

      const res = await InsertUpdatePackageEP(requestBody);
      // const savedRow = Array.isArray(res?.data) ? res.data[0] : res?.data;

      // const responseAction = String(
      //   res?.action ?? savedRow?.action ?? ""
      // ).toUpperCase();

      const saveSucceeded =
        Boolean(res) && res.message?.exception == null;
      if (saveSucceeded) {

        const liveName = detailsSegmentRef.current?.getPackageName() ?? "";
        setPackageName(liveName);


        const savedPackage = Array.isArray(res?.data) ? res.data[0] : res?.data;
        const savedPackageId = Number(savedPackage?.package_id ?? packageId);

        if (savedPackageId > 0) {
          setPackageId(savedPackageId);

          const url = new URL(window.location.href);
          url.searchParams.set("package_id", String(savedPackageId));
          window.history.replaceState(null, "", url.toString());

          if (savedPackageId === packageId) {
            await packageDetailsRefetch();
          }
        }
        setSavedPriceListIds(
          priceColDefs.map((col: any) => {
            const field = typeof col.field === "string" ? col.field : "";
            const id = parseInt(field.replace("price_", ""));
            return isNaN(id) ? null : id;
          }).filter(Boolean) as number[]
        );


        setSectionProperties((prev) => ({
          ...prev,
          isSavingLoading: false,
          isNavigator: true,
        }));
        toast.success(
          res?.title ?? "Data has been saved successfully."
        );
      } else {
        toast.error(res?.response?.data?.title ?? res?.title ?? "Save failed");
        setSectionProperties((prev) => ({ ...prev, isSavingLoading: false }));
      }
    }
    catch (error) {
      setSectionProperties((prev) => ({ ...prev, isSavingLoading: false }));
      const errorMessage =
        error instanceof Error ? error.message : String(error ?? "");
      toast.error(errorMessage || "Something went wrong. Please try again.");
    }
  };

  const clearAll = async () => {
    setSectionProperties((prev) => ({ ...prev, isNewLoading: true, isNavigator: false }));
    setPackageId(0);
    lastNavigatorPackageIdRef.current = null;
    setActiveTab(Tab_Items);
    detailsSegmentRef.current?.clearAll();
    itemsSegmentRef.current?.clearAll();
    window.history.replaceState(null, "", window.location.pathname);
    setSectionProperties((prev) => ({ ...prev, isNewLoading: false }));
  };

  //  Navigator item click
  const lastNavigatorPackageIdRef = React.useRef<number | null>(
    props.packageId > 0 ? Number(props.packageId) : null
  );
  const onHandleItemClick = React.useCallback((pkg_id: number) => {
    const id = Number(pkg_id);
    if (!id) return;

    if (lastNavigatorPackageIdRef.current === id) {
      setSectionProperties((prev) => ({ ...prev, isNavigator: false }));
      return;
    }

    lastNavigatorPackageIdRef.current = id;
    setActiveTab(Tab_Items);
    detailsSegmentRef.current?.clearAll();
    itemsSegmentRef.current?.clearAll();
    setPackageId(id);
    setSectionProperties((prev) => ({ ...prev, isNavigator: false }));
  }, []);

  if (isFormLoading === true && isFormError === false) {
    return <Loader1 msg="Loading..." />;
  }



  return (
    <React.Fragment>
      <Stack sx={{ flexDirection: "row", gap: "12px" }}>

        <Stack sx={{ flexDirection: "column", gap: "12px", flex: 1, minWidth: 0 }}>

          <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
            <ActionContainer renderFilters={undefined} renderMain={undefined}>
              <Stack sx={{ flexDirection: "row", justifyContent: "flex-end" }}>
                <ButtonContainer
                  P_label={""}
                  P_ButtonSet={{
                    isNewVisible: true,
                    isNewLoading: sectionProperty?.isNewLoading,
                    isSaveVisible: userPermissionDetails?.data?.add_allowed ?? true,
                    isSaveLoading: sectionProperty?.isSavingLoading,
                  }}
                  handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
                />
              </Stack>
            </ActionContainer>
          </ErrorBoundary>

          <Grid container sx={{ display: "flex", flexDirection: "column", gap: "10px" }}>

            {segmentColValues?.tab_package_details?.tab_visibility && (
              <Grid
                xs={12}
                sx={{
                  order:
                    segmentColValues.tab_package_details.tab_sequence_no,
                }}
              >
                <Ims_package_master_form_details_segment
                  segmentRef={detailsSegmentRef}
                  tab_package_details={segmentColValues.tab_package_details}
                  packageDataN={packageHeader}

                />
              </Grid>
            )}

            {(segmentColValues?.tab_package_items?.tab_visibility ||
              segmentColValues?.tab_package_items_price?.tab_visibility) && (
                <Grid
                  xs={12}
                  sx={{
                    order:
                      segmentColValues?.tab_package_items?.tab_sequence_no,
                  }}
                >

                  <Tabs
                    value={activeTab}
                    onChange={(_, val) => {
                      setActiveTab(val as number);

                    }}
                    variant="outlined"
                    sx={{
                      borderRadius: "lg",
                      boxShadow: "sm",
                      overflow: "visible",
                    }}
                  >
                    <TabList
                      disableUnderline
                      tabFlex={1}
                      sx={{

                        [`& .${tabClasses.root}`]: {
                          fontSize: "sm",
                          fontWeight: "lg",
                          [`&[aria-selected="true"]`]: {
                            color: "white",
                            bgcolor: "primary.500",
                          },
                          [`&.${tabClasses.focusVisible}`]: {
                            outlineOffset: "-4px",
                          },
                        },
                      }}
                    >
                      {segmentColValues?.tab_package_items?.tab_visibility && (
                        <Tab
                          value={Tab_Items}
                          disableIndicator variant="soft" sx={{
                            order: segmentColValues?.tab_package_items?.tab_sequence_no,
                            flexGrow: 1, borderTopLeftRadius: "8px",
                          }}
                        >
                          {segmentColValues?.tab_package_items?.tab_display_name_1}
                        </Tab>
                      )}
                      {segmentColValues?.tab_package_items_price?.tab_visibility && (
                        <Tab
                          value={TAB_Items_price}
                          disableIndicator variant="soft" sx={{
                            order: segmentColValues?.tab_package_items_price?.tab_sequence_no,
                            flexGrow: 1, borderTopRightRadius: "8px",
                          }}>
                          {segmentColValues?.tab_package_items_price?.tab_display_name_1}
                        </Tab>
                      )}
                    </TabList>

                    <TabPanel value={Tab_Items} keepMounted sx={{ p: 1 }}>
                      <Ims_package_master_form_items_segment
                        segmentRef={itemsSegmentRef}
                        tab_package_items={segmentColValues?.tab_package_items}
                        packageItemsList={packageItems}

                        onItemListChange={handleItemListChange}

                      />
                      <Divider sx={{ my: 0.5 }} />

                      <Ims_package_master_form_item_aggrid_segment
                        tab_package_items={segmentColValues?.tab_package_items}
                        itemList={itemList}
                        onItemListChange={handleItemListChange}
                        onEditRow={(index: number, reference_id: string) => {
                          itemsSegmentRef.current?.editRow(index, reference_id);
                        }}

                        onDeleteRow={(reference_id: string) => {
                          itemsSegmentRef.current?.deleteRow(reference_id);
                        }}
                        activeTab={activeTab}
                      />
                    </TabPanel>

                    <TabPanel value={TAB_Items_price} keepMounted sx={{ p: 0 }}>


                      <Stack sx={{ flexDirection: "row", justifyContent: "flex-end", p: 0.4 }}>
                        <Ims_package_master_form_price_segment
                          tab_package_items_price={segmentColValues?.tab_package_items_price}
                          packageId={packageId}

                          onPriceColsChange={handlePriceColsChange}
                          onDeletePriceRow={(field) => itemsPriceSegmentRef.current?.dynamicDelete(field)}
                          onInfoClick={(field) => itemsPriceSegmentRef.current?.dynamicInfo(field)}
                          packageName={packageName}
                          savedPriceListIds={savedPriceListIds}
                          activeTab={activeTab}
                          onCashPriceListChange={setCashPriceList}
                          packagePrices={packagePrices}
                          priceListStatusById={priceListStatusById}
                          onPriceListStatusChange={handlePriceListStatusChange}
                          isCashVisible={isCashVisible}
                        />
                      </Stack>


                      <Ims_package_master_form_items_price_segment

                        tab_package_items={segmentColValues?.tab_package_items}
                        activeTab={activeTab}
                        tab_package_items_price={segmentColValues?.tab_package_items_price}
                        itemList={itemList}
                        extraColDefs={priceColDefs}
                        onItemListChange={setItemList}
                        onEditRow={(row: any) => { }}
                        onDeleteRow={(row: any) => { }}
                        ref={itemsPriceSegmentRef}
                        packageId={packageId}
                        packageName={packageName}
                        isCashVisible={isCashVisible}
                        onCashDelete={() => setIsCashVisible(false)}
                        onPriceColsChange={handlePriceColsChange}
                        cashPriceList={cashPriceList}
                        onCashPriceChange={handleCashPriceChange}

                      />
                    </TabPanel>

                  </Tabs>
                </Grid>
              )}
          </Grid>





        </Stack>


        <NavigatorContainer>
          <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
            <Ims_package_master_navigator_sgm
              onHandleItemClick={onHandleItemClick}
              sectionProperty={sectionProperty.isNavigator}

            />
          </ErrorBoundary>
        </NavigatorContainer>

      </Stack>
    </React.Fragment>
  );
};

export default React.memo(Ims_package_master_form_section);
Ims_package_master_form_section.displayName = "Ims_package_master_form_section";





