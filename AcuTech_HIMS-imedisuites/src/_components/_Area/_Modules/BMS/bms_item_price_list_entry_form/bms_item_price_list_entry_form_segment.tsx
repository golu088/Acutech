"use client";
import { Grid, Stack } from "@mui/joy";
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import InputRF from "@acutech_lib/InputRF";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import SwitchRF from "@acutech_lib/SwitchRF";
import {
  IItemPriceformData,
  IPriceListFormTabsDetails,
  ISegIds,
} from "./Ibms_item_price_list_entry_form";
import { toast } from "react-toastify";
import * as allVs from "@acutech_utils/validationSchema";
import {
  containerSpacing2CSS,
  CSSTextStyleU1,
} from "@acutech_appearance/customStyle";
import { v4 as uuidv4 } from "uuid";
import { checkTransformCode } from "@acutech_utils/appConstants";
import UpdateButtonContainer, {
  buttonCodes,
} from "@acutech_CONTAINTER/UpdateButtonContainer";
import { InsertUpdatePriceListEP } from "@acutech_WEP_MASTER/BMS/bms_price_listsWEB/bms_price_listsWEB";
interface ISetItemPriceformData {
  reference_id: string;
  created_session_id: number | string | null;
  installation_id: number;
  is_discount_allowed: boolean;
  language_id: number;
  location_id: number;
  max_discount_allowed: number | null;
  price_list_code: string | null;
  price_list_description: string | null;
  price_list_display_name: string | null;
  price_list_id: number | null;
  price_list_name: string | null;
  status: boolean;
  price_org_assignment_id: number;
}
type AdditionalFieldType =
  | "PRICE_LIST_ID"
  | "PRICE_LIST_NAME"
  | "PRICE_LIST_CODE"
  | "PRICE_LIST_DISPLAY_NAME"
  | "DEFAULT_DISCOUNT_ALLOW"
  | "DEFAULT_DISCOUNT_PERCENTAGE"
  | "STATUS"
  | "DESCRIPTION";
