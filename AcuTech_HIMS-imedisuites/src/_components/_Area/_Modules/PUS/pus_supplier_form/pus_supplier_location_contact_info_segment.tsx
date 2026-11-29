
'use client'
import * as React from 'react'
import { Grid, Card, CardContent, Typography, Button, Stack, Link } from '@mui/joy'
import { FieldErrors, FormProvider, useForm } from 'react-hook-form'
import InputRF from '@acutech_lib/InputRF'
import { toast } from 'react-toastify'
import { ISupplierFormColumnDetails, ISupplierFormTabDetails } from './ISupplier_from_section'
import PhoneInputRF, { IPhoneInput } from '@acutech_lib/PhoneInputRF'
import { CardActions, Tooltip } from '@mui/material'
import { useSupplierSection } from './pus_supplier_form_section_store'
import { iconSize_16px } from "@acutech_appearance/iconSize"
import { v4 as uuidv4 } from "uuid"
import AddIcon from '@mui/icons-material/Add'
import AddCircleOutlineRoundedIcon from '@mui/icons-material/AddCircleOutlineRounded'
import SaveRoundedIcon from '@mui/icons-material/SaveRounded'
import Loader2 from '../../../../_Layouts/Loader2'
import * as allVs from '@acutech_utils/validationSchema'
import { containerSpacing2CSS } from '@acutech_appearance/customStyle'
import { IlocationListTab } from './pus_supplier_location_tabs_segment'
type AdditionalFieldType = 'CONTACTNAME' | 'DESIGNATION' | 'JOBTITLE' | 'ROLE_DESCRIPTION' | 'PHONENO1' |
    'ISPRIMARY' | 'STATUS' | 'ADDRESSLINE1' | 'ADDRESSLINE2' | 'ADDRESSLINE3' | 'ADDRESSLINE4'
    | 'PHONENO2' | 'FAXNO1' | 'FAXNO2' | 'CELLNO' | 'EMAIL'
    | 'CONTACTNO' | 'BUSINESSPURPOSE'
interface IProps {
    cIndex: number
    handleOnChildTabChange: (event: React.SyntheticEvent | null, newValue: number | string | null) => Promise<{
        isValidated: boolean;
    }>
    isLoading: boolean
    locationData?: IlocationListTab
    pIndex: number
    tab_supplier_location_info?: ISupplierFormTabDetails | undefined;
    tab_index?: number
    columns: ISupplierFormColumnDetails | undefined
}
export interface ISupplierLocationContactDefault {
    reference_id: string | undefined,
    supplier_location_id: number,
    supplier_location_contact_id: number | null | undefined,
    txt_contact_name?: string | undefined;
    txt_designation?: string | undefined;
    txt_job_title?: string | undefined;
    txt_role_description?: string | undefined;
    txt_phone_number1: IPhoneInput;
    txt_phone_number2: IPhoneInput;
    txt_fax_number1?: string | undefined;
    txt_fax_number2?: string | undefined;
    txt_cell_number?: IPhoneInput;
    txt_email?: string | undefined;
}
const initValues: ISupplierLocationContactDefault = {
    reference_id: '',
    // designation: '',
    supplier_location_id: 0,
    supplier_location_contact_id: 0,
    txt_contact_name: '',
    txt_designation: '',
    txt_job_title: '',
    txt_role_description: '',
    txt_phone_number1: {
        "dialingCode": "+91",
        "value": "",
        "type": "PHONE"
    },
    txt_phone_number2: {
        "dialingCode": "+91",
        "value": "",
        "type": "PHONE"
    },
    txt_fax_number1: '',
    txt_fax_number2: '',
    txt_cell_number: {
        "dialingCode": "+91",
        "value": "",
        "type": "PHONE"
    },
    txt_email: '',
}
interface Isupplier {
    btnUpdate: boolean;
    index: number
}

