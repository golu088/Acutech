import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import SwitchRF from "@acutech_lib/SwitchRF";
import { GetTestCategoriesEP } from "@acutech_WEP_GLOBAL/DMS/dms_test_categoriesWEB/dms_test_categoriesWEB";
import { ITestCategories } from "@acutech_WEP_GLOBAL/DMS/dms_test_categoriesWEB/Idms_test_categoriesWEB";
import { IDepartmentGroup } from "@acutech_WEP_GLOBAL/SYM/sym_department_groupsWEB/Isym_department_groupsWEB";
import { GetDepartmentGroupsEP } from "@acutech_WEP_GLOBAL/SYM/sym_department_groupsWEB/sym_department_groupsWEB";
import { IDepartment } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/Isym_departmentsWEB";
import { GetDepartmentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/sym_departmentsWEB";
import { IReferralToLocationWise } from "@acutech_WEP_GLOBAL/SYM/sym_referral_toWEB/Isym_referral_toWEB";
import {
  GetReferralToLocationWiseEP,
  GetReferralToPriceListEP,
} from "@acutech_WEP_GLOBAL/SYM/sym_referral_toWEB/sym_referral_toWEB";
import {
  AutocompleteOption,
  Box,
  Chip,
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
  Typography,
} from "@mui/joy";
import { useQuery } from "@tanstack/react-query";
import React from "react";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import {
  Components,
  GridComponents,
  Virtuoso,
  VirtuosoGrid,
} from "react-virtuoso";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import { IBillingItemWithUom } from "@acutech_modules/BMS/bms_billing/Ibms_billing";
import { useReqItems } from "../dexie_req_hooks/useReqItems";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import { IPatientReqDetailsColumnDetails, IRequisitionItemWithUom } from "../Ihcs_requisition_internal_section";
import { Imultilist } from "./hcs_req_multi_item_entry_popup_sgm";

interface IGridComponent {
  style?: React.CSSProperties;
  children: React.ReactNode;
}

const gridListComponent = React.forwardRef(
  ({ style, children, ...props }: IGridComponent, ref) => (
    <Box
      about="box"
      ref={ref}
      {...props}
      style={
        {
          display: "flex",
          flexWrap: "wrap",
          "--Grid-columns": "12",
          "--Grid-columnSpacing": "15px",
          "--Grid-rowSpacing": "15px",
          // "flex-direction": "row",
          // "min-width": "0",
          // "box-sizing": "border-box",
          ...style,
        } as React.CSSProperties
      }
    >
      {children}
    </Box>
  )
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

interface IDefaultValue {
  ddl_bill_caterory_group_id: number;
  ddl_bill_caterory_id: number;
  ddl_referral_to_price_list_id: number;
  atc_referral_to_location_id: number | null;
  ddl_test_category_id: number;
  swt_selection_mode: string;
  select_data: IBillingItemWithUom[];
}

const defaultValue: IDefaultValue = {
  ddl_bill_caterory_group_id: 0,
  ddl_bill_caterory_id: 0,
  ddl_referral_to_price_list_id: 0,
  atc_referral_to_location_id: null,
  ddl_test_category_id: 0,
  swt_selection_mode: "",
  select_data: [],
};

interface IProps {
  columns?: IPatientReqDetailsColumnDetails;
  selectedData?: Imultilist;
}

type MUIComponentsListProps = {
  style?: React.CSSProperties;
  children: React.ReactNode;
};
const MUIComponentsList = React.forwardRef<
  HTMLDivElement,
  MUIComponentsListProps
>(({ style, children }, listRef) => {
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
});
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
          ddl_product_category_id: 4,
          ddl_department_id: 4,
          ddl_doctor_id: 237,
          atc_item_name: {
            item_id: 1,
            item_name: "Consultaion-500",
            primary_umo_id: 1,
            item_code: "Cons-100",
          },
          ddl_request_to_id: "Internal",
          txt_quantity: 1,
          txt_notes: "111111111",
        };
        setChecked(true);
        append(newItem);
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
    );
  }
);

