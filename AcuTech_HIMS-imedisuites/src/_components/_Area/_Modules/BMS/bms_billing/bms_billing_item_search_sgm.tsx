import React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import { IBillingItemWithUom, IItemFilterSortProfileVal } from "./Ibms_billing";
import { useBillingItems } from "./dexie_hooks/useBillingItems";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import Fuse from "fuse.js";
import {
  AutocompleteOption,
  AutocompleteRenderGroupParams,
  Box,
  Chip,
  CircularProgress,
  Stack,
  styled,
  Typography,
} from "@mui/joy";
import { toast } from "react-toastify";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { Add } from "@mui/icons-material";
import Bms_bill_multi_item_entry_popup_sgm from "./bms_bill_multiple_item_entry/bms_bill_multi_item_entry_popup_sgm";
import { IDepartment } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/Isym_departmentsWEB";
import { IEmployees1 } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/Iems_employeesWEB";
import { IBmsMultipleEntryTabDetails } from "./IBmsBillingColumnFormRules";
import { ISegmentColumnValue } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";
import * as allVs from "@acutech_utils/validationSchema";
import { vsCheckAutoComplete } from "@acutech_utils/validationSchema";
import { IGetSystemProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/Isym_profilesWEB";
import { IGetPriceItemAgainstPriceListEP } from "@acutech_WEP_GLOBAL/BMS/bms_price_listsWEB/Ibms_price_listsWEB";
import { IGetAdmissionDetailsAgainstBillDateEP } from "@acutech_WEP_FORMS/HCS/hcs_patient_bedsWEB/Ihcs_patient_bedsWEB";
import { IDepartmentGroup } from "@acutech_WEP_GLOBAL/SYM/sym_department_groupsWEB/Isym_department_groupsWEB";
import { IGetCustomerItemDetailsEP } from "@acutech_WEP_GLOBAL/BMS/bms_customersWEB/Ibms_customersWEB";
import { vGlobalAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import { IGetIPDFeeSetupListEP } from "@acutech_WEP_GLOBAL/BMS/bms_billingWEB/Ibms_billingWEB";
import Bms_billing_item_composition_floating from "./bms_billing_common_popup/Bms_billing_item_composition_floating";


interface IDefaultValue {
  atc_billing_items: IBillingItemWithUom | null;
}

const defaultValue: IDefaultValue = {
  atc_billing_items: null,
};

interface IProps {
  label?: string;
  department: IDepartment;
  departmentGroup: IDepartmentGroup | undefined;
  doctor_id: number;
  tabIndex?: number;
  itemWatch: (data: IBillingItemWithUom | null) => void;
  isItemLoading: boolean;
  onHandleSaveClick?: (data: IBillingItemWithUom[] | undefined) => void;
  billType: string;
  selectedDoctor: IEmployees1 | null;
  showMultiItemEntry?: boolean;
  tab_multiple_entry?: IBmsMultipleEntryTabDetails | undefined;
  column?: ISegmentColumnValue;
  defaultItem?: IBillingItemWithUom | null | undefined;
  onHandleMultipleItem?: (isVisible: boolean) => void;
  itemSelectedWithoutDept?: boolean;
  isBillingItemsLoading?: boolean;
  systemProfileValues?: IGetSystemProfileValuesEP | undefined;
  priceItemList?: IGetPriceItemAgainstPriceListEP[] | undefined;
  admissionDetails?: IGetAdmissionDetailsAgainstBillDateEP | undefined;
  itemFilterSortProfileVal?: IItemFilterSortProfileVal;
  customerItemDetails?: IGetCustomerItemDetailsEP | undefined;
  ipdFeeSetupList?: IGetIPDFeeSetupListEP[] | undefined;
}
const GroupItems = styled("ul")({
  padding: 0,
});
const Bms_billing_item_search_sgm = ({
  ref,
  label,
  departmentGroup,
  department,
  tabIndex,
  itemWatch,
  isItemLoading,
  onHandleSaveClick,
  billType,
  selectedDoctor,
  showMultiItemEntry = true,
  tab_multiple_entry,
  column,
  defaultItem,
  onHandleMultipleItem,
  itemSelectedWithoutDept,
  isBillingItemsLoading,
  systemProfileValues,
  priceItemList,
  admissionDetails,
  itemFilterSortProfileVal,
  customerItemDetails,
  doctor_id,
  ipdFeeSetupList
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const atcRef = React.useRef<HTMLInputElement | null>(null);

  const formMethods = useForm<IDefaultValue>({
    mode: "onBlur",
    defaultValues: defaultValue,
  });

  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    control,
    register,
    setFocus,
    formState: { isValid: fromIsValid },
  } = formMethods;

  const [suggestions, setSuggestions] = React.useState<IBillingItemWithUom[]>([]);
  const [inputValue, setInputValue] = React.useState<string>("");
  const useBillingItem = useBillingItems();

  const [segmentProperties, setSegmnetProperties] = React.useState({
    isMultipleItemPopupOpen: false,
  });

  const billingItemWatch = watch("atc_billing_items");

  const filterdDepartmentList = React.useMemo(() => {
    return systemProfileValues?.profile_defined_value?.split(";");
  }, [systemProfileValues])

  const category_group_id = React.useMemo(() => { return (departmentGroup?.department_group_id) }, [departmentGroup]);


  React.useEffect(() => {
    const obj = {
      ...billingItemWatch,
      visit_type_id:
        department?.price_drive === "Doctor"
          ? selectedDoctor?.fee_item_list?.find(
            (x) => x.item_id === billingItemWatch?.item_id
          )?.visit_type_id ?? 0
          : 0,
    } as IBillingItemWithUom;

    itemWatch(obj);
  }, [billingItemWatch]);

  React.useEffect(() => {
    if (
      defaultItem &&
      defaultItem?.item_id &&
      defaultItem?.item_id !== billingItemWatch?.item_id
    ) {
      setValue("atc_billing_items", defaultItem);
    }
  }, [defaultItem]);

  const itemData = React.useMemo(() => {
    return useBillingItem?.getBillingItems;
  }, [useBillingItem?.getBillingItems])

  const [isGrouping, setIsGrouping] = React.useState(false);


  const getOptions: IBillingItemWithUom[] = React.useMemo(() => {

    let filtedItem: IBillingItemWithUom[] = [];

    if (!department?.department_id) {
      filtedItem = itemData?.filter((item: IBillingItemWithUom) => item.department_group_code !== "Consultation") ?? [];
    } else if (departmentGroup?.department_group_code === "Consultation" && department?.price_drive === "Doctor") {

      if (billType === "IPD") {

        const feeSetupMap = new Map(
          ipdFeeSetupList?.map((x) => [
            x.item_id,
            x.item_name,
          ])
        );

        filtedItem = itemData?.filter((item) => feeSetupMap.has(item.item_id ?? 0)).map((item) => ({
          ...item,
          item_name:
            feeSetupMap.get(item.item_id ?? 0) ??
            item.item_name,
        }));
      } else {

        if ((selectedDoctor?.fee_item_list?.length ?? 0) > 0) {
          filtedItem = itemData?.filter((item: IBillingItemWithUom) => selectedDoctor?.fee_item_list?.some((fee) => fee.item_id === item.item_id)) ?? [];
        } else {

          const opdFirstFeeItemId = Number(selectedDoctor?.opd_first_fee ?? 0);
          const emerFirstFeeItemId = Number(selectedDoctor?.opd_emergency_fee ?? 0);

          filtedItem = itemData?.filter((item: IBillingItemWithUom) =>
            item.item_id === opdFirstFeeItemId ||
            item.item_id === emerFirstFeeItemId);
        }

      }

    } else {
      filtedItem =
        itemData && itemData.length > 0
          ? itemData?.filter(
            (x: IBillingItemWithUom) =>
              x.department_id === department?.department_id
          )
          : [];
    }

    if (departmentGroup?.department_group_code !== "Medicine") {

      const priceItemIds = new Set((priceItemList ?? []).map((x) => x.item_id));

      filtedItem = filtedItem?.filter((item) => priceItemIds.has(item.item_id ?? 0));

    }

    filtedItem = filtedItem.filter((item) => {
      if (billType === "IPD") {
        return item.is_ipd_saleable === true;
      }
      if (billType === "OPD") {
        return item.is_opd_saleable === true;
      }
      return true;
    });

    const isIPD = billType === "IPD";

    const isDeptMatch =
      filterdDepartmentList?.includes(
        departmentGroup?.department_group_code ?? ""
      ) ?? false;

    const profile = itemFilterSortProfileVal;

    let finalItemList: IBillingItemWithUom[] = filtedItem;
    let recommendedItemIds = new Set<number>();

    if (
      isIPD &&
      isDeptMatch &&
      admissionDetails?.facility_id &&
      priceItemList?.length
    ) {
      const facilityId = admissionDetails?.facility_id;

      const facilityItems = priceItemList?.filter(
        (x) => x.facility_id === facilityId
      );

      recommendedItemIds = new Set(
        facilityItems.map((x) => x.item_id)
      );

      if (profile === "Only_Recommended") {
        finalItemList = finalItemList.filter((item) =>
          recommendedItemIds.has(item.item_id ?? 0)
        );
      }

      else if (profile === "Recommended_WITH_ALL") {
        finalItemList = finalItemList.map((item) => ({
          ...item,
          is_Recommended: recommendedItemIds.has(item.item_id ?? 0),
        }));
        setIsGrouping(true);
      }
    }

    if (profile === "Recommended_WITH_ALL" && isIPD) {
      finalItemList = [...finalItemList].sort((a, b) => {
        const aRec = a.is_Recommended ? 1 : 0;
        const bRec = b.is_Recommended ? 1 : 0;
        return bRec - aRec;
      });
    }

    if (profile === "ALPHA_(Item_Name)") {
      finalItemList = [...finalItemList].sort((a, b) =>
        (a.item_name ?? "").localeCompare(b.item_name ?? "")
      );
    }

    if (profile === "ALPHA_(item_Code)") {
      finalItemList = [...finalItemList].sort((a, b) =>
        (a.item_code ?? "").localeCompare(b.item_code ?? "")
      );
    }

    const priceItemMap = new Map(
      (priceItemList ?? []).map((x) => [
        x.item_id,
        {
          item_code: x.item_code,
          customer_item_name: x.customer_item_name,
        },
      ])
    );

    finalItemList = finalItemList?.map((item) => {
      const priceItem = priceItemMap.get(item.item_id ?? 0);

      if (!priceItem) {
        return item;
      }

      return {
        ...item,
        item_code: priceItem.item_code || item.item_code,
        item_name: priceItem.customer_item_name || item.item_name,
      };
    });

    return finalItemList;
  }, [
    department,
    departmentGroup,
    selectedDoctor,
    billType,
    itemData,
    filterdDepartmentList,
    admissionDetails,
    priceItemList,
    itemFilterSortProfileVal,
    ipdFeeSetupList,
    doctor_id
  ]);

  React.useEffect(() => {
    if (getOptions && getOptions?.length > 0) {
      setSuggestions(getOptions);
    } else {
      setSuggestions([]);
    }
  }, [getOptions, isBillingItemsLoading]);


  const keys = ["item_name", "item_code"];

  const fuseOptions = {
    keys: keys,
  };

  const fuseInstance = React.useMemo(() => {
    const index = Fuse.createIndex(keys, getOptions);
    return new Fuse(getOptions, fuseOptions, index);
  }, [getOptions]);

  const handleInputChange = (
    event: React.SyntheticEvent<Element, Event>,
    value: string
  ) => {
    setInputValue(value);

    if (value === "") {
      setSuggestions(getOptions);
    } else {
      const results = fuseInstance.search(value).slice(0, 12);
      setSuggestions(results?.map((result) => result.item));

    }
  };


  React.useEffect(() => {
    if (!billingItemWatch) return;
    if (!suggestions || suggestions.length === 0) return;

    const exists = suggestions?.some(
      (x) => x.item_id === billingItemWatch.item_id
    );

    if (!exists) {
      setValue("atc_billing_items", null);
      setInputValue("");
    }
  }, [category_group_id, department, suggestions]);

  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      let params: IBillingItemWithUom | undefined = undefined;
      await handleSubmit(
        (param: IDefaultValue) => {
          params = param?.atc_billing_items as IBillingItemWithUom;
        },
        (param: FieldErrors<IDefaultValue>) => {
          const fieldError = (Object.keys(
            param
          )[0] as unknown) as IDefaultValue;
          const eProperty = (fieldError as unknown) as keyof FieldErrors<
            IDefaultValue
          >;
          toast.error(param[eProperty]?.message);
        }
      )();
      return params;
    },
    clearData: async (isAdditionalClear?: boolean) => {
      reset({ ...defaultValue });
      if (itemSelectedWithoutDept || isAdditionalClear) {
        setIsGrouping(false);
      }
    },
    setFocus: () => {
      atcRef.current?.focus();
    },
    closeMultiItemPopup: () => {
      onHandlePopupOpenClose(false);
    },
  }), [
    itemSelectedWithoutDept,
  ]);
  const onHandlePopupOpenClose = (isOpen: boolean) => {
    // setSegmnetProperties({
    //   ...segmentProperties,
    //   isMultipleItemPopupOpen: isOpen,
    // });

    onHandleMultipleItem && onHandleMultipleItem(true);
  };

  const fieldValidations = React.useCallback(() => {
    return column?.column_visibility && column?.column_validation_schema_name
      ? {
        ...allVs[column?.column_validation_schema_name as "vsCheckLength"](
          column?.column_display_name_1,
          column?.column_not_null
        ),
      }
      : undefined;
  }, [column]);

  // React.useEffect(() => {
  //   if (billingItemWatch && !itemSelectedWithoutDept) {
  //     setValue("atc_billing_items", null);
  //     setInputValue("");
  //   }
  // }, [category_group_id, department, itemSelectedWithoutDept]);

  React.useEffect(() => {

    const isConsultation =
      departmentGroup?.department_group_code === "Consultation";

    // consultation without doctor
    if (isConsultation && !selectedDoctor) {

      setValue("atc_billing_items", null);

      setInputValue("");

      return;
    }

    if (
      suggestions?.length === 1 &&
      suggestions[0] &&
      billingItemWatch?.item_id !== suggestions[0]?.item_id
    ) {

      setValue(
        "atc_billing_items",
        suggestions[0],
        {
          shouldValidate: true,
          shouldDirty: true,
        }
      );

      setInputValue(
        suggestions[0]?.item_name ?? ""
      );
    }

  }, [
    suggestions,
    selectedDoctor,
    departmentGroup?.department_group_code
  ]);

  return (
    <FormProvider {...formMethods}>
      <Stack spacing={showMultiItemEntry === true ? 0 : 0.1}>
        <Stack
          sx={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",

          }}
        >
          <FormLabelAT>{label}</FormLabelAT>

          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
            {billingItemWatch?.hsn_code && (
              <FormLabelAT
                sx={{
                  fontWeight: 500,
                  color: "text.secondary",
                  marginRight: "6px",
                }}
              >
                HSN: {billingItemWatch.hsn_code}
              </FormLabelAT>
            )}

            {showMultiItemEntry && (
              <Add
                sx={{
                  marginRight: "1px",
                  cursor: "pointer",
                  fontSize: "13px",
                }}
                onClick={() => {
                  onHandlePopupOpenClose(true);
                }}
              />
            )}
          </Box>
        </Stack>

        <Bms_billing_item_composition_floating
  item_id={
    billingItemWatch?.stockable_item === "Y"
      ? billingItemWatch?.item_id ?? 0
      : 0
  }
  department_id={department?.department_id ?? 0}
