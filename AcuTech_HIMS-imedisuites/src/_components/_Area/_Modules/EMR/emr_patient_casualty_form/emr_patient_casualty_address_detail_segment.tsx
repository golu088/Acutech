"use client";
import * as React from "react";
import {
  FieldErrors,
  FormProvider,
  useFieldArray,
  useForm,
  useFormContext,
} from "react-hook-form";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { Chip, Divider, Grid, IconButton, Stack, Tooltip } from "@mui/joy";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import { SxProps } from "@mui/joy/styles/types";
import { toast } from "react-toastify";
import AddIcon from "@mui/icons-material/Add";
import {
  ICasualtyColumnDetails,
  ICasualtyFormTabDetails,
} from "./Iemr_patient_casualty_section";
import * as allVs from "@acutech_utils/validationSchema";
import Image from "next/image";

type fieldType = "LOCATION_NAME" | "ADDRESS1" | "ZIP_CODE";
export interface IDefaultField {
  txt_location_name?: string;
  txt_address1?: string;
  txt_address2?: string;
  txt_address3?: string;
  txt_landmark?: string;
  ddl_country_id?: number;
  ddl_state_id?: number;
  ddl_district_id?: number;
  txt_city?: string;
  txt_zip_code?: string;
  txt_geo_longitude?: string;
  txt_geo_latitude?: string;
  ddl_address_type_id?: number;
}
interface IDefault {
  addressList: IDefaultField[];
}

const defaultAddress: IDefaultField = {
  txt_location_name: "",
  txt_address1: "",
  txt_address2: "",
  txt_address3: "",
  txt_landmark: "",
  ddl_country_id: 0,
  ddl_state_id: 0,
  ddl_district_id: 0,
  txt_city: "",
  txt_zip_code: "",
  txt_geo_longitude: "",
  txt_geo_latitude: "",
  ddl_address_type_id: 0,
};

const defaultValue: IDefault = {
  addressList: [defaultAddress],
};

interface IAddressType {
  address_type_id: number;
  address_type_code: string;
  description: string;
}
interface IAddressForm {
  columns: ICasualtyColumnDetails | undefined;
  index: number;
  addressTypeList: IAddressType[];
}

