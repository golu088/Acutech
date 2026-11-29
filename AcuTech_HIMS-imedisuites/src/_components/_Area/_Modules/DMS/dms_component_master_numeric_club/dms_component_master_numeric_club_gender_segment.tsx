"use client";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import { Grid, Option } from "@mui/joy";
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import {
    IGenderListType
} from "../dms_component_master/Idms_components_master";
import { useQuery } from "@tanstack/react-query";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { useComponentMasterSection } from "../dms_component_master/dms_component_master_store";
import { GetUomEP } from "@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/SYM_UomWEB";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import ClickAwayListener from "react-click-away-listener";
import { toast } from "react-toastify";
import { INumericClubFormColumnDetails } from "./INumeric_Club";
import * as allVs from "@acutech_utils/validationSchema";
type AdditionalFieldType =
    | "CAPTION"
    | "GENDER"
    | "AGEFROM"
    | "AGEFROMSELECT"
    | "AGETO"
    | "AGETOSELECT";
interface IProps {
    tabIndex: number | null
    columns: INumericClubFormColumnDetails | undefined
}
export interface IGenderClub {
    txt_caption: string | undefined,
    ddl_gender_codes: string[];
    ddl_age_from_stream: string,
    ddl_age_to_stream: string,
    txt_age_from: string,
    txt_age_to: string,
}
const initValues: IGenderClub = {
    txt_caption: "",
    ddl_gender_codes: [],
    ddl_age_from_stream: "",
    ddl_age_to_stream: "",
    txt_age_from: "",
    txt_age_to: "",
};