>
        <AutoCompleteRF<IBillingItemWithUom>
          mt={0.5}
          name="atc_billing_items"
          isVirtualization={isGrouping !== true}
          pInputKey={"search_key"}
          pLoading={isBillingItemsLoading}
          rules={{ ...vsCheckAutoComplete("Item", true) }}
          isRequired={true}
          tabIndex={tabIndex}
          eleAutoCompleteRef={atcRef}
          onInputChange={handleInputChange}
          optionList={suggestions ?? []}
          apiFn={
            (getOptions?.length ?? 0) === 0 && isBillingItemsLoading ? () => {
              return `${vGlobalAPIPath}/v1/IMS/ims_items/GetAllBillingItemsWithUom?department_id=${department?.department_id ?? 0
                }&status=true&org_id=5&installation_id=1&flag=BILLING`;
            }
              : undefined
          }

          groupBy={
            isGrouping
              ? (option: IBillingItemWithUom) =>
                option.is_Recommended === true
                  ? "Recommended"
                  : "Items"
              : undefined
          }
          renderGroup={(params: AutocompleteRenderGroupParams) => {
            return (
              <li key={params.key}>
                <Typography
                  level="title-sm"
                  variant="soft"
                  sx={{
                    position: "sticky",
                    top: "-1px",
                    padding: "4px 10px",
                    color: "var(--Main-Header-Background)",
                    fontWeight: "bold",
                    fontSize: "13px",
                    textTransform: "capitalize",
                    zIndex: 1,
                  }}
                >
                  {params?.group}
                </Typography>



                <GroupItems>{params?.children}</GroupItems>
              </li>
            )
          }}

          getOptionLabel={(option: IBillingItemWithUom) =>
            `${option.item_name}${(option?.item_code && option?.item_code !== "") ? '-' : ''}${option?.item_code ?? ""}`
          }

          isOptionEqualToValue={(
            option: IBillingItemWithUom,
            value: IBillingItemWithUom
          ) => option.item_name === value.item_name && option.item_id === value.item_id}
          itemStyle={{
            whiteSpace: "nowrap",
          }}
          inputVal={inputValue}
          filterOptions={(options: IBillingItemWithUom[]) => options}

          // renderOption={(propss: any, option: IBillingItemWithUom) => (
          //   isGrouping ? (
          //     <AutocompleteOption {...propss} key={option.item_id}>
          //       {option.item_name}
          //     </AutocompleteOption>) : (
          //     <div>{option.item_name}</div>
          //   )
          // )}

          renderOption={(propss: any, option: IBillingItemWithUom) => (
            isGrouping ? (
              <AutocompleteOption {...propss} key={option.item_id}>
                <Stack
                  direction="row"
                  sx={{
                    width: "100%",
                    alignItems: "center",
                  }}
                  spacing={1}
                >
                  <Typography level="body-sm">
                    {option.item_name}
                  </Typography>

                  {(option.item_code && option.item_code !== "") && (
                    <Chip
                      size="sm"
                      variant="soft"
                    >
                      {option.item_code}
                    </Chip>
                  )}
                </Stack>
              </AutocompleteOption>
            ) : (
              <Stack
                direction="row"
                sx={{
                  width: "100%",
                  alignItems: "center",
                }}
                spacing={1}
              >
                <Typography level="body-sm">
                  {option.item_name}
                </Typography>

                {(option.item_code && option.item_code !== "") && (
                  <Chip
                    size="sm"
                    color="primary"
                    variant="soft"
                  >
                    {option.item_code}
                  </Chip>
                )}
              </Stack>
            )
          )}

          endDecorator={
            isItemLoading ? (
              <CircularProgress
                size="sm"
                sx={{ "--CircularProgress-size": "16px" }}
              ></CircularProgress>
            ) : (
              undefined
            )
          }
          defaultValue={null}
        ></AutoCompleteRF>
        </Bms_billing_item_composition_floating>
      </Stack>

      {segmentProperties?.isMultipleItemPopupOpen && (
        <Bms_bill_multi_item_entry_popup_sgm
          onHandleModalClose={() => {
            onHandlePopupOpenClose(false);
          }}
          onHandleSaveClick={onHandleSaveClick}
          tab_multiple_entry={tab_multiple_entry}
        ></Bms_bill_multi_item_entry_popup_sgm>
      )}
    </FormProvider>
  );
};

export default React.memo(Bms_billing_item_search_sgm);
Bms_billing_item_search_sgm.displayName = "Bms_billing_item_search_sgm";
