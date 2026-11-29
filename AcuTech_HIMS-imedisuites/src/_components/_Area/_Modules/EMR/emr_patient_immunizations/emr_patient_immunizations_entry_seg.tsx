import SelectRF from "@acutech_lib/SelectRF";
import {
    Divider,
    Grid, Option
} from "@mui/joy";
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import InputRF from "@acutech_lib/InputRF";
import { useQuery } from "@tanstack/react-query";
import * as allVs from "@acutech_utils/validationSchema";
import {
    containerSpacing2CSS, inputEndDecorator3CSS
} from "@acutech_appearance/customStyle";

import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { GetCommonValueEP as Emr_GetCommonValueEP } from "@acutech_WEP_GLOBAL/SYM/sym_commonWEB/sym_commonWEB";

import { GetUomEP } from "@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/SYM_UomWEB";
import { toast } from "react-toastify";

import { GetDrugRoutesEP } from "@acutech_WEP_GLOBAL/EMR/EMR_MedicineWEB/EMR_MedicineWEB";

import DatePickerRF from "@acutech_lib/DatePickerRF";
import Emr_patient_immunizations_details_seg from "./emr_patient_immunizations_details_seg";
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/EMR/emr_commonsWEB/emr_commonsWEB";
import { IDrugRoute } from "@acutech_WEP_GLOBAL/EMR/EMR_MedicineWEB/IEMR_MedicineWEB";
import { GetMedicineCompaniesEP } from "@acutech_WEP_GLOBAL/HCS/hcs_commonsWEB/hcs_medicine_companyWEB";

import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import { IPatientImmDetailsTabDetails } from "./Iemr_patient_immunizations_section";

type AdditionalFieldType =
    | "IMMUNIZATION"
    | "APPOINTEMNT_DATE"
    | "SEQUENCE"
    | "NEXT_DUE_DATE"
    | "VOLUME"
    | "UOM"
    | "BODY_SIDE_OF_INJ"
    | "ROUTE"
    | "PRECAUTION"
    | "LOT_NUMBER"
    | "COMPANY"
    | "EXP_DATE"
    ;

interface IDefaultValue {
    reference_id: string;
    ddl_Immunization_id: number;
    ddl_inj: number;
    ddl_drug_route_id: number | null;
    ddl_company_id: number | null;
    txt_lot_number: string;
    ddl_uom_id: number,
    txt_volume: string,
    dt_appointemnt_date: Date,
    dt_next_date: Date,
    dt_exp_date: string | null,
    patient_immu_record_id: number
    txt_precaution: string
    ddl_Sequence_id: string


}
export interface IPatientImmunizationRecord {
    patient_immu_record_id: number;
    patient_encounter_id: number;
    patient_admission_number: string;
    encounter_type: string;
    immunization_name: string;
    Date_of_injection: string;
    sequence_number: string;
    body_side_of_inj: string;
    Drug_route_code: string;
    volume: string;
    next_due_date: string;
    precaution: string;
    Lot_number: string;
    Expiration_date: string;
    Manufacture: string;
    outside_facility_name: string | null;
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
    tab_Immunizations_details?: IPatientImmDetailsTabDetails | undefined;
    tab_Immunizations_list?: IPatientImmDetailsTabDetails | undefined;

