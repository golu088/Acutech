"use client";
import {
  containerSpacing2CSS,
  headerStackFluid1CSS
} from "@acutech_appearance/customStyle";
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import ButtonContainer, { buttonCodes } from "@acutech_CONTAINTER/ButtonContainer";
import { AutocompleteOption, Button, Card, Grid, Option, Stack, Tooltip, Typography } from "@mui/joy";
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import Image from "next/image";
import NavigatorContainer from "@acutech_CONTAINTER/NavigatorContainer";
import Bms_credit_memo_grid_segment from "./bms_credit_memo_grid_segment";
import Bms_credit_memo_bill_detail_seg, { IBillDetailSegRef } from "./bms_credit_memo_bill_detail_seg";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { SVG_Female_Icon, SVG_Male_Icon } from "../../../_Svgs/CustomSvg";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
import PatientSearchRF, { IRegistrationSearchReasult } from "@acutech_lib/PatientSearchRF";
import { ApiBaseAddress } from "../../../../../_app_config/acutech_system_config";
import { vGlobalAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import Bms_credit_memo_navigator_seg from "./bms_credit_memo_navigator_seg";
import { useQuery } from "@tanstack/react-query";
import { GetBillAmountDetailEP, GetCreditMemoItemDetailEP, InsertUpdateCreditMemoEP } from "@acutech_WEP_FORMS/BMS/bms_billing_linesWEB/bms_billing_linesWEB";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import { FormatDateTIME, GlobalDateTimeFormat } from "@acutech_utils/appConstants";
import { v4 as uuidv4 } from "uuid";
import { toast } from "react-toastify";
import Bms_credit_memo_details_seg, { IDefault } from "./bms_credit_memo_details_seg";
import Bms_credit_memo_griddetails_seg from "./bms_credit_memo_griddetails_seg";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import { vsCheckAutoComplete, vsCheckDiscription, vsCheckSelect } from "@acutech_utils/validationSchema";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import {
  arrow,
  autoUpdate,
  flip,
  FloatingArrow,
  FloatingFocusManager,
  offset,
  shift,
  useClick,
  useDismiss,
  useFloating,
  useInteractions,
  useRole,
} from "@floating-ui/react";
import CloseIcon from "@mui/icons-material/Close";
import DoneIcon from "@mui/icons-material/Done";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import CancelIcon from "@mui/icons-material/Cancel";
import { GetEmployeesAgainstEmpTypeEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employees";
import { IEmployees1 } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/Iems_employeesWEB";
import SelectRF from "@acutech_lib/SelectRF";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { IQuickCode } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/Isym_quick_codesWEB";
import ATAlert, { IATAlertStatusItem } from "@acutech_lib/ATAlert";
import { format } from "date-fns";
import { toastAT } from "@acutech_lib/ToastAT";
import Fds_patient_opd_details_template_seg from "@acutech_modules/FDS/fds_templates/fds_patient_opd_details_template_seg";
import { IGetMemoOPDDetails } from "@acutech_WEP_GLOBAL/FDS/fds_patient_detailsWEB/Ifds_patient_detailsWEB";
import { GetCreditMemoItemReportEP } from "@acutech_WEP/Report/BMS/bms_billing_linesWEB/bms_billing_linesWEB";
ModuleRegistry.registerModules([AllCommunityModule]);
interface IProps {
  userPermission: IPermissionData | undefined;
  billing_header_id: number | null;
}
interface IItemDetailsRef {
  clearAll: () => void;
  getData: () => any[];
}
interface IDefaultValue {
  atc_search_result?: IRegistrationSearchReasult;
  dt_from_date?: string | Date | null;
  dt_to_date?: string | Date | null;
  cancel_remark?: string;
  atc_approved_by?: IEmployees1 | null;
  ddl_cancellation_reason_codes?: string;
}
const defaultValues: IDefaultValue = {
  atc_search_result: { search_flag: "OPD_BILL_NUMBER_CREDIT", patient_details: null },
  dt_from_date: new Date(),
  dt_to_date: new Date(),
  atc_approved_by: null,
  cancel_remark: '',
  ddl_cancellation_reason_codes: "",
};
export type IData = {
  isValidated: boolean;
  param: IDefault;
};

interface ICreditMemoRef {
  getData: () => IData;
  clearAll: () => boolean;
}
const Bms_credit_memo_section = ({
  ref,
  ...props
}: IProps & {
  ref?: React.RefObject<unknown>;
}) => {
  const [checkSelected, setCheckSelected] = React.useState<boolean>(false);
  const [isNav, setIsNav] = React.useState<boolean>(false);
  const [billingHeaderId, setBillingHeaderId] = React.useState<Number | null>(props?.billing_header_id);
  const ItemDetailsRef = React.useRef<IItemDetailsRef>(null);
  const CreditMemoRef = React?.useRef<ICreditMemoRef>(null);
  const [patientDetail, setPatientsDetail] = React.useState<IGetMemoOPDDetails | null>(null);
  const [ItemData, setItemData] = React.useState<any[]>();
  const [sectionProperty, setSectionProperties] = React.useState({
    isNewLoading: false,
    isSavingLoading: false,
    isNavigator: false,
    sectionKey: uuidv4(),
    isprintLoading: false

  });
  const billDetailRef = React.useRef<IBillDetailSegRef | null>(null);
  const formMethods = useForm({
    mode: "onBlur",
    defaultValues: defaultValues,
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
  const WatchPatient = watch("atc_search_result");
  const FromDate = watch("dt_from_date");
  const ToDate = watch("dt_to_date");
  const patient_detail = React.useMemo(
    () => WatchPatient?.patient_details,
    [WatchPatient?.patient_details]
  );
  // !--cancel FLOATING UI--------------------
  const [isOpen, setIsOpen] = React.useState(false);
  const [
    referenceElement,
    setReferenceElement,
  ] = React.useState<HTMLButtonElement | null>(null);
  const arrowRef = React.useRef(null);
  const { refs, floatingStyles, context } = useFloating({
    open: isOpen,
    middleware: [
      offset(5),
      flip({
        fallbackAxisSideDirection: "end",
        padding: 5,
      }),
      shift({ padding: 5 }),
      arrow({
        element: arrowRef,
      }),
    ],
    whileElementsMounted: autoUpdate,
  });
  const click = useClick(context);
  const dismiss = useDismiss(context);
  const role = useRole(context);
  const { getReferenceProps, getFloatingProps } = useInteractions([
    click,
    dismiss,
    role,
  ]);
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setIsOpen((prev) => !prev);
    setReferenceElement(event.currentTarget);
  };

  const handleClose = () => {
    setIsOpen(false);
  };
  // !-------------------------------------------------------

  const handleGetpatientDetail = React.useCallback(async (vPatientData: IGetMemoOPDDetails) => {
    await setPatientsDetail(vPatientData);
  }, [patientDetail],
  );
  const handleItemDetail = React.useCallback(
    async (ItemData: any[]) => { await setItemData(ItemData); }, [],);
  const {
    isLoading: ItemDetailLoading,
    error: ItemDetailErrors,
    isFetching: ItemDetailFetching,
    data: ItemDetailData,
    refetch: ItemDetaildataref,
  } = useQuery({
    queryKey: ["ItemDetailData", patient_detail?.reference_number, patientDetail?.credit_memo_number],
    enabled: patient_detail?.reference_number !== '',
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetCreditMemoItemDetailEP(
        "",
        isNav ? patientDetail?.credit_memo_number : patient_detail?.reference_number,
        '',
        true,
        5,
        1,
      );
    },
  });
  const { data: employeeList } = useQuery({
    queryKey: ["employeeList", "Bms_billing_cancellation_content"],
    queryFn: async () => {
      return await GetEmployeesAgainstEmpTypeEP(
        0,
        "",
        0,
        "DOC",
        0,
        "",
        "",
        true,
        5,
        1
      );
    },
  });
  const { data: reasonList } = useQuery({
    queryKey: ["BMS_CREDIT_CANCELATION_REASON"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetQuickCodesEP(
        "BMS_BILLING_CANCELATION_REASON",
        true,
        5,
        1
      );
      return res?.data;
    },
  });


  const {
    isLoading: BillAmountLoading,
    error: BillAmountErrors,
    isFetching: BillAmountFetching,
    data: BillAmountData,
    refetch: BillAmountdataref,
  } = useQuery({
    queryKey: ["BillAmountData", billingHeaderId],
    enabled: Number(billingHeaderId) > 0,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetBillAmountDetailEP(
        patient_detail?.patient_encounter_id ?? '',
        Number(billingHeaderId),
        0,
        "",
        "",
        true,
        5,
        1,
      );
    },
  });

  const getPermission = React.useMemo(() => {
    return {
      add_allowed: props?.userPermission?.add_allowed ?? false,
      update_allowed: props?.userPermission?.update_allowed ?? false,
      delete_allowed: props?.userPermission?.delete_allowed ?? false,
      print_allowed_allowed: props?.userPermission?.print_allowed ?? false,
      cancel_allowed: props?.userPermission?.cancel_allowed ?? false,
    };
  }, [props?.userPermission]);
  const jsonFilter = React.useMemo(() => {
    return {
      from_date: FormatDateTIME(FromDate)?.split(' ')[0] ?? "",
      to_date: FormatDateTIME(ToDate)?.split(' ')[0] ?? ""
    };
  }, [FromDate, ToDate]);
  const handleOnSubheaderButtonClick = async (flag: buttonCodes, value: string) => {
    if (flag === "SAVE") {
      await onHandleSaveButton();
    } else if (flag === "NEW") {
      await onHandleClaerButton();
    }
    else if (flag === "PRINT") {
      await onHandlePrintClick();
    }
  };
  const onHandleClaerButton = async () => {

    setSectionProperties((prev) => ({
      ...prev,
      isNewLoading: true,
      isNavigator: false,
      sectionKey: uuidv4(),

    }));
    setBillingHeaderId(null);
    setPatientsDetail(null)

    reset({
      atc_search_result: { search_flag: "OPD_BILL_NUMBER_CREDIT", patient_details: null },
      dt_from_date: new Date(),
      dt_to_date: new Date()
    });
    setIsNav(false);
    new Promise((resolve) => setTimeout(resolve, 0));

    window.history.replaceState(null, "", window.location.pathname);
    ItemDetailsRef.current?.clearAll();
    CreditMemoRef?.current?.clearAll();
    billDetailRef?.current?.reset();
    setSectionProperties((prev) => ({
      ...prev,
      isNewLoading: false,
      isNavigator: false,
    }));
    setCheckSelected(true);
  }
  const onHandleSaveButton = async () => {
    if (!patient_detail || !patient_detail?.reference_number) {
      toast.error("Please select bill number");
      setSectionProperties((prev) => ({ ...prev, isSavingLoading: false }));
      return;
    }

    const ItemDetails = await ItemDetailsRef?.current?.getData();

    if (ItemDetails === null) {
      setSectionProperties((prev) => ({ ...prev, isSavingLoading: false }));
      return;
    }

    if (!ItemDetails || ItemDetails.length === 0) {
      toast.error("Please select at least one item");
      setSectionProperties((prev) => ({ ...prev, isSavingLoading: false }));
      return;
    }

    // Yahan tak sirf tab aayega jab ItemDetails valid hai
    const CreditMemoDetails = await CreditMemoRef.current?.getData();
    if (
      CreditMemoDetails === undefined ||
      CreditMemoDetails === null ||
      CreditMemoDetails.isValidated === false
    ) {
      setSectionProperties((prev) => ({ ...prev, isSavingLoading: false }));
      return;
    }


    const paymentReturnData = billDetailRef.current?.getData();
    const paramData = CreditMemoDetails.param;
    const jsonobj = {

      json_item_list: JSON.stringify(ItemDetails ?? null),
      json_creditmemo_details: JSON.stringify([
        {
          ...paramData
          , dt_creditmemo_date: FormatDateTIME(paramData?.dt_creditmemo_date)
        },
      ]),
      json_payment_return_details: paymentReturnData?.json_payment_return_details
        ? JSON.stringify(
          (typeof paymentReturnData.json_payment_return_details === "string"
            ? JSON.parse(paymentReturnData.json_payment_return_details)
            : paymentReturnData.json_payment_return_details
          )?.map((item: any) => ({
            ...item,
            ddl_payment_mode_id: Number(paymentReturnData?.ddl_payment_mode_id ?? 0),
            txt_payment_return_amount: paymentReturnData?.txt_payment_return_amount ?? 0,
          }))
        )
        : null,
      flag: '',
      web_page_url: window.location.pathname.substring(1),
      status: true,
      user_id: 1,
      session_id: "",
      language_id: 0,
      location_id: 0,
      installation_id: 1,
      org_id: 5,
      json_filter: "",
    };
    console.log("JsonData", jsonobj)
    try {
      setSectionProperties((prev) => ({ ...prev, isSavingLoading: true }));
      const res = await InsertUpdateCreditMemoEP(jsonobj);
      toast[res.action as "success"](res?.title);

      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
        isNavigator: true,
      }));

      if (res?.data?.billing_header_id > 0) {
        const newUrl = `/BMS/bms_credit_memo?billing_header_id=${res?.data?.billing_header_id}`;
        window.history.replaceState(null, "", newUrl);
        setIsNav(true)
        await ItemDetaildataref();
        await BillAmountdataref();
      }
    } catch (error) {
      toast.error("something went wrong");
    } finally {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
      }));
    }
  };
  const onHandleItemClick = React.useCallback((is_nav: boolean) => {
    setIsNav(is_nav);
  }, [isNav]);
  React.useEffect(() => {
    if (!patient_detail && patient_detail === null && !billingHeaderId) {

      setPatientsDetail(null);
      ItemDetailsRef?.current?.clearAll();
      window.history.replaceState(null, "", window.location.pathname);
    }
  }, [patient_detail, billingHeaderId]);
  React.useEffect(() => {

    if (billingHeaderId && Number(billingHeaderId) > 0 && patientDetail !== null) {
      const vPatient =
      {
        "patient_name": patientDetail?.patient_name ?? "",
        "reference_number": patientDetail?.opd_billing_number ?? "",
        "billing_header_id": billingHeaderId || 0,
      }


      setValue("atc_search_result", {
        search_flag: "OPD_BILL_NUMBER_CREDIT",
        patient_details: vPatient as any,
      });
    }

  }, [billingHeaderId, patientDetail]);

  React.useEffect(() => {
    if (ItemDetailData?.data !== null && ItemDetailData?.data) {
      setCheckSelected(false);
      // setBillingHeaderId(ItemDetailData?.data?.[0]?.billing_header_id)

    }
  }, [ItemDetailData?.data]);
  React.useEffect(() => {
    if (patient_detail?.billing_header_id) {
      setBillingHeaderId(Number(patient_detail?.billing_header_id))
    }
  }, [patient_detail]);
  React.useEffect(() => {
    if (props?.billing_header_id && props?.billing_header_id > 0) {
      setBillingHeaderId(props?.billing_header_id)
    }
  }, [props?.billing_header_id])
  const handleOnCancel = React.useCallback(

    async (vValue: IDefaultValue) => {
      const CreditMemoDetails = await CreditMemoRef.current?.getData();
      const paramData = CreditMemoDetails?.param;
      const jsonobj = {

        json_item_list: null,
        json_creditmemo_details: JSON.stringify([
          {
            ...paramData
            , dt_creditmemo_date: FormatDateTIME(paramData?.dt_creditmemo_date),
            ddl_approved_by_id: vValue?.atc_approved_by?.employee_id,
            status: "Cancel",
            remarks: vValue?.cancel_remark,
            billing_header_id: billingHeaderId,
            cancelation_reason_codes: vValue?.ddl_cancellation_reason_codes,
          },
        ]),
        json_payment_return_details: null,
        flag: 'CREDIT_CANCEL',
        web_page_url: window.location.pathname.substring(1),
        status: true,
        user_id: 1,
        session_id: "",
        language_id: 0,
        location_id: 0,
        installation_id: 1,
        org_id: 5,
        json_filter: "",
      };
      console.log("JsonData", jsonobj)

      try {
        setSectionProperties((prev) => ({ ...prev, isSavingLoading: true }));
        const res = await InsertUpdateCreditMemoEP(jsonobj);
        toastAT[res.action as "success"]({
          title: res?.title,
          description: res?.message?.description,
        });
        setSectionProperties((prev) => ({
          ...prev,
          isSavingLoading: false,
          isNavigator: true,
        }));

        if (res.action === "success") {
          handleClose();
          await ItemDetaildataref();
          await BillAmountdataref();
        }
      } catch (error) {
        toast.error("something went wrong");
      } finally {
        setSectionProperties((prev) => ({
          ...prev,
          isSavingLoading: false,
        }));
      }
    }, [patient_detail]);
  const onHandleSubmitClick = React.useCallback(async () => {
    await handleSubmit(
      (param: IDefaultValue) => {
        handleOnCancel(param);
      },
      (param: FieldErrors<IDefaultValue>) => {
        const fieldError = (Object.keys(
          param
        )[0] as unknown) as keyof FieldErrors<IDefaultValue>;
        toast.error(param[fieldError]?.message as string);
      }
    )();
  }, [handleOnCancel]);
  const mCreditDetails = React.useMemo(() => {
    if (ItemDetailData && ItemDetailData.data) {
      const vCredit = ItemDetailData.data;

      return {
        ddl_credit_reason: vCredit?.credit_reason ?? '',
        txt_remarks: vCredit?.remarks ?? "",
        dt_creditmemo_date: isNav === true ? new Date(vCredit?.billing_date) : new Date()
      };
    }
  }, [ItemDetailData?.data]);
  const alertStatuses = React.useMemo<IATAlertStatusItem[]>(() => {
    const statuses: IATAlertStatusItem[] = [];

    if (
      isNav &&
      ItemDetailData?.data?.status === "Cancel"
    ) {
      statuses.push({
        status: ItemDetailData?.data?.status,
        tooltip: (
          <Stack sx={{ gap: 0.5, p: 0.5 }}>
            <Typography
              level="body-xs"
              sx={{ fontWeight: "bold" }}
            >
              Bill has been cancelled
            </Typography>

            {ItemDetailData?.data?.cancelled_by_user_name && (
              <Typography level="body-xs">
                <b>Cancelled By :</b>{" "}
                {ItemDetailData?.data?.cancelled_by_user_name}
              </Typography>
            )}

            {ItemDetailData?.data?.approved_by_employee_name && (
              <Typography level="body-xs">
                <b>Approved By :</b>{" "}
                {ItemDetailData?.data?.approved_by_employee_name}
              </Typography>
            )}

            {ItemDetailData?.data?.cancel_reason && (
              <Typography level="body-xs">
                <b>Reason :</b> {ItemDetailData?.data?.cancel_reason}
              </Typography>
            )}

            {ItemDetailData?.data?.cancel_on && (
              <Typography level="body-xs">
                <b>Cancelled On :</b>{" "}
                {format(
                  new Date(ItemDetailData?.data?.cancel_on),
                  GlobalDateTimeFormat(),
                )}
              </Typography>
            )}
          </Stack>
        )
      })

    }

    return statuses;
  }, [isNav, ItemDetailData?.data]);
  const getUrl = async (data: any) => {
    let Pdfdata = await GetCreditMemoItemReportEP({
      web_page_url: "BMS/bms_credit_memo",
      billing_header_id: billingHeaderId ?? data?.billling_header_id,
      web_page_id: 0,
      report_code: "OPD_CREDIT_MEMO_PRINT",
      argument_one: "",
      flag: "OPD",
      user_id: 0,
      status: true,
      org_id: 5,
      installation_id: 1,
      json_filter: '',

      location_id: 0,
    });

    return URL.createObjectURL(Pdfdata.body as Blob);
  };

  const onHandlePrintClick = async () => {
    try {
      setSectionProperties((prev) => ({ ...prev, isprintLoading: true }));
      const { data } = await ItemDetaildataref();

      if (!data) {
        toast.error("Physical details not found");
        return;
      }
      let url = await getUrl(data);

      const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
      if (isMobile) {
        window.open(url, "_blank");
      } else {
        const printJS = await import("print-js").then((mod) => mod.default);
        printJS({ printable: url, type: "pdf" });
      }

      URL.revokeObjectURL(url);
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSectionProperties((prev) => ({ ...prev, isprintLoading: false }));
    }
  };

  return (
    <React.Fragment>
      <FormProvider {...formMethods}>
        <Stack sx={{ flexDirection: "row", gap: "12px" }}>
          <Stack sx={{ flexDirection: "column", gap: "12px", flex: 1 }}>
            <ActionContainer renderFilters={undefined} renderMain={undefined}>
              <Stack about="actionstack" sx={headerStackFluid1CSS}>
                <Grid container sx={{ ...containerSpacing2CSS }} md={12} key={sectionProperty?.sectionKey}>
                  <Grid xs={12} sm={12} md={2.5} lg={2.5}>
                    <DatePickerRF
                      name='dt_from_date'
                      formControlSx={{
                        "& .MuiInput-root": {
                          width: "100%",
                        },
                      }}
                      label="From"></DatePickerRF>
                  </Grid>
                  <Grid xs={12} sm={12} md={2.5} lg={2.5}>
                    <DatePickerRF
                      name='dt_to_date'
                      formControlSx={{
                        "& .MuiInput-root": {
                          width: "100%",
                        },
                      }}
                      label="To"></DatePickerRF>
                  </Grid>
                  <Grid xs={12} sm={12} md={6} lg={6}>
                    <PatientSearchRF
                      key={`${FromDate}-${ToDate}`}
                      apiFn={() => {
                        return `${ApiBaseAddress}${vGlobalAPIPath}/v1/FDS/fds_patients/GetPatientQuickSearch?org_id=5&installation_id=1&top=10&reference_number=OPD_BILL_NUMBER_CREDIT&json_filter=${encodeURIComponent(JSON.stringify(jsonFilter))}`;
                      }}
                      name="atc_search_result"
                      label="Bill No"
                      showmsg={"Billing Number"}
                      startdisabled={true}
                      Flag="OPD_BILL_NUMBER_CREDIT"
                      show_opd_bill_no_credit={true}
                      jsonFilter={JSON.stringify(jsonFilter)}
                      disabled={isNav}
                    ></PatientSearchRF>
                  </Grid>
                </Grid>
                <ButtonContainer
                  P_ButtonSet={{
                    isNewVisible: true,
                    isSaveVisible: getPermission?.add_allowed && !isNav ? true : false,
                    isSaveandNewVisible: false,
                    isPrintVisible:
                      (getPermission?.print_allowed_allowed ?? false) &&
                      isNav === true,
                    isPrintLoading: sectionProperty?.isprintLoading,
                    isSaveLoading: sectionProperty?.isSavingLoading,
                    isNewLoading: sectionProperty?.isNewLoading
                  }}
                  handleOnSubheaderButtonClick={
                    handleOnSubheaderButtonClick
                  }
                >

                  {(isNav === true) && (
                    <Grid
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "flex-end",
                      }}
                    >
                      {(getPermission?.cancel_allowed && isNav === true && ItemDetailData?.data?.status !== "Cancel") &&
                        // AdmissionDetails?.data?.status &&
                        //   AdmissionDetails?.data?.status !== "Cancelled"  &&
                        //   getPermission?.cancel_allowed &&
                        (
                          <Tooltip arrow title={"Cancel"}>
                            <Button
                              onClick={handleClick}
                              ref={refs.setReference}
                              color="danger"
                              startDecorator={<CancelIcon />}
                            >
                              {"Cancel"}
                            </Button>
                          </Tooltip>
                        )}
                      {/* {isNav && (
                        <Tooltip
                          arrow
                          title={"Cancelled"}
                        >
                          <Chip
                            variant={"soft"}
                            color={"danger"

                            }
                            startDecorator={
                              <CloseIcon sx={iconSize_13px} />

                            }
                          >
                            {"Cancelled"}
                          </Chip>
                        </Tooltip>
                      )} */}
                      {isOpen && (
                        <FloatingFocusManager
                          context={context}
                          modal={false}
                        >
                          <div
                            style={{
                              zIndex: 999,
                              ...floatingStyles,
                              width: "250px",
                            }}
                            ref={refs.setFloating}
                            {...getFloatingProps()}
                          >
                            <FloatingArrow
                              ref={arrowRef}
                              context={context}
                              fill="#c7dff7"
                            />
                            <Card
                              color="primary"
                              variant="soft"
                              sx={{
                                paddingLeft: "20px",
                                paddingRight: "20px",
                                paddingBottom: "10px",
                                paddingTop: "30px",
                                overflow: "hidden",
                              }}
                            >
                              <Grid container spacing={1}>

                                <Grid xs={12}>
                                  <AutoCompleteRF<IEmployees1>
                                    name="atc_approved_by"
                                    label={"Approved By"}
                                    rules={{ ...vsCheckAutoComplete("Approved By", true) }}
                                    isRequired={true}
                                    optionList={employeeList?.data ?? []}
                                    getOptionLabel={(option: IEmployees1) => `${option.employee_name}`}
                                    isOptionEqualToValue={(option: IEmployees1, value: IEmployees1) =>
                                      option.employee_name === value.employee_name &&
                                      option?.department_id === value?.department_id
                                    }
                                    // isVirtualization={true}
                                    slotProps={{
                                      listbox: {
                                        sx: {
                                          padding: 0,
                                        },
                                      },
                                    }}
                                    renderOption={(propss: any, option: IEmployees1) => (
                                      <AutocompleteOption {...propss} key={option.employee_id}>
                                        {option.employee_name}
                                      </AutocompleteOption>
                                    )}
                                    defaultValue={null}
                                  ></AutoCompleteRF>
                                </Grid>
                                <Grid xs={12}>
                                  <SelectRF
                                    name="ddl_cancellation_reason_codes"
                                    label={"Cancel Reason"}
                                    rules={{ ...vsCheckSelect("Cancel Reason") }}
                                    isRequired={true}
                                  >
                                    {reasonList?.map((data: IQuickCode) => (
                                      <Option key={data.value} value={data.value}>
                                        {data.description}
                                      </Option>
                                    ))}
                                  </SelectRF>
                                </Grid>

                                <Grid md={12}>
                                  <TextAreaRF
                                    name="cancel_remark"
                                    label={"Cancellation Remarks"}
                                    rules={{ ...vsCheckDiscription("Cancellation Remarks") }}
                                    isRequired={true}
                                  ></TextAreaRF>
                                </Grid>
                                <Grid
                                  sm={12}
                                  sx={{
                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "center",
                                  }}
                                  gap={1}
                                >
                                  <Button
                                    size="sm"
                                    color="danger"
                                    variant="soft"
                                    onClick={handleClose}
                                    startDecorator={
                                      <CloseIcon sx={iconSize_15px} />
                                    }
                                  >
                                    {"Dismiss"}
                                  </Button>
                                  <Button
                                    startDecorator={
                                      <DoneIcon sx={iconSize_15px} />
                                    }
                                    onClick={onHandleSubmitClick}
                                    // onClick={handleOnCancel}
                                    loading={
                                      sectionProperty.isSavingLoading
                                    }
                                  >
                                    {"Ok"}
                                  </Button>
                                  {/* )} */}
                                </Grid>

                                <Grid></Grid>
                              </Grid>
                            </Card>
                          </div>
                        </FloatingFocusManager>
                      )}
                    </Grid>
                  )}
                </ButtonContainer>
              </Stack>
            </ActionContainer>
            <Grid container sx={{ ...containerSpacing2CSS }}>
              {alertStatuses.length > 0 && (
                <Grid xs={12}>
                  <ATAlert status={alertStatuses}



                  />
                </Grid>
              )}

              <Grid xs={12}>
                {/* {isNav ? (<LayoutSet2 sx={{ height: "unset", margin: "unset" }}
                  title={Number(patientDetail?.patient_id) > 0 ? patientDetail?.patient_name : "Patient Details"}
                  subtitle={
                    <>
                      <Typography>
                        {patientDetail?.registration_number && (
                          <Tooltip arrow title={"Registration Number"}>
                            <span>{patientDetail?.registration_number}</span>
                          </Tooltip>
                        )}
                        {patientDetail?.registration_date && (
                          <>
                            {" | "}
                            <Tooltip arrow title={"Registration Date"}>
                              <span>{patientDetail?.registration_date}</span>
                            </Tooltip>
                          </>
                        )}
                        {patientDetail?.opd_billing_number && (
                          <>
                            {" | "}
                            <Tooltip arrow title={"Billing Number"}>
                              <span>{patientDetail?.opd_billing_number}</span>
                            </Tooltip>
                          </>
                        )}
                      </Typography>

                    </>
                  }
                  widgetIcon={(patientDetail?.gender?.toUpperCase() == "MALE") ? (<SVG_Male_Icon fontColor="#077263" />) : (patientDetail?.gender?.toUpperCase() == "FEMALE") ? (
                    <SVG_Female_Icon fontColor="#077263" />) : (!patientDetail?.gender) ? (<Image width={20} height={20} alt="Patient" src="/images/patient_img.svg" />) : (<Image width={20} height={20} alt="Patient" src="/images/patient_img.svg" />)}
                >

                  <Fds_patient_creditmemo_details_template_seg
                    billing_header_id={Number(billingHeaderId) ?? Number(patient_detail?.billing_header_id)}
                    handleGetpatientDetail={handleGetpatientDetail}
                  />
                </LayoutSet2>) : ( */}
                <LayoutSet2 sx={{ height: "unset", margin: "unset" }}
                  title={Number(patientDetail?.patient_id) > 0 ? patientDetail?.patient_name : "Patient Details"}
                  subtitle={
                    <>
                      <Typography>
                        {patientDetail?.registration_number && (
                          <Tooltip arrow title={"Registration Number"}>
                            <span>{patientDetail?.registration_number}</span>
                          </Tooltip>
                        )}
                        {patientDetail?.registration_date && (
                          <>
                            {" | "}
                            <Tooltip arrow title={"Registration Date"}>
                              <span>{patientDetail?.registration_date}</span>
                            </Tooltip>
                          </>
                        )}
                        {patientDetail?.opd_billing_number && (
                          <>
                            {" | "}
                            <Tooltip arrow title={"Billing Number"}>
                              <span>{patientDetail?.opd_billing_number}</span>
                            </Tooltip>
                          </>
                        )}
                      </Typography>

                    </>
                  }
                  widgetIcon={(patientDetail?.gender?.toUpperCase() == "MALE") ? (<SVG_Male_Icon fontColor="#077263" />) : (patientDetail?.gender?.toUpperCase() == "FEMALE") ? (
                    <SVG_Female_Icon fontColor="#077263" />) : (!patientDetail?.gender) ? (<Image width={20} height={20} alt="Patient" src="/images/patient_img.svg" />) : (<Image width={20} height={20} alt="Patient" src="/images/patient_img.svg" />)}
                >
                  <Fds_patient_opd_details_template_seg
                    // billing_header_id={4343}
                    billing_header_id={Number(billingHeaderId) ?? Number(patient_detail?.billing_header_id)}
                    handleGetpatientDetail={handleGetpatientDetail}
                  />
                </LayoutSet2>

                {/* )} */}
              </Grid>
              <Grid xs={12}>
                <Bms_credit_memo_details_seg
                  mCreditDetails={mCreditDetails}
                  ref={CreditMemoRef}
                  isNav={isNav ?? false}
                  creditmemo_number={patientDetail?.credit_memo_number ?? ''}
                />
              </Grid>
              {isNav === false && (
                <Grid xs={12}>
                  <Bms_credit_memo_grid_segment
                    handleItemDetail={handleItemDetail}
                    ItemDetailData={ItemDetailData?.data?.json_item_details ?? []}
                    loading={ItemDetailFetching || ItemDetailLoading} ref={ItemDetailsRef} />
                </Grid>
              )}
              {isNav === true && (
                <Grid xs={12}>
                  <Bms_credit_memo_griddetails_seg
                    ItemDetailData={ItemDetailData?.data?.json_item_details ?? []}
                    loading={ItemDetailFetching || ItemDetailLoading} />
                </Grid>
              )}
              <Grid xs={12}>
                <Bms_credit_memo_bill_detail_seg ref={billDetailRef} isNav={isNav} patientDetail={patientDetail}
                  BillAmountData={BillAmountData?.data} ItemData={ItemData ?? []} />
              </Grid>
            </Grid>
          </Stack>
          <NavigatorContainer formControlSx={{ minWidth: "350px" }}
            drawerSize="350px">
            <Bms_credit_memo_navigator_seg
              onHandleItemClick={onHandleItemClick}
              checkSelected={checkSelected}
              billing_header_id={Number(billingHeaderId)}
              sectionProperty={sectionProperty.isNavigator}
            ></Bms_credit_memo_navigator_seg>
          </NavigatorContainer>
        </Stack>
      </FormProvider >
    </React.Fragment >
  );
};
export default React.memo(Bms_credit_memo_section);
Bms_credit_memo_section.displayName = "Bms_credit_memo_section";
