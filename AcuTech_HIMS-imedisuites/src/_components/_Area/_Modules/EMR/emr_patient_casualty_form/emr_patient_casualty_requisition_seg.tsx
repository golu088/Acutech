"use client";
import * as React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { v4 as uuidv4 } from "uuid";
import {
  AutocompleteOption,
  Box,
  Chip,
  ChipPropsColorOverrides,
  ChipPropsSizeOverrides,
  ChipPropsVariantOverrides,
  ChipSlotsAndSlotProps,
  ColorPaletteProp,
  Divider,
  Grid,
  IconButton,
  ListDivider,
  ListItemContent,
  Menu,
  MenuItem,
  Option,
  SelectOption,
  Stack,
  Tooltip,
  Typography,
  VariantProp,
} from "@mui/joy";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { SxProps } from "@mui/joy/styles/types";
import SelectRF from "@acutech_lib/SelectRF";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import { OverridableStringUnion } from "@mui/types";
import NorthIcon from "@mui/icons-material/North";
import SouthIcon from "@mui/icons-material/South";
import { useQuery } from "@tanstack/react-query";
import { GetDepartmentGroupsEP } from "@acutech_WEP_GLOBAL/SYM/sym_department_groupsWEB/sym_department_groupsWEB";
import { GetDepartmentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/sym_departmentsWEB";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { Add } from "@mui/icons-material";
import {
  iconSize_13px,
  iconSize_14px,
  iconSize_15px,
} from "@acutech_appearance/iconSize";
import ArrowForwardIosOutlinedIcon from "@mui/icons-material/ArrowForwardIosOutlined";
import { IRequisitionItemWithUom } from "@acutech_modules/HCS/hcs_requisition_internal/Ihcs_requisition_internal_section";
import { IBillingItemWithUom } from "@acutech_modules/BMS/bms_billing/Ibms_billing";
import Hcs_req_multi_item_entry_popup_sgm from "@acutech_modules/HCS/hcs_requisition_internal/hcs_requesition_multiple_entry/hcs_req_multi_item_entry_popup_sgm";
import Emr_patient_requisition_seg from "./emr_patient_requisition_seg";
import { GetEmployeesAgainstEmpTypeEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employees";
import InputRF from "@acutech_lib/InputRF";
import { toast } from "react-toastify";
import Emr_patient_requisition_list_seg from "./emr_patient_requisition_list_seg";
import { vGlobalAPIPath } from "@acutech_WEP/Base/baseEndPoints";
export interface IItemSort {
  value: string;
  label: string;
  src: React.ReactNode | undefined;
}
export interface IDefaultData {
  requisition_header_id: string;
  requisition_line_id: string;
  id: string;
  ddl_sort_by?: string;
  chk_name?: boolean;
  bg_color?: string;
  txt_fullfilled_quantity?: number | null;
  added_date_time?: Date | null;
  reference_id: string;
  ddl_product_category_id: string;
  ddl_department_id: string;
  ddl_request_to: string;
  txt_notes: string;
  ddl_umo: string;
  txt_quantity: string;
  atc_item_name: string;
  ddl_doctor: string;
}
export interface Imultilist {
  select_data: IRequisitionItemWithUom[];
}
export type IRequisDataRef = {
  getData(): { list_data: IDefaultData[] };
  clearData(): boolean;
};
interface IProps {
  patientCasualtyId: number;
  casualData: any;
}
const ItemLabel = React.memo(
  ({
    showProduct,
    MultipleListData,
  }: {
    showProduct?: boolean;
    MultipleListData: (multilist: Imultilist) => Promise<void>;
  }) => {
    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
    const [selectedOption, setSelectedOption] =
      React.useState<string>("Item Name");
    const [selectedOption1, setSelectedOption1] =
      React.useState<string>("Medicine Name");
    const [multidata, setMultidata] = React.useState<Imultilist>();
    console.log("multidata", multidata);
    React.useEffect(() => {
      if (multidata) {
        MultipleListData(multidata);
      }
    }, [multidata]);

    const [segmentProperties, setSegmnetProperties] = React.useState({
      isMultipleItemPopupOpen: false,
    });
    const onHandlePopupOpenClose = React.useCallback((isOpen: boolean) => {
      setSegmnetProperties({
        ...segmentProperties,
        isMultipleItemPopupOpen: isOpen,
      });
    }, []);

    const handleClick = async (event: React.MouseEvent<HTMLElement>) => {
      setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
      setAnchorEl(null);
    };

    const handleMenuItemClick = (option: string) => {
      setSelectedOption(option);
      setSelectedOption1(option);
      handleClose();
    };

    React.useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (anchorEl && !anchorEl.contains(event.target as Node)) {
          handleClose();
        }
      };

      if (anchorEl) {
        document.addEventListener("click", handleClickOutside);
      }

      return () => {
        document.removeEventListener("click", handleClickOutside);
      };
    }, [anchorEl]);
    // const handleOnData = async () => {
    //     console.log("datadata", await MultilistdataRef.current.getData());
    // }
    // MultiData()
    const MultipleList = React.useCallback(async (data: Imultilist) => {
      console.log("data--1", data);
      MultipleListData(data);
      return setMultidata(data);
    }, []);

    return (
      <>
        <Stack
          sx={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <FormLabelAT
            sx={{ color: "#0f0e0e", cursor: "pointer" }}
            onClick={handleClick}
          >
            {showProduct ? selectedOption1 : selectedOption}{" "}
            <ArrowForwardIosOutlinedIcon
              fontSize="small"
              sx={{ ...iconSize_15px }}
            />
          </FormLabelAT>
          <Menu
            open={Boolean(anchorEl)}
            onClose={handleClose}
            anchorEl={anchorEl}
            placement="bottom-start"
            size="sm"
            className="menu"
          >
            <MenuItem onClick={() => handleMenuItemClick("Item Name")}>
              Item Name
            </MenuItem>
            <MenuItem onClick={() => handleMenuItemClick("Generic Name")}>
              Generic Name
            </MenuItem>
            <MenuItem onClick={() => handleMenuItemClick("Composition")}>
              Composition
            </MenuItem>
          </Menu>
          <Add
            fontSize="small"
            sx={{
              marginRight: "1px",
              cursor: "pointer",
            }}
            onClick={() => {
              onHandlePopupOpenClose(true);
            }}
          />
          {segmentProperties?.isMultipleItemPopupOpen && (
            <Emr_patient_requisition_seg
              onHandleModalClose={() => {
                onHandlePopupOpenClose(false);
              }}
              MultipleList={MultipleList}
              // tab_multiple_details_popup_tab={tab_multiple_details_popup_tab}
              multidata={multidata}
            ></Emr_patient_requisition_seg>
          )}
        </Stack>
      </>
    );
  },
);
const Emr_patient_casualty_requisition_seg = ({
  ref,
  ...props
}: IProps & {
  ref?: React.RefObject<unknown>;
}) => {
  const initValues: IDefaultData = {
    requisition_header_id: "",
    requisition_line_id: "",
    ddl_product_category_id: "",
    ddl_department_id: "",
    ddl_request_to: "",
    txt_notes: "",
    ddl_umo: "",
    txt_quantity: "",
    atc_item_name: "",
    ddl_doctor: "",
    ddl_sort_by: "FORMALY",
    chk_name: false,
    bg_color: "",
    txt_fullfilled_quantity: 0.0,
    added_date_time: null,
    reference_id: "",
    id: "",
  };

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
  const chipVarCol: (arg0: string) =>
    | (React.JSX.IntrinsicAttributes & {
        component: React.ElementType<keyof React.JSX.IntrinsicElements>;
      } & ChipSlotsAndSlotProps & {
          children?: React.ReactNode;
          color?:
            | OverridableStringUnion<ColorPaletteProp, ChipPropsColorOverrides>
            | undefined;
          disabled?: boolean | undefined;
          endDecorator?: React.ReactNode;
          onClick?: React.MouseEventHandler<HTMLButtonElement> | undefined;
          size?:
            | OverridableStringUnion<"sm" | "md" | "lg", ChipPropsSizeOverrides>
            | undefined;
          startDecorator?: React.ReactNode;
          sx?: SxProps | undefined;
          variant?:
            | OverridableStringUnion<VariantProp, ChipPropsVariantOverrides>
            | undefined;
        } & Omit<
          Record<string, unknown>,
          | "disabled"
          | "children"
          | "color"
          | "sx"
          | "onClick"
          | "size"
          | "variant"
          | keyof ChipSlotsAndSlotProps
          | "endDecorator"
          | "startDecorator"
        >)
    | {} = (txt_status: string) => {
    switch (txt_status) {
      case "Pending":
        return { variant: "soft", color: "primary" };
      case "Approved":
        return { variant: "solid", color: "success" };
      case "Rejected":
        return { variant: "soft", color: "danger" };
      case "Partial Approved":
        return { variant: "soft", color: "success" };
      default:
        return { variant: "soft", color: "success" };
    }
  };
  const sortBy: IItemSort[] = [
    {
      value: "RECENTLY",
      label: "Recently",
      src: <NorthIcon sx={{ ...iconSize_13px }}></NorthIcon>,
    },
    {
      value: "FORMALY",
      label: "Formaly",
      src: <SouthIcon sx={{ ...iconSize_13px }}></SouthIcon>,
    },
  ];
  function sortByRenderValue(option: SelectOption<string> | null) {
    if (!option) {
      return null;
    }
    return (
      <Box>
        {sortBy?.find((o: IItemSort) => o.value === option.value)?.src ??
          undefined}
      </Box>
    );
  }
  const [multilistdata, setMultilistdata] =
    React.useState<IRequisitionItemWithUom[]>();

  const { data: ProductCategory } = useQuery({
    queryKey: ["ProductCategoryKey", "emr_patient_casualty_form"],
    queryFn: async () => {
      return await GetDepartmentGroupsEP(
        0,
        true,
        5,
        1,
        "BILLING",
        "CAT120,CAT130",
      );
    },
  });
  const ProductWatch = watch("ddl_product_category_id");
  const ProductWatchID = ProductWatch ? Number(ProductWatch) : 0;
  const { data: Departments } = useQuery({
    queryKey: ["billCategoryList", "emr_casualty_requisition", ProductWatchID],
    enabled: ProductWatchID > 0,
    queryFn: async () => {
      const jsonFilter = { flag: "BILLING", bill_type: "CAT120,CAT130" };
      return await GetDepartmentsEP(
        ProductWatchID,
        1,
        true,
        5,
        1,
        JSON.stringify(jsonFilter),
      );
    },
  });
  const department_id = watch("ddl_department_id");
  const ReqCategory = Departments?.data?.find(
    (x: { department_id: number }) =>
      x.department_id.toString() === department_id,
  );
  let showProduct;
  if (Number(ProductWatch) === Number(6)) {
    showProduct = true;
  }
  const RequestData = [
    { id: 1, label: "Internal" },
    { id: 2, label: "External" },
  ];
  const MultipleListData = React.useCallback(async (multilist: Imultilist) => {
    console.log("multilist---1", multilist);
    return setMultilistdata(multilist?.select_data);
  }, []);
  console.log("multilistdata", multilistdata);
  const { data: doctor } = useQuery({
    queryKey: ["employeeList", "hcs_req_sgm"],
    enabled: Number(department_id ?? 0) > 0,
    queryFn: async () => {
      return await GetEmployeesAgainstEmpTypeEP(
        0,
        "",
        0,
        "DOC",
        Number(department_id ?? 0),
        "",
        "",
        true,
        5,
        1,
      );
    },
  });
  const RequisListDataRef = React.useRef<IRequisDataRef>(null);
  const getDoctorName = (id: number) =>
    doctor?.data?.find(
      (group: { employee_id: number }) => group.employee_id === id,
    )?.employee_name || "";
  const sort = watch("ddl_sort_by");
  const [list, setlist] = React.useState<IDefaultData[]>([]);
  console.log("list----", list);
  const handelonaddclick = async () => {
    await handleSubmit(
      (param: IDefaultData) => {
        let pdata = getValues();
        const newItem = {
          requisition_header_id: pdata?.requisition_header_id,
          requisition_line_id: pdata.requisition_line_id,
          id: pdata?.id,
          reference_id: uuidv4(),
          chk_name: pdata.chk_name ?? false,
          // requisition_id: pdata.requisition_id ?? 0,
          ddl_product_category_id: pdata.ddl_product_category_id,
          ddl_department_id: pdata.ddl_department_id,
          ddl_doctor: pdata.ddl_doctor,
          atc_item_name: pdata.atc_item_name,
          ddl_request_to: pdata.ddl_request_to,
          ddl_umo: pdata.ddl_umo,
          txt_quantity: pdata.txt_quantity,
          txt_notes: pdata.txt_notes,
          ddl_doctor_name: getDoctorName(Number(pdata.ddl_doctor)),
          bg_color: pdata.bg_color ?? "",
          txt_fullfilled_quantity: 0.0,
          added_date_time: new Date(),
        };
        console.log("newItem", newItem);
        if (sort === "RECENTLY") {
          setlist((prev) => [newItem, ...prev]);
        } else {
          setlist((prev) => (prev ? [...prev, newItem] : [newItem]));
        }

        reset({ ...initValues });
      },
      (param: FieldErrors<IDefaultData>) => {
        const fieldError = Object.keys(param)[0] as unknown as IDefaultData;
        const eProperty =
          fieldError as unknown as keyof FieldErrors<IDefaultData>;
        toast.error(param[eProperty]?.message);
      },
    )();
  };

  React.useImperativeHandle(
    ref,
    () => ({
      getData: async () => {
        const ReqList = await RequisListDataRef.current?.getData();
        const data = ReqList?.list_data;

        return { data };
      },
      clearAll: async () => {
        const clear = await RequisListDataRef.current?.clearData();
        reset({ ...initValues });
        return { clear };
      },
    }),
    [],
  );
  React.useEffect(() => {
    if (props?.casualData) {
      setlist(props?.casualData);
    }
  }, [props?.casualData]);
  return (
    <FormProvider {...formMethods}>
      <LayoutSet1
        title={"Requisition"}
        subtitle={
          <Box display={"inline-block"}>
            <SelectRF
              name="ddl_sort_by"
              title={"Sort By"}
              label={null}
              startDecorator={<Typography level="body-sm">Sort By</Typography>}
              renderValue={sortByRenderValue}
            >
              {sortBy.map((option: IItemSort, index) => (
                <Box key={option?.value}>
                  {index !== 0 ? <ListDivider role="none" /> : null}
                  <Option value={option.value} label={option.label}>
                    <Typography
                      level="body-sm"
                      sx={{
                        minWidth: "90px",
                      }}
                    >
                      {option.label}
                    </Typography>
                    {option.src ?? undefined}
                  </Option>
                </Box>
              ))}
            </SelectRF>
          </Box>
        }
        toolbar={
          <Stack direction={"row"} columnGap={0.5} alignItems={"center"}>
            <Stack sx={{ justifyContent: "flex-start", alignItems: "center" }}>
              <Chip {...chipVarCol("Partial Approved")}>
                {"Partial Approved"}
              </Chip>
            </Stack>

            <Typography sx={{ fontSize: "11px" }}>| </Typography>

            <Stack direction={"row"} columnGap={0} alignItems={"center"}>
              <Typography
                sx={{ fontSize: "11px", minWidth: "40px", fontWeight: "bold" }}
              >
                {"Total Qty"}
              </Typography>
              <Typography
                sx={{ fontSize: "11px", minWidth: "5px", fontWeight: "bold" }}
              >
                :{" "}
              </Typography>
              <Typography
                sx={{ fontSize: "11px", minWidth: "30px", fontWeight: "bold" }}
              >
                2.119 unit
              </Typography>
            </Stack>

            <Typography sx={{ fontSize: "12px" }}>| </Typography>

            <Stack direction={"row"} columnGap={0} alignItems={"center"}>
              <Typography
                sx={{ fontSize: "11px", minWidth: "40px", fontWeight: "bold" }}
              >
                {"Fullfilled "}
              </Typography>
              <Typography
                sx={{ fontSize: "11px", minWidth: "5px", fontWeight: "bold" }}
              >
                :{" "}
              </Typography>
              <Typography
                sx={{ fontSize: "11px", minWidth: "30px", fontWeight: "bold" }}
              >
                0.00 unit
              </Typography>
            </Stack>
          </Stack>
        }
      >
        <Grid container sx={containerSpacing2CSS}>
          <Grid xs={12} sm={6} md={4}>
            <SelectRF
              name="ddl_product_category_id"
              label={"Product Category"}
              title={"Product Category"}
            >
              {ProductCategory?.data?.map(
                (data: {
                  department_group_id: number;
                  department_group_name: string;
                }) => (
                  <Option
                    key={data.department_group_name}
                    value={data.department_group_id}
                  >
                    {data.department_group_name}
                  </Option>
                ),
              )}
            </SelectRF>
          </Grid>
          <Grid xs={12} sm={6} md={4}>
            <SelectRF
              name="ddl_department_id"
              label={"Department"}
              title={"Department"}
            >
              {Departments?.data?.map(
                (data: { department_id: number; department_name: string }) => (
                  <Option key={data.department_name} value={data.department_id}>
                    {data.department_name}
                  </Option>
                ),
              )}
            </SelectRF>
          </Grid>
          <Grid xs={12} sm={6} md={4}>
            <SelectRF name="ddl_doctor" label={"Doctor"} title={"Doctor"}>
              {doctor?.data?.map(
                (data: { employee_id: number; employee_name: string }) => (
                  <Option key={data.employee_id} value={data.employee_id}>
                    {data.employee_name}
                  </Option>
                ),
              )}
            </SelectRF>
          </Grid>

          <Grid xs={12} sm={6} md={4}>
            {/* <AutoCompleteRF
            name="atc_item_name"
            label={"Item Name"}
            getOptionLabel={function(option: unknown): string {
              throw new Error("Function not implemented.");
            }}
            renderOption={undefined}
          ></AutoCompleteRF> */}

            <Grid
              xs={12}
              sm={6}
              md={4}
              // order={ReqCategory?.department_code === "Consultation" ? 3 : 4}
            >
              <Box>
                <ItemLabel
                  showProduct={showProduct}
                  MultipleListData={MultipleListData}
                />
                <AutoCompleteRF<IBillingItemWithUom>
                  filterSelectedOptions={true}
                  name="atc_item_name"
                  // isVirtualization={true}
                  // onInputChange={handleInputChange}
                  // rules={fieldValidations("ITEM_NAME")}
                  // isRequired={column?.atc_item_name?.column_not_null}
                  label={null}
                  apiFn={() => {
                    return `${vGlobalAPIPath}/v1/IMS/ims_items/GetAllBillingItemsWithUom?department_id=${
                      department_id ?? 0
                    }&status=true&org_id=5&installation_id=1&flag=BILLING`;
                  }}
                  optionList={[]}
                  getOptionLabel={(option: IBillingItemWithUom) =>
                    `${option.item_name}`
                  }
                  isOptionEqualToValue={(
                    option: IBillingItemWithUom,
                    value: IBillingItemWithUom,
                  ) => option.item_name === value.item_name}
                  renderOption={(
                    propss: Omit<React.HTMLAttributes<HTMLLIElement>, "color">,
                    option: IBillingItemWithUom,
                  ) => (
                    <AutocompleteOption {...propss} key={option?.item_id}>
                      <ListItemContent
                        sx={{
                          fontSize: "sm",
                          color: "#007475",
                          fontWeight: 500,
                        }}
                      >
                        {option.item_name}
                        <Stack
                          direction={"row"}
                          columnGap={0.5}
                          alignItems={"center"}
                        >
                          <Typography fontSize={"10px"}>
                            {option.item_code ?? "CODE"}
                          </Typography>
                          <Typography fontSize={"10px"}>|</Typography>
                          <Typography fontSize={"10px"}>
                            ({option.item_type})
                          </Typography>
                        </Stack>
                      </ListItemContent>
                    </AutocompleteOption>
                  )}
                ></AutoCompleteRF>
              </Box>
            </Grid>
          </Grid>
          <Grid xs={12} sm={6} md={4}>
            <SelectRF
              name="ddl_request_to"
              label={"Request To"}
              title={"Request To"}
            >
              {RequestData.map(
                (x: { label: string; id: number }, index: number) => (
                  <Option key={x.id} value={x.label}>
                    {x.label}
                  </Option>
                ),
              )}
            </SelectRF>
          </Grid>
          <Grid xs={12} sm={6} md={4}>
            <InputRF
              name="txt_quantity"
              label={"Quantity"}
              title={"Quantity"}
              type={"number"}
              endDecorator={<SelectRF name="ddl_umo" title={"UMO"} />}
            >
              {" "}
            </InputRF>
          </Grid>
          <Grid xs={11.5}>
            <TextAreaRF
              name="txt_notes"
              label={"Notes"}
              title={"Notes"}
            ></TextAreaRF>
          </Grid>
          <Grid
            xs={0.5}
            sm={0.5}
            md={0.5}
            sx={{ paddingTop: "23px", alignItems: "center" }}
            order={8}
          >
            <Tooltip arrow title={"Add"}>
              <IconButton
                onClick={handelonaddclick}
                size="sm"
                variant="soft"
                color="primary"
              >
                <Add sx={{ ...iconSize_15px }} />
              </IconButton>
            </Tooltip>
          </Grid>
          <Grid xs={12} order={9}>
            <Divider />
          </Grid>
          <Grid xs={12} order={10}>
            <Emr_patient_requisition_list_seg
              listData={list}
              multilistdata={multilistdata}
              sort={sort}
              ref={RequisListDataRef}
            />
          </Grid>
        </Grid>
      </LayoutSet1>
    </FormProvider>
  );
};
export default React.memo(Emr_patient_casualty_requisition_seg);
Emr_patient_casualty_requisition_seg.displayName =
  "Emr_patient_casualty_requisition_seg";
ItemLabel.displayName = "ItemLabel";
