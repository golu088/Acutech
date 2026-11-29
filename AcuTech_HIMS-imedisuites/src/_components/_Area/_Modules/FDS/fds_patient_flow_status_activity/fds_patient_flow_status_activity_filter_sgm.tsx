'use client'
import * as React from 'react'
import { Grid, Stack, Button, Option, Typography, AutocompleteOption, AutocompleteRenderGetTagProps, Chip, IconButton } from '@mui/joy'
import ActionContainer from '@acutech_CONTAINTER/ActionContainer'
import ToggleButtonGroupRF from '@acutech_lib/ToggleButtonGroupRF'
import { useForm, FormProvider, useWatch } from 'react-hook-form'
import { toast } from 'react-toastify'
import { colorTealCss, containerSpacing2CSS, headerStackFluid1CSS } from '@acutech_appearance/customStyle'
import ButtonContainer, { buttonCodes } from '@acutech_CONTAINTER/ButtonContainer'
import PatientSearchRF from '@acutech_lib/PatientSearchRF'
import DatePickerRF from '@acutech_lib/DatePickerRF'
import { vGlobalAPIPath } from '@acutech_WEP/Base/baseEndPoints'
import { IFdsPatientFlowDefValue, IFdsPatientFlowFilterPayload, TDateRangeType } from './ifds_patient_flow_status_activity'
import ClearAllIcon from "@mui/icons-material/ClearAll";
import {
    IGetAdmissionNoListByPatientidEP,
    IGetIPDPatientBillNumberEP,
    IGetOPDPatientBillNumberEP,
    IGetPatientItemListEP,
} from '@acutech_WEP_GLOBAL/FDS/fds_patient_flow_status_activityWEB/Ifds_patient_flow_status_activityWEB'
import { useQuery } from '@tanstack/react-query'
import Close from "@mui/icons-material/Close";
import {
    GetAdmissionNoListByPatientidEP,
    GetPatientBillNumberEP,
    GetPatientItemListEP,
} from '@acutech_WEP_GLOBAL/FDS/fds_patient_flow_status_activityWEB/fds_patient_flow_status_activityWEB'
import { ApiBaseAddress } from '../../../../../_app_config/acutech_system_config'
import InputRF from '@acutech_lib/InputRF'
import { toSqlDate } from '@acutech_utils/appConstants'
import SearchIcon from "@mui/icons-material/Search"
import SelectRF from '@acutech_lib/SelectRF'
import CheckBoxIcon from '@mui/icons-material/CheckBox'
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank'
import { vsCheckSelect } from '@acutech_utils/validationSchema'
import AutoCompleteRF from '@acutech_lib/AutoCompleteRF'
import { padding } from '@mui/system'

const MAX_CUSTOM_DAYS_WITHOUT_PATIENT = 180

const billTypeOptions = [
    { value: 'CAT130', label: 'OPD' },
    { value: 'CAT120', label: 'IPD' },
]

const dateRangeOptions: { value: TDateRangeType; label: string }[] = [
    { value: 'today', label: "Today's" },
    { value: 'yesterday', label: 'Yesterday' },
    { value: 'this_week', label: 'This Week' },
    { value: 'this_month', label: 'This Month' },
    { value: 'last_30_days', label: 'Last 30 Days' },
    { value: 'last_90_days', label: 'Last 90 Days' },
    { value: 'last_180_days', label: 'Last 180 Days' },
    { value: 'custom', label: 'Custom' },
]

const startOfDay = (d: Date) => {
    const x = new Date(d)
    x.setHours(0, 0, 0, 0)
    return x
}

const endOfDay = (d: Date) => {
    const x = new Date(d)
    x.setHours(23, 59, 59, 999)
    return x
}