interface IProps {
  tab_priceList_details: IPriceListFormTabsDetails;
  formHeadersData: ISetItemPriceformData | null;
  isListFetching: boolean;
  isFormmLoading: boolean;
  priceListRefIdCallback: (
    priceListReferenceId: string,
    priceListId: number | null,
  ) => void;
  updatePriceListId: number;
  updateIds: {
    price_list_id: number;
    price_org_assignment_id: number;
  };
  handleRefetch: () => Promise<void>;
}
const Bms_item_price_list_entry_form = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const tab_priceList_details = props?.tab_priceList_details;
  const columns = props?.tab_priceList_details?.columns;
  const formData = props?.formHeadersData;
  const initValues: IItemPriceformData = {
    reference_id: uuidv4(),
    txt_price_list_code: "",
    txt_price_list_display_name: "",
    txt_price_list_id: 0,
    txt_price_list_name: "",
    txt_description: "",
    swt_default_discount_allow: false,
    txt_default_discount_percentage: null,
    swt_status: true,
    price_org_assignment_id: props?.updateIds?.price_org_assignment_id,
  };
  const formMethods = useForm<IItemPriceformData>({
    defaultValues: initValues,
  });
  console.log("formData==", formData, props?.formHeadersData);
  const {
    handleSubmit,
    watch,
    setValue,
    clearErrors,
    reset,
    getValues,
    formState: { isValid: fromIsValid },
    setFocus,
  } = formMethods;
  const [validProperties, setValidProperties] = React.useState({
    isAction: "",
    isValid: true,
  });
  const [updateProperties, setupdateProperties] = React.useState({
    isDisable: false,
    isCancel: false,
    isEditing: false,
  });
  const [sectionProperties, setSectionProperties] = React.useState({
    isNewLoading: false,
    issaving: false,
    isNewLoading1: false,
    isSavingLoading1: false,
    isSavingLoading2: false,
    isNewLoading2: false,
    sectionKey: uuidv4(),
    isNavigator: false,
    isNavigator1: false,
    iscopy: false,
  });
  React.useEffect(() => {
    setFocus("txt_price_list_name");
  }, []);
  React.useEffect(() => {
    setFocus("txt_price_list_name");
    if (formData) {
      setValue("txt_price_list_code", formData?.price_list_code ?? "");
      setValue(
        "txt_price_list_display_name",
        formData?.price_list_display_name ?? "",
      );
      setValue(
        "txt_price_list_id",
        (formData.price_list_id || props?.updateIds?.price_list_id) ?? 0,
      );
      setValue(
        "price_org_assignment_id",
        formData.price_org_assignment_id ||
          props?.updateIds?.price_org_assignment_id,
      );
      setValue("txt_price_list_name", formData?.price_list_name ?? "");
      setValue("txt_description", formData?.price_list_description ?? "");
      setValue("swt_default_discount_allow", formData?.is_discount_allowed);
      setValue(
        "txt_default_discount_percentage",
        formData?.max_discount_allowed ?? 0,
      );
      setValue("swt_status", formData?.status);
      clearErrors();
    }
  }, [formData]);
  const isDiscountAllow = watch("swt_default_discount_allow");
  const vValue = getValues();
  const price_list_reference_id = vValue.reference_id;
  const price_list_id = vValue.txt_price_list_id;

  React.useEffect(() => {
    props.priceListRefIdCallback(price_list_reference_id, price_list_id);
  }, [price_list_reference_id, price_list_id]);
  React.useEffect(() => {
    if (Number(props?.updatePriceListId) > 0) {
      setupdateProperties((prev) => ({
        ...prev,
        isDisable: true,
        isEditing: false,
      }));
    }
  }, [props?.updatePriceListId]);
  React.useImperativeHandle(
    ref,
    () => ({
      getData: async () => {
        let isValidated = true;
        let param = null;

        await handleSubmit(
          (param1: IItemPriceformData) => {
            param = {
              reference_id: param1?.reference_id,
              txt_price_list_id: Number(param1?.txt_price_list_id),
              price_org_assignment_id: param1?.price_org_assignment_id,
              txt_price_list_code: checkTransformCode(
                param1?.txt_price_list_code,
              ),
              txt_price_list_display_name: param1?.txt_price_list_display_name,
              txt_price_list_name: param1?.txt_price_list_name,
              txt_description: param1?.txt_description,
              swt_default_discount_allow: param1?.swt_default_discount_allow,
              txt_default_discount_percentage: Number(
                param1?.txt_default_discount_percentage,
              ),
              swt_status: param1?.swt_status,
            };
          },
          (param2: FieldErrors<IItemPriceformData>) => {
            isValidated = false;
            param = param2;
            const fieldError = Object.keys(
              param2,
            )[0] as unknown as IItemPriceformData;
            const eProperty =
              fieldError as unknown as keyof FieldErrors<IItemPriceformData>;
            toast.error(param2[eProperty]?.message);
          },
        )();
        return { isValidated, param };
      },
      crearAll: async () => {
        reset(initValues);
        setFocus("txt_price_list_name");
        setupdateProperties((prev) => ({
          ...prev,
          isDisable: false,
          isEditing: false,
        }));
      },
    }),
    [],
  );
  const fieldValidations = React.useCallback(
    (flag: AdditionalFieldType) => {
      let defaultReturn = undefined;
      switch (flag) {
        case "PRICE_LIST_ID": {
          return columns?.txt_price_list_id?.column_visibility &&
            columns?.txt_price_list_id?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_price_list_id
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_price_list_id?.column_display_name_1,
                  columns?.txt_price_list_id?.column_not_null,
                ),
              }
            : defaultReturn;
        }

        case "PRICE_LIST_NAME": {
          return columns?.txt_price_list_name?.column_visibility &&
            columns?.txt_price_list_name?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_price_list_name
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_price_list_name?.column_display_name_1,
                  columns?.txt_price_list_name?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "PRICE_LIST_CODE": {
          return columns?.txt_price_list_code?.column_visibility &&
            columns?.txt_price_list_code?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_price_list_code
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_price_list_code?.column_display_name_1,
                  columns?.txt_price_list_code?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "PRICE_LIST_DISPLAY_NAME": {
          return columns?.txt_price_list_display_name?.column_visibility &&
            columns?.txt_price_list_display_name?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_price_list_display_name
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_price_list_display_name?.column_display_name_1,
                  columns?.txt_price_list_display_name?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "DEFAULT_DISCOUNT_ALLOW": {
          return columns?.swt_default_discount_allow?.column_visibility &&
            columns?.swt_default_discount_allow?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.swt_default_discount_allow
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.swt_default_discount_allow?.column_display_name_1,
                  columns?.swt_default_discount_allow?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "DEFAULT_DISCOUNT_PERCENTAGE": {
          return columns?.txt_default_discount_percentage?.column_visibility &&
            columns?.txt_default_discount_percentage
              ?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_default_discount_percentage
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_default_discount_percentage
                    ?.column_display_name_1,
                  columns?.txt_default_discount_percentage?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "STATUS": {
          return columns?.swt_status?.column_visibility &&
            columns?.swt_status?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.swt_status
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.swt_status?.column_display_name_1,
                  columns?.swt_status?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "DESCRIPTION": {
          return columns?.txt_description?.column_visibility &&
            columns?.txt_description?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_description
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_description?.column_display_name_1,
                  columns?.txt_description?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        default:
          defaultReturn;
      }
    },
    [columns],
  );
  React.useEffect(() => {
    if (Number(props?.updatePriceListId) > 0) {
      setValue("txt_price_list_id", props?.updatePriceListId);
    } else {
      setValue("txt_price_list_id", 0);
    }
  }, [props?.updatePriceListId]);
  const UpdateButtonRef = React.useRef(null);
  const listDisplayName = watch("txt_price_list_display_name");
  console.log("listDisplayName11", columns?.txt_price_list_display_name);
  const segmentDisable = (
    disabled?: boolean,
    isCancel?: boolean,
    isEditing?: boolean,
  ) => {
    setupdateProperties((prev) => ({
      ...prev,
      isDisable: disabled ?? false,
      isCancel: isCancel ?? false,
      isEditing: isEditing ?? false,
    }));
  };
  const handleOnUpdateClick = async () => {
    setSectionProperties((prev) => ({
      ...prev,
      isSavingLoading1: true,
    }));
    let isValidated = true;
    let param = null;
    await handleSubmit(
      (param1: IItemPriceformData) => {
        param = {
          reference_id: param1?.reference_id,
          txt_price_list_id: Number(param1?.txt_price_list_id),
          price_org_assignment_id: param1?.price_org_assignment_id,
          txt_price_list_code: checkTransformCode(param1?.txt_price_list_code),
          txt_price_list_display_name: param1?.txt_price_list_display_name,
          txt_price_list_name: param1?.txt_price_list_name,
          txt_description: param1?.txt_description,
          swt_default_discount_allow: param1?.swt_default_discount_allow,
          txt_default_discount_percentage: Number(
            param1?.txt_default_discount_percentage,
          ),
          swt_status: param1?.swt_status,
        };
      },
      (param2: FieldErrors<IItemPriceformData>) => {
        isValidated = false;
        param = param2;
        const fieldError = Object.keys(
          param2,
        )[0] as unknown as IItemPriceformData;
        const eProperty =
          fieldError as unknown as keyof FieldErrors<IItemPriceformData>;
        toast.error(param2[eProperty]?.message);
      },
    )();
    if (param === undefined || param === null || !isValidated) {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading1: false,
      }));
      setupdateProperties((prev) => ({
        ...prev,
        isDisable: false,
        isEditing: true,
      }));

      return;
    }

    const request = {
      flag_for: "",
      json_bms_price_list: JSON.stringify([param]),
      json_bms_item_price_lists: "[]",
      web_page_url: window.location.pathname.substring(1),
      status: true,
      user_id: 0,
      session_id: "",
      language_id: 0,
      location_id: 1,
      installation_id: 0,
      org_id: 5,
      json_filter: "",
    };
    try {
      setSectionProperties((prev) => ({ ...prev, isSavingLoading1: true }));

      let res = await InsertUpdatePriceListEP(request);
      // console.log("jsonobj", jsonobj);

      toast[res.action as "success" | "error"](res?.title || res?.error);
      if (res?.action === "success") {
        setSectionProperties((prev) => ({
          ...prev,
          isSavingLoading1: false,
          isNavigator: true,
          isNavigator1: true,
        }));
        setupdateProperties((prev) => ({
          ...prev,
          isDisable: true,
          isEditing: false,
        }));

        setValidProperties((x) => ({
          ...x,
          isValid: true,
          isAction: "success",
        }));
        props?.handleRefetch();
        //props?.refreshSaveApis();
      } else {
        setValidProperties((x) => ({
          ...x,
          isValid: false,
          isAction: "",
        }));
      }
    } catch (error) {
      toast.error("Something went wrong during update!");
    } finally {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading1: false,
      }));
    }
  };
  const handleOnSubheaderButtonClick = (flag: buttonCodes, value: string) => {
    if (flag === "UPDATE") {
      handleOnUpdateClick();
    }
  };

  return (
    <FormProvider {...formMethods}>
      <LayoutSet1
        title={tab_priceList_details?.tab_display_name_1}
        subtitle=""
        toolbar={
          Number(props?.updatePriceListId) > 0 && (
            <UpdateButtonContainer
              handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
              id={Number(props?.updatePriceListId)}
              P_ButtonSet={{
                isUpdateVisible: true,
                isEditVisible: true,
                // isEditVisible: true,
                isCancelVisible: true,
                isUpdateLoading: sectionProperties.isSavingLoading1,
                // isEditLoading: false,
                // isCancelLoading: false,
              }}
              is_Disable={segmentDisable}
              is_Valid={{
                valid: validProperties?.isValid,
                action: validProperties?.isAction,
              }}
              ref={UpdateButtonRef}
            ></UpdateButtonContainer>
          )
        }
        // isLoading={
        //   props.isFormmLoading ? props.isFormmLoading : props.isListFetching
        // }
      >
        <Grid container sx={containerSpacing2CSS}>
          {columns?.txt_price_list_id?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              md={6}
              lg={4}
              sx={{ order: columns?.txt_price_list_id?.column_sequence_no }}
            >
              <InputRF
                name={"txt_price_list_id"}
                title={columns?.txt_price_list_id?.column_tool_tip ?? ""}
                label={columns?.txt_price_list_id?.column_display_name_1}
                placeholder={
                  columns?.txt_price_list_id?.column_place_holder ?? ""
                }
                tabIndex={columns?.txt_price_list_id?.column_sequence_no + 1}
                rules={fieldValidations("PRICE_LIST_ID")}
                isRequired={columns?.txt_price_list_id?.column_not_null}
                disabled={true}
              ></InputRF>
            </Grid>
          )}
          {columns?.txt_price_list_name?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              md={6}
              lg={4}
              sx={{ order: columns?.txt_price_list_name?.column_sequence_no }}
            >
              <InputRF
                name={"txt_price_list_name"}
                disabled={updateProperties?.isDisable}
                title={columns?.txt_price_list_name?.column_tool_tip ?? ""}
                label={columns?.txt_price_list_name?.column_display_name_1}
                placeholder={
                  columns?.txt_price_list_name?.column_place_holder ?? ""
                }
                tabIndex={columns?.txt_price_list_name?.column_sequence_no + 1}
                rules={fieldValidations("PRICE_LIST_NAME")}
                isRequired={columns?.txt_price_list_name?.column_not_null}
                onBlur={(event: React.BaseSyntheticEvent) => {
                  if (
                    props?.updateIds?.price_list_id === 0 &&
                    listDisplayName === ""
                  ) {
                    setValue("txt_price_list_display_name", event.target.value);
                  }
                }}
              ></InputRF>
            </Grid>
          )}
          {columns?.txt_price_list_code?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              md={6}
              lg={4}
              sx={{ order: columns?.txt_price_list_code?.column_sequence_no }}
            >
              <InputRF
                inputSx={CSSTextStyleU1}
                disabled={updateProperties?.isDisable}
                name={"txt_price_list_code"}
                title={columns?.txt_price_list_code?.column_tool_tip ?? ""}
                label={columns?.txt_price_list_code?.column_display_name_1}
                placeholder={
                  columns?.txt_price_list_code?.column_place_holder ?? ""
                }
                tabIndex={columns?.txt_price_list_code?.column_sequence_no + 1}
                rules={fieldValidations("PRICE_LIST_CODE")}
                isRequired={columns?.txt_price_list_code?.column_not_null}
              ></InputRF>
            </Grid>
          )}
          {columns?.txt_price_list_display_name?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              md={6}
              lg={4}
              sx={{
                order: columns?.txt_price_list_display_name?.column_sequence_no,
              }}
            >
              <InputRF
                name={"txt_price_list_display_name"}
                disabled={updateProperties?.isDisable}
                title={
                  columns?.txt_price_list_display_name?.column_tool_tip ?? ""
                }
                label={
                  columns?.txt_price_list_display_name?.column_display_name_1
                }
                placeholder={
                  columns?.txt_price_list_display_name?.column_place_holder ??
                  ""
                }
                tabIndex={
                  columns?.txt_price_list_display_name?.column_sequence_no + 1
                }
                rules={fieldValidations("PRICE_LIST_DISPLAY_NAME")}
                isRequired={
                  columns?.txt_price_list_display_name?.column_not_null
                }
              ></InputRF>
            </Grid>
          )}

          {columns?.swt_default_discount_allow?.column_visibility && (
            <Grid
              xs={6}
              sm={6}
              md={3}
              lg={2}
              sx={{
                order: columns?.swt_default_discount_allow?.column_sequence_no,
              }}
            >
              <Stack
                direction={"column"}
                sx={{
                  display: "flex",
                }}
              >
                <FormLabelAT>
                  {columns?.swt_default_discount_allow?.column_display_name_1}
                </FormLabelAT>
                <SwitchRF
                  disabled={updateProperties?.isDisable}
                  tabIndex={
                    columns?.swt_default_discount_allow?.column_sequence_no + 1
                  }
                  sx={{ display: "flex", alignSelf: "start" }}
                  size="sm"
                  name="swt_default_discount_allow"
                  startDecorator={
                    columns?.swt_default_discount_allow?.column_display_name_2
                  }
                  endDecorator={
                    columns?.swt_default_discount_allow?.column_display_name_3
                  }
                ></SwitchRF>
              </Stack>
            </Grid>
          )}
          {columns?.txt_default_discount_percentage?.column_visibility && (
            <Grid
              xs={6}
              sm={6}
              md={3}
              lg={2}
              sx={{
                order:
                  columns?.txt_default_discount_percentage?.column_sequence_no,
              }}
            >
              {isDiscountAllow && (
                <InputRF
                  disabled={updateProperties?.isDisable}
                  name={"txt_default_discount_percentage"}
                  title={
                    columns?.txt_default_discount_percentage?.column_tool_tip ??
                    ""
                  }
                  isRequired={
                    columns?.txt_default_discount_percentage?.column_not_null
                  }
                  label={
                    columns?.txt_default_discount_percentage
                      ?.column_display_name_1
                  }
                  placeholder={
                    columns?.txt_default_discount_percentage
                      ?.column_place_holder ?? ""
                  }
                  tabIndex={
                    columns?.txt_default_discount_percentage
                      ?.column_sequence_no + 1
                  }
                  type="number"
                  rules={fieldValidations("DEFAULT_DISCOUNT_PERCENTAGE")}
                ></InputRF>
              )}
            </Grid>
          )}
          {columns?.swt_status?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              md={6}
              lg={4}
              sx={{ order: columns?.swt_status?.column_sequence_no }}
            >
              <Stack
                direction={"column"}
                sx={{
                  display: "flex",
                }}
              >
                <FormLabelAT>
                  {columns?.swt_status?.column_display_name_1}
                </FormLabelAT>
                <SwitchRF
                  disabled={updateProperties?.isDisable}
                  tabIndex={columns?.swt_status?.column_sequence_no + 1}
                  sx={{ display: "flex", alignSelf: "start" }}
                  size="sm"
                  name="swt_status"
                  startDecorator={columns?.swt_status?.column_display_name_2}
                  endDecorator={columns?.swt_status?.column_display_name_3}
                ></SwitchRF>
              </Stack>
            </Grid>
          )}

          {columns?.txt_description?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              md={12}
              sx={{ order: columns?.txt_description?.column_sequence_no }}
            >
              <TextAreaRF
                disabled={updateProperties?.isDisable}
                name={"txt_description"}
                title={columns?.txt_description?.column_tool_tip ?? ""}
                label={columns?.txt_description?.column_display_name_1}
                placeholder={
                  columns?.txt_description?.column_place_holder ?? ""
                }
                tabIndex={columns?.txt_description?.column_sequence_no + 1}
                rules={fieldValidations("DESCRIPTION")}
                isRequired={columns?.txt_description?.column_not_null}
              ></TextAreaRF>
            </Grid>
          )}
        </Grid>
      </LayoutSet1>
    </FormProvider>
  );
};
export default React.memo(Bms_item_price_list_entry_form);
Bms_item_price_list_entry_form.displayName = "Bms_item_price_list_entry_form";
