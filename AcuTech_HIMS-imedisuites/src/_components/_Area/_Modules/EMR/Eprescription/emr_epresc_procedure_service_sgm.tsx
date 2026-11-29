import * as React from "react";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import {
  AutocompleteOption,
  CircularProgress,
  Grid,
  IconButton,
  Option,
  Stack,
  Tooltip,
} from "@mui/joy";
import SelectRF from "@acutech_lib/SelectRF";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import { GetDepartmentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/sym_departmentsWEB";
import { useQuery } from "@tanstack/react-query";
import { IDepartment } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/Isym_departmentsWEB";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import { IBillingItemWithUom } from "@acutech_modules/BMS/bms_billing/Ibms_billing";
import { GetAllBillingItemsWithUomEP } from "@acutech_WEP_GLOBAL/IMS/ims_itemsWEB/ims_itemsWEB";
import { useEpreBillingItems } from "../dexie_hooks/useEpreBillingItems";
import Fuse from "fuse.js";
import InputRF from "@acutech_lib/InputRF";
import { SxProps } from "@mui/joy/styles/types";
import { toast } from "react-toastify";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import { v4 as uuidv4 } from "uuid";
import {
  vsCheckAutoComplete,
  vsCheckSelect,
} from "@acutech_utils/validationSchema";
import Emr_procedure_service_item_list_sgm from "./emr_procedure_service_item_list_sgm";
import { IIProcedureServiceRes, IProcedureServiceData } from "./IEprescription";
import { IEEprescriptionTabDetails } from "./IEPrescriptionFormRule";
import { GetPriceListDetailsEP } from "@acutech_WEP_GLOBAL/BMS/bms_price_listsWEB/bms_price_listsWEB";
import { IGetPriceListDetailsEP } from "@acutech_WEP_GLOBAL/BMS/bms_price_listsWEB/Ibms_price_listsWEB";
import { format, parse } from "date-fns";
import { log } from "node:console";

interface IDefaultValue {
  ddl_department_id: number;
  atc_billing_items: IBillingItemWithUom | null;
  txt_remarks: string;
  txt_price_amount: number | string;
}
const defaultValue: IDefaultValue = {
  ddl_department_id: 0,
  atc_billing_items: null,
  txt_remarks: "",
  txt_price_amount: "",
};

const keys = ["item_name"];

const fuseOptions = {
  keys: keys,
};

const buttonSx: SxProps = {
  minHeight: "24.8px",
  height: "24.8px",
  alignSelf: "flex-end",
};

export interface IItemList {
  patient_service_prescribed_id: number;
  ref_id: string;
  department: {
    department_id: number;
    department_name: string;
  };
  item: {
    item_id: number;
    item_name: string;
  };
  price_amount: number | string;
  remarks: string;
  selectedIndex?: number;
}

interface IProps {
  disabled: boolean;
  defaultData: IItemList[];
  tab_details?: IEEprescriptionTabDetails;
  booking_id?: number;
  booking_date: string;
  department_id?: number;
}

const Emr_epresc_procedure_service_sgm = ({
  ref,
  disabled,
  defaultData,
  tab_details,
  booking_id,
  booking_date,
  department_id,
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const itemRef = React.useRef<HTMLInputElement>(null);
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

    formState: { isValid: fromIsValid },
  } = formMethods;
  const departmentId = watch("ddl_department_id");

  const item = watch("atc_billing_items");

  const itemIdWatch = React.useMemo(() => {
    return item?.item_id ?? 0
  }, [item]);

  const [itemList, setItemList] = React.useState<IItemList[]>();
  const [selectedRow, setSelectedRow] = React.useState<IItemList | null>();
  //const [suggestions, setSuggestions] = React.useState<IBillingItemWithUom[]>();

  const [inputValue, setInputValue] = React.useState<string>("");

  console.log('item-ppp-', item);
  

  const { data: departmentList } = useQuery({
    queryKey: ["emr_epresc_procedure_service_sgm", "GetDepartmentsEP",department_id],
    queryFn: async () => {
      const jsonFilter = {
        flag: "EPRESCRIPTION_REQ",
      };
      return await GetDepartmentsEP(
        0,
        0,
        true,
        5,
        1,
        JSON.stringify(jsonFilter),
        "",
        department_id
      );
    },
  });

  React.useEffect(() => {
    if (departmentList?.data?.length === 1) {
      const depObj = departmentList?.data[0];
      if (depObj?.department_id) {
        setValue("ddl_department_id", depObj?.department_id);
      }
    }
  }, [departmentList?.data]);

  const getDeptGroups = React.useMemo(() => {
    if (!departmentList?.data?.length) return "";

    const uniqueGroupIds = Array.from(
      new Set(
        departmentList.data.map(
          (d: { department_group_id: number }) => d.department_group_id
        )
      )
    );
    return uniqueGroupIds?.join(",") ?? "";
  }, [departmentList?.data]);

  const {
    isLoading: isBillingItemsLoading,
    error: error,
    data: billingItemList,
    isFetching: isBillingItemsFetching,
    isError: isBillingItemsError,
  } = useQuery({
    queryKey: ["Eprescription", "GetAllBillingItemsWithUom", getDeptGroups,departmentId],
    refetchOnWindowFocus: false,
    enabled: getDeptGroups !== "",
    queryFn: async () => {
      const jsonFilter = {
        department_group_ids: getDeptGroups,
      };
      const res = await GetAllBillingItemsWithUomEP(
        departmentId,
        "",
        true,
        5,
        1,
        JSON.stringify(jsonFilter)
      );

      return res?.data?.map((x: IBillingItemWithUom) => ({
        item_id: x?.item_id,
        item_name: x?.item_name,
        department_id: x?.department_id,
      }));
    },
  });

  const { data: priceListDetails } = useQuery<IGetPriceListDetailsEP>({
    queryKey: [
      "emr_epresc_procedure_service_sgm",
      "GetPriceListDetailsEP",
      departmentId,
      itemIdWatch,
      booking_id,
      booking_date,
    ],
    enabled: Number(itemIdWatch ?? 0) > 0,
    queryFn: async () => {
      const parsedDate = parse(booking_date, "dd/MM/yyyy", new Date());
      const res = await GetPriceListDetailsEP(
        itemIdWatch ?? 0,
        0,
        booking_id ?? 0,
        format(parsedDate, "yyyy/MM/dd"),
        0,
        true,
        5,
        1
      );
      return res?.data;
    },
  });  

  // const useBillingItem = useEpreBillingItems();

  // React.useEffect(() => {
  //   if (billingItemList) {
  //     setItemToBillingItemDb();
  //   }
  // }, [billingItemList]);

  // React.useEffect(() => {
  //   setSuggestions(getOptions);
  // }, [departmentId,departmentList?.data]);

  React.useEffect(() => {
    if (defaultData && defaultData?.length) {
      setItemList(defaultData);
    }
  }, [defaultData]);

  React.useEffect(() => {
    if (priceListDetails) {
      setValue("txt_price_amount", priceListDetails?.price_amount);
    }else{
      setValue("txt_price_amount", "0");
    }
  }, [priceListDetails]);

  // const setItemToBillingItemDb = async () => {
  //   const itemCount = await useBillingItem?.countBillingItems();

  //   if (itemCount > 0) {
  //     await useBillingItem?.clearBillingItems();
  //   }
  //   if (billingItemList) {
  //     const res = await useBillingItem?.addBillingItems(
  //       billingItemList as IBillingItemWithUom[]
  //     );
  //   } else {
  //     useBillingItem?.addBillingItems([]);
  //   }
  // };

  // const getOptions: IBillingItemWithUom[] = React.useMemo(() => {
  //   setSuggestions([]);
  //   setValue("atc_billing_items", null);
  //   const itemData = useBillingItem?.getBillingItems;

  //   return itemData && itemData.length > 0
  //     ? itemData?.filter(
  //         (x: IBillingItemWithUom) => x.department_id === departmentId
  //       )
  //     : [];
  // }, [departmentId, billingItemList, selectedRow,]);

  // const myIndex = Fuse.createIndex(keys, getOptions);
  // const fuseInstance = new Fuse(getOptions, fuseOptions, myIndex);

  // const handleInputChange = (
  //   event: React.SyntheticEvent<Element, Event>,
  //   value: string
  // ) => {
  //   setInputValue(value);

  //   if (value === "") {
  //     setSuggestions(getOptions);
  //   } else {
  //     const results = fuseInstance.search(value).slice(0, 12);
  //     setSuggestions(results?.map((result) => result.item));
  //   }
  // };

  const onHandleAdd = async () => {
    await handleSubmit(
      async (param: IDefaultValue) => {
        const depObj: IDepartment = await departmentList?.data?.find(
          (x: IDepartment) => x?.department_id === param?.ddl_department_id
        );
        const itemObj = param?.atc_billing_items;
        const res: IItemList = {
          patient_service_prescribed_id:
            selectedRow?.patient_service_prescribed_id ?? 0,
          ref_id: uuidv4(),
          department: {
            department_id: depObj?.department_id ?? 0,
            department_name: depObj?.department_name ?? "",
          },
          item: {
            item_id: itemObj?.item_id ?? 0,
            item_name: itemObj?.item_name ?? "",
          },
          price_amount: param?.txt_price_amount ?? "",
          remarks: param?.txt_remarks,
          selectedIndex: undefined,
        };

        if (res) {
          const checkDuplicate = itemList?.find(
            (x: IItemList) =>
              x?.item?.item_id === res?.item?.item_id &&
              x?.department?.department_id === res?.department?.department_id
          );

          if (
            Number(selectedRow?.item?.item_id ?? 0) < 1 &&
            checkDuplicate &&
            checkDuplicate?.item?.item_id
          ) {
            toast.error(`This Item Already Exists.`);
          } else {
            if (selectedRow?.item?.item_id && selectedRow?.item?.item_id > 0) {
              const selectedObjIndex: number = itemList?.findIndex(
                (x: IItemList) => x?.ref_id === selectedRow?.ref_id
              ) as number;

              if (itemList && itemList?.length > 0) {
                itemList[selectedObjIndex] = res;
              }
            } else {
              setItemList([...(itemList ?? []), res]);
            }
          }

          itemRef.current && itemRef.current?.focus();
          reset({ ...defaultValue, ddl_department_id: departmentId });
          setSelectedRow(null);
        }
      },
      (param: FieldErrors<IDefaultValue>) => {
        const fieldError = (Object.keys(param)[0] as unknown) as IDefaultValue;
        const eProperty = (fieldError as unknown) as keyof FieldErrors<
          IDefaultValue
        >;
        toast.error(param[eProperty]?.message);
      }
    )();
  };

  const onHandleClearAll = React.useCallback(() => {
    reset({ ...defaultValue });
    setSelectedRow(null);
  }, []);

  const removeItemByIndex = (removeIndex: number) => {
    if (itemList) {
      let newArray = itemList
        ?.slice(0, removeIndex)
        .concat(itemList.slice(removeIndex + 1));
      if (newArray) {
        newArray?.map((x, index) => {
          newArray[index] = { ...x };
        });
        setItemList(() => [...newArray]);
      }
    }
  };

  const onHandleRowSelected = (item: IItemList) => {
    setSelectedRow(item);
    reset({
      ...defaultValue,
      ddl_department_id: item?.department?.department_id,
      atc_billing_items: item?.item as IBillingItemWithUom,
      txt_remarks: item?.remarks ?? "",
      txt_price_amount: item?.price_amount ?? "",
    });

    setTimeout(() => {
      setValue("atc_billing_items", item?.item as IBillingItemWithUom);
    }, 150);
  };

  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      const res = await getMedicineList();

      return res;
    },
    reset: async () => {
      onHandleClearAll();
    },
  }));

  const getMedicineList = () => {
    let param: IIProcedureServiceRes = {
      is_validated: true,
      data: [],
    };

    if (itemList && itemList?.length > 0) {
      const resData: IProcedureServiceData[] = itemList?.map((x: IItemList) => {
        const res: IProcedureServiceData = {
          patient_service_prescribed_id: x?.patient_service_prescribed_id ?? 0,
          department_id: x?.department?.department_id ?? 0,
          item_id: x?.item?.item_id ?? 0,
          remarks: x?.remarks ?? "",
          price_amount: (x?.price_amount as number) ?? 0,
        };
        return res;
      }) as IProcedureServiceData[];

      if (resData && resData?.length > 0) {
        const dupicateMedicine: IProcedureServiceData[] = findDuplicateMedicineNames(
          resData
        );

        if (
          dupicateMedicine &&
          dupicateMedicine?.length > 0 &&
          dupicateMedicine[0]
        ) {
          const dupicateItem = itemList?.find(
            (x) => x?.item?.item_id === dupicateMedicine[0]?.item_id
          );
          toast.error(
            `This Item [ ${dupicateItem?.item?.item_name} ] Already Exists`
          );
          param = {
            is_validated: false,
            data: undefined,
          };
        } else {
          param = {
            is_validated: true,
            data: resData,
          };
        }
      }
    }

    return param;
  };

  const findDuplicateMedicineNames = (items: IProcedureServiceData[]) => {
    const seen = new Set();
    const duplicates: IProcedureServiceData[] = [];

    items &&
      items?.forEach((i) => {
        const key = `${i?.department_id}-${i?.item_id}`;
        if (seen.has(key)) {
          duplicates.push(i);
        } else {
          seen.add(key);
        }
      });
    return duplicates;
  };

  return (
    <LayoutSet2 title={tab_details?.tab_display_name_1} expanded={true}>
      <FormProvider {...formMethods}>
        <Grid container spacing={2}>
          {disabled !== true && (
            <Grid container xs={12}>
              <Grid xs={12} sm={6} md={2}>
                <SelectRF
                  name="ddl_department_id"
                  label={"Department"}
                  isRequired
                  rules={{ ...vsCheckSelect("Department", true) }}
                  disabled={true}
                >
                  <Option value={0}>{"--Select--"}</Option>
                  {departmentList?.data &&
                    departmentList?.data?.map((dep: IDepartment) => (
                      <Option key={dep.department_id} value={dep.department_id}>
                        {dep.department_name}
                      </Option>
                    ))}
                </SelectRF>
              </Grid>

              <Grid xs={12} sm={6} md={3}>
                <AutoCompleteRF<IBillingItemWithUom>
                  name="atc_billing_items"
                  eleAutoCompleteRef={itemRef}
                  label={"Items"}
                  placeholder={"--Select--"}
                  optionList={billingItemList ?? []}
                  isRequired={true}
                  rules={{ ...vsCheckAutoComplete("Items", true) }}
                  getOptionLabel={(option: IBillingItemWithUom) =>
                    `${option.item_name}`
                  }
                  isOptionEqualToValue={(
                    option: IBillingItemWithUom,
                    value: IBillingItemWithUom
                  ) => option.item_name === value.item_name}
                   filterOptions={(options: IBillingItemWithUom[]) => options}
                  renderOption={(
                    propss: Omit<React.HTMLAttributes<HTMLLIElement>, "color">,
                    option: IBillingItemWithUom
                  ) => (
                    <AutocompleteOption {...propss} key={option?.item_id}>
                      {option.item_name}
                    </AutocompleteOption>
                  )}
                  defaultValue={null}
                ></AutoCompleteRF>
              </Grid>

              <Grid xs={12} sm={6} md={1.5}>
                <InputRF
                  name="txt_price_amount"
                  disabled={true}
                  label={"Price Amount"}
                  inputMode="numeric"
                  type="number"
                ></InputRF>
              </Grid>

              <Grid xs={12} sm={6} md={3.5}>
                <InputRF name="txt_remarks" label={"Remarks"}></InputRF>
              </Grid>

              <Grid
                xs={12}
                sm={6}
                md={2}
                sx={{
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <Stack
                  sx={{
                    flexDirection: "row",
                    justifyContent: "space-around",
                    columnGap: "10px",
                    width: "100%",
                  }}
                >
                  <Tooltip
                    arrow
                    title={
                      (selectedRow?.item?.item_id ?? 0) > 0
                        ? "Update Item"
                        : "Add To List"
                    }
                  >
                    <IconButton
                      size="sm"
                      color="primary"
                      variant="solid"
                      sx={{
                        ...buttonSx,
                        paddingLeft: "10px",
                        paddingRight: "10px",
                      }}
                      onClick={onHandleAdd}
                    >
                      {(selectedRow?.item?.item_id ?? 0) > 0 ? (
                        <React.Fragment>
                          <EditIcon sx={{ fontSize: "15px" }}></EditIcon>
                          {"Update"}
                        </React.Fragment>
                      ) : (
                        <React.Fragment>
                          <AddIcon></AddIcon> {"Add"}
                        </React.Fragment>
                      )}
                    </IconButton>
                  </Tooltip>

                  <Tooltip arrow title="Clear All">
                    <IconButton
                      variant="soft"
                      color="danger"
                      sx={buttonSx}
                      onClick={onHandleClearAll}
                    >
                      <ClearAllIcon></ClearAllIcon>
                    </IconButton>
                  </Tooltip>
                </Stack>
              </Grid>
            </Grid>
          )}

          {itemList && itemList?.length > 0 && (
            <Grid xs={12}>
              <Emr_procedure_service_item_list_sgm
                removeItemByIndex={removeItemByIndex}
                itemList={itemList}
                onHandleRowSelected={onHandleRowSelected}
                disabled={disabled}
                selectedItemRow={selectedRow as IItemList}
              ></Emr_procedure_service_item_list_sgm>
            </Grid>
          )}
        </Grid>
      </FormProvider>
    </LayoutSet2>
  );
};

export default React.memo(Emr_epresc_procedure_service_sgm);
Emr_epresc_procedure_service_sgm.displayName =
  "Emr_epresc_procedure_service_sgm";