const Dms_component_master_numeric_club_gender_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref: React.RefObject<unknown>;
    }
) => {
    const columns = props?.columns
    const componentMasterStore = useComponentMasterSection();
    const getNumericClubByIndex = React.useMemo(
        () => componentMasterStore.getNumericClub()[Number(props?.tabIndex)],
        [componentMasterStore.getNumericClub]
    );
    console.log("getNumericClub,,", componentMasterStore.getNumericClub());
    const formMethods = useForm<IGenderClub>({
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
        setFocus,
        formState: { isValid: fromIsValid },
    } = formMethods;

    const { data: ageList } = useQuery({
        queryKey: ["ageGroupTypeKey"],
        queryFn: async () => {
            return await GetUomEP("AGE_STREAM");
        },
    });
    const {
        isLoading: isGenderLoading,
        error: GenderError,
        data: genderList,
        isFetching: isGenderFetching,
    } = useQuery({
        queryKey: ["genderKey"],
        refetchOnWindowFocus: false,
        queryFn: async () => {
            return await GetQuickCodesEP("gender", true, 5, 1);
        },
    });
    console.log("data........", getNumericClubByIndex);

    React.useEffect(() => {
        setFocus("txt_caption")
        if (getNumericClubByIndex) {
            const vClub = getNumericClubByIndex?.numeric_club
            reset({
                txt_caption: getNumericClubByIndex?.txt_caption,
                ddl_gender_codes: getNumericClubByIndex?.ddl_gender_codes?.split(","),
                txt_age_from: getNumericClubByIndex?.txt_age_from,
                ddl_age_from_stream: getNumericClubByIndex?.ddl_age_from_stream,
                txt_age_to: getNumericClubByIndex?.txt_age_to,
                ddl_age_to_stream: getNumericClubByIndex?.ddl_age_to_stream,
            });
        }
    }, [props?.tabIndex]);
    // React.useImperativeHandle(
    //     ref,
    //     () => ({
    //         getData: async () => {
    //             let isValidated = true;
    //             let param;
    //             await handleSubmit(
    //                 (param1: IGenderClub) => {
    //                     const data = {
    //                         txt_caption: param1?.txt_caption,
    //                         ddl_gender_codes: param1?.ddl_gender_codes,
    //                         txt_age_from: param1?.txt_age_from,
    //                         ddl_age_from_stream: param1?.ddl_age_from_stream,
    //                         txt_age_to: param1?.txt_age_to,
    //                         ddl_age_to_stream: param1?.ddl_age_to_stream,
    //                     };
    //                     param = data;
    //                     let valid = ageValidation();
    //                     if (valid === false) {
    //                         isValidated = false;
    //                     }
    //                 },

    //                 (param: FieldErrors<IGenderClub>) => {
    //                     isValidated = false;
    //                     const fieldError = (Object.keys(
    //                         param
    //                     )[0] as unknown) as IGenderClub;
    //                     const eProperty = (fieldError as unknown) as keyof FieldErrors<
    //                         IGenderClub>;
    //                     toast.error(param[eProperty]?.message);
    //                 }
    //             )();

    //             return { isValidated };
    //         },
    //     }), []);
    const ageValidation = () => {
        let vv = true;
        const ageTo = getValues("txt_age_to");
        let ageToStream = getValues("ddl_age_to_stream");
        const ageFrom = getValues("txt_age_from");
        let ageFromStream = getValues("ddl_age_from_stream");
        if (ageToStream === "Day(s)") {
            ageToStream = "1";
        } else if (ageToStream === "Month(s)") {
            ageToStream = "30";
        } else if (ageToStream === "Year(s)") {
            ageToStream = "365";
        }
        if (ageFromStream === "Day(s)") {
            ageFromStream = "1";
        } else if (ageFromStream === "Month(s)") {
            ageFromStream = "30";
        } else if (ageFromStream === "Year(s)") {
            ageFromStream = "365";
        }
        // if (Number(ageTo) === 0 || Number(ageFrom) === 0) {
        //   vv;
        //   toast.error("invalid number in Age From/Age To");
        //   setFocus("txt_age_from");
        //   return false;
        // } else
        if (
            Number(ageFromStream) <= Number(ageToStream) &&
            Number(ageTo) * Number(ageToStream) >
            Number(ageFrom) * Number(ageFromStream)
        ) {
            vv = false;
            return true;
        } else if (
            Number(ageFromStream) >= Number(ageToStream) &&
            Number(ageTo) * Number(ageToStream) >
            Number(ageFrom) * Number(ageFromStream)
        ) {
            vv = false;
            return true;
        } else if (
            Number(ageFromStream) === Number(ageToStream) &&
            Number(ageTo) * Number(ageToStream) >=
            Number(ageFrom) * Number(ageFromStream)
        ) {
            vv = false;
            return true;
        } else {
            vv;
            toast.error("Age From can't be greater then Age to");
            setFocus("txt_age_from");
            return false;
        }
    };
    const convertToYears = (age: number, stream: string) => {
        if (stream === "Year(s)") return age;
        if (stream === "Month(s)") return age / 12;
        if (stream === "Days(s)") return age / 365;
        return 0;
    };

    const getNumericClub = React.useMemo(
        () => componentMasterStore?.getNumericClub(),
        [componentMasterStore?.getNumericClub]
    );
    React.useImperativeHandle(ref, () => ({
        getData: async () => {
            let params;
            let isValidated = true;
            const newGenders = getValues("ddl_gender_codes");
            const newAgeFrom = parseInt(getValues("txt_age_from") ?? null);
            const newAgeTo = parseInt(getValues("txt_age_to") ?? null);
            const newAgeFromStream = getValues("ddl_age_from_stream");
            const newAgeToStream = getValues("ddl_age_to_stream");
            const newAgeFromInYears = convertToYears(newAgeFrom, newAgeFromStream);
            const newAgeToInYears = convertToYears(newAgeTo, newAgeToStream);
            await handleSubmit(
                (param: IGenderClub) => {
                    const valid = ageValidation();
                    if (valid === false) {
                        isValidated = false;
                        return false;
                    }
                    const prevData = getNumericClub?.toSpliced(
                        Number(props?.tabIndex),
                        1
                    );
                    const isOverlapping = prevData.some((data) => {
                        const existingGender = data.ddl_gender_codes;
                        const existingAgeFrom = parseInt(data.txt_age_from ?? "");
                        const existingAgeTo = parseInt(data.txt_age_to ?? "");
                        const existingAgeFromStream = data.ddl_age_from_stream ?? "";
                        const existingAgeToStream = data.ddl_age_to_stream ?? "";

                        const existingAgeFromInYears = convertToYears(
                            existingAgeFrom,
                            existingAgeFromStream
                        );
                        const existingAgeToInYears = convertToYears(
                            existingAgeTo,
                            existingAgeToStream
                        );

                        return (
                            newGenders.some((gender) => existingGender === gender) &&
                            newAgeFromInYears <= existingAgeToInYears &&
                            newAgeToInYears >= existingAgeFromInYears
                        );
                    });
                    if (isOverlapping) {
                        isValidated = false;
                        toast.error("Same Gender and Age Group Existing!");
                        setFocus("ddl_gender_codes");

                        return;
                    }
                    isValidated = true;
                    params = param;
                },
                (param: FieldErrors<IGenderClub>) => {
                    isValidated = false;
                    params = param;
                    const fieldError = (Object.keys(param)[0] as unknown) as IGenderClub;
                    const eProperty = (fieldError as unknown) as keyof FieldErrors<
                        IGenderClub
                    >;
                    toast.error(param[eProperty]?.message);
                }
            )();
            return { isValidated };
        },
    }));

    const onClickAway = async () => {
        console.log("clickaway", "success");

        React.startTransition(async () => {

            const vValues = getValues();
            let numericClub = {
                ddl_age_from_stream: vValues.ddl_age_from_stream,
                ddl_age_to_stream: vValues.ddl_age_to_stream,
                txt_caption: vValues.txt_caption,
                txt_age_to: vValues.txt_age_to,
                txt_age_from: vValues.txt_age_from,
                ddl_gender_codes: vValues.ddl_gender_codes.toString(),
            };
            componentMasterStore.updateNumericClub(Number(props?.tabIndex), numericClub);

        });
    };
    const fieldValidations = React.useCallback(
        (Flag: AdditionalFieldType) => {
            const defaultReturn = undefined;
            switch (Flag) {
                case "CAPTION": {
                    return columns?.txt_caption?.column_visibility &&
                        columns?.txt_caption?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_caption
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.txt_caption?.column_display_name_1,
                                columns?.txt_caption?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "GENDER": {
                    return columns?.ddl_gender_codes?.column_visibility &&
                        columns?.ddl_gender_codes?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.ddl_gender_codes
                                    ?.column_validation_schema_name as "vsCheckSelect"
                            ](
                                columns?.ddl_gender_codes?.column_display_name_1,
                                columns?.ddl_gender_codes?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "AGEFROM": {
                    return columns?.txt_age_from?.column_visibility &&
                        columns?.txt_age_from?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_age_from
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.txt_age_from?.column_display_name_1,
                                columns?.txt_age_from?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "AGEFROMSELECT": {
                    return columns?.ddl_age_from_stream?.column_visibility &&
                        columns?.ddl_age_from_stream?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.ddl_age_from_stream
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.ddl_age_from_stream?.column_display_name_1,
                                columns?.ddl_age_from_stream?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }

                case "AGETO": {
                    return columns?.txt_age_to?.column_visibility &&
                        columns?.txt_age_to?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_age_to
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.txt_age_to?.column_display_name_1,
                                columns?.txt_age_to?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "AGETOSELECT": {
                    return columns?.ddl_age_to_stream?.column_visibility &&
                        columns?.ddl_age_to_stream?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.ddl_age_to_stream
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.ddl_age_to_stream?.column_display_name_1,
                                columns?.ddl_age_to_stream?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
            }
        },
        [columns]
    );
    return (
        <FormProvider {...formMethods}>
            <ClickAwayListener onClickAway={() => onClickAway()}>
                <Grid container xs={12} sm={12} sx={{ ...containerSpacing2CSS }}>
                    {columns?.txt_caption?.column_visibility && (
                        <Grid xs={12} sm={12} md={12}>
                            <InputRF
                                name="txt_caption"
                                label={columns?.txt_caption?.column_display_name_1}
                                title={`${columns?.txt_caption?.column_tool_tip}`}
                                rules={fieldValidations("CAPTION")}
                                isRequired={columns?.txt_caption?.column_not_null}
                            ></InputRF>
                        </Grid>
                    )}
                    {columns?.ddl_gender_codes?.column_visibility && (
                        <Grid xs={12} sm={12} md={6} lg={4}>
                            <SelectRF
                                name={"ddl_gender_codes"}
                                label={columns?.ddl_gender_codes?.column_display_name_1}
                                multiple
                                title={`${columns?.ddl_gender_codes?.column_tool_tip}`}
                                rules={fieldValidations("GENDER")}
                                isRequired={columns?.ddl_gender_codes?.column_not_null}>
                                {genderList?.data?.map((data: {
                                    quick_code_value_id: number | null | undefined; description: string, code: string,
                                }) => (
                                    <Option
                                        key={data.quick_code_value_id}
                                        value={data?.code}
                                    >
                                        {data?.description}
                                    </Option>
                                ))}
                            </SelectRF>
                        </Grid>
                    )}
                    {columns?.txt_age_from?.column_visibility && (
                        <Grid xs={12} sm={12} md={6} lg={4}>
                            <InputRF
                                name={"txt_age_from"}
                                label={columns?.txt_age_from?.column_display_name_1}
                                type="number"
                                title={`${columns?.txt_age_from?.column_tool_tip}`}
                                rules={fieldValidations("AGEFROM")}
                                isRequired={columns?.txt_age_from?.column_not_null}
                                endDecorator={
                                    columns?.ddl_age_from_stream?.column_visibility && (
                                        <SelectRF
                                            name={"ddl_age_from_stream"}
                                            variant="outlined"
                                            alignSelf="center"
                                            rules={fieldValidations("AGEFROMSELECT")}
                                            title={columns?.ddl_age_from_stream?.column_display_name_1}
                                            isRequired={columns?.ddl_age_from_stream?.column_not_null}
                                        >
                                            {ageList?.data?.map(
                                                (ageitem: {
                                                    uom_id: number | string | null | undefined;
                                                    uom_display_name: string | undefined;
                                                    uom_code: string;
                                                }) => (
                                                    <Option
                                                        key={ageitem.uom_id}
                                                        value={ageitem.uom_code}
                                                    >
                                                        {ageitem.uom_display_name}
                                                    </Option>
                                                )
                                            )}
                                        </SelectRF>
                                    )

                                }
                            ></InputRF>
                        </Grid>
                    )}
                    {columns?.txt_age_to?.column_visibility && (
                        <Grid xs={12} sm={12} md={6} lg={4}>
                            <InputRF
                                name={"txt_age_to"}
                                label={columns?.txt_age_to?.column_display_name_1}
                                type="number"
                                title={`${columns?.txt_age_to?.column_tool_tip}`}
                                rules={fieldValidations("AGETO")}
                                isRequired={columns?.txt_age_to?.column_not_null}
                                endDecorator={
                                    columns?.ddl_age_to_stream?.column_visibility && (
                                        <SelectRF
                                            name={"ddl_age_to_stream"}
                                            variant="outlined"
                                            alignSelf="center"
                                            title={columns?.ddl_age_to_stream?.column_display_name_1}
                                            rules={fieldValidations("AGETOSELECT")}
                                            isRequired={columns?.ddl_age_to_stream?.column_not_null}>
                                            {ageList?.data?.map(
                                                (ageitem: {
                                                    uom_id: number | string | null | undefined;
                                                    uom_display_name: string | undefined;
                                                    uom_code: string;
                                                }) => (
                                                    <Option
                                                        key={ageitem.uom_id}
                                                        value={ageitem.uom_code}
                                                    >
                                                        {ageitem.uom_display_name}
                                                    </Option>
                                                )
                                            )}
                                        </SelectRF>
                                    )}
                            ></InputRF>
                        </Grid>
                    )}
                </Grid>
            </ClickAwayListener>
        </FormProvider>
    );
};
export default React.memo(Dms_component_master_numeric_club_gender_segment);
Dms_component_master_numeric_club_gender_segment.displayName =
    "Dms_component_master_numeric_club_gender_segment";
