"use client";

import * as React from "react";
import {
    Modal,
    ModalDialog,
    ModalClose,
    Typography,
    Divider,
    Grid,
    Button,
    Stack,
    Option,
    AutocompleteOption,
    Box,
    Chip,
    Tooltip,
} from "@mui/joy";
import { format, parseISO } from "date-fns";
import { applyDefault, applyDefaultObject, GlobalDateTimeFormat, toSqlDate, toSqlDateTime } from "@acutech_utils/appConstants";
import { FieldErrors, FormProvider, useForm, useWatch } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import Collapse from "@mui/material/Collapse";

import SelectRF from "@acutech_lib/SelectRF";
import InputRF from "@acutech_lib/InputRF";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import CheckboxRF from "@acutech_lib/CheckboxRF";

import {
    vsCheckDate,
    vsCheckSelect,
    vsTextFielderequired,
    vsCheckAutoComplete,
} from "@acutech_utils/validationSchema";

import { GetReceiptModesEP } from "@acutech_WEP_GLOBAL/BMS/bms_receipt_modesWEB/bms_receipt_modesWEB";
import { GetAllBanksEP } from "@acutech_WEP_GLOBAL/SYM/sym_banksWEB/sym_banksWEB";
import { GetDepartmentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/sym_departmentsWEB";
import { GetEmployeesAgainstEmpTypeEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employees";
import { GetPriceListDetailsEP, GetPriceListEP } from "@acutech_WEP_GLOBAL/BMS/bms_price_listsWEB/bms_price_listsWEB";
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/BMS/bms_commonsWEB/bms_commonsWEB";
import { GetCustomersEP } from "@acutech_WEP_GLOBAL/BMS/bms_customersWEB/bms_customersWEB";
import { GetAllBillingItemsWithUomEP } from "@acutech_WEP_GLOBAL/IMS/ims_itemsWEB/ims_itemsWEB";
import { IBillingItemWithUom, IReferredType } from "@acutech_modules/BMS/bms_billing/Ibms_billing";
import { GetDoctorVisitTimeEP } from "@acutech_WEP_GLOBAL/FDS/fds_doctor_visitWEB/fds_doctor_visitWEB";
import { IGetDoctorVisitTimeEP } from "@acutech_WEP_GLOBAL/FDS/fds_doctor_visitWEB/Ifds_doctor_visitWEB";
import { formatTime } from "@acutech_modules/BMS/bms_billing/bms_billing_item_entry_sgm";
import { GetChargesEP } from "@acutech_WEP_FORMS/FDS/fds_patientsWEB/fds_patientsWEB"; // ⚠️ VERIFY (niche note dekho)
import { IGetUserOPDHelpDeskEP } from "@acutech_modules/HCS/hcs_user_help_desk/Ihcs_user_help_desk";
import { IBank, IBankAccount } from "@acutech_WEP_GLOBAL/SYM/sym_banksWEB/Isym_banksWEB";
import { IEmployees1 } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/Iems_employeesWEB";
import { IGetReceiptModesEP } from "@acutech_WEP_GLOBAL/BMS/bms_receipt_modesWEB/Ibms_receipt_modesWEB";
import { IGetPriceListDetailsEP } from "@acutech_WEP_GLOBAL/BMS/bms_price_listsWEB/Ibms_price_listsWEB";
import { IBMSCommonValue } from "@acutech_WEP_GLOBAL/BMS/bms_commonsWEB/Ibms_commonsWEB";
import { ICustomer } from "@acutech_WEP_GLOBAL/BMS/bms_customersWEB/Ibms_customersWEB";
import { toast } from "react-toastify";
import { InsertAdvanceBookingEP } from "@acutech_WEP_FORMS/BMS/bms_billing_linesWEB/bms_billing_linesWEB";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import LayoutSet1 from "@acutech_LAYOUTS/LayoutSet1";
import { IGetBillingPriceListDetailsEP } from "@acutech_WEP_GLOBAL/BMS/bms_item_price_listWEB/Ibms_item_price_listWEB";
import { GetBillingPriceListDetailsEP } from "@acutech_WEP_GLOBAL/BMS/bms_item_price_listWEB/bms_item_price_listWEB";
import { GetReferredByTypeEP } from "@acutech_WEP_MASTER/SYM/sym_referred_byWEB/sym_referred_byWEB";
import { GetReferredByEP } from "@acutech_WEP_GLOBAL/SYM/sym_referred_byWEB/sym_referred_byWEB";

const makeRequired = (
    validatorFn: (label: string, isRequired?: boolean) => any,
    label: string,
    isRequired: boolean
) => ({
    isRequired,
    rules: { ...validatorFn(label, isRequired) },
});

const makeOptional = () => ({
    isRequired: false,
    rules: {},
});


interface IDefaultValue {
    ddl_refer_type_id: number;
    ddl_primary_referred_by: number;
    ddl_sponser_type_id: number;
    atc_customer: ICustomer | null;
    atc_tpa: ICustomer | null;
    ddl_price_list_id: number;
    ddl_department_id: number;
    ddl_employee_id: number;
    ddl_item_name: number;
    dt_appointment_date: Date | null;
    doctor_visit_id: string;
    chk_registration_charge: boolean;
    txt_fee_amount: number | string;
    ddl_receipt_mode_id: number;
    txt_received_amount: string;
    txt_instrument_no?: string;
    dt_instrument_date?: string | Date;
    txt_card_holder_name?: string;
    txt_card_no?: string;
    txt_bank_name?: string;
    txt_branch_name?: string;
    txt_bank_address?: string;
    ddl_deposit_to_id?: number | null;
}

const defaultValue: IDefaultValue = {
    ddl_refer_type_id: 0,
    ddl_primary_referred_by: 0,
    ddl_sponser_type_id: 0,
    atc_customer: null,
    atc_tpa: null,
    ddl_price_list_id: 0,
    ddl_department_id: 0,
    ddl_employee_id: 0,
    ddl_item_name: 0,
    dt_appointment_date: null,
    doctor_visit_id: "",
    chk_registration_charge: false,
    txt_fee_amount: 0,
    ddl_receipt_mode_id: 0,
    ddl_deposit_to_id: 0,
    dt_instrument_date: new Date(),
    txt_received_amount: ""
}

interface IProps {
    open: boolean;
    row: IGetUserOPDHelpDeskEP;
    onClose: () => void;
    onhandleRefresh: () => void;
    profileMap: Record<string, string>;
}

const Mr_opd_booking_bill_convert = ({
    open,
    row,
    onClose,
    onhandleRefresh,
    profileMap
}: IProps) => {

    const [isLoading, setIsLoading] = React.useState(false);

    const methods = useForm<IDefaultValue>({
        defaultValues: defaultValue,
        mode: "onBlur",
    });

    const {
        handleSubmit,
        setValue,
        watch,
        formState: { isValid: fromIsValid },
    } = methods;
    const primaryRefTypeWatch = watch("ddl_refer_type_id");
    const sponserTypeIdWatch = watch("ddl_sponser_type_id");
    const customerWatch = watch("atc_customer");
    const priceListIdWatch = watch("ddl_price_list_id");
    const departmentId = watch("ddl_department_id");
    const employeeId = watch("ddl_employee_id");
    const receiptModeId = watch("ddl_receipt_mode_id");
    const itemWatch = watch("ddl_item_name");
    const appointmentDateWatch = watch("dt_appointment_date");
    const doctorVisitIdWatch = watch("doctor_visit_id");
    const chkRegistrationCharge = watch("chk_registration_charge");


    console.log('registrationCharge-', receiptModeId);



    const { data: reftypeData } = useQuery({
        queryKey: ["GetReferredByTypeEP","BillConvert"],
        queryFn: async () => {
            const res = await GetReferredByTypeEP("BILLING_REF_BY_TYPE", true, 5, 1);

            return res?.data;
        },
    });

    const { data: primaryReferredByList } = useQuery({
        queryKey: ["BillConvert", primaryRefTypeWatch],
        enabled: Number(primaryRefTypeWatch) > 0,
        queryFn: async () => {
            const res = await GetReferredByEP(0, primaryRefTypeWatch ?? 0, "", "");

            const data = res?.data;
            if (data && data?.length === 1) {
                const deptObj = data[0];
                setValue("ddl_primary_referred_by", deptObj?.referred_by_id);
            }

            return res;
        },
    });



    const { data: sponserTypeList = [] } = useQuery<IBMSCommonValue[]>({
        queryKey: ["Mr_opd_booking_bill_convert", "CustomerTypeKey"],
        refetchOnWindowFocus: false,
        queryFn: async () =>
            (await GetCommonValueEP("BILLING_CUSTOMER_TYPE", true, 5, 1))?.data ?? [],
    });

    const vSponserType = React.useMemo(
        () => sponserTypeList?.find((x: IBMSCommonValue) => x.id === sponserTypeIdWatch),
        [sponserTypeList, sponserTypeIdWatch]
    );

    const { data: customerList = [] } = useQuery<ICustomer[]>({
        queryKey: ["Mr_opd_booking_bill_convert", "CustomerList", sponserTypeIdWatch],
        enabled: Number(sponserTypeIdWatch ?? 0) > 0,
        refetchOnWindowFocus: false,
        queryFn: async () =>
            (await GetCustomersEP(0, Number(sponserTypeIdWatch ?? 0), "", "", "", "CUST_WITH_LOCATION", true, 5, 1))?.data ?? [],
    });

    const { data: tpaList = [] } = useQuery<ICustomer[]>({
        queryKey: ["Mr_opd_booking_bill_convert", "tpaList", sponserTypeIdWatch, vSponserType?.code],
        enabled: vSponserType?.code === "TPA",
        refetchOnWindowFocus: false,
        queryFn: async () =>
            (await GetCustomersEP(0, 0, "", "TPA", "", "", true, 5, 1))?.data ?? [],
    });

    const { data: priceList = [] } = useQuery<IGetPriceListDetailsEP[]>({
        queryKey: ["Mr_opd_booking_bill_convert", "BILLING", customerWatch?.customer_location_id],
        enabled: (customerWatch?.customer_location_id ?? 0) > 0,
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const jsonFilter = {
                flag: "BILLING",
                customer_location_id: customerWatch?.customer_location_id ?? 0,
            };
            const res = await GetPriceListEP(true, 5, 1, JSON.stringify(jsonFilter));
            return res?.data ?? [];
        },
    });

    const { data: departmentList = [] } = useQuery({
        queryKey: ["departments", "APPOINTMENT_DOCTOR"],
        queryFn: async () =>
            (await GetDepartmentsEP(0, 0, true, 5, 1, JSON.stringify({ flag: "APPOINTMENT_DOCTOR" })))?.data ?? [],
    });


    const { data: doctorList = [] } = useQuery<IEmployees1[]>({
        queryKey: ["doctorsBillConvert", departmentId],
        enabled: departmentId > 0,
        queryFn: async () => {
            const jsonFilter = {
                patient_id: row.patient_visitor_details?.patient_id ?? 0,
                bill_type: "OPD",
            };

            const res = await GetEmployeesAgainstEmpTypeEP(
                0,
                "",
                0,
                "DOC",
                departmentId,
                "",
                "BILLING",
                true,
                5,
                1,
                JSON.stringify(jsonFilter),
                "OPD",
            );

            return res?.data ?? [];
        },
    });




    const selectedDoctor = React.useMemo(
        () => doctorList.find((x) => x.employee_id === employeeId),
        [employeeId, doctorList]
    );

    const bookingDate = row.booking_date
        ? new Date(row.booking_date)
        : new Date();


    React.useEffect(() => {
        setValue("dt_appointment_date", parseISO(row.appointment_date));
    }, [row.appointment_date]);

    const { data: billingItemList, isLoading: isBillingItemsLoading } = useQuery({
        queryKey: ["GetAllBillingItemsWithUom", "opd_booking_convert", departmentId],
        enabled: departmentId > 0,
        refetchOnWindowFocus: false,
        queryFn: async () =>
            await GetAllBillingItemsWithUomEP(
                Number(departmentId),
                "",
                true,
                5,
                1,
                "",
                "REGISTRATION"
            ),
    });

    const { data: itemDoctorList = [] } = useQuery<IEmployees1[]>({
        queryKey: ["itemdoctors", departmentId],
        enabled: departmentId > 0,
        queryFn: async () => {
            const jsonFilter = {
                patient_id: row.patient_visitor_details?.patient_id ?? 0,
                bill_type: "OPD",
            };

            const res = await GetEmployeesAgainstEmpTypeEP(
                0,
                "",
                0,
                "DOC",
                departmentId,
                "",
                "BILLING_FROM_REG",
                true,
                5,
                1,
                JSON.stringify(jsonFilter),
                "OPD",
            );

            return res?.data ?? [];
        },
    });

    React.useEffect(() => {
        const defCode = profileMap?.["ORG_DEFAULT_PRIMARY_CUSTOMER_TYPE_CODE"];

        applyDefault(
            sponserTypeList,
            defCode,
            "code",
            "id",
            "ddl_sponser_type_id",
            setValue
        );
    }, [sponserTypeList, profileMap, setValue]);

    React.useEffect(() => {
        const defCode = profileMap?.["ORG_DEFAULT_PRIMARY_CUSTOMER_CODE"];

        applyDefaultObject(
            customerList,
            defCode,
            "customer_code",
            "atc_customer",
            setValue
        );
    }, [customerList, profileMap, setValue]);


    React.useEffect(() => {
        const defCode = profileMap?.["ORG_DEFAULT_PRIMARY_CASH_PRICE_CODE"];

        applyDefault(
            priceList,
            defCode,
            "price_list_code",
            "price_list_id",
            "ddl_price_list_id",
            setValue
        );
    }, [priceList, profileMap, setValue]);

    React.useEffect(() => {
        const defCode =
            profileMap?.["ORG_DEFAULT_PRIMARY_REFERED_BY_TYPE_CODE"];

        applyDefault(
            reftypeData,
            defCode,
            "referred_type",
            "referred_type_id",
            "ddl_refer_type_id",
            setValue
        );
    }, [reftypeData, profileMap, setValue]);

    React.useEffect(() => {
        const defCode =
            profileMap?.["ORG_DEFAULT_PRIMARY_REFERED_BY_CODE"];

        applyDefault(
            primaryReferredByList?.data,
            defCode,
            "referred_by_code",
            "referred_by_id",
            "ddl_primary_referred_by",
            setValue
        );
    }, [
        primaryReferredByList?.data,
        profileMap,
        setValue
    ]);

    const getSelectedDoctor = React.useMemo(() => {
        return doctorList?.find(
            (x: IEmployees1) => x?.employee_id === employeeId,
        );
    }, [employeeId, doctorList]);

    const filteredBillingItems = React.useMemo(() => {
        debugger;
        if (
            (!getSelectedDoctor && !itemDoctorList?.[0]?.fee_item_list) ||
            !billingItemList?.data
        )
            return [];

        const feeItemIds =
            getSelectedDoctor?.fee_item_list
                ?.map((x) => Number(x?.item_id))
                ?.filter(Boolean) ?? [];
        const deptitemIds =
            itemDoctorList?.[0]?.fee_item_list
                ?.map((x) => Number(x?.item_id))
                ?.filter(Boolean) ?? [];
        const allowedIds =
            deptitemIds?.length > 0
                ? deptitemIds
                : feeItemIds?.length > 0
                    ? feeItemIds
                    : [
                        Number(getSelectedDoctor?.opd_first_fee),
                        Number(getSelectedDoctor?.opd_emergency_fee),
                    ].filter(Boolean);

        return billingItemList?.data?.filter((item: IBillingItemWithUom) =>
            allowedIds.includes(Number(item.item_id)),
        );
    }, [getSelectedDoctor, billingItemList?.data]);

    React.useEffect(() => {
        if (selectedDoctor?.opd_first_fee) {
            setValue("ddl_item_name", Number(selectedDoctor.opd_first_fee));
        }
    }, [selectedDoctor?.opd_first_fee]);

    const selectedItem = React.useMemo(
        () =>
            billingItemList?.data?.find(
                (x: IBillingItemWithUom) => x?.item_id === Number(itemWatch)
            ),
        [itemWatch, billingItemList?.data]
    );

    const {
        data: priceListDetails,
        isLoading: isPriceListLoading,
        isFetching: isPriceListFetching,
    } = useQuery<IGetBillingPriceListDetailsEP>({
        queryKey: [
            "GetBillingPriceListDetailsEP",
            selectedItem?.item_id,
            appointmentDateWatch,
            departmentId,
            employeeId,
            customerWatch?.customer_location_id,
            priceListIdWatch,
        ],
        enabled: !!selectedItem?.item_id,
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const apptDate = appointmentDateWatch ?? bookingDate;

            const jsonFilter = {
                facility_id: 0,
                apoitnment_date: toSqlDateTime(apptDate),
                employee_id: employeeId,
                bill_type: "OPD",
                is_opd_consultation_free_rule: 1,
            };

            const res = await GetBillingPriceListDetailsEP(
                selectedItem?.item_id ?? 0,
                priceListIdWatch ?? 0,
                customerWatch?.customer_location_id ?? 0,
                toSqlDate(apptDate),
                true,
                5,
                1,
                JSON.stringify(jsonFilter),
                departmentId,
                0
            );

            return res?.data;
        },
    });

    const { data: slotTimeList } = useQuery({
        queryKey: [
            "GetDoctorVisitTimeEP",
            "opd_booking_convert",
            employeeId,
            selectedDoctor?.doctor_id,
            appointmentDateWatch,
            departmentId,
        ],
        enabled: Number(selectedDoctor?.doctor_id ?? 0) > 0 || Number(departmentId ?? 0) > 0,
        queryFn: async () => {
            const apptDate = appointmentDateWatch ?? bookingDate;

            const currentDateTime = new Date();

            let appointmentDateSql: string;
            let invoiceDateTimeSql: string;

            try {
                if (!apptDate || Number.isNaN(new Date(apptDate).getTime())) {
                    throw new Error("Invalid appointment date");
                }

                const appointmentDateObj = new Date(apptDate);

                appointmentDateSql = toSqlDate(appointmentDateObj);

                appointmentDateObj.setHours(
                    currentDateTime.getHours(),
                    currentDateTime.getMinutes(),
                    currentDateTime.getSeconds(),
                    currentDateTime.getMilliseconds()
                );

                invoiceDateTimeSql = toSqlDateTime(appointmentDateObj);
            } catch (dateError) {
                console.error("Invalid appointment/invoice date:", dateError);

                appointmentDateSql = toSqlDate(currentDateTime);
                invoiceDateTimeSql = toSqlDateTime(currentDateTime);
            }


            const res = await GetDoctorVisitTimeEP(
                (selectedDoctor?.doctor_id ?? 0) > 0 ? (selectedDoctor?.doctor_id ?? 0) : 0,
                1,
                "Patient",
                true,
                5,
                1,
                JSON.stringify({
                    appointment_date: appointmentDateSql,
                    invoice_date_time:invoiceDateTimeSql,
                    patient_id: row.patient_visitor_details?.patient_id ?? 0,
                    department_id: departmentId,
                    employee_id: employeeId ?? null,
                })
            );

            return res?.data ?? [];
        },
    });

    const defaultRegularSlot = React.useMemo(() => {
        if (!slotTimeList?.length) return null;
        return slotTimeList.find(
            (x: IGetDoctorVisitTimeEP) => x.visit_type?.toLowerCase() === "regular"
        );
    }, [slotTimeList]);

    React.useEffect(() => {
        const [doctorVisitId, appointmentVisitTypeId] = String(doctorVisitIdWatch ?? "0|0").split("|");
        if (Number(doctorVisitId) > 0 || Number(appointmentVisitTypeId) > 0) return;
        if (!defaultRegularSlot) return;

        setValue(
            "doctor_visit_id",
            `${defaultRegularSlot?.doctor_visit_id ?? 0}|${defaultRegularSlot?.appointment_visit_type_id ?? 0}`,
            { shouldValidate: true, shouldDirty: true }
        );
    }, [defaultRegularSlot, doctorVisitIdWatch, setValue]);


    const { data: chargesData } = useQuery({
        queryKey: [
            "GetChargesEP",
            "opd_booking_convert",
            row.patient_visitor_details?.patient_id,
            customerWatch?.customer_location_id,
            departmentId,
            employeeId,
        ],
        enabled: Number(row.patient_visitor_details?.patient_id ?? 0) > 0,
        refetchOnWindowFocus: false,
        queryFn: async () =>
            await GetChargesEP(
                "Consultation",
                row.patient_visitor_details?.patient_id ?? 0,
                customerWatch?.customer_location_id ?? 0,
                departmentId ?? 0,
                employeeId ?? 0,
                true
            ),
    });

    const registrationChargeAmount = Number(
        chargesData?.data?.find((x: { item_code: string }) => x?.item_code === "REG001")?.price ?? 0
    );

    const registrationChargeItem = chargesData?.data?.find((x: { item_code: string }) => x?.item_code === "REG001");


    React.useEffect(() => {
        const consultationFee = Number(priceListDetails?.price_amount ?? 0);
        const regCharge = chkRegistrationCharge ? registrationChargeAmount : 0;
        const total = (consultationFee + regCharge).toFixed(2);

        setValue("txt_fee_amount", total);
        setValue("txt_received_amount", total);
    }, [priceListDetails, chkRegistrationCharge, registrationChargeAmount]);

    const { data: receiptModeList = [] } = useQuery<IGetReceiptModesEP[]>({
        queryKey: ["receipt-modes"],
        queryFn: async () =>
            (await GetReceiptModesEP(0, "", "", true, 5, 1))?.data ?? [],
    });

    React.useEffect(() => {
        const cash = receiptModeList.find(
            (x) => x.receipt_mode_code?.toUpperCase() === "CASH"
        );
        if (cash) setValue("ddl_receipt_mode_id", cash.receipt_mode_id);
    }, [receiptModeList]);

    React.useEffect(() => {
        const registrationCharge = profileMap?.["REG_REGISTRATION_CHARGE"];

        if (registrationCharge === "Yes") {
            setValue("chk_registration_charge", true);
        } else if (registrationCharge === "No") {
            setValue("chk_registration_charge", false);
        }
    }, [profileMap, setValue]);


    const receiptModeCode = receiptModeList.find(
        (x) => x.receipt_mode_id === receiptModeId
    )?.receipt_mode_code;

    const isCash = receiptModeCode?.toUpperCase() === "CASH";
    const isCard =
        receiptModeCode === "Credit Card" || receiptModeCode === "Debit Card";
    const isChequeUpi =
        receiptModeCode?.toUpperCase() === "CHEQUE" ||
        receiptModeCode?.toUpperCase() === "UPI";

    const { data: bankList = [] } = useQuery({
        queryKey: ["banks", receiptModeCode],
        enabled: !!receiptModeCode,
        queryFn: async () =>
            (
                await GetAllBanksEP(
                    0,
                    true,
                    5,
                    1,
                    JSON.stringify({
                        used_for: "BILL",
                        account_type: isCash ? "cash" : "cashless",
                    })
                )
            )?.data ?? [],
    });

    const isConsultAllowWithoutSetup =
        profileMap?.["BMS_ALLOW_OPD_CONSULTATION_BOOKING_WITHOUT_SETUP"]?.toLowerCase() === "yes";

    const validateConsultationSlot = React.useCallback(() => {

        const [
            doctorVisitId,
            appointmentVisitTypeId,
        ] = String(doctorVisitIdWatch ?? "0|0").split("|");

        const hasVisit =
            Number(doctorVisitId) > 0 ||
            Number(appointmentVisitTypeId) > 0;

        if (
            isConsultAllowWithoutSetup === false &&
            !hasVisit
        ) {
            toast.error(
                "Doctor consultation slot setup not found."
            );
            return false;
        }

        return true;
    }, [
        employeeId,
        doctorVisitIdWatch,
        isConsultAllowWithoutSetup,
    ]);


    const handleHandleSubmit = async () => {
        await handleSubmit(
            (param: IDefaultValue) => {

                const isValidSlot = validateConsultationSlot();

                if (!isValidSlot) {
                    return;
                }
                onHandleConvertBill(param);
            },
            (param: FieldErrors<IDefaultValue>) => {
                const fieldError = (Object.keys(param)[0] as unknown) as IDefaultValue;
                const eProperty = (fieldError as unknown) as keyof FieldErrors<IDefaultValue>;
                toast.error(param[eProperty]?.message);
            }
        )();
    };



    const onHandleConvertBill = async (param: IDefaultValue) => {

        try {
            if ((priceListDetails?.price_list_id ?? 0) < 1) {
                toast.error("Price list details not found.");
                return;
            }
            setIsLoading(true);

            const receiptJson = buildReceiptJson(param);
            const otherJson = buildOtherJson(param);
            console.log('onHandleConvertBill--', receiptJson, '-', otherJson);

            const payload = {
                json_receipt_details: receiptJson,
                json_other_details: otherJson,
                status: true,
                user_id: 0,
                language_id: 0,
                location_id: 0,
                installation_id: 1,
                org_id: 5,
                json_filter: ''
            }

            const res = await InsertAdvanceBookingEP(payload);

            toast[res.action as "success"](res?.title);
            if (res.action === "success") {
                onhandleRefresh();
                onClose();
            }
        } catch {
            toast.error("Something went wrong. Please try again");
        } finally {
            setIsLoading(false);
        }
    }

    const buildReceiptJson = (param: IDefaultValue) => {
        const json_receipt_details = {
            ddl_receipt_mode_id: param.ddl_receipt_mode_id,
            txt_received_amount: Number(param.txt_received_amount),
            ddl_deposit_to_id: param.ddl_deposit_to_id,
            txt_instrument_no: param.txt_instrument_no,
            dt_instrument_date: param.dt_instrument_date ? toSqlDate(param.dt_instrument_date) : null,
            txt_card_holder_name: param.txt_card_holder_name,
            txt_card_no: param.txt_card_no,
            txt_bank_name: param.txt_bank_name,
            txt_branch_name: param.txt_branch_name,
            txt_bank_address: param.txt_bank_address,
            type: "PAYMENT_1"
        };
        return JSON.stringify([json_receipt_details]);
    };


    const selectedSlotDetails = React.useMemo(() => {

        if (!doctorVisitIdWatch) {
            return null;
        }

        const [
            doctorVisitId,
            appointmentVisitTypeId,
        ] = String(doctorVisitIdWatch).split("|");

        return slotTimeList?.find(
            (x: IGetDoctorVisitTimeEP) =>
                Number(x.doctor_visit_id ?? 0) === Number(doctorVisitId) ||
                Number(x.appointment_visit_type_id ?? 0) ===
                Number(appointmentVisitTypeId)
        ) as IGetDoctorVisitTimeEP;
    }, [slotTimeList, doctorVisitIdWatch]);

    console.log('selectedSlotDetails--pp--', selectedSlotDetails);


    const buildOtherJson = (param: IDefaultValue) => {
        const [doctorVisitId, appointmentVisitTypeId] = String(
            param?.doctor_visit_id ?? "0|0"
        ).split("|");

        const json_other_details = {
            employee_id: param.ddl_employee_id,
            department_id: param.ddl_department_id,
            advance_booking_id: row.advance_booking_id,
            consultation_price: Number(priceListDetails?.price_amount ?? 0),
            item_id: selectedItem?.item_id ?? selectedDoctor?.opd_first_fee,
            item_code: selectedItem?.item_code ?? "",
            item_name: selectedItem?.item_name ?? "",
            doctor_id: selectedDoctor?.doctor_id,
            doctor_full_fee_flag: priceListDetails?.doctor_full_fee_flag ?? "Y",
            appointment_date: param.dt_appointment_date ? toSqlDate(param.dt_appointment_date) : null,
            doctor_visit_id: doctorVisitId,
            appointment_visit_type_id: appointmentVisitTypeId,
            appointment_id: selectedSlotDetails?.appointment_id,

            sponser_type_id: param.ddl_sponser_type_id,
            sponser_id: param.atc_customer?.customer_id ?? 0,
            customer_location_id: param.atc_customer?.customer_location_id ?? 0,
            tpa_customer_id: (param.atc_tpa?.customer_id ?? 0) > 0 ? param.atc_tpa?.customer_id ?? 0 : null,
            price_list_id: param.ddl_price_list_id,
            is_registration_charge: param.chk_registration_charge,
            registration_charge_item_id: param.chk_registration_charge === true ? registrationChargeItem?.item_id ?? 0 : null,
            registration_price: param.chk_registration_charge === true ? registrationChargeAmount : null,
            registration_item_name: param.chk_registration_charge === true ? registrationChargeItem?.item_name ?? "" : null,
            primary_referred_by_id: param.ddl_primary_referred_by ?? 0,
            primary_refer_type_by_id: param.ddl_refer_type_id ?? 0,
        };
        return JSON.stringify(json_other_details);
    }



    return (

        <Modal open={open}
            sx={{
                '& .ToolBarContainer': {
                    borderRadius: '10px 10px 0 0'
                }
            }}
        >
            <ModalDialog sx={{ width: 560 }}>

                <LayoutSet1
                    title={"Convert to OPD Bill for Advance Bill No"}
                    subtitle={<Tooltip arrow title="Advance Booking Number">
                        <Typography component="span" color="primary" sx={{ marginLeft: '3px' }}>
                            {row.advance_booking_number}
                        </Typography>
                    </Tooltip>
                    }
                    toolbarSx={{ flex: 1 }}
                    sx={{
                        borderRadius: "16px",
                        margin: 0,
                        boxShadow: "none",
                        borderColor: "divider",
                    }}

                    toolbar={
                        <Stack direction={'row'} spacing={1} justifyContent={'flex-end'} marginRight={'40px'} width={'100%'}>

                            <ModalClose
                                onClick={() => onClose()}
                                sx={{
                                    position: "static",
                                    transform: "none",
                                    ml: 1,
                                }}
                            />

                        </Stack>
                    }

                    footer={
                        <Stack direction="row" justifyContent="center" spacing={3} mt={2}>
                            <Button variant="soft" onClick={onClose}>
                                Cancel
                            </Button>

                            <Button variant="solid" onClick={handleHandleSubmit} loading={isLoading} disabled={isPriceListLoading || isPriceListFetching }>
                                Submit
                            </Button>
                        </Stack>
                    }
                >
                    <FormProvider {...methods}>
                        <Grid container sx={containerSpacing2CSS} mt={1}>

                            <Grid xs={12} container spacing={0.5}>
                                <Grid xs={12} sm={8} sx={{ display: "flex", justifyContent: "flex-end", alignItems: "center" }}>
                                    <Typography level="body-sm">
                                        <b>Patient :</b> {row.patient_visitor_details?.patient_visitor_name} |
                                        <b> Booking Date :</b>{" "}
                                        {row.booking_date
                                            ? format(parseISO(row.booking_date), GlobalDateTimeFormat())
                                            : "-"}
                                    </Typography>
                                </Grid>

                                <Grid xs={12} sm={4} sx={{ display: "flex", justifyContent: "flex-end", alignItems: "center" }}>
                                    {chargesData?.data?.find(
                                        (x: { item_code: string }) => x?.item_code === "REG001"
                                    ) && (
                                            <CheckboxRF
                                                name="chk_registration_charge"
                                                label={`Reg. Charge (₹ ${registrationChargeAmount})`}
                                            />
                                        )}
                                </Grid>

                                <Grid xs={12} >
                                    <Divider sx={{ mt: 1 }}></Divider>
                                </Grid>
                            </Grid>

                            <Grid xs={12} sm={4}>
                                <SelectRF
                                    name="ddl_refer_type_id"
                                    label="Refer Type"
                                    rules={{ ...vsCheckSelect("Refer Type") }}
                                    isRequired
                                >
                                    <Option value={0}>-Select-</Option>
                                    {reftypeData?.map((data: {
                                        referred_type: String;
                                        referred_type_id: number;
                                    }) => (
                                        <Option
                                            key={data?.referred_type_id}
                                            value={data.referred_type_id}
                                        >
                                            {data.referred_type}
                                        </Option>
                                    ))}
                                </SelectRF>
                            </Grid>

                            <Grid xs={12} sm={8}>

                                <SelectRF
                                    name="ddl_primary_referred_by"
                                    label="Referred By"
                                    rules={{ ...vsCheckSelect("Referred By") }}
                                    isRequired
                                >
                                    {primaryReferredByList?.data?.map(
                                        (data: IReferredType, index: number) => (
                                            <Option key={index} value={data.referred_by_id}>
                                                {data.referred_by_name}
                                            </Option>
                                        )
                                    )}
                                </SelectRF>

                            </Grid>

                            <Grid xs={12} sm={3}>
                                <SelectRF
                                    name="ddl_sponser_type_id"
                                    label="Sponsor Type"
                                    rules={{ ...vsCheckSelect("Sponsor Type") }}
                                    isRequired
                                >
                                    {sponserTypeList?.map((data: IBMSCommonValue) => (
                                        <Option key={data.id} value={data.id}>
                                            {data.value}
                                        </Option>
                                    ))}
                                </SelectRF>
                            </Grid>

                            <Grid xs={12} sm={4.5}>
                                <AutoCompleteRF<ICustomer>
                                    filterSelectedOptions={true}
                                    name="atc_customer"
                                    label={vSponserType?.code === "TPA" ? "Insurance" : "Sponsor"}
                                    rules={{ ...vsCheckAutoComplete(vSponserType?.code === "TPA" ? "Insurance" : "Sponsor", true) }}
                                    isRequired
                                    optionList={customerList ?? []}
                                    getOptionLabel={(option: ICustomer) => `${option.customer_name}`}
                                    isOptionEqualToValue={(option: ICustomer, value: ICustomer) =>
                                        option.customer_id === value.customer_id
                                    }
                                    renderOption={(
                                        propss: Omit<React.HTMLAttributes<HTMLLIElement>, "color">,
                                        option: ICustomer
                                    ) => (
                                        <AutocompleteOption
                                            {...propss}
                                            key={`${option?.customer_id}_${option?.customer_location_id}`}
                                        >
                                            {option.customer_name}
                                        </AutocompleteOption>
                                    )}
                                    defaultValue={null}
                                />
                            </Grid>

                            {vSponserType?.code === "TPA" && (
                                <Grid xs={12} sm={4.5}>
                                    <AutoCompleteRF<ICustomer>
                                        filterSelectedOptions={true}
                                        name="atc_tpa"
                                        label="TPA"
                                        rules={{ ...vsCheckAutoComplete("TPA", true) }}
                                        isRequired
                                        optionList={tpaList ?? []}
                                        getOptionLabel={(option: ICustomer) => `${option.customer_name}`}
                                        isOptionEqualToValue={(option: ICustomer, value: ICustomer) =>
                                            option.customer_id === value.customer_id
                                        }
                                        renderOption={(
                                            propss: Omit<React.HTMLAttributes<HTMLLIElement>, "color">,
                                            option: ICustomer
                                        ) => (
                                            <AutocompleteOption {...propss} key={`${option?.customer_id}`}>
                                                {option.customer_name}
                                            </AutocompleteOption>
                                        )}
                                        defaultValue={null}
                                    />
                                </Grid>
                            )}

                            <Grid xs={12} sm={vSponserType?.code !== "TPA" ? 4.5 : 3}>
                                <SelectRF
                                    name="ddl_price_list_id"
                                    label="Price List"
                                    rules={{ ...vsCheckSelect("Price List") }}
                                    isRequired
                                >
                                    {priceList?.map((data: IGetPriceListDetailsEP) => (
                                        <Option key={data.price_list_id} value={data.price_list_id}>
                                            {data.price_list_name}
                                        </Option>
                                    ))}
                                </SelectRF>
                            </Grid>

                            <Grid xs={12} sm={vSponserType?.code !== "TPA" ? 4 : 4.5}>
                                <SelectRF
                                    name="ddl_department_id"
                                    label="Department"
                                    rules={{ ...vsCheckSelect("Department") }}
                                    isRequired>
                                    {departmentList.map((d: any) => (
                                        <Option key={d.department_id} value={d.department_id}>
                                            {d.department_name}
                                        </Option>
                                    ))}
                                </SelectRF>
                            </Grid>

                            <Grid xs={12} sm={vSponserType?.code !== "TPA" ? 3.5 : 4.5}>
                                <SelectRF
                                    name="ddl_employee_id"
                                    label="Doctor"
                                >
                                    {doctorList.map((d) => (
                                        <Option key={d.employee_id} value={d.employee_id}>
                                            {d.employee_name}
                                        </Option>
                                    ))}
                                </SelectRF>
                            </Grid>

                            <Grid xs={12} sm={vSponserType?.code !== "TPA" ? 4.5 : 4}>
                                <SelectRF
                                    name="ddl_item_name"
                                    label="Item"
                                    rules={{ ...vsCheckSelect("Item") }}
                                    isRequired
                                >
                                    {filteredBillingItems?.map((x: IBillingItemWithUom) => (
                                        <Option key={x?.item_id} value={x?.item_id}>
                                            {x?.item_name}
                                        </Option>
                                    ))}
                                </SelectRF>
                            </Grid>

                            <Grid xs={12} sm={4}
                                sx={{ '& .MuiInput-root': { width: "100%" } }}
                            >
                                <DatePickerRF
                                    name="dt_appointment_date"
                                    label="Appointment Date"
                                    rules={{ ...vsCheckDate("Appointment Date", true) }}
                                    isRequired
                                    minDate={parseISO(row.appointment_date) ?? new Date()}
                                    disabled
                                />
                            </Grid>

                            <Grid xs={12} sm={4}>
                                <SelectRF
                                    name="doctor_visit_id"
                                    label="Appointment Type"
                                    rules={{ ...vsCheckSelect("Appointment Type") }}
                                    isRequired
                                >
                                    {Object.entries(
                                        (slotTimeList ?? []).reduce(
                                            (acc: Record<string, IGetDoctorVisitTimeEP[]>, curr: IGetDoctorVisitTimeEP) => {
                                                const key = curr.visit_type || "Others";
                                                if (!acc[key]) acc[key] = [];
                                                acc[key].push(curr);
                                                return acc;
                                            },
                                            {}
                                        )
                                    ).map(([visitType, items]) => (
                                        <Box key={visitType}>
                                            <Box sx={{ backgroundColor: "var(--Main-Header-Background)", padding: "2px 4px" }}>
                                                <Typography level="body-xs" sx={{ fontWeight: 700, color: "white" }}>
                                                    {visitType}
                                                </Typography>
                                            </Box>

                                            {(items as IGetDoctorVisitTimeEP[]).map((item: IGetDoctorVisitTimeEP) => {
                                                const availability = Number(item?.availability_percentage ?? 0);
                                                const chipConfig =
                                                    availability >= 50
                                                        ? { label: "AVL", color: "success" as const }
                                                        : availability >= 1
                                                            ? { label: "AVL", color: "warning" as const }
                                                            : { label: "FULL", color: "danger" as const };

                                                return (
                                                    <Option
                                                        value={`${item?.doctor_visit_id ?? 0}|${item?.appointment_visit_type_id ?? 0}`}
                                                        key={`${item.doctor_visit_id}-${item.appointment_visit_type_id}`}
                                                    >
                                                        <Stack direction="row" justifyContent="space-between" alignItems="center" width="100%" spacing={1}>
                                                            <Typography level="body-sm" sx={{ fontSize: "11.5px" }}>
                                                                {`${item.description ?? ""} (${formatTime(item.visit_start_time)}-${formatTime(item.visit_end_time)})`}
                                                            </Typography>
                                                            <Chip size="sm" color={chipConfig.color} variant="soft">
                                                                {chipConfig.label}
                                                            </Chip>
                                                        </Stack>
                                                    </Option>
                                                );
                                            })}
                                        </Box>
                                    ))}
                                </SelectRF>
                            </Grid>

                            <Grid xs={6} sm={vSponserType?.code !== "TPA" ? 4 : 6}>
                                <InputRF name="txt_fee_amount" label="Total Amount" disabled={priceListDetails?.overwrite_allowed !== "Y"} isRequired />
                            </Grid>

                            <Grid xs={6} sm={vSponserType?.code !== "TPA" ? receiptModeCode?.toLowerCase() === "cash" ? 6 : 12 : 6} >
                                <SelectRF
                                    name="ddl_receipt_mode_id"
                                    label="Receipt Mode"
                                    rules={{ ...vsCheckSelect("Receipt Mode") }}
                                    isRequired
                                >
                                    {receiptModeList.map((m) => (
                                        <Option key={m.receipt_mode_id} value={m.receipt_mode_id}>
                                            {m.display_name}
                                        </Option>
                                    ))}
                                </SelectRF>
                            </Grid>

                            {receiptModeId > 0 && (
                                <Collapse in={!isCash} unmountOnExit>
                                    <Grid container sx={containerSpacing2CSS}>
                                        <Grid xs={6}>
                                            <InputRF
                                                name="txt_instrument_no"
                                                label={isCard ? "Transaction No." : "Instrument No."}
                                                {...makeRequired(
                                                    vsTextFielderequired,
                                                    "Instrument No.",
                                                    isChequeUpi || isCard
                                                )}
                                            />
                                        </Grid>

                                        <Grid xs={6}
                                            sx={{
                                                '& .MuiInput-root': {
                                                    width: "100%"
                                                }
                                            }}
                                        >
                                            <DatePickerRF
                                                name="dt_instrument_date"
                                                label={
                                                    isCard ? "Transaction Date" : "Instrument Date"
                                                }
                                                {...(isChequeUpi || isCard
                                                    ? makeRequired(
                                                        vsCheckDate,
                                                        isCard ? "Transaction Date" : "Instrument Date",
                                                        true
                                                    )
                                                    : makeOptional())}
                                            />
                                        </Grid>

                                        {isCard && (
                                            <>
                                                <Grid xs={12} md={6}>
                                                    <InputRF
                                                        name="txt_card_holder_name"
                                                        label="Card Holder"
                                                        {...makeRequired(
                                                            vsTextFielderequired,
                                                            "Card Holder",
                                                            true
                                                        )}
                                                    />
                                                </Grid>

                                                <Grid xs={12} md={6}>
                                                    <InputRF
                                                        name="txt_card_no"
                                                        label="Card No."
                                                        {...makeRequired(
                                                            vsTextFielderequired,
                                                            "Card #",
                                                            true
                                                        )}
                                                    />
                                                </Grid>
                                            </>
                                        )}

                                        <Grid xs={12} >
                                            <InputRF
                                                name="txt_bank_name"
                                                label="Bank / UPI / Wallet"
                                                {...makeRequired(
                                                    vsTextFielderequired,
                                                    "Bank / UPI / Wallet",
                                                    true
                                                )}
                                            />
                                        </Grid>

                                        <Grid xs={12}>
                                            <InputRF name="txt_branch_name" label="Branch" />
                                        </Grid>

                                        <Grid xs={12}>
                                            <TextAreaRF
                                                name="txt_bank_address"
                                                label="Bank Address"
                                                minRows={1}
                                            />
                                        </Grid>
                                    </Grid>
                                </Collapse>
                            )}



                            <Grid xs={12} sm={receiptModeCode?.toLowerCase() === "cash" ? 6 : 12}>
                                <SelectRF
                                    name="ddl_deposit_to_id"
                                    label="Deposit To"
                                >
                                    <Option value={0}>-Select-</Option>
                                    {bankList.map((b: IBank) =>
                                        b.account_lists?.map((a: IBankAccount) => (
                                            <Option key={a.bank_account_id} value={a.bank_account_id}>
                                                {b.bank_name} - {a.account_number}
                                            </Option>
                                        ))
                                    )}
                                </SelectRF>
                            </Grid>
                        </Grid>
                    </FormProvider>
                </LayoutSet1>

            </ModalDialog>
        </Modal>
    );
};

export default React.memo(Mr_opd_booking_bill_convert);