interface IAddressForm {
  index: number;
}
const AddressForm = React.memo((props: IAddressForm) => {
  const columns = props?.columns;
  const { control } = useFormContext();
  const index = props?.index;
  const fieldValidations = React.useCallback(
    (flag: fieldType) => {
      const defaultReturn = undefined;

      switch (flag) {
        case "LOCATION_NAME": {
          return columns?.txt_location_name?.column_visibility &&
            columns?.txt_location_name?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_location_name
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_location_name?.column_display_name_1,
                  columns?.txt_location_name?.column_not_null,
                ),
              }
            : defaultReturn;
        }

        case "ADDRESS1": {
          return columns?.txt_address1?.column_visibility &&
            columns?.txt_address1?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_address1
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_address1?.column_display_name_1,
                  columns?.txt_address1?.column_not_null,
                ),
              }
            : defaultReturn;
        }

        case "ZIP_CODE": {
          return columns?.txt_zip_code?.column_visibility &&
            columns?.txt_zip_code?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_zip_code
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_zip_code?.column_display_name_1,
                  columns?.txt_zip_code?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        default: {
          defaultReturn;
        }
      }
    },
    [columns],
  );
  return (
    <Grid container spacing={0.3}>
      {columns?.txt_location_name?.column_visibility && (
        <Grid
          md={3}
          sm={6}
          xs={12}
          sx={{ order: columns?.txt_location_name?.column_sequence_no }}
        >
          <InputRF
            title={columns?.txt_location_name?.column_tool_tip ?? ""}
            rules={fieldValidations("LOCATION_NAME")}
            isRequired={columns?.txt_location_name?.column_not_null}
            sx={{ width: "100%", height: "20px" }}
            label={columns?.txt_location_name?.column_display_name_1}
            autoComplete="off"
            name={`addressList[${index}].txt_location_name`}
          ></InputRF>
        </Grid>
      )}
      {columns?.txt_address1?.column_visibility && (
        <Grid
          md={3}
          sm={6}
          xs={12}
          sx={{ order: columns?.txt_address1?.column_sequence_no }}
        >
          <InputRF
            title={columns?.txt_address1?.column_tool_tip ?? ""}
            label={columns?.txt_address1?.column_display_name_1}
            rules={fieldValidations("ADDRESS1")}
            isRequired={columns?.txt_address1?.column_not_null}
            autoComplete="off"
            name={`addressList[${index}].txt_address1`}
          ></InputRF>
        </Grid>
      )}
      {columns?.txt_address2?.column_visibility && (
        <Grid
          md={3}
          xs={12}
          sm={6}
          sx={{ order: columns?.txt_address2?.column_sequence_no }}
        >
          <InputRF
            title={columns?.txt_address2?.column_tool_tip ?? ""}
            label={columns?.txt_address2?.column_display_name_1}
            autoComplete="off"
            name={`addressList[${index}].txt_address2`}
          ></InputRF>
        </Grid>
      )}
      {columns?.txt_address3?.column_visibility && (
        <Grid
          md={3}
          xs={12}
          sm={6}
          sx={{ order: columns?.txt_address3?.column_sequence_no }}
        >
          <InputRF
            label={columns?.txt_address3?.column_display_name_1}
            title={columns?.txt_address3?.column_tool_tip ?? ""}
            autoComplete="off"
            name={`addressList[${index}].txt_address3`}
          ></InputRF>
        </Grid>
      )}
      {columns?.txt_landmark?.column_visibility && (
        <Grid
          md={3}
          xs={12}
          sm={6}
          sx={{ order: columns?.txt_landmark?.column_sequence_no }}
        >
          <InputRF
            label={columns?.txt_landmark?.column_display_name_1}
            title={columns?.txt_landmark?.column_tool_tip ?? ""}
            autoComplete="off"
            name={`addressList[${index}].txt_landmark`}
          ></InputRF>
        </Grid>
      )}
      {columns?.ddl_country_id?.column_visibility && (
        <Grid
          md={3}
          xs={12}
          sm={6}
          sx={{ order: columns?.ddl_country_id?.column_sequence_no }}
        >
          <SelectRF
            title={columns?.ddl_country_id?.column_tool_tip ?? ""}
            label={columns?.ddl_country_id?.column_display_name_1}
            name={`addressList[${index}].ddl_country_id`}
          ></SelectRF>
        </Grid>
      )}
      {columns?.ddl_state_id?.column_visibility && (
        <Grid
          md={3}
          xs={12}
          sm={6}
          sx={{ order: columns?.ddl_state_id?.column_sequence_no }}
        >
          <SelectRF
            label={columns?.ddl_state_id?.column_display_name_1}
            title={columns?.ddl_state_id?.column_tool_tip ?? ""}
            name={`addressList[${index}].ddl_state_id`}
          ></SelectRF>
        </Grid>
      )}

      {columns?.ddl_district_id?.column_visibility && (
        <Grid
          md={3}
          xs={12}
          sm={6}
          sx={{ order: columns?.ddl_district_id?.column_sequence_no }}
        >
          <SelectRF
            label={columns?.ddl_district_id?.column_display_name_1}
            title={columns?.ddl_district_id?.column_tool_tip ?? ""}
            name={`addressList[${index}].ddl_district_id`}
          ></SelectRF>
        </Grid>
      )}
      {columns?.txt_city?.column_visibility && (
        <Grid
          md={2.5}
          xs={12}
          sm={4}
          sx={{ order: columns?.txt_city?.column_sequence_no }}
        >
          <InputRF
            label={columns?.txt_city?.column_display_name_1}
            title={columns?.txt_city?.column_tool_tip ?? ""}
            autoComplete="off"
            name={`addressList[${index}].txt_city`}
          ></InputRF>
        </Grid>
      )}
      {columns?.txt_zip_code?.column_visibility && (
        <Grid
          md={2}
          xs={12}
          sm={3}
          sx={{ order: columns?.txt_zip_code?.column_sequence_no }}
        >
          <InputRF
            label={columns?.txt_zip_code?.column_display_name_1}
            title={columns?.txt_zip_code?.column_tool_tip ?? ""}
            rules={fieldValidations("ZIP_CODE")}
            isRequired={columns?.txt_zip_code?.column_not_null}
            sx={{ width: "100%", height: "20px" }}
            autoComplete="off"
            name={`addressList[${index}].txt_zip_code`}
          ></InputRF>
        </Grid>
      )}
      {columns?.txt_geo_longitude?.column_visibility && (
        <Grid
          md={2.75}
          xs={12}
          sm={5}
          sx={{ order: columns?.txt_geo_longitude?.column_sequence_no }}
        >
          <InputRF
            label={columns?.txt_geo_longitude?.column_display_name_1}
            title={columns?.txt_geo_longitude?.column_tool_tip ?? ""}
            autoComplete="off"
            name={`addressList[${index}].txt_geo_longitude`}
          ></InputRF>
        </Grid>
      )}
      {columns?.txt_geo_latitude?.column_visibility && (
        <Grid
          md={2.75}
          xs={12}
          sm={6}
          sx={{ order: columns?.txt_geo_latitude?.column_sequence_no }}
        >
          <InputRF
            label={columns?.txt_geo_latitude?.column_display_name_1}
            title={columns?.txt_geo_latitude?.column_tool_tip ?? ""}
            autoComplete="off"
            name={`addressList[${index}].txt_geo_latitude`}
          ></InputRF>
        </Grid>
      )}
      {columns?.ddl_address_type_id?.column_visibility && (
        <Grid
          md={2}
          sm={6}
          xs={12}
          sx={{ order: columns?.ddl_address_type_id?.column_sequence_no }}
        >
          <SelectRF
            label={columns?.ddl_address_type_id?.column_display_name_1}
            title={columns?.ddl_address_type_id?.column_tool_tip ?? ""}
            name={`addressList[${index}].ddl_address_type_id`}
          ></SelectRF>
        </Grid>
      )}
    </Grid>
  );
});