const Hcs_req_multi_item_entry_sgm = React.forwardRef(
  ({ columns, selectedData }: IProps, ref) => {
    console.log("selectedData", selectedData);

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

    const billCatGroupIdWatch = watch("ddl_bill_caterory_group_id");
    const billCategoryIdWatch = watch("ddl_bill_caterory_id");
    const referralToWithLocIdWatch = watch("atc_referral_to_location_id");

    const { data: billCategoryList } = useQuery({
      queryKey: [
        "billCategoryList",
        "Hcs_req_multi_item_entry_sgm",
        billCatGroupIdWatch,
      ],
      enabled: billCatGroupIdWatch > 0,
      queryFn: async () => {
        const billCatGroupId = billCatGroupIdWatch
          ? Number(billCatGroupIdWatch)
          : 0;

        const jsonFilter = {
          flag: "BILLING",
          bill_type: "AT120,CAT130",
        };

        return await GetDepartmentsEP(
          billCatGroupId,
          1,
          true,
          5,
          1,
          JSON.stringify(jsonFilter)
        );
      },
    });

    const { data: testCategoriesList } = useQuery({
      queryKey: ["GetTestCategoriesEP", billCategoryIdWatch],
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

    const { data: referralToPriceList } = useQuery({
      queryKey: ["GetTestCategoriesEP", referralToWithLocIdWatch],
      queryFn: async () => {
        return await GetReferralToPriceListEP(
          referralToWithLocIdWatch ?? 0,
          0,
          "",
          "",
          true,
          5,
          1
        );
      },
    });

    const useReqItem = useReqItems();

    const getItems: IBillingItemWithUom[] = React.useMemo(() => {
      const itemData = useReqItem?.getReqItems;
      return itemData;
    }, [useReqItem.countReqItems]);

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
    const {
      fields: Select,
      update: updateProgress,
      remove,
      append,
    } = useFieldArray({
      control,
      name: "select_data",
    });
    console.log("selectedData", selectedData, Select);
    const data = selectedData?.select_data;
    React.useEffect(() => {
      if (data && data?.length > 0) {
        setValue("select_data", data as IBillingItemWithUom[]);
      }
    }, [data]);
    React.useImperativeHandle(
      ref,
      () => ({
        getData: async () => {
          let params: {
            select_data: IBillingItemWithUom[];
          } = {
            select_data: [],
          };
          await handleSubmit((param: IDefaultValue) => {
            const vDiease = param.select_data;
            params = { select_data: vDiease };
          })();

          return params;
        },
        clearAll: async () => {
          reset();
        },
      }),
      []
    );
    return (
      <FormProvider {...formMethods}>
        <Grid container sx={{ columnGap: 2 }}>
          <Grid container sx={containerSpacing2CSS} xs={12} lg={9}>
            {columns?.ddl_bill_caterory_group_id?.column_visibility && (
              <Grid xs={12} sm={4} md={3.25}>
                <SelectRF
                  name="ddl_bill_caterory_group_id"
                  label={
                    columns?.ddl_bill_caterory_group_id?.column_display_name_1
                  }
                >
                  <Option value={0}>-Select-</Option>
                  {billCategoryGroupList?.data &&
                    billCategoryGroupList?.data?.map(
                      (data: IDepartmentGroup) => (
                        <Option
                          key={data.department_group_id}
                          value={data.department_group_id}
                        >
                          {data.department_group_name}
                        </Option>
                      )
                    )}
                </SelectRF>
              </Grid>
            )}
            {columns?.ddl_bill_caterory_id?.column_visibility && (
              <Grid xs={12} sm={4} md={3.25}>
                <SelectRF
                  name="ddl_bill_caterory_id"
                  label={columns?.ddl_bill_caterory_id?.column_display_name_1}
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
            {columns?.ddl_test_category_id?.column_visibility && (
              <Grid xs={12} sm={4} md={2.7}>
                <SelectRF
                  name="ddl_test_category_id"
                  label={columns?.ddl_test_category_id?.column_display_name_1}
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
            {columns?.swt_selection_mode?.column_visibility && (
              <Grid xs={12} sm={4} md={2.8}>
                <Stack>
                  <FormLabelAT>
                    {columns?.swt_selection_mode?.column_display_name_1}
                  </FormLabelAT>
                  <SwitchRF
                    name="swt_selection_mode"
                    startDecorator={"Single"}
                    endDecorator={"Multiple"}
                    sx={{
                      alignSelf: "baseline",
                    }}
                  ></SwitchRF>
                </Stack>
              </Grid>
            )}
            {columns?.atc_referral_to_location_id?.column_visibility && (
              <Grid xs={12} sm={4} md={6}>
                {/* <AutoCompleteRF<IReferralToLocationWise>
                  name="atc_referral_to_location_id"
                  label={
                    columns?.atc_referral_to_location_id?.column_display_name_1
                  }
                  optionList={referralToLocationList?.data ?? []}
                  multiple
                  getOptionLabel={(option: IReferralToLocationWise) =>
                    `${option.lab_name ?? ''}`
                  }
                  isOptionEqualToValue={(
                    option: IReferralToLocationWise,
                    value: IReferralToLocationWise
                  ) => option.lab_name ?? "" === value.lab_name ?? ''}
                  renderOption={(
                    props: Omit<React.HTMLAttributes<HTMLLIElement>, "color">,
                    option: IReferralToLocationWise
                  ) => (
                    <AutocompleteOption {...props} key={option.lab_name}>
                      {option.lab_name ?? ''}
                    </AutocompleteOption>
                  )}
                  defaultValue={null}
                ></AutoCompleteRF> */}
                <AutoCompleteRF<IReferralToLocationWise>
                  name="atc_referral_to_location_id"
                  label={"Diagnostic"}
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
            {columns?.txt_filter?.column_visibility && (
              <Grid xs={12} sm={4} md={6}>
                <InputRF
                  name="txt_filter"
                  label={columns?.txt_filter?.column_display_name_1}
                ></InputRF>
              </Grid>
            )}
            {/* <Grid xs={12}>
                    <ListDivider inset='gutter'></ListDivider>
                </Grid> */}

            <Grid xs={12} mt={1}>
              <VirtuosoGrid<IBillingItemWithUom>
                data={getItems ?? []}
                components={gridComponents as GridComponents}
                style={{
                  height: "calc(100vh - 260px )",
                }}
                overscan={50}
                itemContent={(index: number, item: IBillingItemWithUom) => {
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
            </Grid>
          </Grid>

          <Grid
            container
            xs={12}
            lg={2.8}
            sx={{
              //    paddingLeft: '5px',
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
                {columns?.lbl_selected_item?.column_visibility && (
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
                    {columns?.lbl_selected_item?.column_display_name_1}(
                    {Select?.length})
                  </FormLabelAT>
                )}
                {columns?.btn_clear_all?.column_visibility && (
                  <IconButton
                    variant="soft"
                    color="danger"
                    onClick={() => remove()}
                  >
                    <ClearAllIcon />
                  </IconButton>
                )}
              </Stack>
            </Grid>
            <Grid xs={12} mt={"5px"}>
              <Sheet
                variant="soft"
                sx={{
                  height: "calc(100vh - 180px )",
                  overflow: "auto",
                  borderRadius: "sm",
                }}
              >
                {/* <List>
                                <List>
                                    {selectedList?.map((item: IBillingItemWithUom, index) => (
                                        <ListItem key={index}>
                                            <ListItemButton>{item.item_name}</ListItemButton>
                                        </ListItem>
                                    ))}
                                </List>
                                
                            </List> */}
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
                                    "--Chip-minHeight": "-200px",
                                  }}
                                >
                                  <Typography
                                    level="body-sm"
                                    noWrap
                                    textColor={"common.white"}
                                    fontSize={"10px"}
                                    lineHeight={1}
                                    justifySelf={"center"}
                                  >
                                    {item?.department_code}
                                  </Typography>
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
  }
);

export default React.memo(Hcs_req_multi_item_entry_sgm);
Hcs_req_multi_item_entry_sgm.displayName = "Hcs_req_multi_item_entry_sgm";
gridListComponent.displayName = "gridListComponent";
Chiped.displayName = "Chiped";