const getDateRangeFromPreset = (preset: TDateRangeType): { from: Date; to: Date } => {
    const now = new Date()

    switch (preset) {
        case 'today':
            return { from: startOfDay(now), to: endOfDay(now) }

        case 'yesterday': {
            const y = new Date(now)
            y.setDate(now.getDate() - 1)
            return { from: startOfDay(y), to: endOfDay(y) }
        }

        case 'this_week': {
            // Week starts Monday — change diffToMonday logic if Sunday-start needed
            const day = now.getDay()
            const diffToMonday = day === 0 ? 6 : day - 1
            const monday = new Date(now)
            monday.setDate(now.getDate() - diffToMonday)
            return { from: startOfDay(monday), to: endOfDay(now) }
        }

        case 'this_month': {
            const firstOfMonth = new Date(now.getFullYear(), now.getMonth(), 1)
            return { from: startOfDay(firstOfMonth), to: endOfDay(now) }
        }

        case 'last_30_days': {
            const d = new Date(now)
            d.setDate(now.getDate() - 30)
            return { from: startOfDay(d), to: endOfDay(now) }
        }

        case 'last_90_days': {
            const d = new Date(now)
            d.setDate(now.getDate() - 90)
            return { from: startOfDay(d), to: endOfDay(now) }
        }

        case 'last_180_days': {
            const d = new Date(now)
            d.setDate(now.getDate() - 180)
            return { from: startOfDay(d), to: endOfDay(now) }
        }

        default:
            return { from: startOfDay(now), to: endOfDay(now) }
    }
}

const diffInDays = (from: Date, to: Date) =>
    Math.ceil((endOfDay(to).getTime() - startOfDay(from).getTime()) / (1000 * 60 * 60 * 24))


const defaultDateRange = getDateRangeFromPreset('last_30_days')

const defaultValues: IFdsPatientFlowDefValue = {
    bill_type: 'CAT130',
    atc_search_result: { search_flag: "registration", patient_details: null },
    date_range_type: 'last_30_days',
    dt_from_date: defaultDateRange.from,
    dt_to_date: defaultDateRange.to,
    patient_encounter_ids: 0,
    ddl_item_ids: [],
    txt_search_key: '',
    ddl_billing_header_ids: [],
    ddl_temp_bill_nos: [],

}

interface Props {
    onSearch: (payload: IFdsPatientFlowFilterPayload) => void;
    onClear?: () => void;
    isLoading?: boolean;
    onSearchPatientChange?: (data: any) => void;
}