    ItemDetailsList?: IDefaultValue;
    immunizationRecordLists?: IPatientImmunizationRecord[]
    handleonCellClicked?: ((patient_immu_record_id: number) => void)


}
const defaultValue: IDefaultValue = {
    reference_id: "",

    ddl_Immunization_id: 0,
    ddl_inj: 0,
    ddl_drug_route_id: null,

    ddl_company_id: null,
    txt_lot_number: "",
    ddl_uom_id: 0,
    txt_volume: "",
    dt_appointemnt_date: new Date(),
    dt_next_date: new Date(),
    dt_exp_date: null,
    patient_immu_record_id: 0,
    txt_precaution: "",
    ddl_Sequence_id: ""

};
const Emr_patient_immunizations_entry_seg = ({
    ref,
    ...props
}: Iprops & {
    ref: React.RefObject<unknown>;
}) => {
    const columns = props?.tab_Immunizations_details?.columns;
    const tab_Immunizations_list = props?.tab_Immunizations_list
    const [shouldFocusErrors, setshouldFocusErrors] = React.useState(true);
    const [segmentProperties, setSegmentProperties] = React.useState({
        productFamiliescode: "",
        isModelopen: false,
    });
    const itemBasicDetailsRef = React.useRef<any>(null);


    const formMethods = useForm({
        defaultValues: { ...defaultValue, dt_appointemnt_date: new Date(), },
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

    const { data: immunizationList,
        isFetching: immunizationFetching,
        isLoading: isimmunizationLoading,
        error: immunizationError,
    } = useQuery({
        queryKey: ["IMMUNIZATION"],
        refetchOnWindowFocus: false,
        queryFn: async () => {
            return await GetCommonValueEP("IMMUNIZATION", 1, null, 3, 0, 1, 5, true);
        },
    });



    const {
        isLoading: isseqLoading,
        error: seqError,
        data: seqList,
        isFetching: isitemTypeFetching,
    } = useQuery({
        queryKey: ["IMMUNIZATIONS_SEQUENCE"],
        refetchOnWindowFocus: false,
        queryFn: async () => await GetQuickCodesEP("IMMUNIZATIONS_SEQUENCE", true, 5, 1),
    });
    const {
        isLoading: isInjLoading,
        error: injError,
        data: injList,
        isFetching: isinjFetching,
    } = useQuery({
        queryKey: ["BODY_SIDE_OF_INJECTION"],
        refetchOnWindowFocus: false,
        queryFn: async () => await GetQuickCodesEP("BODY_SIDE_OF_INJECTION", true, 5, 1),
    });

    const { data: drugRouteList } = useQuery({
        queryKey: ["drug_route_imm"],
        refetchOnWindowFocus: false,
        queryFn: async () => {
            return await GetDrugRoutesEP(true, 3, 5, 1);
        }
    })

    console.log("vdata", getValues())

    const {
        isLoading: isUomGroupLoading,
        error: uomGroupError,
        data: uomGroupList,
        isFetching: uomGroupFetching,
    } = useQuery({
        queryKey: ["UOM_GROUPS"],
        refetchOnWindowFocus: false,
        queryFn: async () => await Emr_GetCommonValueEP("UOM_GROUPS", true),
    });
    console.log("uomGroupList", uomGroupList)

    const vGroup = watch("ddl_inj");
    const {
        isLoading: isUomLoading,
        error: uomError,
        data: uomLists,
        isFetching: isuomFetching,
    } = useQuery({
        queryKey: ["UOM_item_details", vGroup],

        queryFn: async () => {
            return await GetUomEP('');
        },
    });

    const Vuom = watch("ddl_drug_route_id");

    const {
        isLoading: isCompanyLoading,
        error: CompanyError,
        data: CompanyList,
        isFetching: isCompanyFetching,
    } = useQuery({
        queryKey: ["item_Company"],
        queryFn: async () => {
            return await GetMedicineCompaniesEP(true, 5);
        },
    })
    const toDateObject = (
        value?: string | Date | null
    ): Date | null => {
        if (!value) return null;

        // Already a Date
        if (value instanceof Date) {
            return isNaN(value.getTime()) ? null : value;
        }

        if (typeof value === "string") {
            const v = value.trim();

            // Case 1: DD/MM/YYYY
            if (/^\d{2}\/\d{2}\/\d{4}$/.test(v)) {
                const [dd, mm, yyyy] = v.split("/");
                return new Date(
                    Number(yyyy),
                    Number(mm) - 1,
                    Number(dd)
                );
            }

            // Case 2: ISO / yyyy-mm-dd / timestamp
            const d = new Date(v);
            if (!isNaN(d.getTime())) {
                return d;
            }
        }

        return null;
    };

    const fieldValidations = React.useCallback(
        (Flag: AdditionalFieldType) => {
            const defaultReturn = undefined;
            switch (Flag) {
                case "IMMUNIZATION": {
                    return columns?.ddl_Immunizations?.column_visibility &&
                        columns?.ddl_Immunizations?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.ddl_Immunizations
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.ddl_Immunizations?.column_display_name_1,
                                columns?.ddl_Immunizations?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "APPOINTEMNT_DATE": {
                    return columns?.dt_date?.column_visibility &&
                        columns?.dt_date?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.dt_date
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.dt_date?.column_display_name_1,
                                columns?.dt_date?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "BODY_SIDE_OF_INJ": {
                    return columns?.ddl_body_side_of_inj?.column_visibility &&
                        columns?.ddl_body_side_of_inj?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.ddl_body_side_of_inj
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.ddl_body_side_of_inj?.column_display_name_1,
                                columns?.ddl_body_side_of_inj?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "SEQUENCE": {
                    return columns?.ddl_Sequence?.column_visibility &&
                        columns?.ddl_Sequence?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.ddl_Sequence
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.ddl_Sequence?.column_display_name_1,
                                columns?.ddl_Sequence?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }

                case "NEXT_DUE_DATE": {
                    return columns?.dt_next_due_date?.column_visibility &&
                        columns?.dt_next_due_date?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.dt_next_due_date
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.dt_next_due_date?.column_display_name_1,
                                columns?.dt_next_due_date?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "VOLUME": {
                    return columns?.txt_lot_number?.column_visibility &&
                        columns?.txt_lot_number?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_lot_number
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.txt_lot_number?.column_display_name_1,
                                columns?.txt_lot_number?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }

                case "UOM": {
                    return columns?.ddl_uom?.column_visibility &&
                        columns?.ddl_uom?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.ddl_uom
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.ddl_uom?.column_display_name_1,
                                columns?.ddl_uom?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "COMPANY": {
                    return columns?.txt_company?.column_visibility &&
                        columns?.txt_company?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_company
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.txt_company?.column_display_name_1,
                                columns?.txt_company?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }

                case "ROUTE": {
                    return columns?.ddl_route?.column_visibility &&
                        columns?.ddl_route?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.ddl_route
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.ddl_route?.column_display_name_1,
                                columns?.ddl_route?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "EXP_DATE": {
                    return columns?.txt_exp_date?.column_visibility &&
                        columns?.txt_exp_date?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_exp_date
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.txt_exp_date?.column_display_name_1,
                                columns?.txt_exp_date?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "LOT_NUMBER": {
                    return columns?.txt_lot_number?.column_visibility &&
                        columns?.txt_lot_number?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_lot_number
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.txt_lot_number?.column_display_name_1,
                                columns?.txt_lot_number?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "PRECAUTION": {
                    return columns?.txt_precaution?.column_visibility &&
                        columns?.txt_precaution
                            ?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_precaution
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.txt_precaution
                                    ?.column_display_name_1,
                                columns?.txt_precaution?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }

            }
        },
        [columns]
    );

    React.useEffect(() => {
        setFocus("ddl_Immunization_id");
    }, []);
    React.useEffect(() => {
        setFocus("ddl_Immunization_id");

        if (!props?.ItemDetailsList) {
            reset({
                ...defaultValue,
                dt_appointemnt_date: new Date(),
                dt_next_date: new Date(),
            });
        } else {
            reset({
                ddl_company_id: props?.ItemDetailsList?.ddl_company_id,
                ddl_Immunization_id: props?.ItemDetailsList?.ddl_Immunization_id,
                ddl_inj: props?.ItemDetailsList?.ddl_inj,
                ddl_drug_route_id: props?.ItemDetailsList?.ddl_drug_route_id,
            });
        }

    }, [props?.ItemDetailsList]);

    React.useImperativeHandle(ref, () => ({
        getData: async (value: boolean) => {
            debugger;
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
            setFocus("ddl_Immunization_id");
            reset({ ...defaultValue });
        },
    }));
    const vproduct = watch("ddl_Immunization_id");

    console.log("vproduct", vproduct)
    console.log("vproduct12", segmentProperties)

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
    const onCellClicked = React.useCallback((params: any) => {
        if (params?.patient_immu_record_id > 0) {
            props?.handleonCellClicked && props?.handleonCellClicked(Number(params?.patient_immu_record_id))
        }

        reset({
            patient_immu_record_id: params?.patient_immu_record_id,
            ddl_Immunization_id: params?.immunization_id,
            ddl_company_id: Number(params?.Manufacture),
            ddl_drug_route_id: params?.Drug_route_id,
            ddl_inj: params?.body_side_of_inj,
            ddl_uom_id: params?.volume_unit_id ?? 0,
            txt_lot_number: params?.Lot_number,
            txt_precaution: params?.precaution,
            txt_volume: params?.volume1,
            ddl_Sequence_id: params?.sequence_number,
            dt_appointemnt_date: toDateObject(params?.Date_of_injection) ?? new Date(),
            dt_next_date: toDateObject(params?.next_due_date) ?? new Date(),



            dt_exp_date: toDateObject(params?.Expiration_date) ?? params?.Expiration_date



        })


    }, []);

    console.log("segmentProperties", segmentProperties);

    return (
        <FormProvider {...formMethods}>
            <LayoutSet1 title={"Immunizations Details"}>
                <Grid
                    container
                    sx={containerSpacing2CSS}
                    alignItems={"center"}
                    flexDirection={{ xs: "column-reverse", md: "row", lg: "row" }}
                >
                    <Grid container md={12} sx={containerSpacing2CSS}>
                        {columns?.ddl_Immunizations?.column_visibility && (
                            <Grid
                                xs={12}
                                sm={3}
                                md={3}
                                sx={{ order: columns?.ddl_Immunizations?.column_sequence_no }}
                            >
                                <SelectRF
                                    placeholder="-Select-"
                                    label={"Immunization Name"}
                                    name="ddl_Immunization_id"
                                    showSelectedItemInTooltip={true}
                                    isRequired={columns?.ddl_Immunizations?.column_not_null}
                                    rules={fieldValidations("IMMUNIZATION")}
                                >
                                    {!isimmunizationLoading && immunizationList.data
                                        ? immunizationList?.data.map((data: any) => (
                                            <Option
                                                key={data.id}
                                                value={data.id}
                                            >
                                                {data.value}
                                            </Option>
                                        ))
                                        : null}
                                </SelectRF>
                            </Grid>
                        )}

                        {columns?.dt_date?.column_visibility && (
                            <Grid xs={12}
                                sm={2}
                                md={2}
                                sx={{ order: columns?.dt_date?.column_sequence_no }}
                            >
                                <DateTimePickerRF
                                    name="dt_appointemnt_date"
                                    label={
                                        "Occurrence Date"
                                    }
                                    maxDate={new Date()}
                                    isRequired={columns?.dt_date?.column_not_null}
                                    rules={fieldValidations("APPOINTEMNT_DATE")}


                                />
                            </Grid>
                        )}
                        {columns?.ddl_Sequence?.column_visibility && (

                            <Grid
                                xs={12}
                                sm={2}
                                md={2}
                                sx={{ order: columns?.ddl_Sequence?.column_sequence_no }}
                            >
                                <SelectRF
                                    placeholder="-Select-"
                                    label={columns?.ddl_Sequence?.column_display_name_1}
                                    name="ddl_Sequence_id"
                                    rules={fieldValidations("SEQUENCE")}
                                    isRequired={columns?.ddl_Sequence?.column_not_null}
                                    showSelectedItemInTooltip={true}

                                >
                                    {!isseqLoading && seqList.data
                                        ? seqList?.data.map((data: any) => (
                                            <Option key={data.value} value={data.value}>
                                                {data.description}
                                            </Option>
                                        ))
                                        : null}
                                </SelectRF>
                            </Grid>
                        )}
                        {columns?.dt_next_due_date?.column_visibility && (
                            <Grid sx={{ order: columns?.dt_next_due_date?.column_sequence_no }}>
                                <DatePickerRF
                                    name="dt_next_date"
                                    label={
                                        "Next Due Date"
                                    }


                                    rules={fieldValidations("NEXT_DUE_DATE")}
                                    isRequired={
                                        columns?.dt_next_due_date?.column_not_null
                                    }
                                />
                            </Grid>
                        )}



                        {columns?.txt_volume?.column_visibility && (
                            <Grid
                                xs={12}
                                sm={3}
                                md={
                                    3
                                }
                                sx={{ order: columns?.txt_volume?.column_sequence_no }}
                            >
                                <InputRF
                                    label={"Volume"}
                                    name="txt_volume"
                                    isRequired={columns?.txt_volume?.column_not_null}
                                    rules={fieldValidations("VOLUME")}
                                    endDecorator={
                                        <SelectRF
                                            name="ddl_uom_id"
                                            rules={fieldValidations("UOM")}
                                            sx={inputEndDecorator3CSS}
                                            isRequired={columns?.ddl_uom?.column_not_null}
                                            showSelectedItemInTooltip={true}
                                            variant="soft"
                                        // size="sm"
                                        >
                                            {!isUomLoading && uomLists?.data
                                                ? uomLists?.data.map((data: any) => (
                                                    <Option key={data.uom_id} value={data.uom_id}>
                                                        {data.uom_display_name}
                                                    </Option>
                                                ))
                                                : null}
                                        </SelectRF>
                                    }
                                ></InputRF>
                            </Grid>
                        )}
                        {columns?.ddl_body_side_of_inj?.column_visibility && (

                            <Grid
                                xs={12}
                                sm={2}
                                md={

                                    2
                                }
                                sx={{ order: columns?.ddl_body_side_of_inj?.column_sequence_no }}
                            >
                                <SelectRF
                                    placeholder="-Select-"
                                    label={"Body Side of Inj"}
                                    name="ddl_inj"

                                    isRequired={columns?.ddl_body_side_of_inj?.column_not_null}
                                    rules={fieldValidations("BODY_SIDE_OF_INJ")}
                                    showSelectedItemInTooltip={true}

                                >
                                    {!isInjLoading && injList.data
                                        ? injList?.data.map((data: any) => (
                                            <Option key={data.value} value={data.value}>
                                                {data.description}
                                            </Option>
                                        ))
                                        : null}
                                </SelectRF>
                            </Grid>
                        )}

                        {columns?.ddl_route?.column_visibility && (
                            <Grid
                                xs={12}
                                sm={2.5}
                                md={
                                    2
                                }
                                sx={{ order: columns?.ddl_route?.column_sequence_no }}


                            >
                                <SelectRF
                                    placeholder="-Select-"
                                    label={"Route"}
                                    name="ddl_drug_route_id"
                                    rules={fieldValidations("ROUTE")}
                                    isRequired={columns?.ddl_route?.column_not_null}

                                    showSelectedItemInTooltip={true}

                                >
                                    {drugRouteList?.data &&
                                        drugRouteList?.data?.map((x: IDrugRoute) => (
                                            <Option
                                                key={x?.drug_route_id}
                                                value={x?.drug_route_id}
                                            >
                                                {x?.drug_route_desc}
                                            </Option>
                                        ))}
                                </SelectRF>
                            </Grid>
                        )}
                        {columns?.txt_precaution?.column_visibility && (
                            <Grid
                                xs={12}
                                sm={2}
                                md={
                                    2
                                }
                                sx={{ order: columns?.txt_precaution?.column_sequence_no }}

                            >
                                <InputRF
                                    label={"Precaution"}
                                    name="txt_precaution"
                                    rules={fieldValidations("PRECAUTION")}
                                    isRequired={columns?.txt_precaution?.column_not_null}


                                ></InputRF>
                            </Grid>
                        )}
                        {columns?.txt_lot_number?.column_visibility && (
                            <Grid
                                xs={12}
                                sm={2}
                                md={
                                    2
                                }
                                sx={{ order: columns?.txt_lot_number?.column_sequence_no }}

                            >
                                <InputRF
                                    label={"Lot Number"}
                                    name="txt_lot_number"

                                    rules={fieldValidations("LOT_NUMBER")}
                                    isRequired={columns?.txt_lot_number?.column_not_null}

                                ></InputRF>
                            </Grid>
                        )}
                        {columns?.txt_company?.column_visibility && (
                            <Grid
                                xs={12}
                                sm={2}
                                md={2}
                                sx={{ order: columns?.txt_company?.column_sequence_no }}
                            >
                                <SelectRF
                                    placeholder="-Select-"
                                    label={"Manufacturer"}
                                    name="ddl_company_id"
                                    rules={fieldValidations("COMPANY")}
                                    isRequired={columns?.txt_company?.column_not_null}
                                    showSelectedItemInTooltip={true}

                                >
                                    {!isCompanyLoading &&
                                        (CompanyList != undefined || CompanyList != null)
                                        ? CompanyList?.data?.map((data: any) => (
                                            <Option
                                                key={data.company_id}
                                                value={data.company_id}
                                            >
                                                {data.company_name}
                                            </Option>
                                        ))
                                        : null}
                                </SelectRF>
                            </Grid>
                        )}
                        {columns?.txt_exp_date?.column_visibility && (
                            <Grid
                                sx={{ order: columns?.txt_exp_date?.column_sequence_no }}

                            >

                                <DatePickerRF
                                    name="dt_exp_date"
                                    label={
                                        "Exp.Date"
                                    }

                                    rules={fieldValidations("EXP_DATE")}
                                    isRequired={
                                        columns?.txt_exp_date?.column_not_null
                                    }
                                />
                            </Grid>
                        )}


                        <Grid xs={12} order={9} sx={{ order: columns?.txt_exp_date?.column_sequence_no }}>
                            <Divider />
                        </Grid>
                        <Grid xs={12} md={12} sm={12} sx={{ order: columns?.txt_exp_date?.column_sequence_no }}>


                            <Emr_patient_immunizations_details_seg ref={itemBasicDetailsRef} immunizationRecordLists={props?.immunizationRecordLists} handleonCellClicked={onCellClicked} tab_Immunizations_list={props?.tab_Immunizations_list}></Emr_patient_immunizations_details_seg>
                        </Grid>


                    </Grid>

                </Grid>
            </LayoutSet1>

        </FormProvider >
    );
};
export default React.memo(Emr_patient_immunizations_entry_seg);
Emr_patient_immunizations_entry_seg.displayName =
    "Emr_patient_immunizations_entry_seg";
