import SelectRF from "@acutech_lib/SelectRF";
import {
  AutocompleteOption,
  Box,
  Grid,
  IconButton,
  Option,
  Stack,
} from "@mui/joy";
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import InputRF from "@acutech_lib/InputRF";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import SwitchRF from "@acutech_lib/SwitchRF";
import { useQuery } from "@tanstack/react-query";
import * as allVs from "@acutech_utils/validationSchema";
import {
  containerSpacing2CSS,
  inputEndDecorator2CSS,
  inputEndDecorator3CSS,
  inputStartDecorator1CSS,
} from "@acutech_appearance/customStyle";
import AvatarUploader, { IAvatarBox } from "@acutech_lib/AvatarUploader";
import { compressImage, fileToBase64 } from "@acutech_utils/appConstants";
import { IRegistrationFormTabDetails } from "./Iims_items_master_form";
import { GetProductFamiliesItemsEP } from "@acutech_WEP_GLOBAL/IMS/ims_product_familiesWEB/ims_product_families";
import { GetDepartmentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/sym_departmentsWEB";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/SYM/sym_commonWEB/sym_commonWEB";
import { GetUomEP } from "@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/SYM_UomWEB";
import { GetStatusValueEP } from "@acutech_WEP_GLOBAL/SYM/SYM_StatusWEB/SYM_StatusWEB";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import { ApiBaseAddress } from "../../../../../_app_config/acutech_system_config";
import {
  vGlobalAPIPath,
  vMasterAPIPath,
} from "@acutech_WEP/Base/baseEndPoints";
import { toast } from "react-toastify";
import { Tooltip } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { iconSize_16px } from "@acutech_appearance/iconSize";
import Ims_items_master_form_generic_model_sgm from "./ims_items_master_form_generic_model_sgm";
import { GetMedicineTypesEP } from "@acutech_WEP_GLOBAL/EMR/EMR_MedicineWEB/EMR_MedicineWEB";
import { GetDepartmentGroupsEP } from "@acutech_WEP_GLOBAL/SYM/sym_department_groupsWEB/sym_department_groupsWEB";
import { IDepartmentGroup } from "@acutech_WEP_GLOBAL/SYM/sym_department_groupsWEB/Isym_department_groupsWEB";

type AdditionalFieldType =
  | "PRODUCT_FAMILYE"
  | "ITEM_NAME"
  | "DISPLAY_NAME"
  | "PRINT_NAME"
  | "STATUS"
  | "HSN_CODE"
  | "PRIMARY_UOM"
  | "GROUP_UOM"
  | "MEDICINE_NAME"
  | "POWER_NAME"
  | "ITEM_TYPE"
  | "POWER_TYPE"
  | "BILLING_DEPARTMENT";

interface IDefaultValue {
  reference_id: string;

  img_profile_image: string | null;
    isNew: boolean;
  ddl_product_family_id: number;
  txt_item_id: string;

  txt_item_code: string;
  txt_item_name: string;
  txt_display_name: string;
  txt_print_name: string;
  ddl_billing_department_id: number;
  ddl_department_group_id:number
  ddl_item_type: number;
  txt_power: string;
  ddl_medicine_type_id: number;
  txt_medicine_name: string;
  ddl_uom_group_id: number;
  ddl_primary_uom_id: number;
  atc_hsn: Ihsn;
  ddl_status_id: number;
  atc_generic: {
    generic_id: number;
    generic_name: string;
  };
  medicine_id: number;
  txt_snomed_code:string;
}
type Ihsn = {
  hsn_id: number;
  hsn_code: string;
};
type Imedicine = {
  generic_id: number;
  generic_name: string;
};
interface Iprops {
  tab_Item_basic_details: IRegistrationFormTabDetails | undefined;
  ItemDetailsList: IDefaultValue;
  handleprimary: (vdata: {
    uom_group_id: number;
    uom_id: number;
    product_family: string;
  }) => void;
}

const IMS_Items_master_form_items_details_segment = ({
  ref,
  ...props
}: Iprops & {
  ref: React.RefObject<unknown>;
}) => {
  const columns = props?.tab_Item_basic_details?.columns;
  const [shouldFocusErrors, setshouldFocusErrors] = React.useState(true);
  const [segmentProperties, setSegmentProperties] = React.useState({
    productFamiliescode: "",
    isModelopen: false,
  });
  const defaultValue: IDefaultValue = {
    reference_id: "",
    img_profile_image: null,
     isNew: false,
    ddl_product_family_id: 0,
    txt_item_id: "",

    txt_item_code: "",
    txt_item_name: "",
    txt_display_name: "",
    txt_print_name: "",
    ddl_billing_department_id: 0,
    ddl_department_group_id:0,
    ddl_item_type: 0,
    txt_power: "",
    ddl_medicine_type_id: 0,
    txt_medicine_name: "",
    ddl_uom_group_id: 0,
    ddl_primary_uom_id: 0,
    atc_hsn: {
      hsn_id: 0,
      hsn_code: "",
    },
    ddl_status_id: 0,
    atc_generic: {
      generic_id: 0,
      generic_name: "",
    },
    medicine_id: 0,
    txt_snomed_code:""
  };

  const formMethods = useForm({
    defaultValues: defaultValue,
  });
  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    setFocus,
    control,
    register,

    formState: { isValid: fromIsValid },
  } = formMethods;

  const {
    isLoading: isProductFamilieLoading,
    error: productFamilieError,
    data: productFamilieList,
    isFetching: productFamilieFetching,
  } = useQuery({
    queryKey: ["Item_details"],
    refetchOnWindowFocus: false,
    queryFn: async () =>
      await GetProductFamiliesItemsEP("ALL", "{}", true, 5, 1),
  });

  
    const { data: billCategoryGroupList } = useQuery({
      queryKey: ["billCatGroupListI", "IMS/ims_items_master_form"],
      queryFn: async () => {
        return await GetDepartmentGroupsEP(
          0,
          true,
          5,
          1,
          "ITEM_MASTER",
          "CAT120,CAT130"
        );
      },
    });

    const VDapartmentGroup_id=watch("ddl_department_group_id")

  const {
    isLoading: isDepartmentLoading,
    error: DepartmentError,
    data: departmentList,
    isFetching: pDepartmentFetching,
  } = useQuery({
    queryKey: ["DEFAULT_BILLING_DEPARTMENT",VDapartmentGroup_id],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const jsonFilter = {
        flag: "DEFAULT_BILLING_DEPARTMENT",
        bill_type: "",
      };

      return await GetDepartmentsEP(
        VDapartmentGroup_id,
        1,
        true,
        5,
        1,
        JSON.stringify(jsonFilter)
      );
    },
  });

  const {
    isLoading: isItemTypeLoading,
    error: itemTypeError,
    data: itemTypeList,
    isFetching: isitemTypeFetching,
  } = useQuery({
    queryKey: ["ITEM_TYPE"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetQuickCodesEP("ITEM_TYPE", true, 5, 1),
  });

  const {
    isLoading: isMedicineTypeLoading,
    error: MedicineTypeError,
    data: medicineTypeList,
    isFetching: medicinetypeFetching,
  } = useQuery({
    queryKey: ["MEDICINE_FORM_TYPE"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetMedicineTypesEP(""),
  });

  const {
    isLoading: isUomGroupLoading,
    error: uomGroupError,
    data: uomGroupList,
    isFetching: uomGroupFetching,
  } = useQuery({
    queryKey: ["UOM_GROUPS"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetCommonValueEP("UOM_GROUPS", true),
  });
  console.log("uomGroupList",uomGroupList)

  const vGroup = watch("ddl_uom_group_id");
  const {
    isLoading: isUomLoading,
    error: uomError,
    data: uomLists,
    isFetching: isuomFetching,
  } = useQuery({
    queryKey: ["UOM_item_details", vGroup],

    queryFn: async () => {
      return await GetUomEP(vGroup ? "" : "null", vGroup,'PRIMARY_UOM');
    },
  });

  const Vuom = watch("ddl_primary_uom_id");
  React.useEffect(() => {
    if (Vuom > 0) {
      const vdata = {
        uom_group_id: vGroup,
        uom_id: Vuom,
        product_family: segmentProperties?.productFamiliescode,
      };

      props?.handleprimary(vdata);
    }
  }, [Vuom]);

  const {
    isLoading: isItemStatusLoading,
    error: itemStatusError,
    data: itemStatusList,
    isFetching: isItemStatusFetching,
  } = useQuery({
    queryKey: ["item_status"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetStatusValueEP("STATUS"),
  });

  const fieldValidations = React.useCallback(
    (Flag: AdditionalFieldType) => {
      const defaultReturn = undefined;
      switch (Flag) {
        case "PRODUCT_FAMILYE": {
          return columns?.ddl_product_family?.column_visibility &&
            columns?.ddl_product_family?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_product_family
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_product_family?.column_display_name_1,
                  columns?.ddl_product_family?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "ITEM_NAME": {
          return columns?.txt_item_name?.column_visibility &&
            columns?.txt_item_name?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_item_name
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_item_name?.column_display_name_1,
                  columns?.txt_item_name?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "POWER_NAME": {
          return columns?.txt_power_type?.column_visibility &&
            columns?.txt_power_type?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_power_type
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_power_type?.column_display_name_1,
                  columns?.txt_power_type?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "DISPLAY_NAME": {
          return columns?.txt_display_name?.column_visibility &&
            columns?.txt_display_name?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_display_name
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_display_name?.column_display_name_1,
                  columns?.txt_display_name?.column_not_null
                ),
              }
            : defaultReturn;
        }

        case "GROUP_UOM": {
          return columns?.ddl_group_uom?.column_visibility &&
            columns?.ddl_group_uom?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_group_uom
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_group_uom?.column_display_name_1,
                  columns?.ddl_group_uom?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "PRIMARY_UOM": {
          return columns?.ddl_primary_uom?.column_visibility &&
            columns?.ddl_primary_uom?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_primary_uom
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_primary_uom?.column_display_name_1,
                  columns?.ddl_primary_uom?.column_not_null
                ),
              }
            : defaultReturn;
        }

        case "HSN_CODE": {
          return columns?.ddl_hsn_code?.column_visibility &&
            columns?.ddl_hsn_code?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_hsn_code
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_hsn_code?.column_display_name_1,
                  columns?.ddl_hsn_code?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "ITEM_TYPE": {
          return columns?.ddl_item_type?.column_visibility &&
            columns?.ddl_item_type?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_item_type
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_item_type?.column_display_name_1,
                  columns?.ddl_item_type?.column_not_null
                ),
              }
            : defaultReturn;
        }

        case "MEDICINE_NAME": {
          return columns?.txt_medicine_name?.column_visibility &&
            columns?.txt_medicine_name?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_medicine_name
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_medicine_name?.column_display_name_1,
                  columns?.txt_medicine_name?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "PRINT_NAME": {
          return columns?.txt_print_name?.column_visibility &&
            columns?.txt_print_name?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_print_name
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_print_name?.column_display_name_1,
                  columns?.txt_print_name?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "STATUS": {
          return columns?.ddl_status?.column_visibility &&
            columns?.ddl_status?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_status
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_status?.column_display_name_1,
                  columns?.ddl_status?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "BILLING_DEPARTMENT": {
          return columns?.ddl_default_billing_department?.column_visibility &&
            columns?.ddl_default_billing_department
              ?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_default_billing_department
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_default_billing_department
                    ?.column_display_name_1,
                  columns?.ddl_default_billing_department?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "POWER_TYPE": {
          return columns?.ddl_power_type?.column_visibility &&
            columns?.ddl_power_type?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_power_type
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_power_type?.column_display_name_1,
                  columns?.ddl_power_type?.column_not_null
                ),
              }
            : defaultReturn;
        }
      }
    },
    [columns]
  );
  const handleOnImageSelect = React.useCallback(async (data: IAvatarBox) => {
    if (data?.eventType === "SELECT") {
      let comp_img = await compressImage({ quality: 0.9 }, data.file as File);
      const result = await fileToBase64(comp_img as File).catch((e) =>
        Error(e)
      );

      if (result instanceof Error) {
        console.log("Error: ", result.message);
        return;
      }
      setValue("img_profile_image", (result as unknown) as string);
        setValue("isNew",true)
      const Vvalue = getValues();
      //employeeSectionStore.setPersonalInfo(0,Vvalue)
      // employeeSectionStore.setemp_image(Vvalue.img_profile_image)
    } else {
      setValue("img_profile_image", null);
    }
  }, []);
  React.useEffect(() => {
    setFocus("ddl_product_family_id");
  }, []);
  React.useEffect(() => {
    setFocus("ddl_product_family_id");

    reset({
      img_profile_image: "",
      txt_item_code: props?.ItemDetailsList?.txt_item_code,
      ddl_status_id: props?.ItemDetailsList?.ddl_status_id,
      ddl_product_family_id: props?.ItemDetailsList?.ddl_product_family_id,
      txt_item_id: props?.ItemDetailsList?.txt_item_id,
      txt_item_name: props?.ItemDetailsList?.txt_item_name,
      txt_display_name: props?.ItemDetailsList?.txt_display_name,
      txt_print_name: props?.ItemDetailsList?.txt_print_name,
      ddl_billing_department_id:
        props?.ItemDetailsList?.ddl_billing_department_id,
        ddl_department_group_id:props?.ItemDetailsList?.ddl_department_group_id,
      ddl_item_type: props?.ItemDetailsList?.ddl_item_type,
      ddl_uom_group_id: props?.ItemDetailsList?.ddl_uom_group_id,
      ddl_primary_uom_id: props?.ItemDetailsList?.ddl_primary_uom_id,
      atc_hsn: props?.ItemDetailsList?.atc_hsn,
      txt_medicine_name: props?.ItemDetailsList?.txt_medicine_name,
      txt_power: props?.ItemDetailsList?.txt_power,
      ddl_medicine_type_id: props?.ItemDetailsList?.ddl_medicine_type_id,

      atc_generic: props?.ItemDetailsList?.atc_generic,
      medicine_id:props?.ItemDetailsList?.medicine_id,
      txt_snomed_code:props?.ItemDetailsList?.txt_snomed_code
    });
  }, [props?.ItemDetailsList]);

  React.useImperativeHandle(ref, () => ({
    getData: async (value: boolean) => {
      const vvdata = value;
      let isValidated = true;

      let params: IDefaultValue = defaultValue;

      await handleSubmit(
        (param: IDefaultValue) => {
          params = param;
        },
        (param: FieldErrors<IDefaultValue>) => {
          // setshouldFocusErrors(value)
          //if(value){
          isValidated = false;
          const fieldError = (Object.keys(
            param
          )[0] as unknown) as IDefaultValue;
          const eProperty = (fieldError as unknown) as keyof FieldErrors<
            IDefaultValue
          >;

          toast.error(param[eProperty]?.message);
          //}
        }
      )();
      return { isValidated, params };
    },
    clearAll: async () => {
      setFocus("ddl_product_family_id");
      reset({ ...defaultValue });
    },
  }));
  const vproduct = watch("ddl_product_family_id");
  React.useEffect(() => {
    const vproductcode = productFamilieList?.data?.find(
      (x: any) => x.product_family_id === Number(vproduct)
    );
    console.log("vproductcode",vproductcode)
    setSegmentProperties({
      ...segmentProperties,
      productFamiliescode: vproductcode?.product_family_code.toUpperCase(),
    });
  }, [vproduct,productFamilieList?.data]);
  console.log("vproduct",vproduct)
  console.log("vproduct12",segmentProperties)

  const handleOnAddGeneric = () => {
    setSegmentProperties({ ...segmentProperties, isModelopen: true });
  };
  const handleGetModelData = React.useCallback(async (vData: any) => {
    //setSegmentProperties({ ...segmentProperties, isModelopen: vData.isModelOpen })
    setSegmentProperties((prev) => ({
      ...prev,
      isModelopen: vData.isModelOpen,
    }));
  }, []);
  const vactc = watch("atc_generic");
  console.log("vactc", vactc);
  console.log("segmentProperties", segmentProperties);

  return (
    <FormProvider {...formMethods}>
      <LayoutSet1 title={props?.tab_Item_basic_details?.tab_display_name_1}>
        <Grid
          container
          sx={containerSpacing2CSS}
          alignItems={"center"}
          flexDirection={{ xs: "column-reverse", md: "row", lg: "row" }}
        >
          <Grid container md={10.5} sx={containerSpacing2CSS}>
            {columns?.ddl_product_family?.column_visibility && (
              <Grid
                xs={12}
                sm={4}
                md={4}
                sx={{ order: columns?.ddl_product_family?.column_sequence_no }}
              >
                <SelectRF
                  placeholder="-Select-"
                  label={columns?.ddl_product_family?.column_display_name_1}
                  name="ddl_product_family_id"
                  showSelectedItemInTooltip={true}
                  isRequired={columns?.ddl_product_family?.column_not_null}
                  rules={fieldValidations("PRODUCT_FAMILYE")}
                >
                  {!isProductFamilieLoading && productFamilieList.data
                    ? productFamilieList?.data.map((data: any) => (
                        <Option
                          key={data.product_family_id}
                          value={data.product_family_id}
                        >
                          {data.product_family_name}
                        </Option>
                      ))
                    : null}
                </SelectRF>
              </Grid>
            )}

            {columns?.txt_item_id?.column_visibility && (
              <Grid
                xs={12}
                sm={2}
                md={2}
                sx={{ order: columns?.txt_item_id?.column_sequence_no }}
              >
                <InputRF
                  label={columns?.txt_item_id?.column_display_name_1}
                  name="txt_item_id"
                  disabled
                  sx={{ ":focus-visible": "" }}
                ></InputRF>
              </Grid>
            )}
            {columns?.txt_item_code?.column_visibility && (
              <Grid
                xs={12}
                sm={2}
                md={2}
                sx={{ order: columns?.txt_item_code?.column_sequence_no }}
              >
                <InputRF
                  label={columns?.txt_item_code?.column_display_name_1}
                  name="txt_item_code"
                  // rules={{ ...vsCheckSelect("Product Familye") }}
                ></InputRF>
              </Grid>
            )}

            {columns?.txt_item_name?.column_visibility && (
              <Grid
                xs={12}
                sm={4}
                md={4}
                sx={{ order: columns?.txt_item_name?.column_sequence_no }}
              >
                <InputRF
                  label={columns?.txt_item_name?.column_display_name_1}
                  name="txt_item_name"
                  rules={fieldValidations("ITEM_NAME")}
                  isRequired={columns?.txt_item_name?.column_not_null}
                ></InputRF>
              </Grid>
            )}

            {columns?.txt_display_name?.column_visibility && (
              <Grid
                xs={12}
                sm={3}
                md={3}
                sx={{ order: columns?.txt_display_name?.column_sequence_no }}
              >
                <InputRF
                  label={columns?.txt_display_name?.column_display_name_1}
                  name="txt_display_name"
                  rules={fieldValidations("DISPLAY_NAME")}
                  isRequired={columns?.txt_display_name?.column_not_null}
                ></InputRF>
              </Grid>
            )}

            {columns?.txt_print_name?.column_visibility && (
              <Grid
                xs={12}
                sm={3}
                md={3}
                sx={{ order: columns?.txt_print_name?.column_sequence_no }}
              >
                <InputRF
                  label={columns?.txt_print_name?.column_display_name_1}
                  name="txt_print_name"
                  rules={fieldValidations("PRINT_NAME")}
                  isRequired={columns?.txt_print_name?.column_not_null}
                ></InputRF>
              </Grid>
            )}
             {columns?.ddl_default_billing_department?.column_visibility && (
              <Grid
                xs={12}
                sm={3}
                md={3}
                sx={{
                  order:
                    columns?.ddl_default_billing_department?.column_sequence_no,
                }}
              >
                <SelectRF
                  placeholder="-Select-"
                  label={
                    // columns?.ddl_default_billing_department
                    //   ?.column_display_name_1
                    "Department Group"
                  }
                  name="ddl_department_group_id"
                  rules={fieldValidations("BILLING_DEPARTMENT")}
                  showSelectedItemInTooltip={true}
                  isRequired={
                    columns?.ddl_default_billing_department?.column_not_null
                  }
                >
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

            {columns?.ddl_default_billing_department?.column_visibility && (
              <Grid
                xs={12}
                sm={3}
                md={3}
                sx={{
                  order:
                    columns?.ddl_default_billing_department?.column_sequence_no,
                }}
              >
                <SelectRF
                  placeholder="-Select-"
                  label={
                    columns?.ddl_default_billing_department
                      ?.column_display_name_1
                  }
                  name="ddl_billing_department_id"
                  rules={fieldValidations("BILLING_DEPARTMENT")}
                  showSelectedItemInTooltip={true}
                  isRequired={
                    columns?.ddl_default_billing_department?.column_not_null
                  }
                >
                  {!isDepartmentLoading && departmentList.data
                    ? departmentList?.data.map((data: any) => (
                        <Option
                          key={data.department_id}
                          value={data.department_id}
                        >
                          {data.department_name}
                        </Option>
                      ))
                    : null}
                </SelectRF>
              </Grid>
            )}

            {columns?.ddl_item_type?.column_visibility && (
              <Grid
                xs={12}
                sm={2}
                md={2}
                sx={{ order: columns?.ddl_item_type?.column_sequence_no }}
              >
                <SelectRF
                  placeholder="-Select-"
                  label={columns?.ddl_item_type?.column_display_name_1}
                  name="ddl_item_type"
                  rules={fieldValidations("ITEM_TYPE")}
                  isRequired={columns?.ddl_item_type?.column_not_null}
                  showSelectedItemInTooltip={true}
                >
                  {!isItemTypeLoading && itemTypeList.data
                    ? itemTypeList?.data.map((data: any) => (
                        <Option key={data.value} value={data.value}>
                          {data.description}
                        </Option>
                      ))
                    : null}
                </SelectRF>
              </Grid>
            )}

            {columns?.ddl_power_type?.column_visibility &&
              segmentProperties.productFamiliescode == "MEDICINE" && (
                <Grid
                  xs={12}
                  sm={3}
                  md={
                    segmentProperties.productFamiliescode != "MEDICINE" ? 4 : 3
                  }
                  sx={{ order: columns?.ddl_power_type?.column_sequence_no }}
                >
                  <InputRF
                    label={columns?.ddl_power_type?.column_display_name_1}
                    name="txt_power"
                    isRequired={columns?.txt_power_type?.column_not_null}
                    rules={fieldValidations("POWER_NAME")}
                    endDecorator={
                      <SelectRF
                        name="ddl_medicine_type_id"
                        rules={fieldValidations("POWER_TYPE")}
                        sx={inputEndDecorator3CSS}
                        isRequired={columns?.ddl_power_type?.column_not_null}
                        showSelectedItemInTooltip={true}
                        variant="soft"
                        // size="sm"
                      >
                        {!isMedicineTypeLoading && medicineTypeList.data
                          ? medicineTypeList?.data.map((data: any) => (
                              <Option
                                key={data.medicine_type_id}
                                value={data.medicine_type_id}
                              >
                                {data.medicine_type}
                              </Option>
                            ))
                          : null}
                      </SelectRF>
                    }
                  ></InputRF>
                </Grid>
              )}
            {columns?.txt_medicine_name?.column_visibility &&
              segmentProperties.productFamiliescode == "MEDICINE" && (
                <Grid
                  xs={12}
                  sm={3.5}
                  md={3.5}
                  sx={{ order: columns?.txt_medicine_name?.column_sequence_no }}
                >
                  <InputRF
                    label={columns?.txt_medicine_name?.column_display_name_1}
                    name="txt_medicine_name"
                    rules={fieldValidations("MEDICINE_NAME")}
                    isRequired={columns?.txt_medicine_name?.column_not_null}
                  ></InputRF>
                </Grid>
              )}

            {columns?.ddl_hsn_code?.column_visibility &&
              segmentProperties.productFamiliescode == "MEDICINE" && (
                <Grid
                  xs={12}
                  sm={3.5}
                  md={3.5}
                  sx={{ order: columns?.txt_medicine_name?.column_sequence_no }}
                >
                  <AutoCompleteRF<Imedicine>
                    name={"atc_generic"}
                    label={"Generic Name"}
                    // onBlur={handleOnBlur}
                    //optionList={[]
                    endDecorator={
                      <Tooltip title={"Add Generic"}>
                        <IconButton
                          sx={inputEndDecorator2CSS}
                          size="sm"
                          onClick={handleOnAddGeneric}
                        >
                          <AddIcon fontSize="small"></AddIcon>
                        </IconButton>
                      </Tooltip>
                    }
                    apiFn={() => {
                      return `${ApiBaseAddress}${vMasterAPIPath}/v1/EMR/emr_medicine_generic_master/GetGenericMedicineName?status=true`;
                    }}
                    getOptionLabel={(option: Imedicine) =>
                      `${option.generic_name}`
                    }
                    isOptionEqualToValue={(
                      option: Imedicine,
                      value: Imedicine
                    ) => option.generic_name === value.generic_name}
                    renderOption={(propss: any, option: Imedicine) => (
                      <AutocompleteOption {...propss} key={option.generic_name}>
                        {option.generic_name}
                      </AutocompleteOption>
                    )}
                    defaultValue={null}
                  ></AutoCompleteRF>
                </Grid>
              )}
            {columns?.ddl_group_uom?.column_visibility && (
              <Grid
                xs={12}
                sm={3.5}
                md={
                  segmentProperties.productFamiliescode != "MEDICINE"
                    ? 2.5
                    : 3.5
                }
                sx={{ order: columns?.ddl_group_uom?.column_sequence_no }}
              >
                <SelectRF
                  placeholder="-Select-"
                  label={columns?.ddl_group_uom?.column_display_name_1}
                  name="ddl_uom_group_id"
                  rules={fieldValidations("GROUP_UOM")}
                  isRequired={columns?.ddl_group_uom?.column_not_null}
                  showSelectedItemInTooltip={true}
                  disabled={props?.ItemDetailsList?.txt_item_id ? true : false}
                >
                  {!isUomGroupLoading && uomGroupList.data
                    ? uomGroupList?.data.map((data: any) => (
                        <Option
                          key={data.uom_group_id}
                          value={data.uom_group_id}
                        >
                          {data.description}
                        </Option>
                      ))
                    : null}
                </SelectRF>
              </Grid>
            )}
            {columns?.ddl_primary_uom?.column_visibility && (
              <Grid
                xs={12}
                sm={3.5}
                md={
                  segmentProperties.productFamiliescode != "MEDICINE"
                    ? 2.5
                    : 3
                }
                sx={{ order: columns?.ddl_primary_uom?.column_sequence_no }}
              >
                <SelectRF
                  placeholder="-Select-"
                  label={columns?.ddl_primary_uom?.column_display_name_1}
                  name="ddl_primary_uom_id"
                  rules={fieldValidations("PRIMARY_UOM")}
                  showSelectedItemInTooltip={true}
                  isRequired={columns?.ddl_primary_uom?.column_not_null}
                  disabled={props?.ItemDetailsList?.txt_item_id ? true : false}
                >
                  {!isUomLoading && uomLists?.data
                    ? uomLists?.data.map((data: any) => (
                        <Option key={data.uom_id} value={data.uom_id}>
                          {data.uom_display_name}
                        </Option>
                      ))
                    : null}
                </SelectRF>
              </Grid>
            )}

            {columns?.ddl_hsn_code?.column_visibility && (
              <Grid
                xs={12}
                sm={2}
                md={2}
                sx={{ order: columns?.ddl_hsn_code?.column_sequence_no }}
              >
                {/* <SelectRF placeholder='-Select-' label={columns?.ddl_hsn_code?.column_display_name_1} name="atc_hsn"
                          rules={fieldValidations('HSN_CODE')}
                       isRequired={columns?.ddl_hsn_code?.column_not_null}
                       >
                        {
                            !isItemStatusLoading && (itemStatusList.data) ? itemStatusList?.data.map((data: any) =>
                                <Option key={data.id} value={data.id?.toString()}>{data.value}</Option>
                            ) : null
                        }
                    </SelectRF> */}
                <AutoCompleteRF<Ihsn>
                  name={"atc_hsn"}
                  label={columns?.ddl_hsn_code?.column_display_name_1}
                  // onBlur={handleOnBlur}
                  //optionList={[]

                  apiFn={() => {
                    return `${ApiBaseAddress}${vGlobalAPIPath}/v1/FMS/fms_hsn_codes/GetHsnCode?status=true`;
                  }}
                  getOptionLabel={(option: Ihsn) => `${option.hsn_code}`}
                  isOptionEqualToValue={(option: Ihsn, value: Ihsn) =>
                    option.hsn_code === value.hsn_code
                  }
                  renderOption={(propss: any, option: Ihsn) => (
                    <AutocompleteOption {...propss} key={option.hsn_code}>
                      {option.hsn_code}
                    </AutocompleteOption>
                  )}
                  defaultValue={null}
                ></AutoCompleteRF>
              </Grid>
            )}


              {columns?.txt_snomed_code?.column_visibility && (
              <Grid
                xs={12}
                sm={2}
                md={
                  segmentProperties.productFamiliescode != "MEDICINE"
                    ? 1.5
                    : 2
                }
                sx={{ order: columns?.txt_snomed_code?.column_sequence_no }}
              >
                <InputRF
                  label={columns?.txt_snomed_code?.column_display_name_1}
                  name="txt_snomed_code"
                  placeholder="Snomed"
                  // rules={{ ...vsCheckSelect("Product Familye") }}
                ></InputRF>
              </Grid>
            )}
            {columns?.ddl_status?.column_visibility && (
              <Grid
                xs={12}
                sm={1.5}
                md={1.5}
                sx={{ order: columns?.ddl_status?.column_sequence_no }}
              >
                <SelectRF
                  placeholder="-Select-"
                  label={columns?.ddl_status?.column_display_name_1}
                  name="ddl_status_id"
                  rules={fieldValidations("STATUS")}
                  showSelectedItemInTooltip={true}
                  isRequired={columns?.ddl_status?.column_not_null}
                >
                  {!isItemStatusLoading && itemStatusList.data
                    ? itemStatusList?.data.map((data: any) => (
                        <Option key={data.id} value={data.id}>
                          {data.value}
                        </Option>
                      ))
                    : null}
                </SelectRF>
              </Grid>
            )}

            {/* <Grid xs={10} sm={2.5} md={2.5} sx={{paddingTop: "25px"}} >
               
                        <Stack direction={'row'} spacing={0.5}  >
                       
                            <FormLabelAT >{"Status:"}</FormLabelAT>
                            <SwitchRF size='sm' name="swt_report_to_status" 
                                startDecorator={"Inactive"} endDecorator={"Active"}
                            ></SwitchRF>
                        </Stack>
                    </Grid> */}
          </Grid>
          <Grid
            sx={{
              display: "flex",
              "justify- content": "center",
              "row-gap": "20px",
              alignItems: "center",
            }}
            marginBottom={{ xs: 2, sm: 2, md: 0 }}
            justifyContent="center"
            sm={1.4}
            display={"flex"}
            alignItems={"center"}
          >
            <Box>
              {/* <AvatarUploader

                            placeholder={'img'}
                            variant={'circular'}
                            id={'img_patient_profile_image'}

                            // avatar={ employeeId>0 ? getImageFormat('EMP',employeeId):null}
                            isDisabled={false}

                            height={'80px'}
                            width={'80px'}
                            handleOnImageSelect={handleOnImageSelect}>
                        </AvatarUploader> */}
              <AvatarUploader
                uniqueKey={
                  (props?.ItemDetailsList?.txt_item_id as unknown) as string
                }
                variant={"circular"}
                id={"img_profile_image"}
                // isDisabled={updateProperties?.isDisable}
                avatar={
                  // employeeId > 0 ? getImageFormat("EMP", employeeId) :
                  null
                }
                height={"90px"}
                width={"90px"}
                handleOnImageSelect={handleOnImageSelect}
                value={
                  (Number(props?.ItemDetailsList?.txt_item_id) > 0
                    ? ((props?.ItemDetailsList?.txt_item_name ??
                        ("" as unknown)) as string)
                    : ("" as unknown)) as string
                }
                flag="ITEM"
                reference_id={
                  (props?.ItemDetailsList?.txt_item_id as unknown) as string
                }
              ></AvatarUploader>
            </Box>
          </Grid>
        </Grid>
      </LayoutSet1>
      <Ims_items_master_form_generic_model_sgm
        isopen={segmentProperties.isModelopen}
        handleGetModelData={handleGetModelData}
      ></Ims_items_master_form_generic_model_sgm>
    </FormProvider>
  );
};
export default React.memo(IMS_Items_master_form_items_details_segment);
IMS_Items_master_form_items_details_segment.displayName =
  "IMS_Items_master_form_items_details_segment";
