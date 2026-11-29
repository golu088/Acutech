import {
  colorTealCss,
  containerSpacing2CSS,
} from "@acutech_appearance/customStyle";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import { GetTestCategoriesEP } from "@acutech_WEP_GLOBAL/DMS/dms_test_categoriesWEB/dms_test_categoriesWEB";
import { ITestCategories } from "@acutech_WEP_GLOBAL/DMS/dms_test_categoriesWEB/Idms_test_categoriesWEB";
import { IDepartmentGroup } from "@acutech_WEP_GLOBAL/SYM/sym_department_groupsWEB/Isym_department_groupsWEB";
import { GetDepartmentGroupsEP } from "@acutech_WEP_GLOBAL/SYM/sym_department_groupsWEB/sym_department_groupsWEB";
import { IDepartment } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/Isym_departmentsWEB";
import { GetDepartmentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/sym_departmentsWEB";
import debounce from "lodash/debounce";
import {
  IGetReferralToItemsEP,
  IReferralToLocationWise,
} from "@acutech_WEP_GLOBAL/SYM/sym_referral_toWEB/Isym_referral_toWEB";
import {
  GetReferralToItemsEP,
  GetReferralToLocationWiseEP,
} from "@acutech_WEP_GLOBAL/SYM/sym_referral_toWEB/sym_referral_toWEB";
import {
  AutocompleteOption,
  Box,
  Chip,
  Divider,
  Grid,
  IconButton,
  List,
  ListDivider,
  ListItem,
  ListItemContent,
  ListItemProps,
  Option,
  Radio,
  Sheet,
  Stack,
  Tooltip,
  Typography,
} from "@mui/joy";
import { useQuery } from "@tanstack/react-query";
import React from "react";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import { useBillingItems } from "../dexie_hooks/useBillingItems";
import { IBillingItemWithUom } from "../Ibms_billing";
import {
  Components,
  GridComponents,
  Virtuoso,
  VirtuosoGrid,
} from "react-virtuoso";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import { toast } from "react-toastify";
import { GetConsultationItemByDepartmentEP } from "@acutech_WEP_GLOBAL/IMS/ims_itemsWEB/ims_itemsWEB";
import { IGetConsultationItemByDepartmentEP } from "@acutech_WEP_GLOBAL/IMS/ims_itemsWEB/Iims_itemsWEB";
import _ from "lodash";
import { IBmsMultipleEntryTabDetails } from "../IBmsBillingColumnFormRules";
import * as allVs from "@acutech_utils/validationSchema";

interface IGridComponent {
  style: any;
  children: React.ReactNode;
}

const gridListComponent = ({
  ref,
  style,
  children,
  ...props
}: IGridComponent & {
  ref: React.RefObject<unknown>;
}) => (
  <Box
    about="box"
    ref={ref}
    {...props}
    style={{
      display: "flex",
      flexWrap: "wrap",
      "--Grid-columns": "12",
      "--Grid-columnSpacing": "15px",
      "--Grid-rowSpacing": "15px",
      flexDirection: "row",
      minWidth: "0",
      boxSizing: "border-box",
      ...style,
    }}
  >
    {children}
  </Box>
);

const gridComponents = {
  List: gridListComponent,

  Item: ({ children, ...props }: IGridComponent) => (
    <Grid
      xs={12}
      sm={4}
      md={3}
      sx={{
        // marginTop: '3px',
        display: "flex",
        // flexGrow: "1 1 auto"
      }}
    >
      {" "}
      {children}{" "}
    </Grid>
  ),
};

const MUIComponentsList = React.forwardRef<HTMLDivElement, IGridComponent>(
  (props, ref) => {
    const { style, children } = props;

    return (
      <List
        ref={ref}
        size="sm"
        style={{ padding: 0, ...style, margin: 0 } as React.CSSProperties}
        sx={{ "--ListItemDecorator-size": "56px" }}
        component="div"
      >
        {children}
      </List>
    );
  }
);
MUIComponentsList.displayName = "MUIComponentsList";
type MUIComponentsItemProps = {
  children?: React.ReactNode;
} & ListItemProps;

const Chiped = React.memo(
  ({
    item,
    append,
    remove,
    list,
  }: {
    item: IBillingItemWithUom;
    append: (item: IBillingItemWithUom) => void;
    remove: (index: number) => void;
    list: IBillingItemWithUom[];
  }) => {
    const isItemChecked = list.some(
      (listItem: IBillingItemWithUom) => listItem.item_id === item.item_id
    );
    const [checked, setChecked] = React.useState(isItemChecked);

    const handleClick = () => {
      if (!checked) {
        const newItem = {
          ...item,
          is_checked: true,
          chk_name: false,
          txt_quantity: 1,
        };
        setChecked(true);
        append(item);
      } else {
        setChecked(false);
        const itemIndex = list.findIndex(
          (listItem: IBillingItemWithUom) => listItem.item_id === item.item_id
        );
        if (itemIndex !== -1) {
          remove(itemIndex);
        }
      }
    };

    React.useEffect(() => {
      const isItemCheckedAfterUpdate = list.some(
        (listItem: IBillingItemWithUom) => listItem.item_id === item.item_id
      );
      if (isItemCheckedAfterUpdate !== checked) {
        setChecked(isItemCheckedAfterUpdate);
      }
    }, [list, item.item_id, checked]);

    return (
      <Tooltip title={item?.item_name} arrow>
        <Chip
          size="md"
          disabled={false}
          onClick={handleClick}
          sx={{
            minWidth: "100%",
            padding: "4px",
            flexBasis: 1,
            border: "1px solid #ddc4c4",
            background: "rgba(0, 0, 0, 0.0392156862745098)",
          }}
          startDecorator={<Radio checked={checked} size="sm" />}
        >
          {item?.item_name}
        </Chip>
      </Tooltip>
    );
  }
);
const MUIComponents = {
  List: MUIComponentsList,
  Item: ({ children, ...props }: MUIComponentsItemProps) => {
    return (
      <ListItem
        component="div"
        {...props}
        style={{ margin: 0, paddingBlock: 0 }}
      >
        <Stack width={"100%"}>
          {children}
          <ListDivider sx={{ marginBlockEnd: "0px", width: "100%" }} />
        </Stack>
      </ListItem>
    );
  },
} as Components;
interface IDefaultValue {
  ddl_bill_caterory_group_id: number;
  ddl_bill_caterory_id: number;
  ddl_referral_to_price_list_id: number;
  atc_referral_to_location_id: IReferralToLocationWise | null;
  ddl_test_category_id: number;
  swt_selection_mode: string;
  select_data: IBillingItemWithUom[];
  txt_filter: string;
}

const defaultValue: IDefaultValue = {
  ddl_bill_caterory_group_id: 0,
  ddl_bill_caterory_id: 0,
  ddl_referral_to_price_list_id: 0,
  atc_referral_to_location_id: null,
  ddl_test_category_id: 0,
  swt_selection_mode: "",
  select_data: [],
  txt_filter: "",
};

const CustomSheet = React.memo(
  ({ children, title }: { children: React.ReactNode; title: string }) => {
    return (
      <Sheet
        variant="outlined"
        color="neutral"
        sx={{ p: 1, borderRadius: "8px" }}
      >
        <Box>
          <Stack direction={"column"} spacing={0.5}>
            <FormLabelAT sx={colorTealCss}>{title}</FormLabelAT>
            <Divider></Divider>
          </Stack>
          {children}
        </Box>
      </Sheet>
    );
  }
);

type IBillingFilterValidationFlag =
  | "DDL_BILL_CATERORY_GROUP_ID"
  | "DDL_BILL_CATERORY_ID"
  | "DDL_TEST_CATEGORY_ID"
  | "ATC_REFERRAL_TO_LOCATION_ID"
  | "TXT_FILTER"
  | "LIB_TABLE";

interface IProps {
  tab_multiple_entry?: IBmsMultipleEntryTabDetails | undefined;
}

const Bms_bill_multi_item_entry_sgm = ({
  tab_multiple_entry,
  ref,
}: IProps & {
  ref?: React.RefObject<unknown>;
}) => {
  const [searchText, setSearchText] = React.useState("");
  const [getItems, setGetItems] = React.useState<IBillingItemWithUom[]>([]);
  const columns = React.useMemo(() => tab_multiple_entry?.columns, [
    tab_multiple_entry,
  ]);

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

  const {
    fields: Select,
    update: updateProgress,
    remove,
    append,
  } = useFieldArray({
    control,
    name: "select_data",
  });

  const billCatGroupIdWatch = watch("ddl_bill_caterory_group_id");
  const billCategoryIdWatch = watch("ddl_bill_caterory_id");
  const testCategoryIdWatch = watch("ddl_test_category_id");
  const referralToWithLocIdWatch = watch("atc_referral_to_location_id");
  const filterTextdWatch = watch("txt_filter");

  const { data: billCategoryGroupList } = useQuery({
    queryKey: ["billCatGroupList", "bms_billing_item_sgm"],
    queryFn: async () => {
      return await GetDepartmentGroupsEP(
        0,
        true,
        5,
        1,
        "BILLING",
        "CAT120,CAT130"
      );
    },
  });

  const isPathoRadio = React.useMemo(() => {
    const res: IDepartmentGroup = billCategoryGroupList?.data?.find(
      (x: IDepartmentGroup) => x?.department_group_id === billCatGroupIdWatch
    );
    return (
      res &&
      (res?.department_group_code == "Pathology" ||
        res?.department_group_code == "Radiology")
    );
  }, [billCatGroupIdWatch, billCategoryGroupList]);

  const selectedDeptGroup = React.useMemo(() => {
    const data: IDepartmentGroup = billCategoryGroupList?.data?.find(
      (x: IDepartmentGroup) => x?.department_group_id === billCatGroupIdWatch
    );
    return data;
  }, [billCatGroupIdWatch, billCategoryGroupList]);

  const { data: consultItemList } = useQuery({
    queryKey: ["GetConsultationItemByDepartmentEP"],
    queryFn: async () => {
      return await GetConsultationItemByDepartmentEP(0, true, 5, 1, "");
    },
  });

  const { data: billCategoryList } = useQuery({
    queryKey: [
      "billCategoryList",
      "Bms_bill_multi_item_entry_sgm",
      billCatGroupIdWatch,
    ],
    enabled: billCatGroupIdWatch > 0,
    queryFn: async () => {
      const billCatGroupId = billCatGroupIdWatch
        ? Number(billCatGroupIdWatch)
        : 0;

      const jsonFilter = {
        flag: "BILLING",
        bill_type: "CAT120,CAT130",
      };

      const res = await GetDepartmentsEP(
        billCatGroupId,
        1,
        true,
        5,
        1,
        JSON.stringify(jsonFilter)
      );
      const data = res?.data;

      let filterData = data;

      if (selectedDeptGroup?.department_group_code !== "Consultation") {
        filterData = data?.filter((dept: IDepartment) =>
          useBillingItem.getBillingItems?.some(
            (item) => item.department_id === dept.department_id
          )
        );
      } else {
        filterData = data?.filter((dept: IDepartment) =>
          consultItemList?.data?.some(
            (item: IGetConsultationItemByDepartmentEP) =>
              item?.department_id === dept?.department_id
          )
        );
      }
      return { data: filterData };
    },
  });

  const { data: testCategoriesList } = useQuery({
    queryKey: ["GetTestCategoriesEP", billCategoryIdWatch],
    enabled: Number(billCategoryIdWatch ?? 0) > 0,
    queryFn: async () => {
      return await GetTestCategoriesEP(
        0,
        billCategoryIdWatch,
        "",
        "",
        "",
        true,
        5,
        1
      );
    },
  });

  const { data: referralToLocationList } = useQuery({
    queryKey: ["GetReferralToLocationWiseEP"],
    queryFn: async () => {
      return await GetReferralToLocationWiseEP(0, 0, "", "", true, 5, 1);
    },
  });

  const getReferalItem = async (listData: IBillingItemWithUom[]) => {
    const res = await GetReferralToItemsEP(
      Number(referralToWithLocIdWatch?.referral_to_location_id ?? 0),
      0,
      0,
      0,
      "",
      true,
      5,
      1
    );
    const data = res?.data;
    const selectedItemIds = data?.map((x: IGetReferralToItemsEP) => x.item_id);

    const filteredList = listData?.filter((x) =>
      selectedItemIds?.includes(x.item_id)
    );
    return filteredList;
  };

  const filteredItems = async (itemData: IBillingItemWithUom[]) => {
    let filtered: IBillingItemWithUom[] = itemData;

    if (billCatGroupIdWatch) {
      filtered = filtered.filter(
        (item) => item.department_group_id === billCatGroupIdWatch
      );
      if (!filtered.length) return [];
    }

    if (billCategoryIdWatch) {
      filtered = filtered.filter(
        (item) => item.department_id === billCategoryIdWatch
      );
      if (!filtered.length) return [];
    }

    if (testCategoryIdWatch && testCategoryIdWatch > 0) {
      filtered = filtered.filter(
        (item) => item.department_id === testCategoryIdWatch
      );
      if (!filtered.length) return [];
    }

    if (searchText) {
      const lowered = searchText.trim().toLowerCase();
      filtered = filtered.filter((item) =>
        item.item_name?.toLowerCase().includes(lowered)
      );
    }

    if (referralToWithLocIdWatch?.items_based_on === "ITEM_LIST") {
      filtered = await getReferalItem(filtered);
    } else if (referralToWithLocIdWatch?.items_based_on === "PRODUCT_FAMILY") {
      const productFamilyIds: string | null =
        referralToWithLocIdWatch?.product_family_ids;
      const allowedIds = productFamilyIds
        ? productFamilyIds
            .split(",")
            .map((id) => Number(id.trim()))
            .filter((id) => !isNaN(id))
        : [];

      filtered =
        allowedIds?.length > 0
          ? filtered.filter((item: IBillingItemWithUom) =>
              allowedIds.includes(item?.product_family_id ?? 0)
            )
          : filtered;

      console.log(
        "getReferalItem-filterDatd-",
        productFamilyIds,
        "--",
        filtered
      );
    }

    return filtered as IBillingItemWithUom[];
  };

  const useBillingItem = useBillingItems();

  React.useEffect(() => {
    const fetchItems = async () => {
      const itemData = useBillingItem?.getBillingItems;
      const filteredData = await filteredItems(itemData);
      setGetItems(filteredData);
    };

    fetchItems();
  }, [
    useBillingItem.getBillingItems,
    billCatGroupIdWatch,
    searchText,
    billCategoryIdWatch,
    testCategoryIdWatch,
    referralToWithLocIdWatch,
  ]);

  React.useImperativeHandle(
    ref,
    () => ({
      getData: async () => {
        return await new Promise((resolve, reject) => {
          handleSubmit((data) => {
            if (data?.select_data && data?.select_data?.length > 0) {
              resolve(data?.select_data);
            } else {
              toast.warning("Please select At-Least 1 Item.");
              resolve([]);
            }
          }, reject)();
        });
      },
      clearAll: async () => {
        reset();
      },
    }),
    []
  );

  const debouncedSetSearchText = React.useMemo(
    () => debounce(setSearchText, 300),
    []
  );

  React.useEffect(() => {
    debouncedSetSearchText(filterTextdWatch ?? "");
  }, [filterTextdWatch]);

  const getDepartmentList: IDepartment[] = React.useMemo(() => {
    if (Number(billCategoryIdWatch) > 0) {
      return billCategoryList?.data?.filter(
        (x: IDepartment) => x?.department_id === billCategoryIdWatch
      );
    } else {
      return billCategoryList?.data;
    }
  }, [billCategoryIdWatch, billCategoryList]);

  const fieldValidations = React.useCallback(
    (flag: IBillingFilterValidationFlag) => {
      const defaultReturn = undefined;

      switch (flag) {
        case "DDL_BILL_CATERORY_GROUP_ID": {
          return columns?.ddl_bill_caterory_group_id?.column_visibility &&
            columns?.ddl_bill_caterory_group_id?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_bill_caterory_group_id
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_bill_caterory_group_id?.column_display_name_1,
                  columns?.ddl_bill_caterory_group_id?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "DDL_BILL_CATERORY_ID": {
          return columns?.ddl_bill_caterory_id?.column_visibility &&
            columns?.ddl_bill_caterory_id?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_bill_caterory_id
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_bill_caterory_id?.column_display_name_1,
                  columns?.ddl_bill_caterory_id?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "DDL_TEST_CATEGORY_ID": {
          return columns?.ddl_test_category_id?.column_visibility &&
            columns?.ddl_test_category_id?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_test_category_id
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_test_category_id?.column_display_name_1,
                  columns?.ddl_test_category_id?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "ATC_REFERRAL_TO_LOCATION_ID": {
          return columns?.atc_referral_to_location_id?.column_visibility &&
            columns?.atc_referral_to_location_id?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.atc_referral_to_location_id
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.atc_referral_to_location_id?.column_display_name_1,
                  columns?.atc_referral_to_location_id?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "TXT_FILTER": {
          return columns?.txt_filter?.column_visibility &&
            columns?.txt_filter?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_filter
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_filter?.column_display_name_1,
                  columns?.txt_filter?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "LIB_TABLE": {
          return columns?.lib_table?.column_visibility &&
            columns?.lib_table?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.lib_table
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.lib_table?.column_display_name_1,
                  columns?.lib_table?.column_not_null
                ),
              }
            : defaultReturn;
        }
        default:
          return defaultReturn;
      }
    },
    [columns]
  );

  return (
    <FormProvider {...formMethods}>
      <Grid
        container
        sx={{
          columnGap: 2,
        }}
      >
        <Grid
          container
          xs={12}
          lg={9}
          alignItems="flex-start"
          sx={{
            ...containerSpacing2CSS,
            display: "ruby",
          }}
        >
          {columns?.ddl_bill_caterory_group_id?.column_visibility && (
            <Grid xs={12} sm={4} md={2.5}>
              <SelectRF
                name="ddl_bill_caterory_group_id"
                label={
                  columns?.ddl_bill_caterory_group_id?.column_display_name_1
                }
                title={
                  columns?.ddl_bill_caterory_group_id?.column_tool_tip ?? ""
                }
                rules={fieldValidations("DDL_BILL_CATERORY_GROUP_ID")}
                isRequired={
                  columns?.ddl_bill_caterory_group_id?.column_not_null
                }
              >
                <Option value={0}>-Select-</Option>
                {billCategoryGroupList?.data &&
                  billCategoryGroupList?.data?.map((data: IDepartmentGroup) => (
                    <Option
                      key={data.department_group_id}
                      value={data.department_group_id}
                    >
                      {data.department_group_name}
                    </Option>
                  ))}
              </SelectRF>
            </Grid>
          )}

          {columns?.ddl_bill_caterory_id?.column_visibility && (
            <Grid xs={12} sm={4} md={2.5}>
              <SelectRF
                name="ddl_bill_caterory_id"
                label={columns?.ddl_bill_caterory_id?.column_display_name_1}
                title={columns?.ddl_bill_caterory_id?.column_tool_tip ?? ""}
                rules={fieldValidations("DDL_BILL_CATERORY_ID")}
                isRequired={columns?.ddl_bill_caterory_id?.column_not_null}
              >
                <Option value={0}>-Select-</Option>
                {billCategoryList?.data &&
                  billCategoryList?.data?.map((dep: IDepartment) => (
                    <Option key={dep.department_id} value={dep.department_id}>
                      {dep.department_name}
                    </Option>
                  ))}
              </SelectRF>
            </Grid>
          )}

          {isPathoRadio === true && (
            <React.Fragment>
              {columns?.ddl_test_category_id?.column_visibility && (
                <Grid xs={12} sm={4} md={2}>
                  <SelectRF
                    name="ddl_test_category_id"
                    label={columns?.ddl_test_category_id?.column_display_name_1}
                    title={columns?.ddl_test_category_id?.column_tool_tip ?? ""}
                    rules={fieldValidations("DDL_TEST_CATEGORY_ID")}
                    isRequired={columns?.ddl_test_category_id?.column_not_null}
                  >
                    <Option value={0}>-Select-</Option>
                    {testCategoriesList?.data &&
                      testCategoriesList?.data?.map((data: ITestCategories) => (
                        <Option
                          key={data.test_category_id}
                          value={data.test_category_id}
                        >
                          {data.test_category_name}
                        </Option>
                      ))}
                  </SelectRF>
                </Grid>
              )}

              {columns?.atc_referral_to_location_id?.column_visibility && (
                <Grid xs={12} sm={4} md={6} lg={4.9}>
                  <AutoCompleteRF<IReferralToLocationWise>
                    name="atc_referral_to_location_id"
                    label={columns?.atc_referral_to_location_id?.column_display_name_1}
                    rules={fieldValidations("ATC_REFERRAL_TO_LOCATION_ID")}
                    isRequired={columns?.atc_referral_to_location_id?.column_not_null}
                    placeholder={"-All-"}
                    optionList={referralToLocationList?.data ?? []}
                    getOptionLabel={(option: IReferralToLocationWise) =>
                      `${option.lab_name}`
                    }
                    isOptionEqualToValue={(
                      option: IReferralToLocationWise,
                      value: IReferralToLocationWise
                    ) => option.lab_name === value.lab_name}
                    renderOption={(
                      props: Omit<React.HTMLAttributes<HTMLLIElement>, "color">,
                      option: IReferralToLocationWise
                    ) => (
                      <AutocompleteOption
                        {...props}
                        key={`${option.lab_name}_${option?.referral_to_id}_${option?.referral_to_location_id}`}
                      >
                        {option.lab_name}
                      </AutocompleteOption>
                    )}
                    defaultValue={null}
                  ></AutoCompleteRF>
                </Grid>
              )}
            </React.Fragment>
          )}

          {columns?.txt_filter?.column_visibility && (
            <React.Fragment>
              <Grid xs={12} sm={4} md={6} lg={isPathoRadio === true ? 12 : 6.9}>
                <InputRF
                  name="txt_filter"
                  label={columns?.txt_filter?.column_display_name_1}
                  title={columns?.txt_filter?.column_tool_tip ?? ""}
                  rules={fieldValidations("TXT_FILTER")}
                  isRequired={columns?.txt_filter?.column_not_null}
                ></InputRF>
              </Grid>
              <Grid xs={12} mt={0.5}>
                <Divider inset="context"></Divider>
              </Grid>
            </React.Fragment>
          )}

          {columns?.lib_table?.column_visibility && (
            <React.Fragment>
              {Number(billCatGroupIdWatch ?? 0) > 0 ? (
                <Grid xs={12} mt={0.5}>
                  <React.Fragment>
                    {selectedDeptGroup?.department_group_code ===
                    "Consultation" ? (
                      <Box sx={{ maxHeight: "400px", overflowY: "scroll" }}>
                        {getDepartmentList?.map((dept, index) => {
                          const filteredItems = consultItemList?.data?.filter(
                            (item: IGetConsultationItemByDepartmentEP) =>
                              item.department_id == dept.department_id
                          );

                          const groupedByDoctor = _.groupBy(
                            filteredItems,
                            "doctor_id"
                          );

                          return (
                            <Box
                              key={dept.department_id}
                              mt={index !== 0 ? 1 : 0}
                            >
                              <CustomSheet title={dept.department_name ?? ""}>
                                <Box
                                  display="flex"
                                  flexWrap="wrap"
                                  gap={1.5}
                                  mt={1}
                                >
                                  {Object.entries(groupedByDoctor).map(
                                    ([doctor_id, itemList]) => {
                                      const epmObj: IGetConsultationItemByDepartmentEP = itemList?.find(
                                        (x) =>
                                          x?.doctor_id === Number(doctor_id) &&
                                          x?.department_id ===
                                            Number(dept.department_id)
                                      );

                                      const selectedItemId = itemList?.find(
                                        (item) =>
                                          Select?.some(
                                            (i: IBillingItemWithUom) =>
                                              i.item_id === item.item_id &&
                                              i.doctor_id === item.doctor_id &&
                                              i.department_id ===
                                                item.department_id
                                          )
                                      );

                                      console.log(
                                        "itemList-Select-",
                                        itemList,
                                        Select
                                      );

                                      return (
                                        <Box
                                          key={`dept_${dept.department_id}_doc_${doctor_id}`}
                                          flex="1 1 calc(25% - 12px)"
                                          maxWidth="calc(25% - 12px)"
                                          minWidth={200}
                                          border="1px solid #ccc"
                                          borderRadius="md"
                                          bgcolor="#fefefe"
                                          display="flex"
                                          flexDirection="column"
                                          sx={{
                                            padding: "0px 4px",
                                          }}
                                        >
                                          <Typography
                                            level="title-sm"
                                            fontSize="sm"
                                            mt={0.5}
                                            fontStyle={"11px"}
                                          >
                                            {epmObj?.employee_name ?? ""}
                                          </Typography>

                                          {itemList.length === 1 ? (
                                            <Box
                                              sx={{
                                                marginBottom: "8px",
                                              }}
                                            >
                                              <Chiped
                                                item={itemList[0]}
                                                append={append}
                                                remove={remove}
                                                list={Select}
                                              />
                                            </Box>
                                          ) : (
                                            itemList.map((item) => {
                                              const isSelected = Select?.some(
                                                (i: IBillingItemWithUom) =>
                                                  i.item_id === item.item_id &&
                                                  i.doctor_id ===
                                                    item.doctor_id &&
                                                  i.department_id ===
                                                    item.department_id
                                              );

                                              return (
                                                <Box
                                                  key={`dept_${dept.department_id}_doc_${doctor_id}_item_${itemList[0].item_id}`}
                                                  display="flex"
                                                  alignItems="center"
                                                  gap={1}
                                                  onClick={() => {
                                                    const indicesToRemove =
                                                      Select?.map((x, idx) =>
                                                        x.doctor_id ===
                                                          item.doctor_id &&
                                                        x.department_id ===
                                                          item.department_id
                                                          ? idx
                                                          : -1
                                                      ).filter(
                                                        (idx) => idx !== -1
                                                      ) ?? [];

                                                    indicesToRemove
                                                      .reverse()
                                                      .forEach((idx) =>
                                                        remove(idx)
                                                      );

                                                    // 🔹 Step 2: Add the newly selected item
                                                    append({
                                                      ...item,
                                                      is_checked: true,
                                                      chk_name: false,
                                                      txt_quantity: 1,
                                                    });
                                                  }}
                                                  sx={{
                                                    cursor: "pointer",
                                                    borderRadius: "sm",
                                                    px: 1,
                                                    py: 0.5,
                                                    bgcolor: isSelected
                                                      ? "#e3f2fd"
                                                      : "transparent",
                                                    transition: "all 0.2s ease",
                                                    "&:hover": {
                                                      bgcolor: "#f5f5f5",
                                                    },
                                                  }}
                                                >
                                                  <Radio
                                                    checked={isSelected}
                                                    value={item.item_id}
                                                    size="sm"
                                                    sx={{
                                                      pointerEvents: "none",
                                                    }}
                                                  />
                                                  <Typography level="body-sm">
                                                    {item.item_name}
                                                  </Typography>
                                                </Box>
                                              );
                                            })
                                          )}
                                        </Box>
                                      );
                                    }
                                  )}
                                </Box>
                              </CustomSheet>
                            </Box>
                          );
                        })}
                      </Box>
                    ) : (
                      <VirtuosoGrid<IBillingItemWithUom>
                        data={getItems ?? []}
                        components={gridComponents as GridComponents}
                        style={{
                          height: "calc(100vh - 260px )",
                        }}
                        overscan={50}
                        itemContent={(
                          index: number,
                          item: IBillingItemWithUom
                        ) => {
                          return (
                            <Chiped
                              append={append}
                              item={item}
                              remove={remove}
                              list={Select}
                            />
                          );
                        }}
                      ></VirtuosoGrid>
                    )}
                  </React.Fragment>
                </Grid>
              ) : (
                <Grid
                  xs={12}
                  sx={{
                    height: "100%",
                    display: "flex",
                    justifyContent: "center",
                  }}
                  mt={2}
                >
                  <Typography color="danger">
                    Please Select Department Group
                  </Typography>
                </Grid>
              )}
            </React.Fragment>
          )}
        </Grid>

        <Grid
          container
          xs={12}
          lg={2.8}
          sx={{
            border: {
              md: "1px solid var(--joy-palette-divider)",
              xs: "transparent",
            },
            borderRadius: "5px",
            padding: "5px",
          }}
        >
          <Grid xs={12}>
            <Stack
              direction={"row"}
              columnGap={0.5}
              alignItems={"center"}
              sx={{
                flexDirection: "row",
                justifyContent: "space-between",
                columnGap: 1,
              }}
            >
              <FormLabelAT
                sx={{
                  justifyContent: "center",
                  bgcolor: "var(--Main-Header-Background)",
                  borderRadius: "8px",
                  color: "white",
                  "--FormLabel-fontSize": "0.85rem",
                  flexGrow: 1,
                }}
              >
                {"Selected Item"}({Select?.length})
              </FormLabelAT>

              <IconButton
                variant="soft"
                color="danger"
                onClick={() => remove()}
              >
                <ClearAllIcon />
              </IconButton>
              {/* )} */}
            </Stack>
          </Grid>

          <Grid xs={12} mt={"5px"}>
            <Sheet
              variant="soft"
              sx={{
                height: "calc(100vh - 195px )",
                overflow: "auto",
                borderRadius: "sm",
              }}
            >
              <Virtuoso
                className="scrollbox"
                data={Select ?? []}
                components={MUIComponents}
                style={{ flexGrow: 1 }}
                itemContent={(index) => {
                  const item = Select[index];
                  console.log("Item", item);

                  return (
                    <ListItemContent>
                      <Stack
                        direction={"row"}
                        justifyContent={"space-between"}
                        alignItems={"center"}
                        width={"100%"}
                      >
                        <Stack
                          direction={"column"}
                          justifyContent={"space-between"}
                        >
                          <Typography
                            level="title-sm"
                            sx={{ alignItems: "center" }}
                          >
                            {item?.item_name}
                          </Typography>
                          <Stack direction={"row"} columnGap={1}>
                            {item?.item_code && (
                              <Typography level="body-sm">
                                {item?.item_code}
                              </Typography>
                            )}
                            {item?.department_code && (
                              <Chip
                                size="sm"
                                variant="outlined"
                                sx={{
                                  background: "var(--Main-Header-Background)",
                                  "--Chip-radius": "5px",
                                  minHeight: "unset",
                                  height: "15px",
                                  color: "white",
                                  fontSize: "9px",
                                }}
                                title={item?.department_code}
                              >
                                {item?.department_code}
                              </Chip>
                            )}
                          </Stack>
                        </Stack>
                        <IconButton
                          sx={{ borderRadius: "50%" }}
                          variant="soft"
                          color="danger"
                          onClick={() => {
                            remove(index);
                          }}
                        >
                          <HighlightOffIcon />
                        </IconButton>
                      </Stack>
                    </ListItemContent>
                  );
                }}
              />
            </Sheet>
          </Grid>
        </Grid>
      </Grid>
    </FormProvider>
  );
};

export default React.memo(Bms_bill_multi_item_entry_sgm);
Bms_bill_multi_item_entry_sgm.displayName = "Bms_bill_multi_item_entry_sgm";
gridListComponent.displayName = "gridListComponent";
Chiped.displayName = "Chiped";
CustomSheet.displayName = "CustomSheet";
