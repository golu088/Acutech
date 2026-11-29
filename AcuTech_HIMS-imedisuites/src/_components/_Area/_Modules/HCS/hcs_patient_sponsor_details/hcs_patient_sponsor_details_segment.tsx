"use client"
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import { AutocompleteOption, Avatar, Grid, ListItemContent, ListItemDecorator, Option, Stack, Typography } from "@mui/joy";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import SelectRF from "@acutech_lib/SelectRF";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { IPatientDetailsTabDetails } from "./Ihcs_patient_sponsor_details_section";
import { useQuery } from "@tanstack/react-query";
import { GetCommonValueEP } from '@acutech_WEP_GLOBAL/BMS/bms_commonsWEB/bms_commonsWEB';
import { deepOrange } from "@mui/material/colors";
import { GetCustomerLocationsEP } from "@acutech_WEP_GLOBAL/BMS/bms_customer_locationsWEB/bms_customer_locationsWEB";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import { GetCustomersEP } from "@acutech_WEP_GLOBAL/BMS/bms_customersWEB/bms_customersWEB";
import { ICustomer } from "@acutech_WEP_GLOBAL/BMS/bms_customersWEB/Ibms_customersWEB";
import { Iplan, useStoreSection } from "./hcs_patient_sponsor_details_section_store";
import { toast } from "react-toastify";
import { v4 as uuidv4 } from "uuid";
import * as allVs from "@acutech_utils/validationSchema";
import { SVG_Patients_Sponsor_Icon } from "../../../_Svgs/CustomSvg";
import { ISegmentProperty2 } from "./hcs_patient_sponsor_details_section";