const Pus_supplier_location_contact_info_segment = ({
    ref,
    ...props
}: IProps & {
    ref: React.RefObject<unknown>;
}) => {
    const pIndex = props?.pIndex;
    const [addContactlist, setAddContactList] = React.useState<ISupplierLocationContactDefault[]>([]);

    const supplierSectionStore = useSupplierSection();
    const storeContactTabList = React.useMemo(() => supplierSectionStore.getContactByIndex(pIndex),
        [supplierSectionStore.getContactByIndex(pIndex), props.locationData?.reference_id, props.cIndex]);
    console.log('storeContactTabList/', storeContactTabList);


    const columns = props?.columns;
    const formMethods = useForm({
        defaultValues: initValues
    });
    const {
        getValues,
        reset,
        setFocus,
        handleSubmit,
        getFieldState,
        watch,
        register,
        setValue,
        formState: { isValid: fromIsValid },
    } = formMethods;

    const cReferenceId = watch("reference_id");
    const cName = watch('txt_contact_name');
    const handelonaddclick = async () => {

        await handleSubmit(
            (param1: ISupplierLocationContactDefault) => {
                let vContact = param1;
                const newContact = {
                    reference_id: uuidv4(),
                    supplier_location_id: vContact.supplier_location_id,
                    supplier_location_contact_id: vContact.supplier_location_contact_id,
                    txt_contact_name: vContact.txt_contact_name,
                    txt_designation: vContact.txt_designation,
                    txt_job_title: vContact.txt_job_title,
                    txt_role_description: vContact.txt_role_description,
                    txt_phone_number1: vContact.txt_phone_number1,
                    txt_phone_number2: vContact.txt_phone_number2,
                    txt_fax_number1: vContact.txt_fax_number1,
                    txt_fax_number2: vContact.txt_fax_number2,
                    txt_cell_number: vContact.txt_cell_number,
                    txt_email: vContact.txt_email,
                };

                supplierSectionStore.add_contact_list(pIndex, newContact);
                reset()

            },
            (param: FieldErrors<ISupplierLocationContactDefault>) => {
                const fieldError = Object.keys(param)[0] as unknown as ISupplierLocationContactDefault;
                const eProperty = fieldError as unknown as keyof FieldErrors<ISupplierLocationContactDefault>;
                toast.error(param[eProperty]?.message);
            }
        )();

    }

    const handleOnNewContactClick = () => {
        setFocus("txt_contact_name")
        reset({ ...initValues })
    };

    const handleCardClick = (index: number) => {

        const edit = storeContactTabList && storeContactTabList[index]
        const resetData = {
            reference_id: edit?.reference_id,//Contact Reference id
            supplier_location_id: edit?.supplier_location_id,
            supplier_location_contact_id: edit?.supplier_location_contact_id,
            txt_contact_name: edit?.txt_contact_name,
            txt_designation: edit?.txt_designation,
            txt_job_title: edit?.txt_job_title,
            txt_role_description: edit?.txt_role_description,
            txt_phone_number1: edit?.txt_phone_number1,
            txt_phone_number2: edit?.txt_phone_number2,
            txt_cell_number: edit?.txt_cell_number,
            txt_fax_number1: edit?.txt_fax_number1,
            txt_fax_number2: edit?.txt_fax_number2,
            txt_email: edit?.txt_email,
        };
        reset(resetData);

    }

    const handleOnEdit = () => {
        const vContact = getValues();
        supplierSectionStore.update_contact_list(pIndex, vContact?.reference_id, vContact);
        reset({ ...initValues });
    };


    const fieldValidations = React.useCallback((Flag: AdditionalFieldType) => {
        const defaultReturn = undefined;
        switch (Flag) {
            case "CONTACTNAME": {
                return columns?.txt_contact_name?.column_visibility ? {
                    ...allVs[columns?.txt_contact_name?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_contact_name?.column_display_name_1,
                            columns?.txt_contact_name?.column_not_null)
                } : defaultReturn;
            }
            case 'DESIGNATION': {
                return columns?.txt_designation?.column_visibility ? {
                    ...allVs[columns?.txt_designation?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_designation?.column_display_name_1,
                            columns?.txt_designation?.column_not_null)
                } : defaultReturn;
            }
            case 'JOBTITLE': {
                return columns?.txt_job_title?.column_visibility ? {
                    ...allVs[columns?.txt_job_title?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_job_title?.column_display_name_1,
                            columns?.txt_job_title?.column_not_null)
                } : defaultReturn;
            }
            case 'ROLE_DESCRIPTION': {
                return columns?.txt_role_description?.column_visibility ? {
                    ...allVs[columns?.txt_role_description?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_role_description?.column_display_name_1,
                            columns?.txt_role_description?.column_not_null)
                } : defaultReturn;
            }
            case 'PHONENO1': {
                return columns?.txt_phone_number1?.column_visibility ? {
                    ...allVs[columns?.txt_phone_number1?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_phone_number1?.column_display_name_1,
                            columns?.txt_phone_number1?.column_not_null)
                } : defaultReturn
            }
            case 'PHONENO2': {
                return columns?.txt_phone_number2?.column_visibility ? {
                    ...allVs[columns?.txt_phone_number2?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_phone_number2?.column_display_name_1,
                            columns?.txt_phone_number2?.column_not_null)
                } : defaultReturn
            }
            case 'FAXNO1': {
                return columns?.txt_fax_number1?.column_visibility ? {
                    ...allVs[columns?.txt_fax_number1?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_fax_number1?.column_display_name_1,
                            columns?.txt_fax_number1?.column_not_null)
                } : defaultReturn
            }
            case 'FAXNO2': {
                return columns?.txt_fax_number2?.column_visibility ? {
                    ...allVs[columns?.txt_fax_number2?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_fax_number2?.column_display_name_1,
                            columns?.txt_fax_number2?.column_not_null)
                } : defaultReturn
            }
            case 'CELLNO': {
                return columns?.txt_cell_number?.column_visibility ? {
                    ...allVs[columns?.txt_cell_number?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_cell_number?.column_display_name_1,
                            columns?.txt_cell_number?.column_not_null)
                } : defaultReturn
            }
            case 'EMAIL': {
                return columns?.txt_email?.column_visibility ? {
                    ...allVs[columns?.txt_email?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_email?.column_display_name_1,
                            columns?.txt_email?.column_not_null)
                } : defaultReturn
            }
        }
    }, [columns])
    return (
        <FormProvider {...formMethods}>
            <Loader2 sx={{ display: Boolean(props.isLoading) ? 'flex' : 'none' }} msg={`Loading ${props.locationData?.txt_location_name}'s data ..`}></Loader2>


            <Grid about="Contact Entry" container sx={{ ...containerSpacing2CSS, visibility: Boolean(props.isLoading) ? 'hidden' : 'visible' }}>
                {columns?.txt_contact_name?.column_visibility && (
                    <Grid md={4} xs={12} sm={4}
                        sx={{ order: columns?.txt_contact_name?.column_sequence_no }}
                    >
                        <InputRF label={columns?.txt_contact_name?.column_display_name_1} name='txt_contact_name'
                            autoComplete="off"
                            isRequired={columns?.txt_contact_name?.column_not_null}
                            rules={fieldValidations('CONTACTNAME')}></InputRF>
                    </Grid>
                )}
                {columns?.txt_designation?.column_visibility && (
                    <Grid md={4} xs={12} sm={4}
                        sx={{ order: columns?.txt_designation?.column_sequence_no }}
                    >
                        <InputRF label={columns?.txt_designation?.column_display_name_1} name='txt_designation'
                            autoComplete="off"></InputRF>
                    </Grid>
                )}

                {columns?.txt_job_title?.column_visibility && (
                    <Grid md={4} xs={12} sm={4}
                        sx={{ order: columns?.txt_job_title?.column_sequence_no }}
                    >
                        <InputRF label={columns?.txt_job_title?.column_display_name_1} name='txt_job_title'
                            autoComplete="off"></InputRF>
                    </Grid>
                )}
                {columns?.txt_role_description?.column_visibility && (
                    <Grid md={12} xs={12} sm={12}
                        sx={{ order: columns?.txt_role_description?.column_sequence_no }}>
                        <InputRF label={columns?.txt_role_description?.column_display_name_1} name='txt_role_description'
                            autoComplete="off"></InputRF>
                    </Grid>
                )}
                {columns?.txt_phone_number1?.column_visibility && (
                    <Grid md={4.7} xs={12} sm={4.7}
                        sx={{ order: columns?.txt_phone_number1?.column_sequence_no }}>
                        <PhoneInputRF label={columns?.txt_phone_number1?.column_display_name_1} name='txt_phone_number1'
                            rules={fieldValidations('PHONENO1')} ></PhoneInputRF>
                    </Grid>
                )}
                {columns?.txt_phone_number2?.column_visibility && (
                    <Grid md={4.7} xs={12} sm={4.7}
                        sx={{ order: columns?.txt_phone_number2?.column_sequence_no }}>
                        <PhoneInputRF label={columns?.txt_phone_number2?.column_display_name_1} name='txt_phone_number2'
                            rules={fieldValidations('PHONENO2')}></PhoneInputRF>
                    </Grid>
                )}
                {columns?.txt_fax_number1?.column_visibility && (
                    <Grid md={2.6} xs={12} sm={2.6}
                        sx={{ order: columns?.txt_fax_number1?.column_sequence_no }}>
                        <InputRF label={columns?.txt_fax_number1?.column_display_name_1} name='txt_fax_number1'
                            autoComplete="off"></InputRF>
                    </Grid>
                )}
                {columns?.txt_fax_number2?.column_visibility && (
                    <Grid md={3} xs={12} sm={3}
                        sx={{ order: columns?.txt_fax_number2?.column_sequence_no }}>
                        <InputRF label={columns?.txt_fax_number2?.column_display_name_1} name='txt_fax_number2'
                            autoComplete="off"></InputRF>
                    </Grid>
                )}
                {columns?.txt_cell_number?.column_visibility && (
                    <Grid md={5} xs={12} sm={5}
                        sx={{ order: columns?.txt_cell_number?.column_sequence_no }}>
                        <PhoneInputRF label={columns?.txt_cell_number?.column_display_name_1} name='txt_cell_number'
                            rules={fieldValidations('CELLNO')}></PhoneInputRF>
                    </Grid>
                )}
                {columns?.txt_email?.column_visibility && (
                    <Grid md={4} xs={12} sm={4}
                        sx={{ order: columns?.txt_email?.column_sequence_no }}>
                        <InputRF label={columns?.txt_email?.column_display_name_1} name='txt_email'
                        ></InputRF>
                    </Grid>
                )}

                <Grid sm={12} sx={{ display: "flex", justifyContent: "flex-end", order: columns?.btn_contact_add?.column_sequence_no }}>
                    {cReferenceId ?
                        <Button variant="soft"
                            onClick={handleOnEdit}
                            size="sm" startDecorator={<SaveRoundedIcon sx={{ ...iconSize_16px }}></SaveRoundedIcon>}>
                            Update {cName}
                        </Button>
                        :

                        <Button
                            onClick={handelonaddclick}
                            variant="soft" size="sm" startDecorator={<AddIcon sx={{ ...iconSize_16px }}
                            ></AddIcon>}>
                            Add {cName}
                        </Button>
                    }

                </Grid>
            </Grid>

            <Stack about="Contact Card" sx={{ gap: 1, py: 1, flexWrap: "wrap", flexDirection: "row" }}>
                {storeContactTabList && storeContactTabList.map((item: ISupplierLocationContactDefault, index: number) => (
                    <Card variant="soft"
                        color="neutral" key={item?.supplier_location_contact_id} sx={{ flex: "1 0 300px", alignItems: "stretch", maxWidth: "300px", minWidth: "300px" }}>
                        <CardContent>
                            <Stack direction="column">
                                <Stack direction='row' alignItems='center' spacing={1}>
                                    {item?.txt_contact_name && (
                                        <Typography component="div" sx={{ minWidth: '100px', }} fontSize={'small'}>
                                            {`${columns?.txt_contact_name?.column_display_name_1}`} :
                                        </Typography>

                                    )}
                                    <Typography fontSize={'small'}>{item?.txt_contact_name}</Typography>
                                </Stack>
                                <Stack direction='row' alignItems='center' spacing={1}>
                                    {item?.txt_designation && (
                                        <Typography component="div" sx={{ minWidth: '100px', }} fontSize={'small'}>
                                            {`${columns?.txt_designation?.column_display_name_1}`} :
                                        </Typography>
                                    )}

                                    <Typography fontSize={'small'}>{item?.txt_designation}</Typography>
                                </Stack>
                                <Stack direction='row' alignItems='center' spacing={1}>
                                    {item?.txt_job_title && (
                                        <Typography component="div" sx={{ minWidth: '100px', }} fontSize={'small'}>
                                            {`${columns?.txt_job_title?.column_display_name_1}`} :
                                        </Typography>
                                    )}

                                    <Typography fontSize={'small'}>{item?.txt_job_title}</Typography>
                                </Stack>

                                <Stack direction='row' alignItems='center' spacing={1}>
                                    {item?.txt_phone_number1.value && (
                                        <Typography component="div" sx={{ minWidth: '100px', }} fontSize={'small'}>
                                            {`${columns?.txt_phone_number1?.column_display_name_1}`} :
                                        </Typography>
                                    )}

                                    <Typography fontSize={'small'}>{item?.txt_phone_number1.value}</Typography>
                                </Stack>
                                <Stack direction='row' alignItems='center' spacing={1}>
                                    {item?.txt_phone_number2.value && (
                                        <Typography component="div" sx={{ minWidth: '100px', }} fontSize={'small'}>
                                            {`${columns?.txt_phone_number2?.column_display_name_1}`} :
                                        </Typography>
                                    )}

                                    <Typography fontSize={'small'}>{item?.txt_phone_number2.value}</Typography>
                                </Stack>
                                <Stack direction='row' alignItems='center' spacing={1}>
                                    {item?.txt_email && (
                                        <Typography component="div" sx={{ minWidth: '100px', }} fontSize={'small'}>
                                            {`${columns?.txt_email?.column_display_name_1}`} :
                                        </Typography>
                                    )}

                                    <Typography fontSize={'small'}>{item?.txt_email}</Typography>
                                </Stack>
                            </Stack>

                        </CardContent>
                        <CardActions >
                            <Button variant="soft" color="primary" onClick={() => handleCardClick(index)} fullWidth>
                                View
                            </Button>
                        </CardActions>
                    </Card>
                ))}

                {storeContactTabList && storeContactTabList.length > 0 && (<Tooltip title='Add New Contact'>
                    <Card
                        variant="soft"
                        color="primary"
                        sx={{
                            flex: "1 0 300px", alignItems: "stretch", maxHeight: "300px", minHeight: "200px", maxWidth: "300px", minWidth: "300px", p: 0,
                            '&:hover': {
                                boxShadow: "md", borderColor: "primary.outlinedHoverBorder"
                            }

                        }}>

                        <CardContent sx={{ alignItems: 'center', justifyContent: 'center' }}>
                            <Typography>
                                <Link underline='none' onClick={handleOnNewContactClick} overlay sx={{ display: "flex", flexDirection: "column" }}>
                                    <AddCircleOutlineRoundedIcon fontSize="large" />
                                    <Typography>Add New Contact</Typography>
                                </Link>

                            </Typography>

                        </CardContent>
                    </Card>
                </Tooltip>)}

            </Stack >

        </FormProvider >
    )
}

export default React.memo(Pus_supplier_location_contact_info_segment);

Pus_supplier_location_contact_info_segment.displayName = 'Pus_supplier_location_contact_info_segment';