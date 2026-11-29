import { containerSpacing2CSS } from '@acutech_appearance/customStyle';
import DatePickerRF from '@acutech_lib/DatePickerRF';
import { FormLabelAT } from '@acutech_lib/FormLabelAT';
import InputRF from '@acutech_lib/InputRF';
import SelectRF from '@acutech_lib/SelectRF';
import SwitchRF from '@acutech_lib/SwitchRF';
import * as allVs from "@acutech_utils/validationSchema";
import { GetCitiesEP } from '@acutech_WEP_GLOBAL/SYM/sym_citiesWEB/sym_cities';
import { GetCountriesEP } from '@acutech_WEP_GLOBAL/SYM/sym_countryWEB/sym_countryWEB';
import { GetDistrictsEP } from '@acutech_WEP_GLOBAL/SYM/sym_districtsWEB/sym_districtsWEB';
import { GetStatesEP } from '@acutech_WEP_GLOBAL/SYM/sym_statesWEB/sym_statesWEB';
import AddIcon from "@mui/icons-material/Add";
import { Box, Button, Grid, Option, Stack, Tooltip } from '@mui/joy';
import { useQuery } from '@tanstack/react-query';
import * as React from 'react';
import { FieldErrors, FormProvider, useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import LayoutSet1 from '../../../../_Layouts/LayoutSet1';
import { IBankFormTabs } from './ISym_bank_form_section';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import TextAreaRF from '@acutech_lib/TextAreaRF';
import { GetBankAccountDetails, GetBankAccountList } from '@acutech_WEP_MASTER/SYM/sym_banksWEB/sym_banksWEB';
import { GetQuickCodesEP } from '@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB';
import { IUserFor } from './ISym_bank';
import { v4 as uuidv4 } from "uuid";
import SaveRoundedIcon from '@mui/icons-material/SaveRounded';
import FileUploader, { IFileUploader } from '@acutech_lib/FileUploader';
import PhoneInputRF, { IPhoneInput } from '@acutech_lib/PhoneInputRF';
import { IBankAccountRef } from './sym_bank_sec';
type AdditionalFieldType =
    | "ACCOUNTHOLDERNAME"
    | "PRIMARYACCOUNTHOLDERNAME"
    | "SECONDARYACCOUNTHOLDERNAME"
    | "ACCOUNTNUMBER"
    | "BRANCHNAME"
    | "IFSCCODE"
    | "MICRCODE"
    | "SWIFTCODE"
    | "ROUTING"
    | "UPINUMBER"
    | "ACCOUNTTYPE"
    | "USEFOR"
    | "OPENIGBALANCEDATE"
    | "OPENIGBALANCEAMOUNT"
    | "PRIMARYSIGNATURE"
    | "SECONDARYSIGNATURE"
    | "CONTACTPERSONNAME"
    | "CLOUSERDATE"
    | "CONTACTNUMBER"
    | "FAX"
    | "EMAIL"
    | "STATUS"
    | "CLOUSERDATES1"
    | "CLOUSERDATE2"
    | "CITY"
    | "DISTRICT"
    | "STATE"
    | "COUNTRY"
    | "PINCODE"
    | "ACCOUNTDESCRIPTION"
    ;
export interface ISym_account_details {
    source?:string,
    txt_account_type?: string,
    txt_account_holder?: string,
    reference_id?: string,
    bank_account_id?: number | null,
    ddl_bank_type?: string,
    txt_bank_print_name?: string,
    txt_bank_display_name?: string,
    txt_bank_code?: string,
    txt_bank_name?: string,
    txt_account_holder_name: string,
    txt_primary_account_holder_name: string,
    txt_secondary_account_holder_name: string,
    txt_account_number: string,
    txt_branch_name: string,
    txt_ifsc_code: string,
    txt_micr_code: string,
    txt_swift_code: string,
    txt_routing: string,
    txt_upi_number: string,
    ddl_account_type: string,
    txt_user_for: string,
    dt_opening_balance_date: string | Date | null,
    txt_opening_balance_amount: string,
    txt_primary_signature: string,
    txt_secondary_signature: string,
    txt_contact_person_name: string,
    dt_clouser_date: string | Date | null,
    txt_contact_number: IPhoneInput,
    txt_fax: string,
    txt_email_id: string,
    swt_status: boolean,
    txt_address_line_1: string,
    txt_address_line_2: string,
    ddl_bank_city: number | null,
    ddl_bank_state: number | null,
    ddl_bank_country: string | number | null,
    ddl_bank_district: number | null,
    txt_bank_pin_code: string | number | null,
    txt_discription: string
}
const initValues: ISym_account_details = {
    reference_id: "",
    bank_account_id: null,
    txt_account_holder_name: "",
    txt_primary_account_holder_name: "",
    txt_secondary_account_holder_name: "",
    txt_account_number: "",
    txt_branch_name: "",
    txt_ifsc_code: "",
    txt_micr_code: "",
    txt_swift_code: "",
    txt_routing: "",
    txt_upi_number: "",
    ddl_account_type: "",
    txt_user_for: "",
    dt_opening_balance_date: null,
    txt_opening_balance_amount: "",
    txt_primary_signature: "",
    txt_secondary_signature: "",
    txt_contact_person_name: "",
    dt_clouser_date: null,
    txt_contact_number: {
        "dialingCode": "+91",
        "value": "",
        "type": "PHONE"
    },
    txt_fax: "",
    txt_email_id: "",
    swt_status: true,
    txt_address_line_1: "",
    txt_address_line_2: "",
    ddl_bank_city: null,
    ddl_bank_state: null,
    ddl_bank_country: null,
    ddl_bank_district: null,
    txt_bank_pin_code: "",
    txt_discription: ""
}


interface IProps {
    segmentColValues: IBankFormTabs | undefined,
    account_id: number | null,
    bank_details_id: number | null
    accountData: ISym_account_details[]
    setEditIndex: React.Dispatch<React.SetStateAction<number | null>>
    editIndex: number | null
    CB_ACCOUNT_LIST: (lData: React.SetStateAction<ISym_account_details[]>) => void
    ref: React.RefObject<IBankAccountRef|null>
}
const Sym_bank_account_details_seg = (props: IProps) => {
    const { segmentColValues, account_id, bank_details_id, accountData } = props
    const [acountListSeg, setAccountListSeg] = React.useState<ISym_account_details[]>([])
    const formMethods = useForm<ISym_account_details>({
        defaultValues: initValues,
    });
    const {
        handleSubmit,
        watch,
        setValue,
        clearErrors,
        reset,
        getValues,
        formState: { isValid: fromIsValid },
    } = formMethods;

    const cReferenceId = watch("reference_id");
    const tabSx = {
        overflowX: "auto",
        overflowY: "hidden",
        scrollBehavior: "smooth",
        scrollbarWidth: "none",
        overscrollBehavior: "contain auto",
        position: "relative",
        width: "100%",
    };
    const [account_data, setAccount_data] = React.useState<ISym_account_details[]>([])
    const [vAccount_id, setVAccount_id] = React.useState<number | null>(account_id)
    const handleOnClick = () => {

    }
    const mAccount = React.useMemo(() => {
        if (acountListSeg && acountListSeg.length > 0) {
            return acountListSeg[Number(props?.editIndex)]
        } else {
            return null
        }
    }, [props?.editIndex, acountListSeg])
    console.log("mAccount", mAccount);

    const {
        data: accountDetails,

    } = useQuery({
        queryKey: ["bankAccountDetailsKey", Number(props?.account_id)],
        enabled: Number(props?.account_id) > 0 && mAccount?.source !== "STORE",
        refetchOnWindowFocus: false,
        queryFn: async () => {

            let res = await GetBankAccountDetails(props?.account_id ?? null, true);

            if (res) {
                return res.data;
            } else {
                return {}
            }
        },
    });
    const {
        data: useFor,

    } = useQuery({
        queryKey: ["useForKey"],
        queryFn: async () => {
            let res = await GetQuickCodesEP("SYM_ACCOUNT_USE_FOR", true, 5, 1);
            if (res) {
                return res.data;
            } else {
                return {}
            }
        },
    });
    const {
        data: accountType,

    } = useQuery({
        queryKey: ["AccoountKey"],
        queryFn: async () => {
            let res = await GetQuickCodesEP("SYM_ACCOUNT_TYPE", true, 5, 1);
            if (res) {
                return res.data;
            } else {
                return {}
            }
        },
    });

    let columns = segmentColValues?.tab_bank_acount?.columns;
    const fieldValidations = React.useCallback(
        (Flag: AdditionalFieldType) => {
            const defaultReturn = undefined;
            switch (Flag) {
                case "ACCOUNTHOLDERNAME": {
                    return columns?.txt_account_holder_name?.column_visibility &&
                        columns?.txt_account_holder_name?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_account_holder_name
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.txt_account_holder_name?.column_display_name_1,
                                columns?.txt_account_holder_name?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "PRIMARYACCOUNTHOLDERNAME": {
                    return columns?.txt_primary_account_holder_name?.column_visibility &&
                        columns?.txt_primary_account_holder_name?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_primary_account_holder_name
                                    ?.column_validation_schema_name as "vsCheckSelect"
                            ](
                                columns?.txt_primary_account_holder_name?.column_display_name_1,
                                columns?.txt_primary_account_holder_name?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "ACCOUNTDESCRIPTION": {
                    return columns?.txt_account_discription?.column_visibility &&
                        columns?.txt_account_discription?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_account_discription
                                    ?.column_validation_schema_name as "vsCheckSelect"
                            ](
                                columns?.txt_account_discription?.column_display_name_1,
                                columns?.txt_account_discription?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "SECONDARYACCOUNTHOLDERNAME": {
                    return columns?.txt_secondary_account_holder_name?.column_visibility &&
                        columns?.txt_secondary_account_holder_name?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_secondary_account_holder_name
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.txt_secondary_account_holder_name?.column_display_name_1,
                                columns?.txt_secondary_account_holder_name?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "ACCOUNTNUMBER": {
                    return columns?.txt_account_number?.column_visibility &&
                        columns?.txt_account_number?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_account_number
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.txt_account_number?.column_display_name_1,
                                columns?.txt_account_number?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }

                case "BRANCHNAME": {
                    return columns?.txt_branch_name?.column_visibility &&
                        columns?.txt_branch_name?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_branch_name
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.txt_branch_name?.column_display_name_1,
                                columns?.txt_branch_name?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "MICRCODE": {
                    return columns?.txt_micr_code?.column_visibility &&
                        columns?.txt_micr_code?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_micr_code
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.txt_micr_code?.column_display_name_1,
                                columns?.txt_micr_code?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "SWIFTCODE": {
                    return columns?.txt_swift_code?.column_visibility &&
                        columns?.txt_swift_code?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_swift_code
                                    ?.column_validation_schema_name as "vsCheckSelect"
                            ](
                                columns?.txt_swift_code?.column_display_name_1,
                                columns?.txt_swift_code?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "ROUTING": {
                    return columns?.txt_routing?.column_visibility &&
                        columns?.txt_routing?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_routing
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.txt_routing?.column_display_name_1,
                                columns?.txt_routing?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "UPINUMBER": {
                    return columns?.txt_upi_number?.column_visibility &&
                        columns?.txt_upi_number?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_upi_number
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.txt_upi_number?.column_display_name_1,
                                columns?.txt_upi_number?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }

                case "ACCOUNTTYPE": {
                    return columns?.ddl_account_type?.column_visibility &&
                        columns?.ddl_account_type?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.ddl_account_type
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.ddl_account_type?.column_display_name_1,
                                columns?.ddl_account_type?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "IFSCCODE": {
                    return columns?.txt_ifsc_code?.column_visibility &&
                        columns?.txt_ifsc_code?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_ifsc_code
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.txt_ifsc_code?.column_display_name_1,
                                columns?.txt_ifsc_code?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "USEFOR": {
                    return columns?.txt_user_for?.column_visibility &&
                        columns?.txt_user_for?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_user_for
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.txt_user_for?.column_display_name_1,
                                columns?.txt_user_for?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "OPENIGBALANCEDATE": {
                    return columns?.dt_opening_balance_date?.column_visibility &&
                        columns?.dt_opening_balance_date?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.dt_opening_balance_date
                                    ?.column_validation_schema_name as "vsCheckSelect"
                            ](
                                columns?.dt_opening_balance_date?.column_display_name_1,
                                columns?.dt_opening_balance_date?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "OPENIGBALANCEAMOUNT": {
                    return columns?.txt_opening_balance_amount?.column_visibility &&
                        columns?.txt_opening_balance_amount?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_opening_balance_amount
                                    ?.column_validation_schema_name as "vsCheckSelect"
                            ](
                                columns?.txt_opening_balance_amount?.column_display_name_1,
                                columns?.txt_opening_balance_amount?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "PRIMARYSIGNATURE": {
                    return columns?.txt_primary_signature?.column_visibility &&
                        columns?.txt_primary_signature?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_primary_signature
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.txt_primary_signature?.column_display_name_1,
                                columns?.txt_primary_signature?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "SECONDARYSIGNATURE": {
                    return columns?.txt_secondary_signature?.column_visibility &&
                        columns?.txt_secondary_signature?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_secondary_signature
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.txt_secondary_signature?.column_display_name_1,
                                columns?.txt_secondary_signature?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }

                case "CONTACTPERSONNAME": {
                    return columns?.txt_contact_person_name?.column_visibility &&
                        columns?.txt_contact_person_name?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_contact_person_name
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.txt_contact_person_name?.column_display_name_1,
                                columns?.txt_contact_person_name?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "CLOUSERDATES1": {
                    return columns?.txt_address_line_1?.column_visibility &&
                        columns?.txt_address_line_1?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_address_line_1
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.txt_address_line_1?.column_display_name_1,
                                columns?.txt_address_line_1?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "CLOUSERDATE2": {
                    return columns?.txt_address_line_2?.column_visibility &&
                        columns?.txt_address_line_2?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_address_line_2
                                    ?.column_validation_schema_name as "vsCheckSelect"
                            ](
                                columns?.txt_address_line_2?.column_display_name_1,
                                columns?.txt_address_line_2?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "CITY": {
                    return columns?.ddl_bank_city?.column_visibility &&
                        columns?.ddl_bank_city?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.ddl_bank_city
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.ddl_bank_city?.column_display_name_1,
                                columns?.ddl_bank_city?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "DISTRICT": {
                    return columns?.ddl_bank_district?.column_visibility &&
                        columns?.ddl_bank_district?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.ddl_bank_district
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.ddl_bank_district?.column_display_name_1,
                                columns?.ddl_bank_district?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }

                case "STATE": {
                    return columns?.ddl_bank_state?.column_visibility &&
                        columns?.ddl_bank_state?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.ddl_bank_state
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.ddl_bank_state?.column_display_name_1,
                                columns?.ddl_bank_state?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "COUNTRY": {
                    return columns?.ddl_bank_country?.column_visibility &&
                        columns?.ddl_bank_country?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.ddl_bank_country
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.ddl_bank_country?.column_display_name_1,
                                columns?.ddl_bank_country?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "PINCODE": {
                    return columns?.txt_bank_pin_code?.column_visibility &&
                        columns?.txt_bank_pin_code?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_bank_pin_code
                                    ?.column_validation_schema_name as "vsCheckZipCode"
                            ](
                                columns?.txt_bank_pin_code?.column_display_name_1,
                                columns?.txt_bank_pin_code?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "CLOUSERDATE": {
                    return columns?.dt_clouser_date?.column_visibility &&
                        columns?.dt_clouser_date?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.dt_clouser_date
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.dt_clouser_date?.column_display_name_1,
                                columns?.dt_clouser_date?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "CONTACTNUMBER": {
                    return columns?.txt_contact_number?.column_visibility &&
                        columns?.txt_contact_number?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_contact_number
                                    ?.column_validation_schema_name as "vsCheckSelect"
                            ](
                                columns?.txt_contact_number?.column_display_name_1,
                                columns?.txt_contact_number?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "FAX": {
                    return columns?.txt_fax?.column_visibility &&
                        columns?.txt_fax?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_fax
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.txt_fax?.column_display_name_1,
                                columns?.txt_fax?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "EMAIL": {
                    return columns?.txt_email_id?.column_visibility &&
                        columns?.txt_email_id?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_email_id
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.txt_email_id?.column_display_name_1,
                                columns?.txt_email_id?.column_not_null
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
                                columns?.swt_status?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
            }
        },
        [columns]
    );

    const { data: bankCountry } = useQuery({
        queryKey: ['bankCountryKey'],
        queryFn: async () => {
            return await GetCountriesEP(0, true, 5, 1)
        },
    })
    const countryWatch = watch("ddl_bank_country");
    const countryId = countryWatch ? Number(countryWatch) : 0;
    const { data: bankstate } = useQuery({
        queryKey: ['bankStateKey', countryWatch],
        enabled: countryId > 0,
        queryFn: async () => {
            return await GetStatesEP(countryId, true, 5, 1)
        },
    })
    const stateWatch = watch("ddl_bank_state");
    const stateId = stateWatch ? Number(stateWatch) : 0;
    const { data: bankDistrict } = useQuery({
        queryKey: ['stateWatchRQ', stateWatch],
        enabled: stateId > 0,
        queryFn: async () => {
            return await GetDistrictsEP(stateId, true, 5, 1)
        },
    })

    const districtsWatch = watch('ddl_bank_district')
    const districtsId = districtsWatch ? Number(districtsWatch) : 0;
    const { data: bankCities } = useQuery({
        queryKey: ['cityWatchRQ', districtsWatch],
        enabled: districtsId > 0,
        queryFn: async () => {
            return await GetCitiesEP(districtsId, stateId, true, 5, 1)
        },
    })
    const [primary_signature, setPrimary_signature] = React.useState<Object>()
    const [secondary_signature, setSecondary_signature] = React.useState<Object>()
    const handleFilesChange_1 = (files: IFileUploader[]) => {
        setPrimary_signature(files);
        setValue("txt_primary_signature", files[0]?.base_64??"")
        console.log("image...", files)
    };
    const handleFilesChange_2 =(files:IFileUploader[]) => {
        setSecondary_signature(files);
        setValue("txt_secondary_signature", files[0]?.base_64??"")

    };

    
    React.useImperativeHandle(
        props?.ref,
        () => ({
            getData: async () => {
                var param = getValues();
                let isValidated = false

                return { isValidated, param };

            },
            clearAll: async () => {
                reset({ ...initValues })
            }
        }),
        []
    );


    const {
        data: getAccountList,
        isLoading: isAccountListLoading,
        error: AccountDetailsListError,
        isFetching: isAccountListFetching,
        isError: isAccountListError,
        isRefetching: isAccountListRefetching,
        refetch: isAccountDetails

    } = useQuery({
        queryKey: ["accountDetailsListKey", bank_details_id],
        refetchOnWindowFocus: false,
        queryFn: async () => {

            let res = await GetBankAccountList(bank_details_id, "", 5, 1);
            if (res) {
                return res.data;
            } else {
                return {}
            }
        },
    });
    console.log("account_data>>", getAccountList, acountListSeg, props?.bank_details_id);


    React.useEffect(() => {
        if (getAccountList && getAccountList?.length > 0) {
            setAccountListSeg([
                ...getAccountList?.map((item: ISym_account_details) => ({
                    reference_id: uuidv4(),
                    bank_account_id: item?.bank_account_id,
                    txt_account_holder_name: item?.txt_account_holder,
                    txt_primary_account_holder_name: item?.txt_primary_account_holder_name,
                    txt_secondary_account_holder_name: item?.txt_secondary_account_holder_name,
                    txt_account_number: item?.txt_account_number,
                    txt_branch_name: item?.txt_branch_name,
                    txt_ifsc_code: item?.txt_ifsc_code,
                    txt_micr_code: item?.txt_micr_code,
                    txt_swift_code: item?.txt_swift_code,
                    txt_routing: item?.txt_routing,
                    txt_upi_number: item?.txt_upi_number,
                    ddl_account_type: item?.txt_account_type,
                    txt_user_for: item?.txt_user_for,
                    dt_opening_balance_date: item?.dt_opening_balance_date,
                    txt_opening_balance_amount: item?.txt_opening_balance_amount,
                    txt_primary_signature: item?.txt_primary_signature,
                    txt_secondary_signature: item?.txt_secondary_signature,
                    txt_contact_person_name: item?.txt_contact_person_name,
                    dt_clouser_date: item?.dt_clouser_date,
                    "txt_address_line_1": item?.txt_address_line_1,
                    "txt_address_line_2": item?.txt_address_line_2,
                    "ddl_bank_city": item?.ddl_bank_city,
                    "ddl_bank_state": item?.ddl_bank_state,
                    "ddl_bank_country": item?.ddl_bank_country,
                    "ddl_bank_district": item?.ddl_bank_district,
                    "txt_bank_pin_code": item?.txt_bank_pin_code as number,
                    txt_contact_number: item?.txt_contact_number as IPhoneInput,
                    txt_fax: item?.txt_fax,
                    txt_email_id: item?.txt_email_id,
                    swt_status: item?.swt_status,
                    txt_discription: item?.txt_discription
                }))
            ]);
        }
        props?.setEditIndex(null)
    }, [getAccountList]);

  
    React.useEffect(() => {
        const vdata = accountDetails && accountDetails[0]
        // const vIndex = acountListSeg?.findIndex((x) => x?.bank_account_id === vdata?.bank_account_id)
        const vIndexData = acountListSeg?.find((x) => x?.bank_account_id === vdata?.bank_account_id)
        const resetData = {
            reference_id: vIndexData?.reference_id,
            bank_account_id: vdata?.bank_account_id,
            txt_account_holder_name: vdata?.txt_account_holder_name,
            txt_primary_account_holder_name: vdata?.txt_primary_account_holder_name,
            txt_secondary_account_holder_name: vdata?.txt_secondary_account_holder_name,
            txt_account_number: vdata?.txt_account_number,
            txt_branch_name: vdata?.txt_branch_name,
            txt_ifsc_code: vdata?.txt_ifsc_code,
            txt_micr_code: vdata?.txt_micr_code,
            txt_swift_code: vdata?.txt_swift_code,
            txt_routing: vdata?.txt_routing,
            txt_upi_number: vdata?.txt_upi_number,
            ddl_account_type: vdata?.ddl_account_type,
            txt_user_for: vdata?.txt_user_for,
            dt_opening_balance_date: new Date(vdata?.dt_opening_balance_date as Date),
            txt_opening_balance_amount: vdata?.txt_opening_balance_amount,
            txt_primary_signature: vdata?.txt_primary_signature,
            txt_secondary_signature: vdata?.txt_secondary_signature,
            txt_contact_person_name: vdata?.txt_contact_person_name,
            dt_clouser_date: new Date(vdata?.dt_clouser_date as Date),
            "txt_address_line_1": vdata?.txt_address_line_1,
            "txt_address_line_2": vdata?.txt_address_line_2,
            "ddl_bank_city": vdata?.ddl_bank_city,
            "ddl_bank_state": vdata?.ddl_bank_state,
            "ddl_bank_country": vdata?.ddl_bank_country,
            "ddl_bank_district": vdata?.ddl_bank_district,
            "txt_bank_pin_code": vdata?.txt_bank_pin_code as number,
            txt_contact_number: vdata?.txt_contact_number as IPhoneInput,
            txt_fax: vdata?.txt_fax,
            txt_email_id: vdata?.txt_email_id,
            swt_status: vdata?.swt_status,
            txt_discription: vdata?.txt_discription
        };
        if (vdata?.bank_account_id > 0 && mAccount?.source !== "STORE") {
            reset(resetData);
        }

    }, [accountDetails])

    React.useEffect(() => {
        if (Number(props?.editIndex) >= 0) {
            console.log("acountListSeg>>", acountListSeg);
            const edit = acountListSeg && acountListSeg[Number(props?.editIndex)]
            console.log("edit>>", edit);

            const resetData = {
                source: "STORE",
                reference_id: edit?.reference_id,
                bank_account_id: edit?.bank_account_id,
                txt_account_holder_name: edit?.txt_account_holder_name,
                txt_primary_account_holder_name: edit?.txt_primary_account_holder_name,
                txt_secondary_account_holder_name: edit?.txt_secondary_account_holder_name,
                txt_account_number: edit?.txt_account_number,
                txt_branch_name: edit?.txt_branch_name,
                txt_ifsc_code: edit?.txt_ifsc_code,
                txt_micr_code: edit?.txt_micr_code,
                txt_swift_code: edit?.txt_swift_code,
                txt_routing: edit?.txt_routing,
                txt_upi_number: edit?.txt_upi_number,
                ddl_account_type: edit?.ddl_account_type,
                txt_user_for: edit?.txt_user_for,
                dt_opening_balance_date: new Date(edit?.dt_opening_balance_date as Date),
                txt_opening_balance_amount: edit?.txt_opening_balance_amount,
                txt_primary_signature: edit?.txt_primary_signature,
                txt_secondary_signature: edit?.txt_secondary_signature,
                txt_contact_person_name: edit?.txt_contact_person_name,
                dt_clouser_date: new Date(edit?.dt_clouser_date as Date),
                "txt_address_line_1": edit?.txt_address_line_1,
                "txt_address_line_2": edit?.txt_address_line_2,
                "ddl_bank_city": edit?.ddl_bank_city,
                "ddl_bank_state": edit?.ddl_bank_state,
                "ddl_bank_country": edit?.ddl_bank_country,
                "ddl_bank_district": edit?.ddl_bank_district,
                "txt_bank_pin_code": edit?.txt_bank_pin_code as number,
                txt_contact_number: edit?.txt_contact_number as IPhoneInput,
                txt_fax: edit?.txt_fax,
                txt_email_id: edit?.txt_email_id,
                swt_status: edit?.swt_status,
                txt_discription: edit?.txt_discription
            };
            reset(resetData);
        }
        if (props?.editIndex === null || props?.editIndex === undefined) {
            reset({ ...initValues })
        }

    }, [props?.editIndex])
    const handelonaddclick = async () => {
        let validate = false;
        await handleSubmit(
            (param1: ISym_account_details) => {
                let data = param1;
                const newAccount = {
                    reference_id: uuidv4(),
                    bank_account_id: 0,
                    txt_account_holder_name: data?.txt_account_holder_name,
                    txt_primary_account_holder_name: data?.txt_primary_account_holder_name,
                    txt_secondary_account_holder_name: data?.txt_secondary_account_holder_name,
                    txt_account_number: data?.txt_account_number,
                    txt_branch_name: data?.txt_branch_name,
                    txt_ifsc_code: data?.txt_ifsc_code,
                    txt_micr_code: data?.txt_micr_code,
                    txt_swift_code: data?.txt_swift_code,
                    txt_routing: data?.txt_routing,
                    txt_upi_number: data?.txt_upi_number,
                    ddl_account_type: data?.ddl_account_type,
                    txt_user_for: data?.txt_user_for,
                    dt_opening_balance_date: new Date(String(data?.dt_opening_balance_date)),
                    txt_opening_balance_amount: data?.txt_opening_balance_amount,
                    txt_primary_signature: data?.txt_primary_signature,
                    txt_secondary_signature: data?.txt_secondary_signature,
                    txt_contact_person_name: data?.txt_contact_person_name,
                    dt_clouser_date: new Date(String(data?.dt_clouser_date)),
                    "txt_address_line_1": data?.txt_address_line_1,
                    "txt_address_line_2": data?.txt_address_line_2,
                    "ddl_bank_city": data?.ddl_bank_city,
                    "ddl_bank_state": data?.ddl_bank_state,
                    "ddl_bank_country": data?.ddl_bank_country,
                    "ddl_bank_district": data?.ddl_bank_district,
                    "txt_bank_pin_code": data?.txt_bank_pin_code as number,
                    txt_contact_number: data?.txt_contact_number as IPhoneInput,
                    txt_fax: data?.txt_fax,
                    txt_email_id: data?.txt_email_id,
                    swt_status: data?.swt_status,
                    txt_discription: data?.txt_discription
                };
                if (validate) {
                    return false
                }
                setAccountListSeg((p) => [...p, newAccount])
                reset({ ...initValues })
                props?.setEditIndex(null)
            },
            (param: FieldErrors<ISym_account_details>) => {
                const fieldError = Object.keys(param)[0] as unknown as ISym_account_details;
                validate = true;
                const eProperty = fieldError as unknown as keyof FieldErrors<ISym_account_details>;
                toast.error(param[eProperty]?.message);
            }
        )();
        // props?.CB_LOCATION_LIST(cardList)
        setValue("ddl_bank_country", null)
    }
    const handleOnEdit = async() => {
        const data = getValues();
        let validate = false;
        await handleSubmit(
            (param1: ISym_account_details) => {
                if(validate){
                    return false
                }
                const updateData = {
                    source: "STORE",
                    reference_id: data?.reference_id,
                    bank_account_id: data?.bank_account_id,
                    txt_account_holder_name: data?.txt_account_holder_name,
                    txt_primary_account_holder_name: data?.txt_primary_account_holder_name,
                    txt_secondary_account_holder_name: data?.txt_secondary_account_holder_name,
                    txt_account_number: data?.txt_account_number,
                    txt_branch_name: data?.txt_branch_name,
                    txt_ifsc_code: data?.txt_ifsc_code,
                    txt_micr_code: data?.txt_micr_code,
                    txt_swift_code: data?.txt_swift_code,
                    txt_routing: data?.txt_routing,
                    txt_upi_number: data?.txt_upi_number,
                    ddl_account_type: data?.ddl_account_type,
                    txt_user_for: data?.txt_user_for,
                    dt_opening_balance_date: data?.dt_opening_balance_date,
                    txt_opening_balance_amount: data?.txt_opening_balance_amount,
                    txt_primary_signature: data?.txt_primary_signature,
                    txt_secondary_signature: data?.txt_secondary_signature,
                    txt_contact_person_name: data?.txt_contact_person_name,
                    dt_clouser_date: data?.dt_clouser_date,
                    "txt_address_line_1": data?.txt_address_line_1,
                    "txt_address_line_2": data?.txt_address_line_2,
                    "ddl_bank_city": data?.ddl_bank_city,
                    "ddl_bank_state": data?.ddl_bank_state,
                    "ddl_bank_country": data?.ddl_bank_country,
                    "ddl_bank_district": data?.ddl_bank_district,
                    "txt_bank_pin_code": data?.txt_bank_pin_code as number,
                    txt_contact_number: data?.txt_contact_number as IPhoneInput,
                    txt_fax: data?.txt_fax,
                    txt_email_id: data?.txt_email_id,
                    swt_status: data?.swt_status,
                    txt_discription: data?.txt_discription
                };
                const vFindIndex = acountListSeg?.findIndex((x) => x?.reference_id === data?.reference_id)
                if (vFindIndex !== -1) {
                    const updatedCardList = [...acountListSeg];
                    updatedCardList[vFindIndex] = updateData;
                    setAccountListSeg(updatedCardList);
                }
                reset({ ...initValues })
                props?.setEditIndex(null)
            },
            (param: FieldErrors<ISym_account_details>) => {
                const fieldError = Object.keys(param)[0] as unknown as ISym_account_details;
                validate = true;
                const eProperty = fieldError as unknown as keyof FieldErrors<ISym_account_details>;
                toast.error(param[eProperty]?.message);
            }
        )();
        
      
    };
    
    React.useEffect(() => {
        if (acountListSeg) {
            props?.CB_ACCOUNT_LIST(acountListSeg)
        }
    }, [acountListSeg])
    console.log("txt_contact_number", getValues("txt_contact_number"));

    return (

        <FormProvider {...formMethods}>
            <LayoutSet1
                widgetIcon={
                    <AccountBalanceIcon />
                }
                title={segmentColValues?.tab_bank_acount?.tab_display_name_1}

                toolbar={
                    columns?.btn_add_account?.column_visibility && (
                        <Box about="accordionToolbarContainer">
                            {(cReferenceId) ? (
                                <Button
                                    startDecorator={<SaveRoundedIcon />}
                                    size="sm"
                                    onClick={() => handleOnEdit()}
                                >
                                    Update Account
                                </Button>
                            ) : (
                                <Button
                                    startDecorator={<AddIcon />}
                                    size="sm"
                                    onClick={() => handelonaddclick()}
                                >
                                    Add Account
                                </Button>
                            )}
                        </Box>

                    )

                }
            >
                <Grid container sx={{ ...containerSpacing2CSS }}>
                    <Grid container sx={{ ...containerSpacing2CSS, p: 1 }}>
                        {
                            columns?.txt_account_holder_name?.column_visibility && (
                                <Grid sx={{ order: columns?.txt_account_holder_name?.column_sequence_no }} xs={12} sm={4}>
                                    <InputRF autoComplete='off'
                                        rules={fieldValidations("ACCOUNTHOLDERNAME")}
                                        isRequired={columns?.txt_account_holder_name?.column_not_null}
                                        title={columns?.txt_account_holder_name?.column_tool_tip !== null ? columns?.txt_account_holder_name?.column_tool_tip : ""} name="txt_account_holder_name" label={columns?.txt_account_holder_name?.column_display_name_1}> </InputRF>
                                </Grid>
                            )
                        }
                        {
                            columns?.txt_primary_account_holder_name?.column_visibility && (
                                <Grid sx={{ order: columns?.txt_primary_account_holder_name?.column_sequence_no }} xs={12} sm={4}>
                                    <InputRF autoComplete='off'
                                        rules={fieldValidations("PRIMARYACCOUNTHOLDERNAME")}
                                        isRequired={columns?.txt_primary_account_holder_name?.column_not_null}
                                        title={columns?.txt_primary_account_holder_name?.column_tool_tip !== null ? columns?.txt_primary_account_holder_name?.column_tool_tip : ""} name="txt_primary_account_holder_name" label={columns?.txt_primary_account_holder_name?.column_display_name_1}> </InputRF>
                                </Grid>
                            )
                        }
                        {
                            columns?.txt_secondary_account_holder_name?.column_visibility && (
                                <Grid sx={{ order: columns?.txt_secondary_account_holder_name?.column_sequence_no }} xs={12} sm={4}>
                                    <InputRF autoComplete='off'
                                        rules={fieldValidations("SECONDARYACCOUNTHOLDERNAME")}
                                        isRequired={columns?.txt_secondary_account_holder_name?.column_not_null}
                                        title={columns?.txt_secondary_account_holder_name?.column_tool_tip !== null ? columns?.txt_secondary_account_holder_name?.column_tool_tip : ""} name="txt_secondary_account_holder_name" label={columns?.txt_secondary_account_holder_name?.column_display_name_1}> </InputRF>
                                </Grid>
                            )
                        }
                        {
                            columns?.txt_account_number?.column_visibility && (
                                <Grid sx={{ order: columns?.txt_account_number?.column_sequence_no }} xs={12} sm={4}>
                                    <InputRF autoComplete='off'
                                        rules={fieldValidations("ACCOUNTNUMBER")}
                                        isRequired={columns?.txt_account_number?.column_not_null}
                                        title={columns?.txt_account_number?.column_tool_tip !== null ? columns?.txt_account_number?.column_tool_tip : ""} name="txt_account_number" label={columns?.txt_account_number?.column_display_name_1}> </InputRF>
                                </Grid>
                            )
                        }

                        {
                            columns?.txt_branch_name?.column_visibility && (
                                <Grid sx={{ order: columns?.txt_branch_name?.column_sequence_no }} xs={12} sm={4}>
                                    <InputRF autoComplete='off'
                                        rules={fieldValidations("BRANCHNAME")}
                                        isRequired={columns?.txt_branch_name?.column_not_null}
                                        title={columns?.txt_branch_name?.column_tool_tip !== null ? columns?.txt_branch_name?.column_tool_tip : ""} name="txt_branch_name" label={columns?.txt_branch_name?.column_display_name_1}> </InputRF>
                                </Grid>
                            )
                        }

                        {
                            columns?.txt_ifsc_code?.column_visibility && (

                                <Grid sx={{ order: columns?.txt_ifsc_code?.column_sequence_no }} xs={12} sm={4}>

                                    <InputRF autoComplete='off'
                                        rules={fieldValidations("IFSCCODE")}
                                        isRequired={columns?.txt_ifsc_code?.column_not_null}
                                        title={columns?.txt_ifsc_code?.column_tool_tip !== null ? columns?.txt_ifsc_code?.column_tool_tip : ""} name="txt_ifsc_code" label={columns?.txt_ifsc_code?.column_display_name_1}> </InputRF>

                                </Grid>

                            )
                        }
                        {
                            columns?.txt_micr_code?.column_visibility && (
                                <Grid sx={{ order: columns?.txt_micr_code?.column_sequence_no }} xs={12} sm={4}>
                                    <InputRF autoComplete='off'
                                        rules={fieldValidations("MICRCODE")}
                                        isRequired={columns?.txt_micr_code?.column_not_null}
                                        title={columns?.txt_micr_code?.column_tool_tip !== null ? columns?.txt_micr_code?.column_tool_tip : ""} name="txt_micr_code" label={columns?.txt_micr_code?.column_display_name_1}> </InputRF>
                                </Grid>
                            )
                        }
                        {
                            columns?.txt_swift_code?.column_visibility && (
                                <Grid sx={{ order: columns?.txt_swift_code?.column_sequence_no }} xs={12} sm={4}>
                                    <InputRF autoComplete='off'
                                        rules={fieldValidations("SWIFTCODE")}
                                        isRequired={columns?.txt_swift_code?.column_not_null}
                                        title={columns?.txt_swift_code?.column_tool_tip !== null ? columns?.txt_swift_code?.column_tool_tip : ""} name="txt_swift_code" label={columns?.txt_swift_code?.column_display_name_1}> </InputRF>
                                </Grid>
                            )
                        }

                        {
                            columns?.txt_routing?.column_visibility && (
                                <Grid sx={{ order: columns?.txt_routing?.column_sequence_no }} xs={12} sm={4}>
                                    <InputRF autoComplete='off'
                                        rules={fieldValidations("ROUTING")}
                                        isRequired={columns?.txt_routing?.column_not_null}
                                        title={columns?.txt_routing?.column_tool_tip !== null ? columns?.txt_routing?.column_tool_tip : ""} name="txt_routing" label={columns?.txt_routing?.column_display_name_1}> </InputRF>
                                </Grid>
                            )
                        }

                        {
                            columns?.txt_upi_number?.column_visibility && (
                                <Grid sx={{ order: columns?.txt_upi_number?.column_sequence_no }} xs={12} sm={4}>
                                    <InputRF autoComplete='off'
                                        rules={fieldValidations("UPINUMBER")}
                                        isRequired={columns?.txt_upi_number?.column_not_null}
                                        title={columns?.txt_upi_number?.column_tool_tip !== null ? columns?.txt_upi_number?.column_tool_tip : ""} name="txt_upi_number" label={columns?.txt_upi_number?.column_display_name_1}> </InputRF>
                                </Grid>
                            )
                        }


                        {
                            columns?.ddl_account_type?.column_visibility && (
                                <Grid sx={{ order: columns?.ddl_account_type?.column_sequence_no }} xs={12} sm={4}>
                                    <SelectRF
                                        rules={fieldValidations("ACCOUNTTYPE")}
                                        isRequired={columns?.ddl_account_type?.column_not_null}
                                        title={columns?.ddl_account_type?.column_tool_tip !== null ? columns?.ddl_account_type?.column_tool_tip : ""} name="ddl_account_type" label={columns?.ddl_account_type?.column_display_name_1}>
                                        {
                                            accountType?.map((item: IUserFor) => (
                                                <Option key={item?.quick_code_value_id} value={item?.code}>{item?.description}</Option>
                                            ))
                                        }
                                    </SelectRF>
                                </Grid>
                            )
                        }
                        {
                            columns?.txt_user_for?.column_visibility && (
                                <Grid sx={{ order: columns?.txt_user_for?.column_sequence_no }} xs={12} sm={4}>
                                    <SelectRF name="txt_user_for"
                                        rules={fieldValidations("USEFOR")}
                                        isRequired={columns?.txt_user_for?.column_not_null}
                                        title={columns?.txt_user_for?.column_tool_tip !== null ? columns?.txt_user_for?.column_tool_tip : ""} label={columns?.txt_user_for?.column_display_name_1} >
                                        {
                                            useFor && useFor?.map((data: IUserFor) =>
                                                <Option key={data?.quick_code_value_id} value={data.code}>{data.description}</Option>
                                            )
                                        }
                                    </SelectRF>

                                </Grid>
                            )
                        }
                        {
                            columns?.dt_opening_balance_date?.column_visibility && (
                                <Grid sx={{ order: columns?.dt_opening_balance_date?.column_sequence_no }} xs={6} sm={4}>

                                    <Stack direction={"column"}>
                                        <DatePickerRF
                                            label={columns?.dt_opening_balance_date?.column_display_name_1}
                                            formControlSx={{
                                                '& .MuiInput-root': {
                                                    width: '100%',
                                                }

                                            }}
                                            rules={fieldValidations("OPENIGBALANCEDATE")}
                                            isRequired={columns?.dt_opening_balance_date?.column_not_null}
                                            name="dt_opening_balance_date" title={columns?.dt_opening_balance_date?.column_tool_tip !== null ? columns?.dt_opening_balance_date?.column_tool_tip : ""}></DatePickerRF>
                                    </Stack>
                                </Grid>
                            )
                        }
                        {
                            columns?.dt_clouser_date?.column_visibility && (
                                <Grid sx={{ order: columns?.dt_clouser_date?.column_sequence_no }} xs={6} sm={4}>

                                    <Stack direction={"column"}>
                                        <DatePickerRF
                                            label={columns?.dt_clouser_date?.column_display_name_1}
                                            formControlSx={{
                                                '& .MuiInput-root': {
                                                    width: '100%',
                                                }

                                            }}
                                            rules={fieldValidations("CLOUSERDATE")}
                                            isRequired={columns?.dt_clouser_date?.column_not_null}
                                            name="dt_clouser_date" title={columns?.dt_clouser_date?.column_tool_tip !== null ? columns?.dt_opening_balance_date?.column_tool_tip : ""}></DatePickerRF>
                                    </Stack>
                                </Grid>

                            )
                        }
                        {
                            columns?.txt_opening_balance_amount?.column_visibility && (
                                <Grid sx={{ order: columns?.txt_opening_balance_amount?.column_sequence_no }} xs={6} sm={4}>
                                    <InputRF autoComplete='off'
                                        rules={fieldValidations("OPENIGBALANCEAMOUNT")}
                                        thousand_separator={true}
                                        isRequired={columns?.txt_opening_balance_amount?.column_not_null}
                                        title={columns?.txt_opening_balance_amount?.column_tool_tip !== null ? columns?.txt_opening_balance_amount?.column_tool_tip : ""} name="txt_opening_balance_amount" label={columns?.txt_opening_balance_amount?.column_display_name_1}>
                                    </InputRF>

                                </Grid>
                            )
                        }
                        {
                            columns?.txt_primary_signature?.column_visibility && (
                                <Grid sx={{ order: columns?.txt_primary_signature?.column_sequence_no }} xs={12} sm={4}>
                                    {/* <InputRF autoComplete='off' rules={fieldValidations("PRIMARYSIGNATURE")}
                                        isRequired={columns?.txt_primary_signature?.column_not_null}
                                        title={columns?.txt_primary_signature?.column_tool_tip !== null ? columns?.txt_primary_signature?.column_tool_tip : ""} name="txt_primary_signature" label={columns?.txt_primary_signature?.column_display_name_1}>
                                             </InputRF> */}
                                    <FileUploader
                                        height={"31px"}
                                        margin_top={"0px"}
                                        onFilesChange={handleFilesChange_1}
                                    ></FileUploader>
                                </Grid>
                            )
                        }
                        {
                            columns?.txt_secondary_signature?.column_visibility && (
                                <Grid sx={{ order: columns?.txt_secondary_signature?.column_sequence_no }} xs={12} sm={4}>
                                    {/* <InputRF autoComplete='off' rules={fieldValidations("SECONDARYSIGNATURE")}
                                        isRequired={columns?.txt_secondary_signature?.column_not_null}
                                        title={columns?.txt_secondary_signature?.column_tool_tip !== null ? columns?.txt_secondary_signature?.column_tool_tip : ""} name="txt_secondary_signature" label={columns?.txt_secondary_signature?.column_display_name_1}>
                                    </InputRF> */}
                                    <FileUploader
                                        height={"31px"}
                                        margin_top={"0px"}

                                        onFilesChange={handleFilesChange_2}
                                    ></FileUploader>
                                </Grid>
                            )
                        }

                        {
                            columns?.txt_contact_person_name?.column_visibility && (
                                <Grid sx={{ order: columns?.txt_contact_person_name?.column_sequence_no }} xs={12} sm={4}>
                                    <InputRF autoComplete='off' rules={fieldValidations("CONTACTPERSONNAME")}
                                        isRequired={columns?.txt_contact_person_name?.column_not_null}
                                        title={columns?.txt_contact_person_name?.column_tool_tip !== null ? columns?.txt_contact_person_name?.column_tool_tip : ""} name="txt_contact_person_name" label={columns?.txt_contact_person_name?.column_display_name_1}> </InputRF>
                                </Grid>
                            )
                        }
                        {
                            columns?.txt_address_line_1?.column_visibility && (
                                <Grid sx={{ order: columns?.txt_address_line_1?.column_sequence_no }} xs={6} sm={4}>
                                    <Tooltip title={columns?.txt_address_line_1?.column_tool_tip}>
                                        <InputRF autoComplete='off'
                                            rules={fieldValidations("CLOUSERDATES1")}
                                            isRequired={columns?.txt_address_line_1?.column_not_null}
                                            title={columns?.txt_bank_code?.column_tool_tip !== null ? columns?.txt_bank_code?.column_tool_tip : ""} name="txt_address_line_1" label={columns?.txt_address_line_1?.column_display_name_1}> </InputRF>
                                    </Tooltip>
                                </Grid>
                            )
                        }

                        {
                            columns?.txt_address_line_2?.column_visibility && (
                                <Grid sx={{ order: columns?.txt_address_line_2?.column_sequence_no }} xs={6} sm={4}>
                                    <Tooltip title={columns?.txt_address_line_2?.column_tool_tip}>
                                        <InputRF autoComplete='off'
                                            rules={fieldValidations("CLOUSERDATE2")}
                                            isRequired={columns?.txt_address_line_2?.column_not_null}
                                            title={columns?.txt_address_line_2?.column_tool_tip !== null ? columns?.txt_address_line_2?.column_tool_tip : ""} name="txt_address_line_2" label={columns?.txt_address_line_2?.column_display_name_1}> </InputRF>
                                    </Tooltip>
                                </Grid>
                            )
                        }
                        {
                            columns?.ddl_bank_country?.column_visibility && (
                                <Grid sx={{ order: columns?.ddl_bank_country?.column_sequence_no }} xs={6} sm={4}>

                                    <Tooltip title={columns?.ddl_bank_country?.column_tool_tip}>
                                        <SelectRF name="ddl_bank_country"
                                            rules={fieldValidations("COUNTRY")}
                                            isRequired={columns?.ddl_bank_country?.column_not_null}
                                            title={columns?.ddl_bank_country?.column_tool_tip !== null ? columns?.ddl_bank_country?.column_tool_tip : ""} label={columns?.ddl_bank_country?.column_display_name_1} >
                                            {
                                                bankCountry?.data?.map((data: { country_id: number, country_name: string }) =>
                                                    <Option key={data.country_id} value={data.country_id}>{data.country_name}</Option>
                                                )
                                            }
                                        </SelectRF>
                                    </Tooltip>
                                </Grid>
                            )
                        }
                        {
                            columns?.ddl_bank_state?.column_visibility && (
                                <Grid sx={{ order: columns?.ddl_bank_state?.column_sequence_no }} xs={6} sm={4}>
                                    <Tooltip title={columns?.ddl_bank_state?.column_tool_tip}>
                                        <SelectRF
                                            rules={fieldValidations("STATE")}
                                            isRequired={columns?.ddl_bank_state?.column_not_null}
                                            name="ddl_bank_state" title={columns?.ddl_bank_state?.column_tool_tip !== null ? columns?.ddl_bank_state?.column_tool_tip : ""} label={columns?.ddl_bank_state?.column_display_name_1}>
                                            {
                                                bankstate?.data?.map((data: { state_id: number, state_name: string }) =>
                                                    <Option key={data.state_id} value={data.state_id}>{data.state_name}</Option>
                                                )
                                            }
                                        </SelectRF>
                                    </Tooltip>
                                </Grid>
                            )
                        }
                        {
                            columns?.ddl_bank_district?.column_visibility && (
                                <Grid sx={{ order: columns?.ddl_bank_district?.column_sequence_no }} xs={6} sm={4}>

                                    <SelectRF
                                        rules={fieldValidations("DISTRICT")}
                                        isRequired={columns?.ddl_bank_district?.column_not_null}
                                        name="ddl_bank_district" title={columns?.ddl_bank_district?.column_tool_tip !== null ? columns?.ddl_bank_district?.column_tool_tip : ""} label={columns?.ddl_bank_district?.column_display_name_1}>
                                        {
                                            bankDistrict?.data?.map((data: { district_id: number, district_name: string }) =>
                                                <Option key={data.district_id} value={data.district_id}>{data.district_name}</Option>
                                            )
                                        }
                                    </SelectRF>

                                </Grid>
                            )
                        }
                        {
                            columns?.ddl_bank_city?.column_visibility && (
                                <Grid xs={6} sm={4} sx={{ order: columns?.ddl_bank_city?.column_sequence_no }}>
                                    <Tooltip title={columns?.ddl_bank_city?.column_tool_tip}>
                                        <SelectRF
                                            rules={fieldValidations("CITY")}
                                            isRequired={columns?.ddl_bank_city?.column_not_null}
                                            title={columns?.ddl_bank_city?.column_tool_tip !== null ? columns?.ddl_bank_city?.column_tool_tip : ""} name="ddl_bank_city" label={columns?.ddl_bank_city?.column_display_name_1}>
                                            {
                                                bankCities?.data?.map((data: { city_id: number, city_name: string }) =>
                                                    <Option key={data.city_id} value={data.city_id}>{data.city_name}</Option>
                                                )
                                            } </SelectRF>
                                    </Tooltip>
                                </Grid>
                            )

                        }


                        {
                            columns?.txt_bank_pin_code?.column_visibility && (
                                <Grid sx={{ order: columns?.txt_bank_pin_code?.column_sequence_no }} xs={6} sm={4}>
                                    <Tooltip title={columns?.txt_bank_pin_code?.column_tool_tip}>
                                        <InputRF autoComplete='off'
                                            type='number'
                                            rules={fieldValidations("PINCODE")}
                                            isRequired={columns?.txt_bank_pin_code?.column_not_null}
                                            title={columns?.txt_bank_pin_code?.column_tool_tip !== null ? columns?.txt_bank_pin_code?.column_tool_tip : ""} name="txt_bank_pin_code" label={columns?.txt_bank_pin_code?.column_display_name_1}> </InputRF>
                                    </Tooltip>
                                </Grid>
                            )
                        }

                        {
                            columns?.txt_contact_number?.column_visibility && (
                                <Grid sx={{ order: columns?.txt_contact_number?.column_sequence_no }} xs={6} sm={4}>
                                    <PhoneInputRF
                                        autoComplete='off'
                                        //  rules={fieldValidations("CONTACTNUMBER")}
                                        type='number'
                                        isRequired={columns?.txt_contact_number?.column_not_null}
                                        title={columns?.txt_contact_number?.column_tool_tip !== null ? columns?.txt_contact_number?.column_tool_tip : ""}
                                        name="txt_contact_number"
                                        label={columns?.txt_contact_number?.column_display_name_1}

                                    ></PhoneInputRF>
                                </Grid>
                            )
                        }
                        {
                            columns?.txt_fax?.column_visibility && (
                                <Grid sx={{ order: columns?.txt_fax?.column_sequence_no }} xs={12} sm={4}>
                                    <InputRF autoComplete='off'
                                        rules={fieldValidations("FAX")}
                                        isRequired={columns?.txt_fax?.column_not_null}
                                        title={columns?.txt_fax?.column_tool_tip !== null ? columns?.txt_fax?.column_tool_tip : ""} name="txt_fax" label={columns?.txt_fax?.column_display_name_1}> </InputRF>
                                </Grid>
                            )
                        }
                        {
                            columns?.txt_email_id?.column_visibility && (
                                <Grid sx={{ order: columns?.txt_email_id?.column_sequence_no }} xs={12} sm={4}>
                                    <InputRF autoComplete='off'
                                        rules={fieldValidations("EMAIL")}
                                        isRequired={columns?.txt_email_id?.column_not_null}
                                        title={columns?.txt_email_id?.column_tool_tip !== null ? columns?.txt_email_id?.column_tool_tip : ""} name="txt_email_id" label={columns?.txt_email_id?.column_display_name_1}> </InputRF>
                                </Grid>
                            )
                        }
                        {
                            columns?.txt_account_discription?.column_visibility && (
                                <Grid sx={{ order: columns?.txt_account_discription?.column_sequence_no }} xs={6} sm={4}>
                                    <Tooltip title={columns?.txt_account_discription?.column_tool_tip}>
                                        <InputRF autoComplete='off'
                                            rules={fieldValidations("ACCOUNTDESCRIPTION")}
                                            isRequired={columns?.txt_account_discription?.column_not_null}
                                            title={columns?.txt_account_discription?.column_tool_tip !== null ? columns?.txt_account_discription?.column_tool_tip : ""} name="txt_discription" label={columns?.txt_account_discription?.column_display_name_1}> </InputRF>
                                    </Tooltip>
                                </Grid>
                            )
                        }
                        {
                            columns?.swt_status?.column_visibility && (
                                <Grid xs={12} sm={2} sx={{ display: "flex", justifyContent: { xs: "start", sm: "end" }, alignItems: { xs: "start", sm: "end" }, order: columns?.swt_status?.column_sequence_no }}>
                                    <Tooltip title={columns?.swt_status?.column_tool_tip}>
                                        <Stack direction={"column"} sx={{ display: "flex" }}>
                                            <FormLabelAT>{columns?.swt_status?.column_display_name_1}</FormLabelAT>
                                            <SwitchRF size='sm' name="swt_status" startDecorator={columns?.swt_status?.column_display_name_3} endDecorator={columns?.swt_status?.column_display_name_2}></SwitchRF>
                                        </Stack>
                                    </Tooltip>
                                </Grid>
                            )
                        }

                    </Grid>
                </Grid>

            </LayoutSet1>
        </FormProvider>

    )
}
export default React.memo(Sym_bank_account_details_seg);
Sym_bank_account_details_seg.displayName = "Sym_bank_account_details_seg"