type AddtionalFieldType = "TYPE" | "TPA_NAME" | "LOCATION" | "TPA_COMPANY"
export interface ICustomerData {
    tpa_reference_id: string,
    customer_name: string;
    customer_id: number;
    encounter_billed_to_id: number;
}
export interface IUpadate {
    tpa_reference_id: string;
}
export interface ISponsorDetail {
    encounter_billed_to_id?: number;
    ddl_location_id: number;
    ddl_tpa_id: ICustomer[] | null | string;
    ddl_type_id: string | number;
    ddl_sponsor_name_id: {
        customer_name: string,
        tpa_reference_id: string,
        customer_id: number;
        encounter_billed_to_id: number;
    };
}
export interface IsponsorName {
    customer_name: string,
    tpa_reference_id: string,
    customer_id: number;
    encounter_billed_to_id: number;
    patient_sponsor_detail_reference_id: string;
}
export interface IpatientsSponsorDetail {
    ddl_location_id: number;
    ddl_tpa_id: ICustomer[] | null | undefined;
    ddl_type_id: string | number;
    ddl_sponsor_name_id: IsponsorName[]
}
const defaultValue: ISponsorDetail = {
    encounter_billed_to_id: 0,
    ddl_tpa_id: [],
    ddl_type_id: '',
    ddl_sponsor_name_id: {
        customer_name: "",
        tpa_reference_id: '',
        customer_id: 0,
        encounter_billed_to_id: 0,
    },
    ddl_location_id: 0
}
export interface IProps {
    tab_patient_sponsor_master_details?: IPatientDetailsTabDetails | undefined;
    tpaData?: (tpaData: ICustomerData) => void;
    customerlocation?: (location: Number) => void;
    typeData?: (TypeData: string) => void;
    segmentProperties1: {
        patient_id: number;
        patient_encounter_id: number;
    };
    patientsSponsorDetail?: IpatientsSponsorDetail | null | undefined;
    setSegmentProperty2: React.Dispatch<React.SetStateAction<ISegmentProperty2>>;
    setLocation: React.Dispatch<React.SetStateAction<Number | undefined>>;
    setData: React.Dispatch<React.SetStateAction<ICustomerData>>;
    patient_encounter_id?: number | null
}
const HCS_patient_sponsor_details_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref: React.RefObject<unknown>;
    }
) => {
    const Sectionstore = useStoreSection();
    const tab_patient_sponsor_master_details = props?.tab_patient_sponsor_master_details;
    const columns = props?.tab_patient_sponsor_master_details?.columns;
    const referenceID = Sectionstore.getcommon_reference_id().reference_id;
    const patient_id = props?.segmentProperties1.patient_id;
    const patient_encounter_id = props?.segmentProperties1.patient_encounter_id;
    const patientsSponsorDetail = props?.patientsSponsorDetail;
    // const [selectedOptions, setSelectedOptions] = React.useState([]);
    const formMethods = useForm({
        defaultValues: defaultValue,
    });
    const {
        getValues,
        reset,
        handleSubmit,
        getFieldState,
        watch,
        register,
        clearErrors,
        setValue,
        setFocus,
        formState: { isValid: fromIsValid },
    } = formMethods;
    const tpawatch = watch("ddl_tpa_id");
    // NOTE: was getValues("ddl_location_id") earlier -> not reactive, effect using it
    // would only re-run incidentally. Switched to watch() so the dependent effect
    // actually reacts to location changes.
    const location = watch("ddl_location_id");
    const SponsorName = watch("ddl_sponsor_name_id");
    const isTpaAllow = watch("ddl_type_id");

    // console.log("hhhh--1", tpawatch, SponsorName);

    const { data: CustomerType } = useQuery({
        queryKey: ['CustomerTypeKey'],
        queryFn: async () => {
            return await GetCommonValueEP('CUSTOMER_TYPE', true, 5, 1)
        },
    })
    const companyTypeObj: { code: string, id: number } = CustomerType?.data?.find((x: { id: string }) => x.id === isTpaAllow);
    // console.log("companyTypeObj", CustomerType);
    let showCorprate;
    if (companyTypeObj?.code === "TPA") {
        showCorprate = true;
    }

    const lastTpaKeyRef = React.useRef<string>("");
    React.useEffect(() => {
        if (Array.isArray(tpawatch) && tpawatch?.length >= 0 && companyTypeObj?.code === "TPA") {
            const key = JSON.stringify(tpawatch.map((d) => d?.customer_id ?? 0));
            if (lastTpaKeyRef.current === key) return;
            lastTpaKeyRef.current = key;

            const customerData = tpawatch
                .filter((data) => data != null)
                .map((data) => ({
                    customer_name: data?.customer_name ?? '',
                    tpa_reference_id: data?.tpa_reference_id ?? '',
                    customer_id: data?.customer_id ?? 0,
                    encounter_billed_to_id: data?.encounter_billed_to_id ?? 0,
                } as ICustomerData));
            if (customerData.length === 0) return;
            // console.log("vCustomerList", customerData);
            Sectionstore.add_json_sponsor_detail_list(customerData, {
                plan_reference_id: uuidv4() ?? '',
                customer_id: customerData[customerData?.length - 1]?.customer_id ?? 0,
                customer_name: customerData[customerData?.length - 1]?.customer_name ?? '',
                tpa_reference_id: customerData[customerData?.length - 1]?.tpa_reference_id ?? '',
                patient_id: patient_id,
                patient_encounter_id: patient_encounter_id,
                encounter_billed_to_id: customerData[customerData?.length - 1]?.encounter_billed_to_id ?? 0,
            });
        }
    }, [tpawatch, companyTypeObj?.code]);


    const handleOnSponsorNameBlur = async (overrideSponsor?: typeof SponsorName | null) => {
        const sponsorToUse = overrideSponsor ?? SponsorName;
        if (!sponsorToUse || sponsorToUse.customer_id === 0 || !sponsorToUse?.customer_name) {
            await Sectionstore.add_json_sponsor_detail_single_tab([], {});
            return;
        }

        if (companyTypeObj?.code !== "TPA") {
            const customerData: ICustomerData[] = [{
                customer_name: sponsorToUse?.customer_name ?? '',
                tpa_reference_id: sponsorToUse?.tpa_reference_id ?? '',
                customer_id: sponsorToUse?.customer_id,
                encounter_billed_to_id: sponsorToUse?.encounter_billed_to_id
            }];

            await Sectionstore.add_json_sponsor_detail_single_tab(customerData, {
                plan_reference_id: uuidv4() ?? '',
                tpa_reference_id: customerData[0]?.tpa_reference_id,
                customer_id: customerData[0]?.customer_id,
                customer_name: customerData[0]?.customer_name ?? "",
                patient_id: patient_id,
                patient_encounter_id: patient_encounter_id,
                encounter_billed_to_id: customerData[0]?.encounter_billed_to_id
            });
        }
    }
    React.useEffect(() => {
        if (SponsorName?.customer_id && SponsorName.customer_id > 0) {
            props?.setData({
                customer_name: SponsorName?.customer_name ?? '',
                tpa_reference_id: SponsorName?.tpa_reference_id ?? '',
                customer_id: SponsorName?.customer_id,
                encounter_billed_to_id: SponsorName?.encounter_billed_to_id ?? 0,
            });
            props?.setSegmentProperty2((prev) => ({
                ...prev,
                customer_id: SponsorName?.customer_id,
                customer_location_id: 0,
            }));
            if (props?.tpaData) {
                props?.tpaData(SponsorName);
            }
            if (companyTypeObj?.code !== "TPA") {
                handleOnSponsorNameBlur(SponsorName);
            }
            setFocus("ddl_sponsor_name_id")
        } else {
            props?.setData({ customer_name: '', tpa_reference_id: '', customer_id: 0, encounter_billed_to_id: 0 });
            props?.setLocation(NaN);
            props?.setSegmentProperty2({
                isloading: false,
                customer_location_id: 0,
                customer_id: 0,
            });
        }
    }, [SponsorName?.customer_id, SponsorName?.customer_name, SponsorName?.tpa_reference_id, SponsorName?.encounter_billed_to_id])

    React.useEffect(() => {
        if (props?.customerlocation && location > 0 && !Number.isNaN(location)) {
            props?.customerlocation(Number(location) ?? 0);
            // Template ke liye location bhi set karo
            props?.setSegmentProperty2((prev) => ({
                ...prev,
                customer_location_id: Number(location),
            }));
        }
    }, [location])

    React.useEffect(() => {
        if (props?.typeData && companyTypeObj?.code) {
            props?.typeData(companyTypeObj?.code);
        }
    }, [companyTypeObj?.code]);




    const customerId = isTpaAllow ? Number(isTpaAllow) : 0;
    const Sponsor_id = SponsorName?.customer_id ? Number(SponsorName?.customer_id) : 0
    const { data: Customer } = useQuery({
        queryKey: ['CustomerKey', customerId ?? 0],
        enabled: customerId > 0,
        queryFn: async () => {
            return await GetCustomersEP(0, customerId, '', '', '', '', true, 5, 1)
        },
    })
    console.log("Customer", Customer ?? 0);

    const { data: tpadata } = useQuery({
        queryKey: ['TPACompany'],
        queryFn: async () => {
            return await GetCustomersEP(0, 0, '', 'TPA_COMPANY', '', '', true, 5, 1)
        },
    })
    const { data: LocationData } = useQuery({
        queryKey: ['Location', Sponsor_id ?? 0],
        enabled: Sponsor_id > 0,
        queryFn: async () => {
            return await GetCustomerLocationsEP(Sponsor_id, true, 5, 1)

        },
    })

    React.useEffect(() => {
        if (Array.isArray(tpawatch) && tpawatch.length > 2) {
            setValue("ddl_tpa_id", tpawatch.slice(0, 2), { shouldValidate: true });
            toast.warning("You cannot select more than two Insurance Company");
        }
    }, [tpawatch]);

    const boundSponsorKeyRef = React.useRef<string>("");
    React.useEffect(() => {
        let timer: ReturnType<typeof setTimeout>;

        setFocus("ddl_type_id");

        if (patientsSponsorDetail) {
            const bindKey = referenceID + "-" + (patientsSponsorDetail.ddl_sponsor_name_id?.[0]?.customer_id ?? 0)
                + "-" + (patientsSponsorDetail.ddl_location_id ?? 0)
                + "-" + (patientsSponsorDetail.ddl_type_id ?? '');

            if (boundSponsorKeyRef.current === bindKey) {
                return;
            }
            boundSponsorKeyRef.current = bindKey;

            const updatedSponsorDetail = { ...patientsSponsorDetail };
            const supdatedSponsorDetail: Iplan[] = [...Sectionstore.getjson_plan_reference_id()];

            if (updatedSponsorDetail.ddl_sponsor_name_id && updatedSponsorDetail.ddl_sponsor_name_id?.length > 0) {
                updatedSponsorDetail.ddl_sponsor_name_id[0] = {
                    ...updatedSponsorDetail.ddl_sponsor_name_id[0],
                    tpa_reference_id: supdatedSponsorDetail[0]?.tpa_reference_id ?? '',
                    patient_sponsor_detail_reference_id: referenceID as string,
                    encounter_billed_to_id: 0,
                };
            }

            if (updatedSponsorDetail.ddl_tpa_id && Array.isArray(updatedSponsorDetail.ddl_tpa_id)) {
                updatedSponsorDetail.ddl_tpa_id = updatedSponsorDetail.ddl_tpa_id
                    .filter((tpa) => tpa != null)
                    .map((tpa, index) => ({
                        ...tpa,
                        customer_name: tpa?.customer_name ?? '',
                        tpa_reference_id: supdatedSponsorDetail[index]?.tpa_reference_id ?? '',
                        patient_sponsor_detail_reference_id: referenceID,
                        encounter_billed_to_id: 0,
                    }));
            }

            setValue("ddl_type_id", updatedSponsorDetail.ddl_type_id ?? "");

            timer = setTimeout(() => {

                // Sponsor FIRST
                if (updatedSponsorDetail.ddl_sponsor_name_id?.length > 0) {
                    setValue(
                        "ddl_sponsor_name_id",
                        updatedSponsorDetail.ddl_sponsor_name_id[0],
                        {
                            shouldDirty: false,
                            shouldValidate: false,
                        }
                    );
                }

                if (
                    supdatedSponsorDetail[0]?.tpa_reference_id &&
                    updatedSponsorDetail.ddl_tpa_id?.length
                ) {
                    setValue(
                        "ddl_tpa_id",
                        updatedSponsorDetail.ddl_tpa_id,
                        {
                            shouldDirty: false,
                            shouldValidate: false,
                        }
                    );
                }

            }, 0);
        }

        return () => {
            clearTimeout(timer);
        };

    }, [patientsSponsorDetail, referenceID, props?.patient_encounter_id]);

    React.useEffect(() => {
        if (Customer?.data?.length !== 1) return;

        const singleCustomer = {
            ...Customer.data[0],
            tpa_reference_id: uuidv4(),
            patient_sponsor_detail_reference_id: referenceID,
            encounter_billed_to_id: 0,
        };
        const currentSponsor = getValues("ddl_sponsor_name_id");

        if (currentSponsor?.customer_id === singleCustomer.customer_id) {
            return;
        }

        setValue("ddl_sponsor_name_id", singleCustomer, {
            shouldDirty: false,
            shouldValidate: true,
        });

        // handleOnSponsorNameBlur(singleCustomer);

    }, [Customer?.data, tpawatch]);


    React.useEffect(() => {

        if (!SponsorName?.customer_id) return;
        if (!LocationData?.data?.length) return;

        // Agar sirf ek location hai to auto select
        if (LocationData.data.length === 1) {
            setValue(
                "ddl_location_id",
                LocationData.data[0].customer_location_id,
                {
                    shouldDirty: false,
                    shouldValidate: false,
                }
            );
            return;
        }

        // Multiple locations hain to API wali location bind karo
        const locationExist = LocationData.data.find(
            (x: any) =>
                x.customer_location_id === patientsSponsorDetail?.ddl_location_id
        );

        if (locationExist) {
            setValue(
                "ddl_location_id",
                locationExist.customer_location_id,
                {
                    shouldDirty: false,
                    shouldValidate: false,
                }
            );
        }

    }, [
        LocationData?.data,
        SponsorName?.customer_id,
        patientsSponsorDetail?.ddl_location_id,
    ]);
    React.useEffect(() => {
        const currentTpa = getValues("ddl_tpa_id");

        if (currentTpa?.length) return;

        if (tpadata?.data?.length === 1 && companyTypeObj?.code === "TPA") {
            const singleTpa = [{
                ...tpadata.data[0],
                tpa_reference_id: uuidv4(),
                patient_sponsor_detail_reference_id: referenceID,
                encounter_billed_to_id: 0,
            }];

            setValue("ddl_tpa_id", singleTpa);
        }
    }, [tpadata?.data, companyTypeObj?.code, location]);


    React.useImperativeHandle(ref, () => ({
        getData: async () => {
            let isValidated = true;
            let params: ISponsorDetail = defaultValue;
            await handleSubmit(
                (param: ISponsorDetail) => {
                    params = param;
                },
                (param: FieldErrors<ISponsorDetail>) => {
                    isValidated = false;
                    const fieldError = Object.keys(param)[0] as unknown as ISponsorDetail;
                    const eProperty = fieldError as unknown as keyof FieldErrors<ISponsorDetail>;
                    toast.error(param[eProperty]?.message);
                }
            )();
            return { isValidated, params };
        },
        clearAll: async () => {
            setFocus("ddl_type_id")
            reset({
                encounter_billed_to_id: 0,
                ddl_tpa_id: [],
                ddl_type_id: '',
                ddl_sponsor_name_id: {
                    customer_name: "",
                    tpa_reference_id: '',
                    customer_id: 0,
                    encounter_billed_to_id: 0,
                },
                ddl_location_id: 0
            });
            boundSponsorKeyRef.current = "";
            lastTpaKeyRef.current = "";
        }
    }));

    const fieldValidations = React.useCallback((flag: AddtionalFieldType) => {
        const defaultReturn = undefined;
        switch (flag) {
            case "TYPE": {
                return columns?.ddl_type_id?.column_visibility &&
                    columns?.ddl_type_id?.column_validation_schema_name ? {
                    ...allVs[columns?.ddl_type_id.column_validation_schema_name as "vsCheckLength"]
                        (columns?.ddl_type_id?.column_display_name_1,
                            columns?.ddl_type_id?.column_not_null)
                } : defaultReturn
            }
            case "TPA_NAME": {
                return columns?.ddl_sponsor_name_id?.column_visibility &&
                    columns?.ddl_sponsor_name_id?.column_validation_schema_name ? {
                    ...allVs[columns?.ddl_sponsor_name_id.column_validation_schema_name as "vsCheckLength"]
                        (columns?.ddl_sponsor_name_id?.column_display_name_1,
                            columns?.ddl_sponsor_name_id?.column_not_null)
                } : defaultReturn
            }
            case "LOCATION": {
                return columns?.ddl_location_id?.column_visibility &&
                    columns?.ddl_location_id?.column_validation_schema_name ? {
                    ...allVs[columns?.ddl_location_id.column_validation_schema_name as "vsCheckLength"]
                        (columns?.ddl_location_id?.column_display_name_1,
                            columns?.ddl_location_id?.column_not_null)
                } : defaultReturn
            }
            case "TPA_COMPANY": {
                return columns?.ddl_tpa_id?.column_visibility &&
                    columns?.ddl_tpa_id?.column_validation_schema_name ? {
                    ...allVs[columns?.ddl_tpa_id.column_validation_schema_name as "vsCheckLength"]
                        (columns?.ddl_tpa_id?.column_display_name_1,
                            columns?.ddl_tpa_id?.column_not_null)
                } : defaultReturn
            }

        }

    }, [columns])
    // throw new Error('Oh no! Something went wrong.', {
    //     cause: "www",// }) 
    //throw new CustomPageLoadError("SAN", "Oh no! Something went wrong.")



    const previousTypeRef = React.useRef<number | string>("");

    React.useEffect(() => {
        if (isTpaAllow === "") return;

        // First bind par previous value set kar do
        if (previousTypeRef.current === "") {
            previousTypeRef.current = isTpaAllow;
            return;
        }

        // Type change hua hai
        if (previousTypeRef.current !== isTpaAllow) {

            setValue("ddl_location_id", 0);

            setValue("ddl_sponsor_name_id", {
                customer_name: "",
                tpa_reference_id: "",
                customer_id: 0,
                encounter_billed_to_id: 0,
            });

            setValue("ddl_tpa_id", []);

            Sectionstore.deletejson_sponsor_detail_list();
            Sectionstore.deletejson_authorized_detail_list();

            previousTypeRef.current = isTpaAllow;
        }

    }, [isTpaAllow]);
    return (
        <FormProvider {...formMethods}>
            <LayoutSet1
                title={tab_patient_sponsor_master_details?.tab_display_name_1}
                widgetIcon={<SVG_Patients_Sponsor_Icon fontColor='#077263'></SVG_Patients_Sponsor_Icon>}
            >
                <Grid container sx={containerSpacing2CSS}>
                    {columns?.ddl_type_id?.column_visibility && (
                        <Grid sm={companyTypeObj?.code === "TPA" ? 6 : 4} md={companyTypeObj?.code === "TPA" ? 6 : 4} xs={12}
                            sx={{ order: columns?.ddl_type_id?.column_sequence_no }}>
                            <SelectRF
                                label={columns?.ddl_type_id?.column_display_name_1}
                                title={columns?.ddl_type_id?.column_tool_tip ?? ''}
                                placeholder="Select "
                                name="ddl_type_id"
                                rules={fieldValidations("TYPE")}
                                isRequired={columns?.ddl_type_id?.column_not_null}
                                variant="outlined">
                                {
                                    CustomerType?.data?.map((data: { id: number, value: string, code: string }) =>
                                        <Option key={data.id} value={data.id} label={data.value}>
                                            <Avatar sx={{
                                                bgcolor: deepOrange[500],
                                                color: "#ffffff",
                                                width: 30,
                                                height: 30,
                                                fontSize: "12px",
                                                fontWeight: 400,
                                                alignItems: "center",
                                            }} >
                                                {data?.code ? data?.code?.charAt(0).toUpperCase() : ""}
                                            </Avatar>
                                            <Stack direction={"column"}
                                                spacing={0.5}>
                                                <Typography fontSize={"12px"} sx={{ color: "#080807", fontWeight: 500 }}>{data.value}</Typography>
                                                <Typography fontSize={"10px"}>{data.code}</Typography>
                                            </Stack>
                                        </Option>
                                    )}
                            </SelectRF>
                        </Grid>
                    )}
                    {columns?.ddl_sponsor_name_id?.column_visibility && (
                        <Grid sm={companyTypeObj?.code === "TPA" ? 6 : 4} md={companyTypeObj?.code === "TPA" ? 6 : 4} xs={12}
                            sx={{ order: columns?.ddl_sponsor_name_id?.column_sequence_no }}>

                            <AutoCompleteRF<ICustomer>
                                filterSelectedOptions={true}

                                onBlur={() => { handleOnSponsorNameBlur() }}
                                name="ddl_sponsor_name_id"
                                rules={fieldValidations("TPA_NAME")}
                                isRequired={columns?.ddl_sponsor_name_id?.column_not_null}
                                label={showCorprate ? (columns?.ddl_sponsor_name_id?.column_display_name_1) : (columns?.ddl_sponsor_name_id?.column_display_name_2)}
                                apiFn={() => { }}
                                optionList={Customer?.data?.map((option: ICustomer) => ({ ...option, tpa_reference_id: uuidv4(), patient_sponsor_detail_reference_id: referenceID, encounter_billed_to_id: 0 })) || []}
                                getOptionLabel={(option: ICustomer) =>
                                    `${option?.customer_name}`
                                }
                                isOptionEqualToValue={(
                                    option: ICustomer,
                                    value: ICustomer
                                ) => option?.customer_name === value?.customer_name}
                                renderOption={(propss: Omit<React.HTMLAttributes<HTMLLIElement>, 'color'>, option: ICustomer) => (

                                    <AutocompleteOption {...propss} key={option?.customer_id}>
                                        <ListItemDecorator>
                                            <Avatar sx={{
                                                bgcolor: deepOrange[500],
                                                color: "#080807",
                                                width: 30,
                                                height: 30,
                                                fontSize: "12px",
                                                fontWeight: 400,
                                                alignItems: "center",
                                            }} >
                                                {option?.photo_base64}
                                            </Avatar>
                                        </ListItemDecorator>
                                        <ListItemContent sx={{ fontSize: 'sm', color: "#080807", fontWeight: 500 }}>
                                            {option?.customer_name}
                                            <Typography fontSize={"10px"}>
                                                {option?.customer_type_code}|({option.customer_number})
                                            </Typography>
                                        </ListItemContent>
                                    </AutocompleteOption>
                                )}
                                defaultValue={{
                                    customer_name: "",
                                    tpa_reference_id: '',
                                    customer_id: 0,
                                    encounter_billed_to_id: 0,
                                }}
                            ></AutoCompleteRF>
                        </Grid>
                    )}
                    {columns?.ddl_location_id?.column_visibility && (
                        <Grid sm={companyTypeObj?.code === "TPA" ? 6 : 4} md={companyTypeObj?.code === "TPA" ? 6 : 4} xs={12}
                            sx={{ order: columns?.ddl_location_id?.column_sequence_no }}>
                            <SelectRF
                                label={columns?.ddl_location_id?.column_display_name_1}
                                title={columns?.ddl_location_id?.column_tool_tip ?? ''}
                                name="ddl_location_id"
                                rules={fieldValidations("LOCATION")}
                                isRequired={columns?.ddl_location_id?.column_not_null}
                                variant="outlined">
                                {
                                    LocationData?.data?.map((data: { customer_location_id: number, customer_location_name: string }) =>
                                        <Option key={data.customer_location_id} value={data.customer_location_id} label={data.customer_location_name}>
                                            <Avatar sx={{
                                                bgcolor: deepOrange[500],
                                                color: "#ffffff",
                                                width: 30,
                                                height: 30,
                                                fontSize: "12px",
                                                fontWeight: 400,
                                                alignItems: "center",
                                            }} >
                                                {data?.customer_location_name ? data?.customer_location_name?.charAt(0).toUpperCase() : ""}
                                            </Avatar>
                                            <Typography fontSize={"12px"} sx={{ color: "#080807", fontWeight: 500 }}>{data.customer_location_name}</Typography>
                                        </Option>
                                    )

                                }
                            </SelectRF>
                        </Grid>
                    )}

                    {columns?.ddl_tpa_id?.column_visibility && (
                        <Grid sm={12} md={6} xs={12}
                            sx={{ order: columns?.ddl_tpa_id?.column_sequence_no }}>

                            {companyTypeObj?.code === "TPA" && (

                                <AutoCompleteRF<ICustomer>
                                    filterSelectedOptions={true}
                                    multiple
                                    name="ddl_tpa_id"
                                    rules={fieldValidations("TPA_COMPANY")}
                                    isRequired={columns?.ddl_tpa_id?.column_not_null}
                                    label={columns?.ddl_tpa_id?.column_display_name_1}

                                    apiFn={() => { }}
                                    optionList={tpadata?.data?.map((option: ICustomer) => ({ ...option, tpa_reference_id: uuidv4(), patient_sponsor_detail_reference_id: referenceID, encounter_billed_to_id: 0 })) || []}
                                    getOptionLabel={(option: ICustomer) =>
                                        `${option?.customer_name}`
                                    }
                                    getOptionDisabled={(option: ICustomer) => (tpawatch && tpawatch?.length > 1 ? true : false)}
                                    isOptionEqualToValue={(
                                        option: ICustomer,
                                        value: ICustomer
                                    ) => option.customer_id === value.customer_id}
                                    renderOption={(propss: Omit<React.HTMLAttributes<HTMLLIElement>, 'color'>, option: ICustomer) => {
                                        // const isDisabled = tpawatch && tpawatch?.length > 1;
                                        return (
                                            <AutocompleteOption {...propss} key={option?.customer_id}
                                            // sx={{
                                            //     backgroundColor: isDisabled ? '#f0f0f0' : 'transparent', 
                                            //     '&:hover': {
                                            //         backgroundColor: isDisabled ? '#f0f0f0' : '#e0e0e0', 
                                            //     }
                                            // }}
                                            >
                                                <ListItemDecorator>
                                                    <Avatar sx={{
                                                        bgcolor: deepOrange[500],
                                                        color: "#080807",
                                                        width: 30,
                                                        height: 30,
                                                        fontSize: "12px",
                                                        fontWeight: 400,
                                                        alignItems: "center",
                                                    }} >
                                                        {option?.photo_base64}
                                                    </Avatar>
                                                </ListItemDecorator>
                                                <ListItemContent sx={{ fontSize: 'sm', color: "#080807", fontWeight: 500 }}>
                                                    {option?.customer_name}
                                                    <Typography fontSize={"10px"}>
                                                        {option?.customer_number}
                                                    </Typography>
                                                </ListItemContent>
                                            </AutocompleteOption>
                                        )
                                    }}
                                    defaultValue={null}
                                ></AutoCompleteRF>
                            )}
                        </Grid>
                    )}

                </Grid>
            </LayoutSet1>
        </FormProvider>
    )
}
export default React.memo(HCS_patient_sponsor_details_segment);
HCS_patient_sponsor_details_segment.displayName = "HCS_patient_sponsor_details_segment";