const Fds_patient_flow_status_activity_filter_sgm = ({
    onSearch,
    onClear,
    isLoading,
    onSearchPatientChange
}: Props) => {
    const methods = useForm<IFdsPatientFlowDefValue>({
        defaultValues,
        mode: 'onBlur'
    })
    const [isSearched, setIsSearched] = React.useState(false)
    const { getValues, reset, setValue, watch } = methods;

    const selectedBillingHeaders = useWatch({
        control: methods.control,
        name: 'ddl_billing_header_ids'
    }) || [];

    const selectedTempBills = useWatch({
        control: methods.control,
        name: 'ddl_temp_bill_nos'
    }) || [];

    const selectedItems = useWatch({
        control: methods.control,
        name: 'ddl_item_ids'
    }) || [];

    const selectedAdmissions = useWatch({
        control: methods.control,
        name: 'patient_encounter_ids'
    });

    const WatchPatient = watch("atc_search_result")

    const getPatientDetails = React.useMemo(() => {
        return WatchPatient?.patient_details
    }, [WatchPatient])

    React.useEffect(() => {
        onSearchPatientChange?.(WatchPatient);
    }, [WatchPatient, onSearchPatientChange]);

    const patientId = getPatientDetails?.patient_id

    const billType = useWatch({ control: methods.control, name: 'bill_type' })
    const dateRangeType = useWatch({ control: methods.control, name: 'date_range_type' })
    const fromDate = useWatch({ control: methods.control, name: 'dt_from_date' })
    const toDate = useWatch({ control: methods.control, name: 'dt_to_date' })
    const admissionIds = useWatch({ control: methods.control, name: 'patient_encounter_ids' })

    const isOPD = billType === 'CAT130'
    const isIPD = billType === 'CAT120'
    const isCustomRange = dateRangeType === 'custom'

    const prevBillType = React.useRef(billType);

    const hasAutoSearched = React.useRef(false);

    React.useEffect(() => {
        if (hasAutoSearched.current) return;
        if (!isOPD) return;

        hasAutoSearched.current = true;
        handleSearch();
    }, [isOPD]);


    React.useEffect(() => {
        if (prevBillType.current === billType) return
        prevBillType.current = billType

        if (billType === 'CAT130') {
            setValue('patient_encounter_ids', 0)
            setValue('date_range_type', 'last_30_days')
            const range = getDateRangeFromPreset('last_30_days')
            setValue('dt_from_date', range.from)
            setValue('dt_to_date', range.to)
        } else {
            setValue('date_range_type', 'custom')
        }
        setValue("ddl_billing_header_ids", []);
        setValue("ddl_temp_bill_nos", []);
        setValue('ddl_item_ids', [])
        setValue('txt_search_key', '')
    }, [billType, setValue])

    React.useEffect(() => {
        if (!isOPD) return
        if (dateRangeType === 'custom') return
        const range = getDateRangeFromPreset(dateRangeType)
        setValue('dt_from_date', range.from)
        setValue('dt_to_date', range.to)
    }, [isOPD, dateRangeType, setValue])


    React.useEffect(() => {
        setValue("ddl_billing_header_ids", []);
        setValue("ddl_temp_bill_nos", []);
        setValue("ddl_item_ids", []);
    }, [patientId]);

    React.useEffect(() => {
        if (!isOPD || !isCustomRange) return
        if (patientId) return;
        if (!fromDate || !toDate) return

        const days = diffInDays(new Date(fromDate), new Date(toDate))
        if (days > MAX_CUSTOM_DAYS_WITHOUT_PATIENT) {
            toast.error(`Without selecting a patient, Custom Date Range cannot exceed 180 days.`)
        }
    }, [isOPD, isCustomRange, patientId, fromDate, toDate, setValue])

    const { data: patientBillList } = useQuery({
        queryKey: [
            "GetPatientBillNumberEP",
            patientId,
            fromDate,
            toDate,
            billType,
            admissionIds
        ],

        enabled: isIPD
            ? (selectedAdmissions ?? 0) > 0
            : true,

        queryFn: async () => {

            const res = await GetPatientBillNumberEP({

                patient_id: Number(patientId ?? 0),

                patient_encounter_ids:
                    isIPD
                        ? String(selectedAdmissions)
                        : undefined,

                from_date:
                    isOPD
                        ? toSqlDate(fromDate)
                        : undefined,

                to_date:
                    isOPD
                        ? toSqlDate(toDate)
                        : undefined,

                bill_type_category_code: billType

            });

            return res.data ?? [];
        }
    });

    const { data: itemListData } = useQuery<IGetPatientItemListEP[]>({
        queryKey: ['GetPatientItemListEP', patientId, fromDate, toDate, billType, admissionIds, selectedBillingHeaders, selectedTempBills],
        enabled: isIPD ? (selectedAdmissions ?? 0) > 0 : true,
        refetchOnWindowFocus: false,
        queryFn: async () => {

            const billingHeaderIds = isOPD
                ? selectedBillingHeaders
                    ?.map((x: IGetOPDPatientBillNumberEP) => x.billing_header_id)
                    .join(",")
                : undefined;

            const tempBillNos = isIPD
                ? selectedTempBills
                    ?.map((x: IGetIPDPatientBillNumberEP) => x.temp_bill_no)
                    .join(",")
                : undefined;

            const res = await GetPatientItemListEP({
                patient_id: Number(patientId ?? 0),
                patient_encounter_ids: isIPD ? String(selectedAdmissions) : undefined,
                billing_header_ids: billingHeaderIds,
                temp_bill_nos: tempBillNos,
                from_date: isOPD && fromDate ? toSqlDate(fromDate) : undefined,
                to_date: isOPD && toDate ? toSqlDate(toDate) : undefined,
                bill_type_category_code: billType,
                status: true,
                org_id: 5,
                installation_id: 1,
            })
            return res?.data ?? []
        }
    })

    const { data: admissionListData } = useQuery<IGetAdmissionNoListByPatientidEP[]>({
        queryKey: ['GetPatientAdmissionListEP', patientId, billType],
        enabled: isIPD,
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const res = await GetAdmissionNoListByPatientidEP({
                patient_id: patientId ? Number(patientId) : undefined,
                status: true,
                org_id: 5,
                installation_id: 1,
            })
            return res?.data ?? []

        }
    })

    React.useEffect(() => {
        setValue('atc_search_result', { search_flag: isOPD ? "registration" : "admission", patient_details: null });
    }, [billType, isOPD]);


    React.useEffect(() => {
        if (!isIPD) return;
        if ((admissionListData ?? [])?.length === 1) {
            const admissionId = admissionListData?.[0]?.patient_encounter_id ?? null;

            setValue('patient_encounter_ids', admissionId ?? 0);
        }

    }, [isIPD, admissionListData,]);

    React.useEffect(() => {
        if (!isIPD) return;

        if ((selectedAdmissions ?? 0) < 1) return;

        handleSearch();
    }, [selectedAdmissions]);



    const handleSearch = async () => {
        const {
            bill_type,
            dt_from_date,
            dt_to_date,
            patient_encounter_ids,
            ddl_item_ids,
            txt_search_key,
        } = getValues()

        if (
            bill_type === "CAT130" &&
            dateRangeType === "custom" &&
            Number(patientId ?? 0) < 1 &&
            dt_from_date &&
            dt_to_date
        ) {
            const days = diffInDays(new Date(dt_from_date), new Date(dt_to_date));

            if (days > 180) {
                toast.error(
                    "Without selecting a patient, Custom Date Range cannot exceed 180 days."
                );
                return;
            }
        }

        // if (isOPD && !patientId) {
        //     toast.error('Please Select Patient.')
        //     return
        // }

        if (isIPD && (patient_encounter_ids ?? 0) < 1) {
            toast.error('Please Select Admission Number.')
            return
        }

        if (isOPD && isCustomRange && !patientId && fromDate && toDate) {
            const days = diffInDays(new Date(fromDate), new Date(toDate))
            if (days > MAX_CUSTOM_DAYS_WITHOUT_PATIENT) {
                toast.error(`Custom range max ${MAX_CUSTOM_DAYS_WITHOUT_PATIENT} days allowed without patient.`)
                return
            }
        }
        setIsSearched(true);
        onSearch({
            patient_id: patientId ? Number(patientId) : 0,
            from_date: isOPD && dt_from_date ? new Date(dt_from_date).toISOString() : null,
            to_date: isOPD && dt_to_date ? new Date(dt_to_date).toISOString() : null,
            bill_type,
            patient_encounter_ids: isIPD ? String(patient_encounter_ids) : undefined,
            item_ids: ddl_item_ids?.join(',') ?? '',
            search_key: txt_search_key ?? '',
            refreshKey: new Date().toISOString(),
        })
    }

    const handleClear = () => {
        const vValue = getValues();
        reset({ ...defaultValues, bill_type: vValue.bill_type })
        onClear?.();
        setIsSearched(false);
        handleSearch();
    }

    const handleOnSubheaderButtonClick = React.useCallback(
        (flag: buttonCodes) => {
            if (flag === "NEW") {
                handleClear()
            }
        },
        []
    )

    const isCustomOPD = isCustomRange && isOPD;



    return (
        <Stack spacing={1}>
            <FormProvider {...methods}>
                <ActionContainer renderFilters={undefined} renderMain={undefined}>
                    <Stack sx={headerStackFluid1CSS}>
                        <Grid container sx={{ ...containerSpacing2CSS, width: '100%' }}>

                            <Grid xs={12} sm={3} md={1}>
                                <ToggleButtonGroupRF
                                    name="bill_type"
                                    label="Bill Type"
                                    isRequired
                                    size="sm"
                                    variant={"soft"}
                                    color="success"
                                    togglesx={{
                                        display: "flex",
                                        flex: "1 1 auto",
                                        "& .MuiButton-root": { flexGrow: 1 },
                                    }}
                                >
                                    {billTypeOptions?.map(x => (
                                        <Button key={x.value} value={x.value} size="sm" sx={{ minHeight: "unset", height: '20px' }}>
                                            {x.label}
                                        </Button>
                                    ))}
                                </ToggleButtonGroupRF>
                            </Grid>

                            {isOPD && (
                                <>
                                    <Grid xs={12} sm={4} md={isCustomRange ? 0.8 : 1.4}>
                                        <SelectRF name="date_range_type" label="Date Range" size="sm">
                                            {dateRangeOptions.map(opt => (
                                                <Option key={opt.value} value={opt.value}>{opt.label}</Option>
                                            ))}
                                        </SelectRF>
                                    </Grid>

                                    {isCustomRange && (
                                        <>
                                            <Grid xs={12} sm={3} md={isCustomRange ? 1.1 : 1.3}>
                                                <DatePickerRF name="dt_from_date" label="From Date" size="sm" />
                                            </Grid>
                                            <Grid xs={12} sm={3} md={isCustomRange ? 1.1 : 1.3}>
                                                <DatePickerRF name="dt_to_date" label="To Date" size="sm" />
                                            </Grid>
                                        </>
                                    )}


                                </>
                            )}

                            <Grid xs={12} sm={4} md={isCustomOPD ? 2.8 : 2.5}>
                                <PatientSearchRF
                                    apiFn={() => {
                                        return `${ApiBaseAddress}${vGlobalAPIPath}/v1/FDS/fds_patients/GetPatientQuickSearch?org_id=5&installation_id=1&top=10&reference_number=${isOPD ? "registration" : "FOR_ADMISSION"}`
                                    }}
                                    name="atc_search_result"
                                    label="Patient"
                                    startdisabled={true}
                                    top={10}
                                    Flag={isOPD ? "registration" : "admission"}

                                />
                            </Grid>

                            {isIPD && (


                                <Grid xs={12} sm={4} md={2}>
                                    <SelectRF
                                        name="patient_encounter_ids"
                                        label="Admission" size="sm" rules={{
                                            ...vsCheckSelect("Admission")
                                        }} isRequired>
                                        {admissionListData?.map((a) => {
                                            // const checked = selectedAdmissions === a.patient_encounter_id;

                                            return (
                                                <Option
                                                    key={a.patient_encounter_id}
                                                    value={a.patient_encounter_id}
                                                >
                                                    {a.patient_admission_number}
                                                </Option>
                                            )
                                        })}
                                    </SelectRF>
                                </Grid>

                            )}

                            {isOPD && (

                                <Grid xs={12} sm={6} md={isCustomOPD ? 3 : 2}>

                                    <AutoCompleteRF<IGetOPDPatientBillNumberEP>
                                        name="ddl_billing_header_ids"
                                        label="Bill Number"
                                        multiple
                                        isVirtualization={true}
                                        optionList={patientBillList ?? []}
                                        limitTags={1}
                                        getOptionLabel={(x: IGetOPDPatientBillNumberEP) => x.bill_number_w_date}
                                        isOptionEqualToValue={(
                                            option: IGetOPDPatientBillNumberEP,
                                            value: IGetOPDPatientBillNumberEP
                                        ) =>
                                            option.billing_number === value.billing_number
                                        }
                                        sx={{
                                            maxHeight: 20,
                                            overflow: "hidden",
                                            transition: "all 0.2s ease",

                                            "&:focus-within": {
                                                maxHeight: "none",
                                                height: "auto",
                                                overflow: "visible",
                                            },
                                            "& .MuiAutocomplete-wrapper": {
                                                padding: '1px 5px !important'
                                            }

                                        }}

                                        renderTags={(tags: any, getTagProps: AutocompleteRenderGetTagProps) =>
                                            tags.map((item: IGetOPDPatientBillNumberEP, index: number) => (
                                                <React.Fragment key={item.billing_number}>
                                                    <Chip
                                                        size='sm'

                                                        endDecorator={<Close sx={{
                                                            fontSize: '15PX'
                                                        }} />}
                                                        {...getTagProps({ index })}
                                                        sx={{
                                                            fontSize: '10px',
                                                            padding: 0
                                                        }}
                                                    >

                                                        {item.bill_number_w_date}
                                                    </Chip>
                                                </React.Fragment>

                                            ))
                                        }

                                        renderOption={(
                                            propss: Omit<
                                                React.HTMLAttributes<HTMLLIElement>,
                                                "color"
                                            >,
                                            option: IGetOPDPatientBillNumberEP
                                        ) => (
                                            <AutocompleteOption
                                                {...propss}
                                                key={option?.bill_number_w_date}
                                            >
                                                {option.bill_number_w_date}
                                            </AutocompleteOption>
                                        )}

                                    />

                                </Grid>

                            )}

                            {isIPD && (

                                <Grid xs={12} sm={6} md={2}>

                                    <AutoCompleteRF<IGetIPDPatientBillNumberEP>
                                        name="ddl_temp_bill_nos"
                                        label="Temp Bill"
                                        multiple
                                        isVirtualization
                                        optionList={patientBillList ?? []}

                                        getOptionLabel={(x: IGetIPDPatientBillNumberEP) => x.temp_bill_no_w_date}

                                        getOptionValue={(x: IGetIPDPatientBillNumberEP) => x.temp_bill_no}

                                        isOptionEqualToValue={(
                                            option: IGetIPDPatientBillNumberEP,
                                            value: IGetIPDPatientBillNumberEP
                                        ) =>
                                            option.temp_bill_no === value.temp_bill_no
                                        }

                                        sx={{
                                            maxHeight: 20,
                                            overflow: "hidden",
                                            transition: "all 0.2s ease",

                                            "&:focus-within": {
                                                maxHeight: "none",
                                                height: "auto",
                                                overflow: "visible",
                                            },
                                            "& .MuiAutocomplete-wrapper": {
                                                padding: '1px 5px !important'
                                            }

                                        }}

                                        renderTags={(tags: any, getTagProps: AutocompleteRenderGetTagProps) =>
                                            tags.map((item: IGetIPDPatientBillNumberEP, index: number) => (
                                                <React.Fragment key={item.temp_bill_no}>
                                                    <Chip
                                                        size='sm'

                                                        endDecorator={<Close sx={{
                                                            fontSize: '15PX'
                                                        }} />}
                                                        {...getTagProps({ index })}
                                                        sx={{
                                                            fontSize: '10px',
                                                            padding: 0
                                                        }}
                                                    >

                                                        {item.temp_bill_no_w_date}
                                                    </Chip>
                                                </React.Fragment>

                                            ))
                                        }

                                        renderOption={(
                                            props: Omit<
                                                React.HTMLAttributes<HTMLLIElement>,
                                                "color"
                                            >,
                                            option: IGetIPDPatientBillNumberEP
                                        ) => (
                                            <AutocompleteOption
                                                {...props}
                                                key={option.temp_bill_no}
                                            >
                                                {option.temp_bill_no_w_date}
                                            </AutocompleteOption>
                                        )}
                                    />

                                </Grid>

                            )}

                            <Grid xs={12} sm={6} md={isCustomOPD ? 2:isIPD?1.8 : 2}>
                                <SelectRF name="ddl_item_ids" label="Item/Service" multiple size="sm">
                                    {itemListData?.map((data: IGetPatientItemListEP) => {
                                        const checked = selectedItems?.includes(data.item_id)

                                        return (
                                            <Option
                                                key={`${data.item_id}_${data.item_name}`}
                                                value={data.item_id}
                                            >
                                                <Stack
                                                    direction="row"
                                                    spacing={1}
                                                    alignItems="center"
                                                >
                                                    {checked ? (
                                                        <CheckBoxIcon fontSize="small" color='primary' />
                                                    ) : (
                                                        <CheckBoxOutlineBlankIcon fontSize="small" color='primary' />
                                                    )}
                                                    <span>{data.item_name}</span>
                                                </Stack>
                                            </Option>
                                        )
                                    })}
                                </SelectRF>
                            </Grid>

                            <Grid xs={12} sm={6} md={isCustomOPD ? 2:isIPD?1.4 : 1.7}>
                                <InputRF name="txt_search_key" label="Search Key" size="sm" />
                            </Grid>

                            <Grid xs={12} md={isCustomOPD ? 1.7  :1.3} sx={{
                                display: "flex",
                                justifyContent: 'center',
                                alignItems: "flex-end"
                            }}>
                                <Stack direction={'row'} spacing={1}>
                                    <Button
                                        size="sm"
                                        loading={Boolean(isLoading)}
                                        onClick={handleSearch}
                                        startDecorator={<SearchIcon fontSize='small' />}
                                    >
                                        Search
                                    </Button>

                                    <IconButton
                                        size="sm"
                                        color="danger"
                                        variant="soft"
                                        onClick={handleClear}
                                    ><ClearAllIcon fontSize='small' /></IconButton>
                                </Stack>
                            </Grid>

                        </Grid>


                    </Stack>
                </ActionContainer>
            </FormProvider>

            {(!isSearched && isIPD) && (
                <Stack
                    sx={{
                        height: 'calc(100vh - 120px)',
                        justifyContent: 'center',
                        alignItems: 'center',
                        textAlign: 'center',
                        color: 'text.primary',
                    }}
                >

                    <Typography sx={{ ...colorTealCss, fontSize: { xs: "15px", sm: "25px" } }}>
                        {isOPD ? " Please select a patient to view." : " Please select a admission number to view."}
                    </Typography>
                </Stack>
            )}

        </Stack>
    )
}

export default React.memo(Fds_patient_flow_status_activity_filter_sgm)
Fds_patient_flow_status_activity_filter_sgm.displayName = 'Fds_patient_flow_status_activity_filter_sgm'