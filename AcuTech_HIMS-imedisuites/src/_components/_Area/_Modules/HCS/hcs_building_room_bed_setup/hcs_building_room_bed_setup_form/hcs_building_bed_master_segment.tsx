import * as React from "react";
import { FieldErrors, FormProvider, useForm } from 'react-hook-form';
import { AutocompleteOption, Button, Grid, Stack, Typography, Option, Tooltip, Box } from '@mui/joy';
import InputRF from '@acutech_lib/InputRF';
import { FormLabelAT } from '@acutech_lib/FormLabelAT';
import SelectRF from '@acutech_lib/SelectRF';
import AutoCompleteRF from '@acutech_lib/AutoCompleteRF';
import TextAreaRF from '@acutech_lib/TextAreaRF';
import SwitchRF from '@acutech_lib/SwitchRF';
import { IconButton } from "@mui/material";
import LayoutSet1 from '../../../../../_Layouts/LayoutSet1';
import LayoutSet2 from '../../../../../_Layouts/LayoutSet2';
import { useBuildingSection } from './hcs_building_room_bed_setup_section_store';
import { IBuildingFormTabDetails } from './Ihcs_building_room_bed_setup_section';
import { toast } from "react-toastify";
import { v4 as uuidv4 } from "uuid";
import { experimentalStyled as styled } from "@mui/material/styles";
import SingleBedIcon from '@mui/icons-material/SingleBed';
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import InfoIcon from '@mui/icons-material/Info';
import * as allVs from '@acutech_utils/validationSchema';
import CKEditorClientRF from "@acutech_lib/CKEditorClientRF";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useDropzone } from "react-dropzone";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import { ImmutableArray, ImmutableObject } from "@hookstate/core";
import { IBuildingRoomDefault } from "./hcs_building_room_master_segment";
import Link from "next/link";
import { GetDefaultChargesEP } from "@acutech_WEP_MASTER/IMS/ims_itemsWEB/ims_itemsWEB";
import { GetStatusValueEP } from "@acutech_WEP_GLOBAL/SYM/SYM_StatusWEB/SYM_StatusWEB";
import { GetBedDetailsEP } from "@acutech_WEP_MASTER/HCS/hcs_bedsWEB/hcs_bedsWEB";
import { SxProps } from "@mui/material";
import SaveIcon from '@mui/icons-material/Save';
import { Close } from "@mui/icons-material";
import Image from "next/image";
import Badge from "@mui/material/Badge";
import HighlightOffIcon from '@mui/icons-material/HighlightOff';
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import { getImageFormat } from "@acutech_utils/appConstants";
import { GetPatientBedInfoEP } from "@acutech_WEP_FORMS/HCS/hcs_patient_bedsWEB/hcs_patient_bedsWEB";
import { InsertAllDocumentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_all_uploaded_documentsWEB/sym_all_uploaded_documentsWEB";
type AdditionalFieldType = 'BED_CODE' | 'BED_NAME' | 'DISPLAY_NAME' | 'BED_NO' | 'BED_AVAILABLE_FOR' | 'STATUS' | 'DEFAULT_ADMISSION_CHARGE' | 'DEFAULT_BED_CHARGE'
    | 'DEFAULT_CONSULTATION_CHARGE' | 'DEFAULT_NURSING_CHARGE' | 'LOCATION_ROW' | 'LOCATION_COLUMN' | 'DESCRIPTION'

interface UploaderProps {
    alt?: string;
    src: string;
    component: string;
    className: string;
    children: React.ReactNode;
}

interface IImg {
    bed_reference_id: string | undefined;
    upload_document_id: number | null;
    document_description: string | undefined;
    bed_id: number | null;
    status: boolean
}
type IConsultation = {
    item_id: number | null,
    item_name: string
    item_code: string | number | null
}
interface IProps {
    vRoom: string | undefined;
    vSection: string | undefined;
    vFloor: string | undefined;
    vBuilding: string | undefined;
    selectedRoomIndex: ImmutableObject<IBuildingRoomDefault>
    sectionIndex?: number;
    buildingIndex?: number
    floorIndex?: number;
    roomIndex?: number | null;
    editIndex: number | null;
    tab_bed_master: IBuildingFormTabDetails | undefined
    setOpen: React.Dispatch<React.SetStateAction<boolean>>;
    addRow: (newRow: IBuildingBedDefault) => void;
}
export interface IBuildingBedDefault {
    building_reference_id: string;
    floor_reference_id: string;
    floor_section_reference_id: string;
    room_reference_id: string;
    bed_reference_id: string;
    floor_section_id: number,
    building_id: number,
    floor_id: number,
    room_id: number,
    bed_id: number,
    building_name?: string | undefined;
    floor_name?: string | undefined;
    section_name?: string | undefined;
    room_name?: string | undefined;
    txt_bed_code?: string | undefined
    txt_bed_name?: string | undefined
    txt_display_name?: string | undefined
    txt_bed_no?: number | null | undefined
    ddl_bed_available_for?: number | null | undefined
    txt_status?: string | undefined
    ddl_status_id?: number | null,
    atc_default_admission_charge_id?: IConsultation;
    atc_default_bed_charge_id?: IConsultation;
    atc_default_consultation_charge_id?: IConsultation;
    atc_default_nursing_charge_id?: IConsultation;
    txt_location_row?: string | undefined;
    txt_location_column?: string | undefined;
    swt_has_attach_crib_bed?: boolean;
    txt_bed_description: string | undefined;
    emergency_exit_instruction?: string | undefined;
    upload_documents?: ImmutableArray<IImg>
}
export const chargesInitValue: IConsultation = {
    item_id: null,
    item_name: "",
    item_code: null
}
const initValues: IBuildingBedDefault = {
    building_reference_id: "",
    floor_reference_id: "",
    floor_section_reference_id: "",
    room_reference_id: "",
    bed_reference_id: "",
    floor_section_id: 0,
    building_id: 0,
    floor_id: 0,
    room_id: 0,
    bed_id: 0,
    building_name: "",
    floor_name: "",
    section_name: "",
    room_name: "",
    txt_bed_code: '',
    txt_bed_name: '',
    txt_display_name: '',
    txt_bed_no: null,
    ddl_bed_available_for: null,
    ddl_status_id: null,
    txt_status: "",
    atc_default_admission_charge_id: chargesInitValue,
    atc_default_bed_charge_id: chargesInitValue,
    atc_default_consultation_charge_id: chargesInitValue,
    atc_default_nursing_charge_id: chargesInitValue,
    txt_location_row: '',
    txt_location_column: '',
    swt_has_attach_crib_bed: false,
    txt_bed_description: "",
    emergency_exit_instruction: "",
    upload_documents: []
}
const Hcs_building_bed_master_segment = (props: IProps) => {
    const [bedImg, setBedImg] = React.useState<IImg[]>([])
    const bedStore = useBuildingSection();
    const bedStoreList = React.useMemo(() =>
        bedStore.getBedDetailsByIndex(Number(props.buildingIndex), Number(props.floorIndex), Number(props.sectionIndex), Number(props.roomIndex)),
        [bedStore.getBedDetailsByIndex]);

    const tab_bed_master = props?.tab_bed_master;
    const columns = props?.tab_bed_master?.columns;

    const formMethods = useForm({
        defaultValues: initValues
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

    const buildingSectionStore = useBuildingSection();
    // const edit: IBuildingBedDefault = (bedStoreList ?? [])[props.editIndex] ?? null;
    const edit: ImmutableObject<IBuildingBedDefault> | undefined =
        bedStoreList && props.editIndex !== null ? bedStoreList[props.editIndex] : undefined

    console.log("edit?.bed_id", edit);



    const handleOnSubmit = async () => {
        const vBed = getValues();
        console.log("vBed", vBed);

        // if (props.editIndex === null || props.editIndex === undefined) {
        await handleSubmit(

            (param1: IBuildingBedDefault) => {
                if (props.editIndex === null || props.editIndex === undefined) {
                    let vBed = param1;
                    const bed_reference_id = uuidv4()
                    const bed_id = vBed?.bed_id
                    const newBed = {
                        building_reference_id: vBed?.building_reference_id,
                        floor_reference_id: vBed?.floor_reference_id,
                        floor_section_reference_id: vBed?.floor_section_reference_id,
                        room_reference_id: vBed?.room_reference_id,
                        floor_section_id: vBed?.floor_section_id,
                        building_id: vBed?.building_id,
                        floor_id: vBed?.floor_id,
                        room_id: vBed?.room_id,
                        bed_reference_id: bed_reference_id,
                        bed_id: bed_id,
                        txt_bed_code: vBed?.txt_bed_code,
                        txt_bed_name: vBed?.txt_bed_name,
                        txt_display_name: vBed?.txt_display_name,
                        txt_bed_no: vBed?.txt_bed_no,
                        ddl_bed_available_for: vBed?.ddl_bed_available_for,
                        ddl_status_id: vBed?.ddl_status_id,
                        txt_status: vBed?.txt_status,
                        atc_default_admission_charge_id: vBed?.atc_default_admission_charge_id,
                        atc_default_bed_charge_id: vBed?.atc_default_bed_charge_id,
                        atc_default_consultation_charge_id: vBed?.atc_default_consultation_charge_id,
                        atc_default_nursing_charge_id: vBed?.atc_default_nursing_charge_id,
                        txt_location_row: vBed?.txt_location_row,
                        txt_location_column: vBed?.txt_location_column,
                        swt_has_attach_crib_bed: vBed?.swt_has_attach_crib_bed,
                        txt_bed_description: vBed?.txt_bed_description,
                        emergency_exit_instruction: vBed?.emergency_exit_instruction,
                        upload_documents: bedImg?.map((x) => (
                            {
                                bed_reference_id: bed_reference_id,
                                upload_document_id: x?.upload_document_id,
                                document_description: x?.document_description,
                                bed_id: bed_id,
                                status: true
                            }
                        ))
                    };
                    // props?.addRow(newFloor)
                    props?.setOpen(false)
                    newBed.building_reference_id = props?.selectedRoomIndex.building_reference_id
                    newBed.floor_reference_id = props?.selectedRoomIndex.floor_reference_id as string;
                    newBed.floor_section_reference_id = bedStore.getRoomDetails()[Number(props.roomIndex)].floor_section_reference_id as string;
                    newBed.room_reference_id = props?.selectedRoomIndex.room_reference_id as string;
                    newBed.building_id = Number(props?.selectedRoomIndex.building_id)
                    newBed.floor_id = Number(props?.selectedRoomIndex.floor_id)
                    newBed.floor_section_id = props?.selectedRoomIndex.floor_section_id
                    newBed.room_id = props?.selectedRoomIndex.room_id
                    bedStore.setBedDetails(newBed)
                    reset()
                } else {
                    const vBed = getValues();
                    console.log("bed_reference_id", vBed);
                    const bed_reference_id = vBed.bed_reference_id;
                    const updatedUploadDocuments = vBed.upload_documents?.map((document) => ({
                        ...document,
                        bed_reference_id,
                    })) || [];
                    vBed.upload_documents = updatedUploadDocuments
                    bedStore.updateBedDetails(vBed.bed_reference_id, vBed);
                    props?.setOpen(false)
                }
            },
            (param: FieldErrors<IBuildingBedDefault>) => {
                const fieldError = Object.keys(param)[0] as unknown as IBuildingBedDefault;
                const eProperty = fieldError as unknown as keyof FieldErrors<IBuildingBedDefault>;
                toast.error(param[eProperty]?.message);
            }
        )();
    }
    //     else {
    //         const vBed = getValues();
    //     console.log("bed_reference_id", vBed);
    //     const bed_reference_id = vBed.bed_reference_id;
    //     const updatedUploadDocuments = vBed.upload_documents?.map((document) => ({
    //         ...document,
    //         bed_reference_id,
    //     })) || [];
    //     vBed.upload_documents = updatedUploadDocuments
    //     bedStore.updateBedDetails(vBed.bed_reference_id, vBed);
    //     props?.setOpen(false)
    // }
    // }

    const fieldValidations = React.useCallback((Flag: AdditionalFieldType) => {
        const defaultReturn = undefined;
        switch (Flag) {
            case "BED_CODE": {
                return columns?.txt_bed_code?.column_visibility ? {
                    ...allVs[columns?.txt_bed_code?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_bed_code?.column_display_name_1,
                            columns?.txt_bed_code?.column_not_null)

                } : defaultReturn;
            }
            case 'BED_NAME': {
                return columns?.txt_bed_name?.column_visibility ? {
                    ...allVs[columns?.txt_bed_name?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_bed_name?.column_display_name_1,
                            columns?.txt_bed_name?.column_not_null)


                } : defaultReturn;
            }
            case 'DISPLAY_NAME': {
                return columns?.txt_display_name?.column_visibility ? {
                    ...allVs[columns?.txt_display_name?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_display_name?.column_display_name_1,
                            columns?.txt_display_name?.column_not_null)


                } : defaultReturn;
            }
            case 'BED_NO': {
                return columns?.txt_bed_no?.column_visibility ? {
                    ...allVs[columns?.txt_bed_no?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_bed_no?.column_display_name_1,
                            columns?.txt_bed_no?.column_not_null)

                } : defaultReturn;
            }
            case 'BED_AVAILABLE_FOR': {
                return columns?.ddl_bed_available_for?.column_visibility ? {
                    ...allVs[columns?.ddl_bed_available_for?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.ddl_bed_available_for?.column_display_name_1,
                            columns?.ddl_bed_available_for?.column_not_null)

                } : defaultReturn;
            }
            case 'STATUS': {
                return columns?.ddl_status?.column_visibility ? {
                    ...allVs[columns?.ddl_status?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.ddl_status?.column_display_name_1,
                            columns?.ddl_status?.column_not_null)

                } : defaultReturn;
            }
            case 'DEFAULT_ADMISSION_CHARGE': {
                return columns?.atc_default_admition_charge?.column_visibility ? {
                    ...allVs[columns?.atc_default_admition_charge?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.atc_default_admition_charge?.column_display_name_1,
                            columns?.atc_default_admition_charge?.column_not_null)

                } : defaultReturn;
            }
            case 'DEFAULT_BED_CHARGE': {
                return columns?.atc_default_bed_charge?.column_visibility ? {
                    ...allVs[columns?.atc_default_bed_charge?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.atc_default_bed_charge?.column_display_name_1,
                            columns?.atc_default_bed_charge?.column_not_null)

                } : defaultReturn;
            }
            case 'DEFAULT_CONSULTATION_CHARGE': {
                return columns?.atc_default_consultation_charge?.column_visibility ? {
                    ...allVs[columns?.atc_default_consultation_charge?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.atc_default_consultation_charge?.column_display_name_1,
                            columns?.atc_default_consultation_charge?.column_not_null)

                } : defaultReturn;
            }
            case 'DEFAULT_NURSING_CHARGE': {
                return columns?.atc_default_nursing_charge?.column_visibility ? {
                    ...allVs[columns?.atc_default_nursing_charge?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.atc_default_nursing_charge?.column_display_name_1,
                            columns?.atc_default_nursing_charge?.column_not_null)

                } : defaultReturn;
            }
            case 'LOCATION_ROW': {
                return columns?.txt_location_row?.column_visibility ? {
                    ...allVs[columns?.txt_location_row?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_location_row?.column_display_name_1,
                            columns?.txt_location_row?.column_not_null)

                } : defaultReturn;
            }
            case 'LOCATION_COLUMN': {
                return columns?.txt_location_column?.column_visibility ? {
                    ...allVs[columns?.txt_location_column?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_location_column?.column_display_name_1,
                            columns?.txt_location_column?.column_not_null)

                } : defaultReturn;
            }
            case 'DESCRIPTION': {
                return columns?.txt_bed_description?.column_visibility ? {
                    ...allVs[columns?.txt_bed_description?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_bed_description?.column_display_name_1,
                            columns?.txt_bed_description?.column_not_null)

                } : defaultReturn;
            }
        }
    }, [columns])

    const { data: BedAvailableFor } = useQuery({
        queryKey: ['BedAvailableForKey'],
        queryFn: async () => {
            return await GetQuickCodesEP("BED_AVAILABLE_FOR", true, 5, 1)
        },
    })
    const { data: BedStatus } = useQuery({
        queryKey: ['BedStatusKey'],
        queryFn: async () => {
            return await GetStatusValueEP("BED_STATUS")
        },
    })
    console.log("BedStatus", BedStatus);

    const { data: getConsultation } = useQuery({
        queryKey: ['consultationKey'],
        queryFn: async () => {
            return await GetDefaultChargesEP("Consultation", true,)
        },
    })
    const { data: getNursing } = useQuery({
        queryKey: ['nursingKey'],
        queryFn: async () => {
            return await GetDefaultChargesEP("Nursing", true,)
        },
    })
    const { data: getBed } = useQuery({
        queryKey: ['bedKey'],
        queryFn: async () => {
            return await GetDefaultChargesEP("Room", true,)
        },
    })
    console.log("getConsultation", getBed);
    const { data: getAdmission } = useQuery({
        queryKey: ['admissionKey'],
        queryFn: async () => {
            return await GetDefaultChargesEP("Admission", true,)
        },
    })
    console.log("getConsultation", getAdmission);
    const { data: getBedDetails } = useQuery({
        queryKey: ['bedDetailsKey'],
        enabled: Number(edit?.bed_id) > 0 && (props.editIndex !== null && props.editIndex !== undefined),
        queryFn: async () => {
            return await GetBedDetailsEP(Number(edit?.bed_id), true,)
        },
    })
    console.log("getBedDetails", getBedDetails);
    const { data: GetPatientBedInfo } = useQuery({
        queryKey: ['GetPatientBedInfoKey'],
        enabled: Number(edit?.bed_id) > 0 && (props.editIndex !== null && props.editIndex !== undefined),
        queryFn: async () => {
            return await GetPatientBedInfoEP(Number(edit?.bed_id), true,)
        },
    })
    const queryClient = useQueryClient();

    React.useEffect(() => {
        if (props.editIndex === null || props.editIndex === undefined) {
            queryClient.removeQueries({
                queryKey: ['bedDetailsKey'],
            });
        }
    }, [props.editIndex, queryClient]);

    React.useEffect(() => {
        if (props.editIndex !== null && props.editIndex !== undefined) {
            const vBed: IBuildingBedDefault = getBedDetails && getBedDetails?.data[0]
            console.log("vBed", vBed);
            const resetData = {
                building_reference_id: edit?.building_reference_id,
                floor_reference_id: edit?.floor_reference_id,
                floor_section_reference_id: edit?.floor_section_reference_id,
                room_reference_id: edit?.room_reference_id,
                floor_section_id: edit?.floor_section_id,
                building_id: edit?.building_id,
                floor_id: edit?.floor_id,
                room_id: edit?.room_id,
                bed_reference_id: edit?.bed_reference_id,
                bed_id: edit?.bed_id,
                txt_bed_code: edit?.txt_bed_code,
                txt_bed_name: edit?.txt_bed_name,
                txt_display_name: edit?.txt_display_name,
                txt_bed_no: edit?.txt_bed_no,
                ddl_bed_available_for: edit?.ddl_bed_available_for,
                ddl_status_id: edit?.ddl_status_id,
                txt_status: edit?.txt_status,
                atc_default_admission_charge_id: vBed ? vBed?.atc_default_admission_charge_id :
                    edit?.atc_default_admission_charge_id,
                atc_default_bed_charge_id: vBed ? vBed?.atc_default_bed_charge_id :
                    edit?.atc_default_bed_charge_id,
                atc_default_consultation_charge_id: vBed ? vBed?.atc_default_consultation_charge_id
                    : edit?.atc_default_consultation_charge_id,
                atc_default_nursing_charge_id: vBed ? vBed?.atc_default_nursing_charge_id
                    : edit?.atc_default_nursing_charge_id,
                txt_location_row: edit?.txt_location_row,
                txt_location_column: edit?.txt_location_column,
                swt_has_attach_crib_bed: edit?.swt_has_attach_crib_bed,
                txt_bed_description: edit?.txt_bed_description,
                emergency_exit_instruction: edit?.emergency_exit_instruction,
                upload_documents: bedImg
            };
            reset(resetData);
            // }

        }
        if (props.editIndex === null && !bedImg) {
            reset({ ...initValues })
        }
    }, [props.editIndex, getBedDetails?.data, bedImg])
    const statusWatch = watch("ddl_status_id")
    React.useEffect(() => {
        const vStatus = BedStatus?.data.find((x: { id: number }) => x.id === statusWatch)
        setValue("txt_status", vStatus?.value)
    }, [statusWatch])
    const [uploadedBedImages, setUploadedBedImages] = React.useState<File[]>([]);
    const [uploadedEmergencyImg, setUploadedEmergencyImg] = React.useState<File[]>([]);

    const handleImageUpload = async (files: File[], Flag: string) => {
        const formData = new FormData();
        console.log('uploadedFiles', Flag);
        files.forEach((file, index) => {

            formData.append('files', file);
            formData.append('reference_id', edit?.bed_reference_id ?? "");
            formData.append('UploadDocumentId', '0');
            formData.append('SerialNumber', (index + 1).toString());
            formData.append('UploadFromTable', 'hcs_beds');
            formData.append('UploadFromTableId', edit?.bed_id.toString() ?? "");
            formData.append('DocumentName', file.name);
            formData.append('DocumentDescription', Flag);
            formData.append('DocumentType', file.type);
            formData.append('CreationDate', '2024-11-12T07:29:27.889Z');
            formData.append('CreatedBy', '1');
            formData.append('StatusNew', '1');
            formData.append('CreatedSessionId', '1');
            formData.append("documentTypeId", "0");
        });

        try {
            const response = await InsertAllDocumentsEP(true, 1, 5, 1, formData);
            toast[response.action as 'success'](response?.title);
            // setBedImg((prev) => ...prev, response?.data)
            setBedImg((prev) => {
                return [...prev, ...response?.data];
            });

        } catch (error) {
            toast.error("something went wrong");
        }
    };
    const handleOnImageUpdate = async (file: File, AIndex: number, flag: string) => {

        const vBedDetails = getBedDetails && getBedDetails?.data[0]?.upload_documents
        const formData = new FormData();
        console.log('uploadedflag', vBedDetails);
        formData.append('files', file);
        formData.append('reference_id', edit?.bed_reference_id ?? "");
        formData.append('UploadDocumentId', flag === "BED_PHOTO" ?
            `${vBedPhoto[AIndex]?.upload_document_id}` : `${vExitPhoto[AIndex]?.upload_document_id}`);
        formData.append('SerialNumber', (AIndex + 1).toString());
        formData.append('UploadFromTable', 'hcs_beds');
        formData.append('UploadFromTableId', edit?.bed_id.toString() ?? "");
        formData.append('DocumentName', file.name);
        formData.append('DocumentDescription', flag);
        formData.append('DocumentType', file.type);
        formData.append('CreationDate', '2024-11-12T07:29:27.889Z');
        formData.append('CreatedBy', '1');
        formData.append('StatusNew', '1');
        formData.append('CreatedSessionId', '1');
        formData.append("documentTypeId", "0");
        try {
            const response = await InsertAllDocumentsEP(true, 1, 5, 1, formData);
            toast[response.action as 'success'](response?.title);
            if (response?.action === "success") {
                const url = getImageFormat('BEDS', response?.data[0]?.upload_document_id)
                const get = await fetch(url);
            }
        } catch (error) {
            toast.error("something went wrong");
        }
    };

    const onBedImageDrop = (files: File[]) => {
        setUploadedBedImages(files);
        handleImageUpload(files, "BED_PHOTO");
    };

    const onEmergencyImgDrop = (files: File[]) => {
        setUploadedEmergencyImg(files);
        handleImageUpload(files, "EXIT_PHOTO");
    };



    const removeBedImg = (index: number) => {
        setUploadedBedImages((prev) => prev.filter((_, i) => i !== index));
    };

    const removeEmergencyExitPlanImg = (index: number) => {
        setUploadedEmergencyImg((prev) => prev.filter((_, i) => i !== index));
    };

    const { getRootProps: getBedImageProps, getInputProps: getBedImageInputProps, isDragActive: isBedImgDragActive } = useDropzone({ onDrop: onBedImageDrop });
    const { getRootProps: getEmergencyImgProps, getInputProps: getEmergencyImgInputProps, isDragActive: isEmergencyImgDragActive } = useDropzone({ onDrop: onEmergencyImgDrop });

    const fontStyle: SxProps = { fontSize: '11px', fontWeight: 'bold' };
    const formAtStyle: SxProps = { width: '75px', fontSize: '11px' };
    const listDisplayName = watch('txt_display_name')
    const FileInput = styled("input")({
        display: "none",
    });
    const Uploader: React.FC<UploaderProps> = styled(IconButton)(({ theme }) => ({
        width: 2,
        height: 2,
        border: `2px solid ${theme.palette.background.paper} `,
    })) as React.FC<Omit<UploaderProps, 'className'>>;
    function handleChange(e: React.ChangeEvent<HTMLInputElement>, index: number, flag: string) {
        const files = e.target.files;

        console.log('uploadedbedflag', flag);
        if (files && files.length > 0) {
            handleOnImageUpdate(files[0], index, flag);
        }
    }

    React.useEffect(() => {
        if (edit) {
            const vgetBedDetails = edit?.upload_documents?.map((x: IImg) => (
                {
                    bed_reference_id: edit?.bed_reference_id,
                    upload_document_id: x?.upload_document_id,
                    document_description: x?.document_description,
                    bed_id: x?.bed_id,
                    status: x?.status,
                }
            )) || []
            setBedImg(vgetBedDetails);
        }
    }, [getBedDetails])

    const vBedPhoto = bedImg?.filter((x: {
        status: boolean; document_description: string | undefined;
    }) => x.document_description === "BED_PHOTO"
        && x.status === true)
    const vExitPhoto = bedImg?.filter((x: {
        status: boolean; document_description: string | undefined;
    }) => x.document_description === "EXIT_PHOTO"
        && x.status === true)

    console.log("vExitPhoto", vExitPhoto);

    const remove = async (photoType: string, AIndex: number) => {
        const filteredPhoto = bedImg?.filter((x) => x.document_description === photoType && x.status === true);
        if (filteredPhoto.length > 0) {
            const imageToDelete = filteredPhoto[AIndex];
            const updatedData = [...bedImg];
            const imageIndexInAllStatus = updatedData.indexOf(imageToDelete);

            if (imageIndexInAllStatus !== -1) {
                updatedData[imageIndexInAllStatus].status = false;
            }
            setBedImg(updatedData);
        }
    };

    return (
        <FormProvider {...formMethods}>
            <Grid container spacing={1} overflow={{ xs: 'scroll', md: 'hidden' }}>
                <Grid sm={12}>
                    <LayoutSet1
                        widgetIcon={<SingleBedIcon sx={{ color: '#007475' }}></SingleBedIcon>}
                        sx={{ margin: 0 }}
                        title={tab_bed_master?.tab_display_name_1}
                        subtitle={`${props?.vBuilding} | ${props?.vFloor} | ${props?.vSection} | ${props?.vRoom} `}
                    >
                        <Grid container sm={12}
                            sx={{ ...containerSpacing2CSS, display: "flex", justifyContent: "center" }}
                        // flexDirection={{ xs: 'column-reverse', md: 'row', lg: 'row' }}
                        >
                            <Grid container sm={9}>
                                <Box>
                                    <Grid container sx={containerSpacing2CSS}>
                                        {columns?.txt_bed_code?.column_visibility && (
                                            <Grid sm={4} md={4} xs={12}>
                                                <InputRF label='Bed Code' autoFocus
                                                    name="txt_bed_code"
                                                    rules={fieldValidations('BED_CODE')}
                                                    isRequired={columns?.txt_bed_code?.column_not_null}
                                                    title=''
                                                ></InputRF>
                                            </Grid>
                                        )}
                                        {columns?.txt_bed_name?.column_visibility && (
                                            <Grid md={4} sm={4} xs={12}>
                                                <InputRF label='Bed Name'
                                                    name="txt_bed_name"
                                                    rules={fieldValidations('BED_NAME')}
                                                    isRequired={columns?.txt_bed_name?.column_not_null}
                                                    onBlur={(event: React.BaseSyntheticEvent) => {
                                                        if (
                                                            (Number(edit?.room_id) === 0 || !edit) &&
                                                            listDisplayName === ""
                                                        ) {
                                                            setValue(
                                                                "txt_display_name",
                                                                event.target.value
                                                            );
                                                        }
                                                    }} ></InputRF>
                                            </Grid>
                                        )}
                                        {columns?.txt_display_name?.column_visibility && (
                                            <Grid md={4} sm={4} xs={12}>
                                                <InputRF label='Display Name'
                                                    name="txt_display_name"
                                                    title='' ></InputRF>
                                            </Grid>
                                        )}
                                        {columns?.txt_bed_no?.column_visibility && (
                                            <Grid md={2} sm={2} xs={12}>
                                                <InputRF label='Bed No'
                                                    name="txt_bed_no"
                                                    isRequired={columns?.txt_bed_no?.column_not_null}
                                                    rules={fieldValidations('BED_NO')}
                                                    title='' ></InputRF>
                                            </Grid>
                                        )}
                                        {columns?.ddl_bed_available_for?.column_visibility && (
                                            <Grid md={3} sm={3} xs={12}>
                                                <SelectRF label='Bed Available For '
                                                    name="ddl_bed_available_for"
                                                    title='' >
                                                    {BedAvailableFor?.data?.map((item: { value: string | undefined, quick_code_value_id: number | null }) => (
                                                        <Option key={item?.value} value={item?.value}>{item?.value}</Option>
                                                    ))}
                                                </SelectRF>
                                            </Grid>
                                        )}
                                        {(getBedDetails && columns?.lbl_current_status?.column_visibility) && (
                                            <Grid md={4} xs={12} sm={4} sx={{
                                                display: "flex",
                                                flexDirection: "row",
                                                alignSelf: "flex-end",
                                            }} spacing={1}
                                            >
                                                <FormLabelAT>Current Status</FormLabelAT>
                                                <Typography level="title-sm"
                                                    color={getBedDetails && getBedDetails?.data[0].current_status === "In Use" ? "danger" : "success"}
                                                    endDecorator={
                                                        <Tooltip arrow
                                                            sx={{ padding: '0px' }}
                                                            title={
                                                                <>
                                                                    <Box

                                                                        sx={{
                                                                            padding: '5px',
                                                                            backgroundColor: 'white',
                                                                            borderColor: '#20a6bb',
                                                                            borderWidth: '1px',
                                                                            borderStyle: 'solid',
                                                                            borderRadius: '3px',

                                                                        }}
                                                                        width={'200px'}>
                                                                        <Typography sx={{ ...fontStyle, color: "GrayText" }}
                                                                            startDecorator={
                                                                                <FormLabelAT sx={{ ...formAtStyle }}>Patient Name </FormLabelAT>
                                                                            }
                                                                        >: Patient Name</Typography>

                                                                        <Typography sx={{ ...fontStyle, color: "GrayText" }} startDecorator={
                                                                            <FormLabelAT sx={{
                                                                                ...formAtStyle
                                                                            }}>Age</FormLabelAT>
                                                                        }
                                                                        >: 24 year</Typography>

                                                                        <Typography sx={{ ...fontStyle, color: "GrayText" }} startDecorator={
                                                                            <FormLabelAT sx={{
                                                                                ...formAtStyle
                                                                            }}>Gender</FormLabelAT>
                                                                        }
                                                                        >: Female </Typography>

                                                                        <Typography sx={{ ...fontStyle, color: "GrayText" }} startDecorator={
                                                                            <FormLabelAT sx={{
                                                                                ...formAtStyle
                                                                            }}>Admission No</FormLabelAT>
                                                                        }
                                                                        >: 765758</Typography>

                                                                        {/* <Divider></Divider> */}

                                                                        <Stack alignItems={'center'}

                                                                        ><Link href={"#"}>Click Here</Link></Stack>

                                                                    </Box>
                                                                </>
                                                            }
                                                        // placement="top"
                                                        >
                                                            <InfoIcon sx={{ color: '#007475' }}
                                                                fontSize="small"></InfoIcon>
                                                        </Tooltip>}
                                                    sx={{
                                                        display: "flex",
                                                        flexDirection: "row",
                                                        alignSelf: "flex-end"
                                                    }}
                                                >:
                                                    {getBedDetails && getBedDetails?.data[0].current_status}
                                                </Typography>
                                            </Grid>
                                        )}
                                        {columns?.ddl_status?.column_visibility && (
                                            <Grid md={3} sm={3} xs={12}>
                                                <SelectRF label='Status'
                                                    disabled={getBedDetails && getBedDetails?.data[0].current_status === "In Use" ? true : false}
                                                    name="ddl_status_id"
                                                    title='' >
                                                    {BedStatus?.data?.map((item: { value: string | undefined, id: number | null }) => (
                                                        <Option key={item?.id} value={item?.id}>{item?.value}</Option>
                                                    ))}
                                                </SelectRF>
                                            </Grid>
                                        )}

                                    </Grid>
                                </Box>
                            </Grid>

                            <Grid container sx={{ height: "100%", display: "flex", alignItems: "center" }}
                                md={2.9} xs={12} sm={2.9}>
                                {props?.editIndex !== null && vBedPhoto.length > 0 && (
                                    <Grid md={6} sm={6} xs={6} sx={{ display: "flex", alignItems: "center" }}>
                                        <div {...getBedImageProps({ className: 'dropzone' })} style={{
                                            border: '2px dashed #007475',
                                            borderRadius: '4px',
                                            width: "200px",
                                            // padding: '20px',
                                            textAlign: 'center',
                                            cursor: 'pointer',
                                        }}>
                                            <input {...getBedImageInputProps()} />
                                            {isBedImgDragActive ? <Typography fontSize={"sm"}>Drop the file here...</Typography> :
                                                <Typography fontSize={"sm"}>drag bed photo or click to select files...</Typography>}

                                        </div>
                                    </Grid>
                                )}
                                {props?.editIndex !== null && vBedPhoto && vBedPhoto?.map((x: { upload_document_id: number | null }, index: number) => (
                                    <Grid sm={3} key={x.upload_document_id}
                                        style={{
                                            position: "relative",
                                            display: "flex",
                                            justifyContent: "center",
                                        }}>
                                        <IconButton
                                            sx={{
                                                borderRadius: "90%", display: "flex",
                                                position: "absolute",
                                                right: "-5px", top: "-5px"
                                            }}
                                            onClick={() => remove("BED_PHOTO", index)}>
                                            <HighlightOffIcon sx={{ ...iconSize_15px, color: "red" }}
                                            ></HighlightOffIcon>
                                        </IconButton>
                                        <Image
                                            style={{ flex: '1 1 auto' }}
                                            src={`${x.upload_document_id !== null && x.upload_document_id > 0 ?
                                                getImageFormat('BEDS', x.upload_document_id) : null
                                                } `}
                                            alt="BEDS"
                                            width={40}
                                            height={40}
                                        />
                                        <Badge
                                            sx={{ zIndex: 0, position: "absolute", bottom: "10px" }}
                                            overlap="circular"
                                            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                                            badgeContent={
                                                <label htmlFor={`${index} `}>
                                                    <FileInput
                                                        onChange={(e) => handleChange(e, index, "BED_PHOTO")}
                                                        accept="image/*"
                                                        id={`${index} `}
                                                        type="file"
                                                    />
                                                    <React.Fragment>
                                                        <Uploader alt="DP" src="/static/images/avatar/1.jpg" component="span" className="bg-white">
                                                            <CameraAltIcon color="primary" sx={iconSize_15px} />
                                                        </Uploader>

                                                    </React.Fragment>
                                                </label>
                                            }
                                        >

                                        </Badge>
                                    </Grid>
                                ))}
                                {(props?.editIndex === null || !vBedPhoto || vBedPhoto?.length === 0) && (
                                    <Grid md={12} sm={12} xs={12} sx={{ display: "flex", alignItems: "center" }}>
                                        <div {...getBedImageProps({ className: 'dropzone' })} style={{
                                            border: '2px dashed #007475',
                                            borderRadius: '4px',
                                            // padding: '20px',
                                            textAlign: 'center',
                                            cursor: 'pointer',
                                        }}>
                                            <input {...getBedImageInputProps()} />
                                            {isBedImgDragActive ? <p>Drop the file here...</p> :
                                                <p>drag bed photo or click to select files...</p>}

                                        </div>
                                    </Grid>
                                )}
                            </Grid>
                        </Grid>
                    </LayoutSet1>
                </Grid>
                <Grid md={12} xs={12} sm={12}>
                    <LayoutSet2 title='Additional Details' sx={{ margin: 0 }}
                        widgetIcon={<InfoIcon sx={{ color: '#007475' }}></InfoIcon>}>
                        <Grid container sm={12}
                            sx={{ ...containerSpacing2CSS, display: "flex", justifyContent: "center" }}
                        //  flexDirection={{ xs: 'column-reverse', md: 'row', lg: 'row' }}
                        >
                            <Grid container sm={9}>
                                {columns?.atc_default_admition_charge?.column_visibility && (
                                    <Grid sm={6} xs={12} md={6}>
                                        <AutoCompleteRF<IConsultation>
                                            filterSelectedOptions={true}
                                            // multiple
                                            name="atc_default_admission_charge_id"
                                            label={columns?.atc_default_admition_charge?.column_display_name_1}
                                            apiFn={() => {

                                                // return `${ ApiBaseAddress }${ vGlobalAPIPath } /v1/IMS / ims_product_families / GetProductFamiliesItems ? flag_for = PURCHASABLE_ITEM & json_filter={ "Get": "ALL_PURCHASABLE_ITEM" }& status=true`;
                                            }}
                                            optionList={getAdmission?.data ? getAdmission?.data : []}
                                            getOptionLabel={(option: IConsultation) =>
                                                `${option.item_name} `
                                            }
                                            isOptionEqualToValue={(
                                                option: IConsultation,
                                                value: IConsultation
                                            ) => option.item_name === value.item_name}
                                            renderOption={(propss: Omit<React.HTMLAttributes<HTMLLIElement>, 'color'>, option: IConsultation) => (
                                                <AutocompleteOption {...propss} key={option.item_id}>
                                                    {option.item_name}
                                                </AutocompleteOption>
                                            )}
                                            defaultValue={null}
                                        ></AutoCompleteRF>
                                    </Grid>
                                )}
                                {columns?.atc_default_bed_charge?.column_visibility && (
                                    <Grid sm={6} xs={12} md={6}>
                                        <AutoCompleteRF<IConsultation>
                                            filterSelectedOptions={true}
                                            // multiple 
                                            name="atc_default_bed_charge_id"
                                            label={columns?.atc_default_bed_charge?.column_display_name_1}
                                            apiFn={() => {

                                                // return `${ ApiBaseAddress }${ vGlobalAPIPath } /v1/IMS / ims_product_families / GetProductFamiliesItems ? flag_for = PURCHASABLE_ITEM & json_filter={ "Get": "ALL_PURCHASABLE_ITEM" }& status=true`;
                                            }}
                                            optionList={getBed?.data ? getBed?.data : []}
                                            getOptionLabel={(option: IConsultation) =>
                                                `${option.item_name} `
                                            }
                                            isOptionEqualToValue={(
                                                option: IConsultation,
                                                value: IConsultation
                                            ) => option.item_name === value.item_name}
                                            renderOption={(propss: Omit<React.HTMLAttributes<HTMLLIElement>, 'color'>, option: IConsultation) => (
                                                <AutocompleteOption {...propss} key={option.item_id}>
                                                    {option.item_name}
                                                </AutocompleteOption>
                                            )}
                                            defaultValue={null}
                                        ></AutoCompleteRF>
                                    </Grid>
                                )}
                                {columns?.atc_default_consultation_charge?.column_visibility && (
                                    <Grid sm={6} xs={12} md={6} sx={{ whiteSpace: 'nowrap' }}>
                                        <AutoCompleteRF<IConsultation>
                                            // multiple
                                            filterSelectedOptions={true}
                                            name="atc_default_consultation_charge_id"
                                            label={columns?.atc_default_consultation_charge?.column_display_name_1}
                                            apiFn={() => {

                                                // return `${ ApiBaseAddress }${ vGlobalAPIPath } /v1/IMS / ims_product_families / GetProductFamiliesItems ? flag_for = PURCHASABLE_ITEM & json_filter={ "Get": "ALL_PURCHASABLE_ITEM" }& status=true`;
                                            }}
                                            optionList={getConsultation?.data ? getConsultation?.data : []}
                                            getOptionLabel={(option: IConsultation) =>
                                                `${option.item_name} `
                                            }
                                            isOptionEqualToValue={(
                                                option: IConsultation,
                                                value: IConsultation
                                            ) => option.item_name === value.item_name}
                                            renderOption={(propss: Omit<React.HTMLAttributes<HTMLLIElement>, 'color'>, option: IConsultation) => (
                                                <AutocompleteOption {...propss} key={option.item_id}>
                                                    {option.item_name}
                                                </AutocompleteOption>
                                            )}
                                            defaultValue={null}
                                        ></AutoCompleteRF>
                                    </Grid>
                                )}
                                {columns?.atc_default_nursing_charge?.column_visibility && (
                                    <Grid sm={6} xs={12} md={6}>
                                        <AutoCompleteRF<IConsultation>
                                            // multiple
                                            filterSelectedOptions={true}
                                            name="atc_default_nursing_charge_id"
                                            label={columns?.atc_default_nursing_charge?.column_display_name_1}
                                            apiFn={() => {

                                                // return `${ ApiBaseAddress }${ vGlobalAPIPath } /v1/IMS / ims_product_families / GetProductFamiliesItems ? flag_for = PURCHASABLE_ITEM & json_filter={ "Get": "ALL_PURCHASABLE_ITEM" }& status=true`;
                                            }}
                                            optionList={getNursing?.data ? getNursing?.data : []}
                                            getOptionLabel={(option: IConsultation) =>
                                                `${option.item_name} `
                                            }
                                            isOptionEqualToValue={(
                                                option: IConsultation,
                                                value: IConsultation
                                            ) => option.item_name === value.item_name}
                                            renderOption={(propss: Omit<React.HTMLAttributes<HTMLLIElement>, 'color'>, option: IConsultation) => (
                                                <AutocompleteOption {...propss} key={option.item_id}>
                                                    {option.item_name}
                                                </AutocompleteOption>
                                            )}
                                            defaultValue={null}
                                        ></AutoCompleteRF>
                                    </Grid>
                                )}
                                {columns?.txt_location_row?.column_visibility && (
                                    <Grid md={2.5} sm={3} xs={12}>
                                        <InputRF label='Location Row'
                                            name="txt_location_row"
                                            title='' ></InputRF>
                                    </Grid>
                                )}
                                {columns?.txt_location_column?.column_visibility && (
                                    <Grid md={3} sm={3} xs={12}>
                                        <InputRF label='Location Column'
                                            name="txt_location_column"
                                            title='' ></InputRF>
                                    </Grid>
                                )}
                                {/* {columns?.swt_has_attach_crib_bed?.column_visibility && ( */}
                                <Grid sm={2} xs={12} md={2}>
                                    <Stack
                                        direction={"column"}
                                        sx={{
                                            display: "flex",
                                        }}
                                    >
                                        <FormLabelAT>Crib Bed:</FormLabelAT>
                                        <SwitchRF
                                            sx={{ display: "flex", alignSelf: "start" }}
                                            size="sm"
                                            name="swt_has_attach_crib_bed" />
                                    </Stack>
                                </Grid>
                                {/* )} */}
                                {columns?.txt_bed_description?.column_visibility && (
                                    <Grid md={12} xs={12} sm={12}>
                                        <TextAreaRF label='Description'
                                            name="txt_bed_description"
                                            title=''></TextAreaRF>
                                    </Grid>
                                )}
                                <Grid md={12} xs={12} sm={12}>
                                    <CKEditorClientRF label="Emergency Exit Instruction" name="emergency_exit_instruction"></CKEditorClientRF>
                                </Grid>


                            </Grid>
                            <Grid container md={2.9} xs={12} sm={2.9}
                                sx={{ height: "100%", display: "flex", alignItems: "center" }}>
                                {props?.editIndex !== null && vExitPhoto.length > 0 && (
                                    <Grid md={6} sm={6} xs={6} sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                                        <div {...getEmergencyImgProps({ className: 'dropzone' })} style={{
                                            border: '2px dashed #007475',
                                            borderRadius: '4px',
                                            width: "200px",
                                            textAlign: 'center',
                                            cursor: 'pointer',
                                        }}>
                                            <input {...getEmergencyImgInputProps()} />
                                            {isEmergencyImgDragActive ? <Typography fontSize={"sm"}>Drop the file here...</Typography> :
                                                <Typography fontSize={"sm"}>drag bed emergency exit plan or click to select files...</Typography>}

                                        </div>
                                    </Grid>
                                )}
                                {props?.editIndex !== null && vExitPhoto && vExitPhoto?.map((x: { upload_document_id: number | null }, index: number) => (
                                    <Grid sm={3} key={x.upload_document_id}
                                        style={{
                                            // flex: '1 1 auto',
                                            position: "relative",
                                            display: "flex",
                                            justifyContent: "center",
                                            // margin: "1px",
                                        }}>
                                        <IconButton
                                            sx={{
                                                borderRadius: "90%", display: "flex",
                                                position: "absolute",
                                                right: "-5px", top: "-5px"
                                            }}
                                            onClick={() => remove("EXIT_PHOTO", index)}>
                                            <HighlightOffIcon sx={{ ...iconSize_15px, color: "red" }}
                                            ></HighlightOffIcon>
                                        </IconButton>
                                        <Image
                                            style={{ flex: '1 1 auto' }}
                                            src={`${x.upload_document_id !== null && x.upload_document_id > 0 ?
                                                getImageFormat('BEDS', x.upload_document_id) : null} `}
                                            alt="BEDS"
                                            width={40}
                                            height={40}
                                        />
                                        <Badge
                                            sx={{ zIndex: 0, position: "absolute", bottom: "10px" }}
                                            overlap="circular"
                                            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                                            badgeContent={
                                                <label htmlFor={`${index} `}>
                                                    <FileInput
                                                        onChange={(e) => handleChange(e, index, "EXIT_PHOTO")}
                                                        accept="image/*"
                                                        id={`${index} `}
                                                        type="file"
                                                    />
                                                    <React.Fragment>
                                                        <Uploader alt="DP" src="/static/images/avatar/1.jpg" component="span" className="bg-white">
                                                            <CameraAltIcon color="primary" sx={iconSize_15px} />
                                                        </Uploader>

                                                    </React.Fragment>
                                                </label>
                                            }
                                        >

                                        </Badge>
                                    </Grid>
                                ))}
                                {(props?.editIndex === null || !vExitPhoto || vExitPhoto?.length === 0) && (
                                    <Grid md={12} sm={12} xs={12} sx={{ display: "flex", alignItems: "center" }}>
                                        <div {...getEmergencyImgProps({ className: 'dropzone' })} style={{
                                            border: '2px dashed #007475',
                                            borderRadius: '4px',
                                            textAlign: 'center',
                                            cursor: 'pointer',
                                        }}>
                                            <input {...getEmergencyImgInputProps()} />
                                            {isEmergencyImgDragActive ? <p>Drop the file here...</p> :
                                                <p>drag bed emergency exit plan or click to select files...</p>}

                                        </div>
                                    </Grid>
                                )}

                            </Grid>

                        </Grid>
                    </LayoutSet2>

                </Grid>


                <Grid sm={12} xs={12} sx={{ display: 'flex', justifyContent: 'center', alignItems: "center" }} gap={1}>
                    <Button
                        onClick={() => props?.setOpen(false)}
                        size="sm" startDecorator={<Close sx={iconSize_15px} />} variant="soft" color="danger">Close</Button>
                    {columns?.btn_bed_submit?.column_visibility && (
                        <Grid md={12} xs={12} sm={12}  >
                            <Button
                                startDecorator={<SaveIcon sx={iconSize_15px} />}
                                onClick={handleOnSubmit} size='sm'>Submit</Button>
                        </Grid>
                    )}
                </Grid>
            </Grid>

        </FormProvider>
    )
}
export default React.memo(Hcs_building_bed_master_segment);
Hcs_building_bed_master_segment.displayName = "Hcs_building_bed_master_segment"