interface IProps {
  tab_casualty_address_detail?: ICasualtyFormTabDetails | undefined;
  layoutSet2Sx?: SxProps;
  handleOnCloseButtonClick?: () => void;
  isCloseButtonVisible?: boolean;
}

const Emr_patient_casualty_address_detail_segment = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const [shouldFocusErrors, setshouldFocusErrors] = React.useState(true);
  const tab_casualty_address_detail = props?.tab_casualty_address_detail;
  const columns = props?.tab_casualty_address_detail?.columns;
  const {
    layoutSet2Sx,
    handleOnCloseButtonClick,
    isCloseButtonVisible = false,
  } = props;
  const formMethods = useForm<IDefault>({
    mode: "onBlur",
    defaultValues: defaultValue,
    shouldFocusError: shouldFocusErrors,
  });
  const {
    getValues,
    reset,
    resetField,
    handleSubmit,
    watch,
    setValue,
    control,
    register,
    setFocus,
    formState: { isValid: fromIsValid },
  } = formMethods;
  const {
    fields: addressList,
    append: addressListAppend,
    remove: removeAddress,
    update: updateAddress,
  } = useFieldArray<IDefault>({
    control,
    name: "addressList",
  });
  const addMoreAddress = () => {
    if (getValues("addressList").length < 5) {
      addressListAppend(defaultAddress);
    }
  };
  // React.useImperativeHandle(ref, () => ({

  //     getData: async () => {
  //         let params: IDefaultField[] = [];
  //         await handleSubmit(
  //             (param: IDefault) => {
  //                 params = param?.addressList;
  //             },
  //             (param: FieldErrors<IDefault>) => {
  // const ar = param?.addressList![0];
  // const fieldError = ar && Object.keys(ar)[0] as unknown as IDefault;
  // const eProperty = fieldError as unknown as keyof FieldErrors<IDefault>;
  // const message = ar && ar[eProperty as keyof IDefaultField]?.message;
  // toast.error(message);
  //             }
  //         )();
  //         return params;
  //     },
  //     crearAll: async () => {
  //         setFocus("addressList");
  //         resetField("addressList");
  //     }

  // }));
  React.useImperativeHandle(ref, () => ({
    getData: async (value: boolean) => {
      let isValidated = true;
      let params: IDefaultField[] = [];
      await handleSubmit(
        (param: IDefault) => {
          params = param?.addressList;
        },
        (param: FieldErrors<IDefault>) => {
          setshouldFocusErrors(value);
          if (value) {
            isValidated = false;
            const ar = param?.addressList![0];
            const fieldError =
              ar && (Object.keys(ar)[0] as unknown as IDefault);
            const eProperty =
              fieldError as unknown as keyof FieldErrors<IDefault>;
            const message = ar && ar[eProperty as keyof IDefaultField]?.message;
            toast.error(message);
          }
        },
      )();
      return { isValidated, params };
    },
    clearAll: async () => {
      reset({ ...defaultValue });
    },
  }));

  //    React.useEffect(() => {
  //       const defCode =
  //         columns?.ddl_country_id?.column_default_value ||
  //         profileMap?.["ORG_DEFAULT_COUNTRY_CODE"];

  //       applyDefault(
  //         countryList?.data,
  //         defCode,
  //         "country_code",
  //         "country_id",
  //         "ddl_country_id",
  //         setValue
  //       );
  //     }, [countryList?.data, columns, profileMap, forceReset]);

  return (
    // <React.Fragment>
    <FormProvider {...formMethods}>
      <LayoutSet2
        title={tab_casualty_address_detail?.tab_display_name_1}
        widgetIcon={
          <Image
            width={20}
            height={20}
            alt="Patient Address"
            src="/images/address_book.svg"
          ></Image>
        }
        toolbar={
          <Stack direction={"row"}>
            {columns?.btn_add?.column_visibility && (
              <Tooltip arrow title={columns?.btn_add?.column_tool_tip}>
                <IconButton
                  size="sm"
                  variant="soft"
                  onClick={() => {
                    addMoreAddress();
                  }}
                >
                  <AddIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            )}
          </Stack>
        }
      >
        <Grid container spacing={1}>
          {addressList?.map((data: IDefaultField, index: number) => {
            return (
              <Grid xs={12} key={data?.ddl_address_type_id}>
                {getValues("addressList").length > 1 && (
                  <Stack spacing={1} direction={"column"}>
                    <Divider sx={{ "--Divider-childPosition": `0%` }}>
                      <Chip
                        variant="soft"
                        sx={{ paddingLeft: "12px", paddingRight: "12px" }}
                        color="primary"
                        size="sm"
                      >
                        Address-{index + 1}
                      </Chip>
                    </Divider>
                  </Stack>
                )}
                <AddressForm
                  index={index}
                  columns={props?.tab_casualty_address_detail?.columns}
                  addressTypeList={[]}
                ></AddressForm>
              </Grid>
            );
          })}
        </Grid>
      </LayoutSet2>
    </FormProvider>
    // </React.Fragment>
  );
};
AddressForm.displayName = "AddressForm";
export default React.memo(Emr_patient_casualty_address_detail_segment);
Emr_patient_casualty_address_detail_segment.displayName =
  "Emr_patient_casualty_address_detail_segment";
