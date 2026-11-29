import { containerSpacing2CSS } from '@acutech_appearance/customStyle';
import { FormLabelAT } from '@acutech_lib/FormLabelAT';
import InputRF from '@acutech_lib/InputRF';
import SelectRF from '@acutech_lib/SelectRF';
import SwitchRF from '@acutech_lib/SwitchRF';
import { GetCitiesEP } from '@acutech_WEP_GLOBAL/SYM/sym_citiesWEB/sym_cities';
import { GetCountriesEP } from '@acutech_WEP_GLOBAL/SYM/sym_countryWEB/sym_countryWEB';
import { GetDistrictsEP } from '@acutech_WEP_GLOBAL/SYM/sym_districtsWEB/sym_districtsWEB';
import { GetStatesEP } from '@acutech_WEP_GLOBAL/SYM/sym_statesWEB/sym_statesWEB';
import AddIcon from "@mui/icons-material/Add";
import { Button, Grid, Stack, Option, Box } from '@mui/joy';
import { useQuery } from '@tanstack/react-query';
import * as React from 'react';
import { FieldErrors, FormProvider, useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import LayoutSet1 from '../../../../_Layouts/LayoutSet1';
import { SVG_Referrals } from '../../../_Svgs/CustomSvg';
import SaveRoundedIcon from '@mui/icons-material/SaveRounded';
import { v4 as uuidv4 } from "uuid";
import PhoneInputRF, { IPhoneInput } from '@acutech_lib/PhoneInputRF';
import { IReferralToFormTabDetails } from './ISym_referral_to_sec';
import * as allVs from '@acutech_utils/validationSchema';

type referralTolocationFieldType =
    | "LOCATIONNAME"
    | "ADDRESSLINE1"
    | "ADDRESSLINE2"
    | "ADDRESSLINE3"
    | "COUNTRY"
    | "STATE"
    | "DISTRICT"
    | "CITY"
    | "CONTACTNO"
    | "ZIP"
    | "URL"
    | "PRODUCTFAMILY"
    | "DESCRIPTION"
    | "STATUS"
    ;
export interface IRefferralLocationDefault {
    referral_to_location_id: number | null;
    referral_to_id?: number | null;
    referral_to_location_reference_id?: string | undefined,
    txt_referral_location_name: string | undefined
    txt_address_line_1: string | undefined;
    txt_address_line_2: string | undefined;
    txt_address_line_3?: string | undefined;
    ddl_country: string | number | null,
    ddl_state: number | null,
    ddl_district: number | null,
    ddl_city: string | number | null,
    txt_contact_no?: IPhoneInput;
    txt_zip?: string | undefined;
    txt_url?: string | undefined;
    ddl_product_family?: string | undefined;
    ddl_price_list?: number | null | undefined;
    txt_description?: string | undefined;
    swt_status: boolean;

}
const initValues: IRefferralLocationDefault = {
    referral_to_location_id: 0,
    referral_to_id: 0,
    referral_to_location_reference_id: "",
    txt_referral_location_name: "",
    txt_address_line_1: "",
    txt_address_line_2: "",
    txt_address_line_3: "",
    ddl_country: null,
    ddl_state: null,
    ddl_district: null,
    ddl_city: null,
    txt_contact_no: {
        "dialingCode": "+91",
        "value": "",
        "type": "PHONE"
    },
    txt_zip: "",
    txt_url: "",
    ddl_product_family: "",
    ddl_price_list: null,
    txt_description: "",
    swt_status: true
}
interface IProps {
    referral_to_location_id: number | null
    referral_to_id: number | null
    setEditIndex: React.Dispatch<React.SetStateAction<number | null>>
    editIndex: number | null
    tab_referral_to_location?: IReferralToFormTabDetails | undefined
    CB_LOCATION_LIST: (lData: React.SetStateAction<IRefferralLocationDefault[]>) => void
}
const Sym_referral_to_location_seg = React.forwardRef((props: IProps, ref) => {
    const referral_to_location_id = props?.referral_to_location_id
    const tab_referral_to_location = props?.tab_referral_to_location
    const columns = tab_referral_to_location?.columns
    const [cardList, setCardList] = React.useState<IRefferralLocationDefault[]>([])
    console.log("referral_to_location_id", referral_to_location_id);

    const formMethods = useForm<IRefferralLocationDefault>({
        defaultValues: initValues,
    });
    const {
        handleSubmit,
        watch,
        setValue,
        clearErrors,
        reset,
        getValues,
        setFocus,
        formState: { isValid: fromIsValid },
    } = formMethods;
    const cReferenceId = watch("referral_to_location_reference_id");
    console.log("cReferenceId", cReferenceId);

    React.useImperativeHandle(
        ref,
        () => ({
            getData: async () => {
                var param = cardList
                return { param };
            },
            clearAll: async () => {
                setCardList([])
            }
        }),
        [cardList]
    );


    const { data: referralCountry } = useQuery({
        queryKey: ['referralCountryKey'],
        queryFn: async () => {
            return await GetCountriesEP(0, true, 5, 1)
        },
    })
    const countryWatch = watch("ddl_country");
    const countryId = countryWatch ? Number(countryWatch) : 0;
    const { data: referralState } = useQuery({
        queryKey: ['referralStateKey', countryWatch],
        enabled: countryId > 0,
        queryFn: async () => {
            return await GetStatesEP(countryId, true, 5, 1)
        },
    })
    const stateWatch = watch("ddl_state");
    const stateId = stateWatch ? Number(stateWatch) : 0;
    const { data: referralDistrict } = useQuery({
        queryKey: ['stateWatchRQ', stateWatch],
        enabled: stateId > 0,
        queryFn: async () => {
            return await GetDistrictsEP(stateId, true, 5, 1)
        },
    })

    const districtsWatch = watch('ddl_district')
    const districtsId = districtsWatch ? Number(districtsWatch) : 0;
    const { data: referralCities } = useQuery({
        queryKey: ['cityWatchRQ', districtsWatch],
        enabled: districtsId > 0,
        queryFn: async () => {
            return await GetCitiesEP(districtsId, stateId, true, 5, 1)
        },
    })

    const handelonaddclick = async () => {

        await handleSubmit(
            (param1: IRefferralLocationDefault) => {
                let vContact = param1;
                const newReferralLocation = {
                    referral_to_location_reference_id: uuidv4(),
                    referral_to_location_id: vContact?.referral_to_location_id,
                    txt_referral_location_name: vContact?.txt_referral_location_name,
                    txt_address_line_1: vContact?.txt_address_line_1,
                    txt_address_line_2: vContact?.txt_address_line_2,
                    txt_address_line_3: vContact?.txt_address_line_3,
                    ddl_country: vContact?.ddl_country,
                    ddl_state: vContact?.ddl_state,
                    ddl_district: vContact?.ddl_district,
                    ddl_city: vContact?.ddl_city,
                    txt_contact_no: vContact?.txt_contact_no,
                    txt_zip: vContact?.txt_zip,
                    txt_url: vContact?.txt_url,
                    ddl_product_family: vContact?.ddl_product_family,
                    txt_description: vContact?.txt_description,
                    swt_status: vContact?.swt_status
                };

                setCardList((p) => [...p, newReferralLocation])
                reset({ ...initValues })
                setValue("ddl_country", "")
                props?.setEditIndex(null)
            },
            (param: FieldErrors<IRefferralLocationDefault>) => {
                const fieldError = Object.keys(param)[0] as unknown as IRefferralLocationDefault;
                const eProperty = fieldError as unknown as keyof FieldErrors<IRefferralLocationDefault>;
                toast.error(param[eProperty]?.message);
            }
        )();
        // props?.CB_LOCATION_LIST(cardList)
    }

    // const addUpdateRef = props?.editIndex && props?.editIndex >= 0 ? cardList[Number(props?.editIndex)]?.referral_to_location_reference_id : ""

    React.useEffect(() => {
        if (Number(props?.editIndex) >= 0) {
            const edit = cardList && cardList[Number(props?.editIndex)]
            const resetData = {
                referral_to_location_reference_id: edit?.referral_to_location_reference_id,
                referral_to_location_id: edit?.referral_to_location_id,
                txt_referral_location_name: edit?.txt_referral_location_name,
                txt_address_line_1: edit?.txt_address_line_1,
                txt_address_line_2: edit?.txt_address_line_2,
                txt_address_line_3: edit?.txt_address_line_3,
                ddl_country: edit?.ddl_country,
                ddl_state: edit?.ddl_state,
                ddl_district: edit?.ddl_district,
                ddl_city: edit?.ddl_city,
                txt_contact_no: edit?.txt_contact_no,
                txt_zip: edit?.txt_zip,
                txt_url: edit?.txt_url,
                ddl_product_family: edit?.ddl_product_family,
                txt_description: edit?.txt_description,
                swt_status: edit?.swt_status
            };
            reset(resetData);
        }
        if (props?.editIndex === null || props?.editIndex === undefined) {
            reset({ ...initValues })
            setValue("ddl_country", "")
        }
    }, [props?.editIndex])
    // const handleCardClick = (index: number) => {

    //     const edit = cardList && cardList[index]
    //     const resetData = {
    //         referral_to_location_reference_id: edit?.referral_to_location_reference_id,
    //         referral_to_location_id: edit?.referral_to_location_id,
    //         txt_referral_location_name: edit?.txt_referral_location_name,
    //         txt_address_line_1: edit?.txt_address_line_1,
    //         txt_address_line_2: edit?.txt_address_line_2,
    //         txt_address_line_3: edit?.txt_address_line_3,
    //         ddl_country: edit?.ddl_country,
    //         ddl_state: edit?.ddl_state,
    //         ddl_district: edit?.ddl_district,
    //         ddl_city: edit?.ddl_city,
    //         txt_contact_no: edit?.txt_contact_no,
    //         txt_zip: edit?.txt_zip,
    //         txt_url: edit?.txt_url,
    //         ddl_product_family: edit?.ddl_product_family,
    //         txt_description: edit?.txt_description,
    //         swt_status: edit?.swt_status
    //     };
    //     reset(resetData);

    // }
    const handleOnNewClick = () => {
        setFocus("txt_referral_location_name")
        reset({ ...initValues })
        setValue("ddl_country", "")
    };


    const referral_to_locationList: IRefferralLocationDefault[] = [
        {
            "referral_to_location_id": 1,
            "referral_to_id": 1,
            "txt_referral_location_name": "Bhubaneswar",
            "txt_address_line_1": "",
            "txt_address_line_2": "",
            "txt_address_line_3": "",
            "ddl_country": null,
            "ddl_state": null,
            "ddl_district": null,
            "ddl_city": null,
            "txt_contact_no": {
                "dialingCode": "+91",
                "value": "",
                "type": "PHONE"
            },
            "txt_zip": "",
            "txt_url": "",
            "ddl_product_family": "",
            "txt_description": "",
            "swt_status": true
        },
        {
            "referral_to_location_id": 3,
            "referral_to_id": 2,
            "txt_referral_location_name": "Bhubaneswar",
            "txt_address_line_1": "",
            "txt_address_line_2": "",
            "txt_address_line_3": "",
            "ddl_country": null,
            "ddl_state": null,
            "ddl_district": null,
            "ddl_city": null,
            "txt_contact_no": {
                "dialingCode": "+91",
                "value": "",
                "type": "PHONE"
            },
            "txt_zip": "",
            "txt_url": "",
            "ddl_product_family": "",
            "txt_description": "",
            "swt_status": true
        },
        {
            "referral_to_location_id": 4,
            "referral_to_id": 3,
            "txt_referral_location_name": "BHUBANESWAR",
            "txt_address_line_1": "",
            "txt_address_line_2": "",
            "txt_address_line_3": "",
            "ddl_country": null,
            "ddl_state": null,
            "ddl_district": null,
            "ddl_city": null,
            "txt_contact_no": {
                "dialingCode": "+91",
                "value": "",
                "type": "PHONE"
            },
            "txt_zip": "",
            "txt_url": "",
            "ddl_product_family": "",
            "txt_description": "",
            "swt_status": true
        },
        {
            "referral_to_location_id": 5,
            "referral_to_id": 4,
            "txt_referral_location_name": "BHUBANESWAR",
            "txt_address_line_1": "",
            "txt_address_line_2": "",
            "txt_address_line_3": "",
            "ddl_country": null,
            "ddl_state": null,
            "ddl_district": null,
            "ddl_city": null,
            "txt_contact_no": {
                "dialingCode": "+91",
                "value": "",
                "type": "PHONE"
            },
            "txt_zip": "",
            "txt_url": "",
            "ddl_product_family": "",
            "txt_description": "",
            "swt_status": true
        },
        {
            "referral_to_location_id": 6,
            "referral_to_id": 5,
            "txt_referral_location_name": "BHUBANESWAR",
            "txt_address_line_1": "",
            "txt_address_line_2": "",
            "txt_address_line_3": "",
            "ddl_country": null,
            "ddl_state": null,
            "ddl_district": null,
            "ddl_city": null,
            "txt_contact_no": {
                "dialingCode": "+91",
                "value": "",
                "type": "PHONE"
            },
            "txt_zip": "",
            "txt_url": "",
            "ddl_product_family": "",
            "txt_description": "",
            "swt_status": true
        },
        {
            "referral_to_location_id": 7,
            "referral_to_id": 6,
            "txt_referral_location_name": "BHUBANESWAR",
            "txt_address_line_1": "",
            "txt_address_line_2": "",
            "txt_address_line_3": "",
            "ddl_country": null,
            "ddl_state": null,
            "ddl_district": null,
            "ddl_city": null,
            "txt_contact_no": {
                "dialingCode": "+91",
                "value": "",
                "type": "PHONE"
            },
            "txt_zip": "",
            "txt_url": "",
            "ddl_product_family": "",
            "txt_description": "",
            "swt_status": true
        },
        {
            "referral_to_location_id": 8,
            "referral_to_id": 7,
            "txt_referral_location_name": "GANGANAGAR",
            "txt_address_line_1": "",
            "txt_address_line_2": "",
            "txt_address_line_3": "",
            "ddl_country": null,
            "ddl_state": null,
            "ddl_district": null,
            "ddl_city": null,
            "txt_contact_no": {
                "dialingCode": "+91",
                "value": "",
                "type": "PHONE"
            },
            "txt_zip": "",
            "txt_url": "",
            "ddl_product_family": "",
            "txt_description": "",
            "swt_status": true
        },
        {
            "referral_to_location_id": 9,
            "referral_to_id": 8,
            "txt_referral_location_name": "BHUBANESWAR",
            "txt_address_line_1": "",
            "txt_address_line_2": "",
            "txt_address_line_3": "",
            "ddl_country": null,
            "ddl_state": null,
            "ddl_district": null,
            "ddl_city": null,
            "txt_contact_no": {
                "dialingCode": "+91",
                "value": "",
                "type": "PHONE"
            },
            "txt_zip": "",
            "txt_url": "",
            "ddl_product_family": "",
            "txt_description": "",
            "swt_status": true
        },
        {
            "referral_to_location_id": 10,
            "referral_to_id": 9,
            "txt_referral_location_name": "CUTTACK",
            "txt_address_line_1": "",
            "txt_address_line_2": "",
            "txt_address_line_3": "",
            "ddl_country": null,
            "ddl_state": null,
            "ddl_district": null,
            "ddl_city": null,
            "txt_contact_no": {
                "dialingCode": "+91",
                "value": "",
                "type": "PHONE"
            },
            "txt_zip": "",
            "txt_url": "",
            "ddl_product_family": "",
            "txt_description": "",
            "swt_status": true
        },
        {
            "referral_to_location_id": 11,
            "referral_to_id": 10,
            "txt_referral_location_name": "BHUBANESWAR",
            "txt_address_line_1": "",
            "txt_address_line_2": "",
            "txt_address_line_3": "",
            "ddl_country": null,
            "ddl_state": null,
            "ddl_district": null,
            "ddl_city": null,
            "txt_contact_no": {
                "dialingCode": "+91",
                "value": "",
                "type": "PHONE"
            },
            "txt_zip": "",
            "txt_url": "",
            "ddl_product_family": "",
            "txt_description": "",
            "swt_status": true
        },
        {
            "referral_to_location_id": 12,
            "referral_to_id": 11,
            "txt_referral_location_name": "BHUBANESWAR",
            "txt_address_line_1": "",
            "txt_address_line_2": "",
            "txt_address_line_3": "",
            "ddl_country": null,
            "ddl_state": null,
            "ddl_district": null,
            "ddl_city": null,
            "txt_contact_no": {
                "dialingCode": "+91",
                "value": "",
                "type": "PHONE"
            },
            "txt_zip": "",
            "txt_url": "",
            "ddl_product_family": "",
            "txt_description": "",
            "swt_status": true
        },
        {
            "referral_to_location_id": 13,
            "referral_to_id": 12,
            "txt_referral_location_name": "BHUBANESWAR",
            "txt_address_line_1": "",
            "txt_address_line_2": "",
            "txt_address_line_3": "",
            "ddl_country": null,
            "ddl_state": null,
            "ddl_district": null,
            "ddl_city": null,
            "txt_contact_no": {
                "dialingCode": "+91",
                "value": "",
                "type": "PHONE"
            },
            "txt_zip": "",
            "txt_url": "",
            "ddl_product_family": "",
            "txt_description": "",
            "swt_status": true
        }
    ]
    console.log("referral_to_location_id", props?.referral_to_location_id);
    const referralTolocationListFilter = referral_to_locationList?.filter((item) => item?.referral_to_id === props?.referral_to_id);

    // if (cardList?.length > 0) {
    //     referralTolocationListFilter = [
    //         ...cardList,
    //         ...referral_to_locationList?.filter((item) => item?.referral_to_id === props?.referral_to_id),

    //     ];
    // } else {
    //     referralTolocationListFilter = referral_to_locationList?.filter((item) => item?.referral_to_id === props?.referral_to_id);
    // }
    React.useEffect(() => {
        setCardList([
            ...referralTolocationListFilter?.map(item => ({
                referral_to_location_reference_id: uuidv4(),
                referral_to_location_id: item?.referral_to_location_id,
                txt_referral_location_name: item?.txt_referral_location_name,
                txt_address_line_1: item?.txt_address_line_1,
                txt_address_line_2: item?.txt_address_line_2,
                txt_address_line_3: item?.txt_address_line_3,
                ddl_country: item?.ddl_country,
                ddl_state: item?.ddl_state,
                ddl_district: item?.ddl_district,
                ddl_city: item?.ddl_city,
                txt_contact_no: item?.txt_contact_no,
                txt_zip: item?.txt_zip,
                txt_url: item?.txt_url,
                ddl_product_family: item?.ddl_product_family,
                txt_description: item?.txt_description,
                swt_status: item?.swt_status,
            }))
        ]);

        props?.setEditIndex(null)
    }, [props?.referral_to_id]);
    console.log("cardList", cardList);

    React.useEffect(() => {
        const vIndex = cardList?.findIndex((x) => x?.referral_to_location_id === props?.referral_to_location_id)
        const vData = cardList[vIndex]

        reset({
            referral_to_location_reference_id: vData?.referral_to_location_reference_id,
            referral_to_location_id: vData?.referral_to_location_id,
            txt_referral_location_name: vData?.txt_referral_location_name,
            txt_address_line_1: vData?.txt_address_line_1,
            txt_address_line_2: vData?.txt_address_line_2,
            txt_address_line_3: vData?.txt_address_line_3,
            ddl_country: vData?.ddl_country,
            ddl_state: vData?.ddl_state,
            ddl_district: vData?.ddl_district,
            ddl_city: vData?.ddl_city,
            txt_contact_no: vData?.txt_contact_no,
            txt_zip: vData?.txt_zip,
            txt_url: vData?.txt_url,
            ddl_product_family: vData?.ddl_product_family,
            txt_description: vData?.txt_description,
            swt_status: vData?.swt_status,
        })
    }, [props?.referral_to_location_id])
    const handleOnEdit = () => {
        const vData = getValues();
        const updateData = {
            referral_to_location_reference_id: vData?.referral_to_location_reference_id,
            referral_to_location_id: vData?.referral_to_location_id,
            txt_referral_location_name: vData?.txt_referral_location_name,
            txt_address_line_1: vData?.txt_address_line_1,
            txt_address_line_2: vData?.txt_address_line_2,
            txt_address_line_3: vData?.txt_address_line_3,
            ddl_country: vData?.ddl_country,
            ddl_state: vData?.ddl_state,
            ddl_district: vData?.ddl_district,
            ddl_city: vData?.ddl_city,
            txt_contact_no: vData?.txt_contact_no,
            txt_zip: vData?.txt_zip,
            txt_url: vData?.txt_url,
            ddl_product_family: vData?.ddl_product_family,
            txt_description: vData?.txt_description,
            swt_status: vData?.swt_status
        };
        const vFindIndex = cardList?.findIndex((x) => x?.referral_to_location_reference_id === vData?.referral_to_location_reference_id)
        if (vFindIndex !== -1) {
            const updatedCardList = [...cardList];
            updatedCardList[vFindIndex] = updateData;
            setCardList(updatedCardList);
        }
        reset({ ...initValues })
        setValue("ddl_country", "")
        // setValue("referral_to_location_reference_id", "")
        props?.setEditIndex(null)


    };

    React.useEffect(() => {
        if (cardList) {
            props?.CB_LOCATION_LIST(cardList)
        }
    }, [cardList])

    // React.useEffect(() => {
    //     if (cardList) {
    //         setCardList([])
    //     }
    // }, [props?.referral_to_id])
    const fieldValidations = React.useCallback((Flag: referralTolocationFieldType) => {
        const defaultReturn = undefined;
        switch (Flag) {
            case "LOCATIONNAME": {
                return columns?.txt_referral_location_name?.column_visibility ? {
                    ...allVs[columns?.txt_referral_location_name?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_referral_location_name?.column_display_name_1,
                            columns?.txt_referral_location_name?.column_not_null)

                } : defaultReturn;
            }
            case 'ADDRESSLINE1': {
                return columns?.txt_address_line_1?.column_visibility ? {
                    ...allVs[columns?.txt_address_line_1?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_address_line_1?.column_display_name_1,
                            columns?.txt_address_line_1?.column_not_null)
                } : defaultReturn;
            }
            case 'ADDRESSLINE2': {
                return columns?.txt_address_line_2?.column_visibility ? {
                    ...allVs[columns?.txt_address_line_2?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_address_line_2?.column_display_name_1,
                            columns?.txt_address_line_2?.column_not_null)
                } : defaultReturn;
            }
            case 'ADDRESSLINE3': {
                return columns?.txt_address_line_3?.column_visibility ? {
                    ...allVs[columns?.txt_address_line_3?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_address_line_3?.column_display_name_1,
                            columns?.txt_address_line_3?.column_not_null)

                } : defaultReturn;
            }
            case 'COUNTRY': {
                return columns?.ddl_country?.column_visibility ? {
                    ...allVs[columns?.ddl_country?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.ddl_country?.column_display_name_1,
                            columns?.ddl_country?.column_not_null)


                }
                    : defaultReturn
            }
            case 'STATE': {
                return columns?.ddl_state?.column_visibility ? {
                    ...allVs[columns?.ddl_state?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.ddl_state?.column_display_name_1,
                            columns?.ddl_state?.column_not_null)


                }
                    : defaultReturn
            }
            case 'DISTRICT': {
                return columns?.ddl_district?.column_visibility ? {
                    ...allVs[columns?.ddl_district?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.ddl_district?.column_display_name_1,
                            columns?.ddl_district?.column_not_null)


                }
                    : defaultReturn
            }
            case 'CITY': {
                return columns?.ddl_city?.column_visibility ? {
                    ...allVs[columns?.ddl_city?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.ddl_city?.column_display_name_1,
                            columns?.ddl_city?.column_not_null)


                }
                    : defaultReturn
            }
            case 'CONTACTNO': {
                return columns?.txt_contact_no?.column_visibility ? {
                    ...allVs[columns?.txt_contact_no?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_contact_no?.column_display_name_1,
                            columns?.txt_contact_no?.column_not_null)


                }
                    : defaultReturn
            }
            case 'ZIP': {
                return columns?.txt_zip?.column_visibility ? {
                    ...allVs[columns?.txt_zip?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_zip?.column_display_name_1,
                            columns?.txt_zip?.column_not_null)


                }
                    : defaultReturn
            }
            case 'URL': {
                return columns?.txt_url?.column_visibility ? {
                    ...allVs[columns?.txt_url?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_url?.column_display_name_1,
                            columns?.txt_url?.column_not_null)


                }
                    : defaultReturn
            }
            case 'PRODUCTFAMILY': {
                return columns?.ddl_product_family?.column_visibility ? {
                    ...allVs[columns?.ddl_product_family?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.ddl_product_family?.column_display_name_1,
                            columns?.ddl_product_family?.column_not_null)


                }
                    : defaultReturn
            }
            case 'DESCRIPTION': {
                return columns?.txt_description?.column_visibility ? {
                    ...allVs[columns?.txt_description?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_description?.column_display_name_1,
                            columns?.txt_description?.column_not_null)


                }
                    : defaultReturn
            }
            case 'STATUS': {
                return columns?.swt_location_status?.column_visibility ? {
                    ...allVs[columns?.swt_location_status?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.swt_location_status?.column_display_name_1,
                            columns?.swt_location_status?.column_not_null)


                }
                    : defaultReturn
            }
        }
    }, [columns])
    return (

        <FormProvider {...formMethods}>
            <LayoutSet1
                widgetIcon={
                    <SVG_Referrals fontColor="#077263" />
                }
                title={tab_referral_to_location?.tab_display_name_1}

                toolbar={
                    <Box about="accordionToolbarContainer">
                        {(cReferenceId) ? (
                            <Button
                                startDecorator={<SaveRoundedIcon />}
                                size="sm"
                                onClick={() => handleOnEdit()}
                            >
                                Update Locations
                            </Button>
                        ) : (
                            <Button
                                startDecorator={<AddIcon />}
                                size="sm"
                                onClick={() => handelonaddclick()}
                            >
                                Add Locations
                            </Button>
                        )}
                    </Box>

                }
            >
                <Grid container sx={containerSpacing2CSS}>
                    {columns?.txt_referral_location_name?.column_visibility && (
                        <Grid xs={12} sm={3} order={columns?.txt_referral_location_name?.column_sequence_no}>
                            <InputRF name='txt_referral_location_name'
                                rules={fieldValidations('LOCATIONNAME')}
                                isRequired={columns?.txt_referral_location_name?.column_not_null}
                                label={columns?.txt_referral_location_name?.column_display_name_1}
                                title={`${columns?.txt_referral_location_name?.column_tool_tip}`}></InputRF>
                        </Grid>
                    )}
                    {columns?.txt_address_line_1?.column_visibility && (
                        <Grid xs={12} sm={3} order={columns?.txt_address_line_1?.column_sequence_no}>
                            <InputRF name='txt_address_line_1'
                                label={columns?.txt_address_line_1?.column_display_name_1}
                                title={`${columns?.txt_address_line_1?.column_tool_tip}`}></InputRF>
                        </Grid>
                    )}
                    {columns?.txt_address_line_2?.column_visibility && (
                        <Grid xs={12} sm={3} order={columns?.txt_address_line_2?.column_sequence_no}>
                            <InputRF name='txt_address_line_2'
                                label={columns?.txt_address_line_2?.column_display_name_1}
                                title={`${columns?.txt_address_line_2?.column_tool_tip}`}></InputRF>
                        </Grid>
                    )}
                    {columns?.txt_address_line_3?.column_visibility && (
                        <Grid xs={12} sm={3} order={columns?.txt_address_line_3?.column_sequence_no}>
                            <InputRF name='txt_address_line_3'
                                label={columns?.txt_address_line_3?.column_display_name_1}
                                title={`${columns?.txt_address_line_3?.column_tool_tip}`}></InputRF>
                        </Grid>
                    )}
                    {columns?.ddl_country?.column_visibility && (
                        <Grid xs={12} sm={3} order={columns?.ddl_country?.column_sequence_no}>
                            <SelectRF
                                name="ddl_country"
                                rules={fieldValidations('COUNTRY')}
                                isRequired={columns?.ddl_country?.column_not_null}
                                label={columns?.ddl_country?.column_display_name_1}
                                title={`${columns?.ddl_country?.column_tool_tip}`}>
                                {
                                    referralCountry?.data?.map((data: { country_id: number, country_name: string }) =>
                                        <Option key={data.country_id} value={data.country_id}>{data.country_name}</Option>
                                    )
                                }
                            </SelectRF>
                        </Grid>
                    )}
                    {columns?.ddl_state?.column_visibility && (
                        <Grid xs={12} sm={3} order={columns?.ddl_state?.column_sequence_no}>
                            <SelectRF
                                name="ddl_state"
                                label={columns?.ddl_state?.column_display_name_1}
                                title={`${columns?.ddl_state?.column_tool_tip}`}>
                                {
                                    referralState?.data?.map((data: { state_id: number, state_name: string }) =>
                                        <Option key={data.state_id} value={data.state_id}>{data.state_name}</Option>
                                    )
                                }
                            </SelectRF>
                        </Grid>
                    )}
                    {columns?.ddl_district?.column_visibility && (
                        <Grid xs={12} sm={3} order={columns?.ddl_district?.column_sequence_no}>
                            <SelectRF
                                name="ddl_district"
                                label={columns?.ddl_district?.column_display_name_1}
                                title={`${columns?.ddl_district?.column_tool_tip}`}>
                                {
                                    referralDistrict?.data?.map((data: { district_id: number, district_name: string }) =>
                                        <Option key={data.district_id} value={data.district_id}>{data.district_name}</Option>
                                    )
                                }
                            </SelectRF>
                        </Grid>
                    )}
                    {columns?.ddl_city?.column_visibility && (
                        <Grid xs={12} sm={3} order={columns?.ddl_city?.column_sequence_no}>
                            <SelectRF
                                name="ddl_city"
                                label={columns?.ddl_city?.column_display_name_1}
                                title={`${columns?.ddl_city?.column_tool_tip}`}>
                                {
                                    referralCities?.data?.map((data: { city_id: number, city_name: string }) =>
                                        <Option key={data.city_id} value={data.city_id}>{data.city_name}</Option>
                                    )
                                }
                            </SelectRF>
                        </Grid>
                    )}
                    {columns?.txt_contact_no?.column_visibility && (
                        <Grid md={4} xs={12} sm={4} order={columns?.txt_contact_no?.column_sequence_no}>
                            <PhoneInputRF name='txt_contact_no'
                                rules={fieldValidations('CONTACTNO')}
                                isRequired={columns?.txt_contact_no?.column_not_null}
                                label={columns?.txt_contact_no?.column_display_name_1}
                                title={`${columns?.txt_contact_no?.column_tool_tip}`}></PhoneInputRF>
                        </Grid>
                    )}
                    {columns?.txt_zip?.column_visibility && (
                        <Grid xs={12} sm={1.5} order={columns?.txt_zip?.column_sequence_no}>
                            <InputRF name='txt_zip'
                                label={columns?.txt_zip?.column_display_name_1}
                                title={`${columns?.txt_zip?.column_tool_tip}`}></InputRF>
                        </Grid>
                    )}
                    {columns?.txt_url?.column_visibility && (
                        <Grid xs={12} sm={1.5} order={columns?.txt_url?.column_sequence_no}>
                            <InputRF name='txt_url'
                                label={columns?.txt_url?.column_display_name_1}
                                title={`${columns?.txt_url?.column_tool_tip}`}></InputRF>
                        </Grid>
                    )}
                    {columns?.ddl_product_family?.column_visibility && (
                        <Grid xs={12} sm={2} order={columns?.ddl_product_family?.column_sequence_no}>
                            <SelectRF name='ddl_product_family'
                                label={columns?.ddl_product_family?.column_display_name_1}
                                title={`${columns?.ddl_product_family?.column_tool_tip}`}></SelectRF>
                        </Grid>
                    )}
                    <Grid xs={12} sm={3} order={columns?.ddl_price_list?.column_sequence_no}>
                        <SelectRF name='ddl_price_list'
                            label={columns?.ddl_price_list?.column_display_name_1}
                            title={`${columns?.ddl_price_list?.column_tool_tip}`}></SelectRF>
                    </Grid>
                    {columns?.txt_description?.column_visibility && (
                        <Grid xs={12} sm={9} order={columns?.txt_description?.column_sequence_no}>
                            <InputRF name='txt_description'
                                label={columns?.txt_description?.column_display_name_1}
                                title={`${columns?.txt_description?.column_tool_tip}`}></InputRF>
                        </Grid>
                    )}
                    {columns?.swt_location_status?.column_visibility && (
                        <Grid sm={2} xs={12} md={2} order={columns?.swt_location_status?.column_sequence_no}>
                            <Stack direction={"column"} sx={{ display: "flex" }} >
                                <FormLabelAT>{columns?.swt_location_status?.column_display_name_1}</FormLabelAT>
                                <SwitchRF
                                    sx={{ display: "flex", alignSelf: "start" }}
                                    size="sm"
                                    name="swt_status" startDecorator="Inactive"
                                    endDecorator="Active"
                                />
                            </Stack>
                        </Grid>
                    )}

                </Grid>

            </LayoutSet1>
        </FormProvider >

    )
})
export default React.memo(Sym_referral_to_location_seg);
Sym_referral_to_location_seg.displayName = "Sym_referral_to_location_seg"