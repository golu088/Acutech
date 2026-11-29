'use client'
import * as React from "react";
import { Button, Grid, Stack, Option, Typography } from '@mui/joy';
import SelectRF from '@acutech_lib/SelectRF';
import InputRF from '@acutech_lib/InputRF';
import TextAreaRF from '@acutech_lib/TextAreaRF';
import { FormLabelAT } from '@acutech_lib/FormLabelAT';
import SwitchRF from '@acutech_lib/SwitchRF';
import { FieldErrors, FormProvider, useForm } from 'react-hook-form';
import LayoutSet1 from '../../../../../_Layouts/LayoutSet1';
import { useBuildingSection } from './hcs_building_room_bed_setup_section_store';
import { IBuildingFormTabDetails } from './Ihcs_building_room_bed_setup_section';
import { useQuery } from "@tanstack/react-query";
import { GetRoomCatagoriesEP } from "@acutech_WEP_MASTER/HCS/hcs_room_categoriesWEB/hcs_room_categoriesWEB";
import { GetFacilitiesEP } from "@acutech_WEP_GLOBAL/HCS/hcs_facilityWEB/hcs_facilitiesWEB";
import { v4 as uuidv4 } from "uuid";
import { toast } from "react-toastify";
import MeetingRoomIcon from '@mui/icons-material/MeetingRoom';
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import * as allVs from '@acutech_utils/validationSchema';
import CKEditorClientRF from "@acutech_lib/CKEditorClientRF";
import { GetDepartmentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/sym_departmentsWEB";
import { useDropzone } from "react-dropzone";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import { Close } from "@mui/icons-material";
import SaveIcon from '@mui/icons-material/Save';
import { experimentalStyled as styled } from "@mui/material/styles";
import { InsertAllDocumentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_all_uploaded_documentsWEB/sym_all_uploaded_documentsWEB";
import { GetRoomDetailsEP } from "@acutech_WEP_MASTER/HCS/hcs_roomsWEB/hcs_roomsWEB";
import { IconButton } from "@mui/material";
import HighlightOffIcon from '@mui/icons-material/HighlightOff';
import Image from "next/image";
import Badge from "@mui/material/Badge";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import { getImageFormat } from "@acutech_utils/appConstants";
import { ImmutableArray } from "@hookstate/core";
interface UploaderProps {
    alt?: string;
    src: string;
    component: string;
    className: string;
    children: React.ReactNode;
}
type AdditionalFieldType = 'CATEGORY' | 'FACILITY' | 'BUILDING_NAME' | 'ROOM_CODE' | 'ROOM_NAME' | 'DISPLAY_NAME' | 'ROOM_NUMBER'
    | 'NO_OF_BED' | 'DEPARTMENT_NAME' | 'DESCRIPTION'


export interface IImg {
    room_reference_id: string | undefined;
    upload_document_id: number | null;
    document_description: string | undefined;
    room_id: number | null;
    status: boolean
}
interface IProps {
    vSection: string | undefined;
    vFloor: string | undefined;
    vBuilding: string | undefined;
    mBuildingName: [];
    buildingIndex: number;
    floorIndex: number;
    sectionIndex?: number | null;
    editIndex: number | null;
    tab_room_master: IBuildingFormTabDetails | undefined
    setOpen: React.Dispatch<React.SetStateAction<boolean>>;
    addRow: (newRow: IBuildingRoomDefault) => void;
    // Add other props if needed
}
export interface IBuildingRoomDefault {
    txt_department_id?: string | number | null;
    floor_section_reference_id: string;
    floor_reference_id: string;
    building_reference_id: string;
    room_reference_id: string,
    room_id: number
    floor_id: number | null
    floor_section_id: number
    building_id: number | null,
    ddl_category?: number | null | undefined
    txt_category?: string | undefined
    txt_facility?: string | undefined
    ddl_room_facility: number | null;
    ddl_room_facility_id?: number | null | undefined
    floor_name?: string | undefined
    section_name?: string | undefined
    txt_room_building_name?: string | undefined
    txt_room_code?: string | undefined
    txt_room_name?: string | undefined
    txt_room_display_name?: string | undefined
    txt_room_number?: number | null | undefined
    txt_no_of_bed?: number | null | undefined
    txt_department_name?: string | number | null
    txt_description?: string | undefined
    swt_status?: boolean
    emergency_exit_instruction?: string
    upload_documents?: ImmutableArray<IImg>
}
const initValues: IBuildingRoomDefault = {
    txt_department_id: null,
    floor_section_reference_id: "",
    floor_reference_id: "",
    building_reference_id: "",
    room_reference_id: uuidv4(),
    room_id: 0,
    floor_id: 0,
    floor_section_id: 0,
    building_id: 0,
    ddl_category: null,
    txt_category: "",
    txt_facility: "",
    ddl_room_facility: null,
    ddl_room_facility_id: null,
    txt_room_building_name: '',
    floor_name: "",
    section_name: "",
    txt_room_code: '',
    txt_room_name: '',
    txt_room_display_name: '',
    txt_room_number: null,
    txt_no_of_bed: null,
    txt_department_name: '',
    txt_description: '',
    swt_status: true,
    emergency_exit_instruction: "",
    upload_documents: []
}

const Hcs_building_room_master_segment = (props: IProps) => {
    const [roomImg, setRoomImg] = React.useState<IImg[]>([])
    const vRoomImageFilter = roomImg?.filter(x => x.status === true)
    console.log("vRoomImageFilter", vRoomImageFilter);

    const roomStore = useBuildingSection();
    const roomStoreList = React.useMemo(() =>
        roomStore.getRoomDetailsByIndex(Number(props.buildingIndex), Number(props.floorIndex), Number(props.sectionIndex)),
        [roomStore.getRoomDetailsByIndex]);

    const tab_room_master = props?.tab_room_master
    const columns = props?.tab_room_master?.columns;
    console.log("roomStoreList", roomStoreList);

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
    console.log('storeData', buildingSectionStore.getRoomDetails());

    const { data: roomCatagories } = useQuery({
        queryKey: ['roomCatagoriesKey'],
        queryFn: async () => {
            return await GetRoomCatagoriesEP(true)
        },
    })
    console.log("roomCatagories", roomCatagories?.data)
    const { data: roomFacility } = useQuery({
        queryKey: ['roomFacilityKey'],
        queryFn: async () => {
            return await GetFacilitiesEP(true)
        },
    })
    const { data: roomData } = useQuery({
        queryKey: ['roomDataKey'],
        queryFn: async () => {
            return await GetRoomDetailsEP(edit?.room_id, true)
        },
    })

    const edit = roomStoreList && props.editIndex !== null ? roomStoreList[props.editIndex] : undefined
    console.log("IBuildingRoomDefault", edit)
    React.useEffect(() => {
        console.log("props.editIndex", props.editIndex)
        if (props.editIndex !== null && props.editIndex !== undefined) {
            const resetData = {
                building_reference_id: edit?.building_reference_id,
                floor_reference_id: edit?.floor_reference_id,
                floor_section_reference_id: edit?.floor_section_reference_id,
                room_reference_id: edit?.room_reference_id,
                floor_section_id: edit?.floor_section_id,
                building_id: edit?.building_id,
                floor_id: edit?.floor_id,
                room_id: edit?.room_id,
                ddl_category: edit?.ddl_category,
                ddl_room_facility: edit?.ddl_room_facility,
                ddl_room_facility_id: edit?.ddl_room_facility_id,
                txt_room_building_name: edit?.txt_room_building_name,
                floor_name: edit?.floor_name,
                section_name: edit?.section_name,
                txt_room_code: edit?.txt_room_code,
                txt_room_name: edit?.txt_room_name,
                txt_room_display_name: edit?.txt_room_display_name,
                txt_room_number: edit?.txt_room_number,
                txt_no_of_bed: edit?.txt_no_of_bed,
                txt_department_id: edit?.txt_department_id,
                txt_description: edit?.txt_description,
                swt_status: edit?.swt_status,
                emergency_exit_instruction: edit?.emergency_exit_instruction,
                upload_documents: roomImg
                //  edit?.upload_documents?.map((x) => (
                //     {
                //         room_reference_id: edit?.room_reference_id,
                //         upload_document_id: x?.upload_document_id,
                //         document_description: x?.document_description,
                //         room_id: x?.room_id,
                //         status: x?.status
                //     }
                // ))
            }
            reset(resetData);
        }
        if (props.editIndex === null && !roomImg) {
            reset({ ...initValues })
        }
    }, [props.editIndex, roomData, roomImg])
    const categoryWatch = watch("ddl_category")
    const facilityWatch = watch("ddl_room_facility_id")
    // console.log("categoryWatch", categoryWatch, typeof ("ddl_category"));
    React.useEffect(() => {
        if (roomCatagories && roomCatagories?.data) {
            const vCatagories = roomCatagories?.data.find((x: { room_category_name: string, room_category_id: number }) =>
                x.room_category_id === categoryWatch)
            setValue("txt_category", vCatagories?.room_category_name)
        }
        if (roomFacility && roomFacility?.data) {
            const vFacility = roomFacility?.data.find((x: { facility_name: string, facility_id: number }) =>
                x.facility_id === facilityWatch)
            setValue("txt_facility", vFacility?.facility_name)
        }

    }, [categoryWatch, facilityWatch])
    console.log("categoryWatch", watch("txt_category"));

    const handleOnSubmit = async () => {
        await handleSubmit(

            (param1: IBuildingRoomDefault) => {
                if (props.editIndex === null || props.editIndex === undefined) {
                    let vRoom = param1;
                    console.log("PARAMDATA", vRoom);
                    const room_reference_id = uuidv4()
                    const room_id = vRoom?.room_id
                    const newRoom = {
                        building_reference_id: vRoom?.building_reference_id,
                        floor_reference_id: vRoom?.floor_reference_id,
                        floor_section_reference_id: vRoom?.floor_section_reference_id,
                        room_reference_id: room_reference_id,
                        floor_section_id: vRoom?.floor_section_id,
                        building_id: vRoom?.building_id,
                        floor_id: vRoom?.floor_id,
                        room_id: room_id,
                        ddl_category: vRoom?.ddl_category,
                        txt_category: vRoom?.txt_category,
                        txt_facility: vRoom?.txt_facility,
                        ddl_room_facility: vRoom?.ddl_room_facility,
                        ddl_room_facility_id: vRoom?.ddl_room_facility_id,
                        txt_room_building_name: vRoom?.txt_room_building_name,
                        floor_name: vRoom?.floor_name,
                        section_name: vRoom?.section_name,
                        txt_room_code: vRoom?.txt_room_code,
                        txt_room_name: vRoom?.txt_room_name,
                        txt_room_display_name: vRoom?.txt_room_display_name,
                        txt_room_number: vRoom?.txt_room_number,
                        txt_no_of_bed: vRoom?.txt_no_of_bed,
                        txt_department_id: vRoom?.txt_department_id,
                        txt_department_name: vRoom?.txt_department_name,
                        txt_description: vRoom?.txt_description,
                        swt_status: vRoom?.swt_status,
                        emergency_exit_instruction: vRoom?.emergency_exit_instruction,
                        upload_documents: roomImg?.map((x) => (
                            {
                                room_reference_id: room_reference_id,
                                upload_document_id: x?.upload_document_id,
                                document_description: "BUILDING",
                                room_id: room_id,
                                status: true
                            }
                        ))

                    };
                    // props?.addRow(newFloor)
                    props?.setOpen(false)
                    const vBuilding = roomStore.getBuildingDetails()[props?.buildingIndex]
                    const fIndex = roomStore.getFloorDetails().filter(x => x.building_reference_id === vBuilding?.building_reference_id)
                    const selectedFloorIndex = fIndex[Number(props?.floorIndex)]
                    const sData = roomStore.getSectionDetails().filter(x => x.floor_reference_id === selectedFloorIndex?.floor_reference_id)
                    const selectedSectionIndex = sData[Number(props?.sectionIndex)]
                    console.log("selectedSectionList", selectedSectionIndex)
                    newRoom.building_reference_id = selectedSectionIndex.building_reference_id
                    newRoom.floor_reference_id = selectedSectionIndex.floor_reference_id as string;
                    newRoom.floor_section_reference_id = selectedSectionIndex.floor_section_reference_id as string;
                    newRoom.building_id = selectedSectionIndex.building_id ?? null
                    newRoom.floor_id = selectedSectionIndex.floor_id ?? null
                    newRoom.floor_section_id = selectedSectionIndex.floor_section_id
                    roomStore.setRoomDetails(newRoom)
                    reset()
                } else {
                    const vRoom = getValues();
                    console.log("vRoom//", vRoom);
                    const room_reference_id = vRoom.room_reference_id;
                    const updatedUploadDocuments = vRoom.upload_documents?.map((document) => ({
                        ...document,
                        room_reference_id,
                    })) || [];
                    vRoom.upload_documents = updatedUploadDocuments
                    roomStore.updateRoomDetails(vRoom.room_reference_id, vRoom);
                    props?.setOpen(false)
                }
            },
            (param: FieldErrors<IBuildingRoomDefault>) => {
                const fieldError = Object.keys(param)[0] as unknown as IBuildingRoomDefault;
                const eProperty = fieldError as unknown as keyof FieldErrors<IBuildingRoomDefault>;
                toast.error(param[eProperty]?.message);
            }
        )();
    }



    const { data: departmentData, isLoading } = useQuery({
        queryKey: ['departmentDataKey'],
        queryFn: async () => {
            return await GetDepartmentsEP(0, 0, true, 0, 1)
        },
    })
    const vData = watch("txt_department_id");
    React.useEffect(() => {
        if (edit) {
            const vRoomData = edit && edit?.upload_documents?.map((x: IImg) => (
                {
                    room_reference_id: x?.room_reference_id,
                    upload_document_id: x?.upload_document_id,
                    document_description: x?.document_description,
                    room_id: x?.room_id,
                    status: x?.status,
                }
            )) || []
            setRoomImg(vRoomData);
        }
    }, [roomData])
    console.log("txt_department_name", roomImg);
    React.useEffect(() => {
        if (!isLoading && departmentData?.data) {
            const vDepartment = departmentData?.data.find((x: { department_id: number }) => x.department_id === vData);
            if (vDepartment) {
                setValue("txt_department_name", vDepartment?.department_name);


            }
        }
    }, [departmentData, isLoading, vData]);


    const fieldValidations = React.useCallback((Flag: AdditionalFieldType) => {
        const defaultReturn = undefined;
        switch (Flag) {
            case "CATEGORY": {
                return columns?.ddl_category?.column_visibility ? {
                    ...allVs[columns?.ddl_category?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.ddl_category?.column_display_name_1,
                            columns?.ddl_category?.column_not_null)

                } : defaultReturn;
            }
            case 'FACILITY': {
                return columns?.ddl_room_facility?.column_visibility ? {
                    ...allVs[columns?.ddl_room_facility?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.ddl_room_facility?.column_display_name_1,
                            columns?.ddl_room_facility?.column_not_null)


                } : defaultReturn;
            }
            case 'BUILDING_NAME': {
                return columns?.txt_room_building_name?.column_visibility ? {
                    ...allVs[columns?.txt_room_building_name?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_room_building_name?.column_display_name_1,
                            columns?.txt_room_building_name?.column_not_null)


                } : defaultReturn;
            }
            case 'ROOM_CODE': {
                return columns?.txt_room_code?.column_visibility ? {
                    ...allVs[columns?.txt_room_code?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_room_code?.column_display_name_1,
                            columns?.txt_room_code?.column_not_null)

                } : defaultReturn;
            }
            case 'ROOM_NAME': {
                return columns?.txt_room_name?.column_visibility ? {
                    ...allVs[columns?.txt_room_name?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_room_name?.column_display_name_1,
                            columns?.txt_room_name?.column_not_null)

                } : defaultReturn;
            }
            case 'DISPLAY_NAME': {
                return columns?.txt_room_display_name?.column_visibility ? {
                    ...allVs[columns?.txt_room_display_name?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_room_display_name?.column_display_name_1,
                            columns?.txt_room_display_name?.column_not_null)

                } : defaultReturn;
            }
            case 'ROOM_NUMBER': {
                return columns?.txt_room_number?.column_visibility ? {
                    ...allVs[columns?.txt_room_number?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_room_number?.column_display_name_1,
                            columns?.txt_room_number?.column_not_null)

                } : defaultReturn;
            }

            case 'NO_OF_BED': {
                return columns?.txt_no_of_bed?.column_visibility ? {
                    ...allVs[columns?.txt_no_of_bed?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_no_of_bed?.column_display_name_1,
                            columns?.txt_no_of_bed?.column_not_null)

                } : defaultReturn;
            }
            case 'DEPARTMENT_NAME': {
                return columns?.txt_department_name?.column_visibility ? {
                    ...allVs[columns?.txt_department_name?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_department_name?.column_display_name_1,
                            columns?.txt_department_name?.column_not_null)

                } : defaultReturn;
            }
            case 'DESCRIPTION': {
                return columns?.txt_description?.column_visibility ? {
                    ...allVs[columns?.txt_description?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_description?.column_display_name_1,
                            columns?.txt_description?.column_not_null)

                } : defaultReturn;
            }
        }
    }, [columns])

    const [uploadedFiles, setUploadedFiles] = React.useState<File[]>([]);
    console.log('Accepted files:', edit);
    const handleImageUpload = async (files: File[]) => {
        const formData = new FormData();
        files.forEach((file, index) => {
            console.log('uploadedFiles', file);
            formData.append('files', file);
            formData.append('reference_id', edit?.room_reference_id ?? "");
            formData.append('UploadDocumentId', '0');
            formData.append('SerialNumber', (index + 1).toString());
            formData.append('UploadFromTable', 'hcs_rooms');
            formData.append('UploadFromTableId', edit?.room_id.toString() ?? "");
            formData.append('DocumentName', file.name);
            formData.append('DocumentDescription', 'document des');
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
            // setRoomImg(response?.data)
            setRoomImg(prevState => [...prevState, ...response?.data]);
        } catch (error) {
            toast.error("something went wrong");
        }
    };
    const handleOnImageUpdate = async (file: File, AIndex: number) => {
        const vRoomDetails = vRoomImageFilter[AIndex]
        const formData = new FormData();
        console.log('uploadedFiles', [file]);
        formData.append('files', file);
        formData.append('reference_id', edit?.room_reference_id ?? "");
        formData.append('UploadDocumentId', `${vRoomDetails?.upload_document_id}`);
        formData.append('SerialNumber', (AIndex + 1).toString());
        formData.append('UploadFromTable', 'hcs_rooms');
        formData.append('UploadFromTableId', edit?.room_id.toString() ?? "");
        formData.append('DocumentName', file.name);
        formData.append('DocumentDescription', 'document des');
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
                const url = getImageFormat('ROOMS', response?.data[0]?.upload_document_id)
                const get = await fetch(url);
            }
        } catch (error) {
            toast.error("something went wrong");
        }
    };
    const onDrop = (file: File[]) => {
        setUploadedFiles(file);
        handleImageUpload(file);
    };

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop
    });

    const remove = async (AIndex: number) => {
        // const vBuildingDetails = roomData?.data[0]?.upload_documents[AIndex]
        const updatedData = [...roomImg];
        const imageToDelet = vRoomImageFilter[AIndex];
        const imageIndexInAllStatus = updatedData.indexOf(imageToDelet);
        if (imageIndexInAllStatus !== -1) {
            updatedData[imageIndexInAllStatus].status = false;
        }
        setRoomImg(updatedData);
    };
    const listDisplayName = watch('txt_room_display_name')


    const FileInput = styled("input")({
        display: "none",
    });
    const Uploader: React.FC<UploaderProps> = styled(IconButton)(({ theme }) => ({
        width: 2,
        height: 2,
        border: `2px solid ${theme.palette.background.paper}`,
    })) as React.FC<Omit<UploaderProps, 'className'>>;
    function handleChange(e: React.ChangeEvent<HTMLInputElement>, index: number) {
        const files = e.target.files;
        if (files && files.length > 0) {
            handleOnImageUpdate(files[0], index);
        }
    }

    return (
        <FormProvider {...formMethods}>
            <LayoutSet1
                widgetIcon={<MeetingRoomIcon sx={{ color: '#007475' }}></MeetingRoomIcon>}
                sx={{ margin: 0 }}
                title={tab_room_master?.tab_display_name_1}
                subtitle={`${props?.vBuilding} | ${props?.vFloor} | ${props?.vSection}`}

            >
                <Grid container sm={12}
                    sx={{ ...containerSpacing2CSS }}>

                    <Grid container sm={8} >
                        {/* <Box> */}
                        <Grid container sx={containerSpacing2CSS}>
                            {columns?.ddl_category?.column_visibility && (
                                <Grid sm={4} md={4} xs={12}>
                                    <SelectRF label='Category' autoFocus
                                        name="ddl_category"
                                        rules={fieldValidations('CATEGORY')}
                                        isRequired={columns?.ddl_category?.column_not_null}
                                        title=''
                                    >
                                        {roomCatagories?.data?.map((data: { room_category_id: string, room_category_name: string }) => (
                                            <Option key={data.room_category_id} value={data.room_category_id}>{data.room_category_name}</Option>
                                        )
                                        )}
                                    </SelectRF>
                                </Grid>
                            )}
                            {columns?.txt_room_code?.column_visibility && (
                                <Grid sm={4} md={4} xs={12}>
                                    <InputRF label='Room Code'
                                        name="txt_room_code"
                                        rules={fieldValidations('ROOM_CODE')}
                                        isRequired={columns?.txt_room_code?.column_not_null}
                                        title=''
                                    ></InputRF>
                                </Grid>
                            )}
                            {columns?.txt_room_name?.column_visibility && (
                                <Grid md={4} sm={4} xs={12}>
                                    <InputRF label='Room Name'
                                        name="txt_room_name"
                                        rules={fieldValidations('ROOM_NAME')}
                                        isRequired={columns?.txt_room_name?.column_not_null}
                                        onBlur={(event: React.BaseSyntheticEvent) => {
                                            if (
                                                (Number(edit?.room_id) === 0 || !edit) &&
                                                listDisplayName === ""
                                            ) {
                                                setValue(
                                                    "txt_room_display_name",
                                                    event.target.value
                                                );
                                            }
                                        }}></InputRF>
                                </Grid>
                            )}
                            {columns?.txt_room_display_name?.column_visibility && (
                                <Grid md={4} sm={4} xs={12}>
                                    <InputRF label='Room Display Name'
                                        name="txt_room_display_name"
                                        title=''></InputRF>
                                </Grid>
                            )}
                            {columns?.txt_room_number?.column_visibility && (
                                <Grid md={4} sm={4} xs={12}>
                                    <InputRF label='Room No'
                                        name="txt_room_number"
                                        rules={fieldValidations('ROOM_NUMBER')}
                                        isRequired={columns?.txt_room_number?.column_not_null}
                                        title=''></InputRF>
                                </Grid>
                            )}
                            {columns?.txt_no_of_bed?.column_visibility && (
                                <Grid md={4} sm={4} xs={12}>
                                    <InputRF label='No Of Bed'
                                        name="txt_no_of_bed"
                                        rules={fieldValidations('NO_OF_BED')}
                                        isRequired={columns?.txt_no_of_bed?.column_not_null}
                                        title=''></InputRF>
                                </Grid>
                            )}
                            {columns?.txt_department_name?.column_visibility && (
                                <Grid md={6} sm={6} xs={12}>
                                    <SelectRF label='Department Name'
                                        name="txt_department_id"
                                        title=''>
                                        {departmentData?.data.map((item: { department_id: number | null, department_name: number | null }) => (
                                            <Option key={item.department_id} value={item.department_id}>{item.department_name}</Option>
                                        ))}
                                    </SelectRF>
                                </Grid>
                            )}

                            {(categoryWatch === 1 && columns?.ddl_room_facility?.column_visibility) && (
                                <Grid sm={4} md={4} xs={12}>
                                    <SelectRF label='Facility'
                                        rules={fieldValidations('FACILITY')}
                                        isRequired={columns?.ddl_room_facility?.column_not_null}
                                        name="ddl_room_facility_id"
                                        title=''
                                    >
                                        {roomFacility?.data?.map((data: { facility_id: number | null, facility_name: string | undefined }) => (
                                            <Option key={data.facility_id} value={data.facility_id}>{data.facility_name}</Option>
                                        )
                                        )}
                                    </SelectRF>
                                </Grid>
                            )}
                            {columns?.swt_status?.column_visibility && (
                                <Grid sm={1.5} xs={12} md={1.5}>
                                    <Stack direction={"column"} sx={{ display: "flex", }}
                                    >
                                        <FormLabelAT>Status</FormLabelAT>
                                        <SwitchRF
                                            sx={{ display: "flex", alignSelf: "start" }}
                                            size="sm"
                                            name="swt_status"
                                        />
                                    </Stack>
                                </Grid>
                            )}
                            {columns?.txt_description?.column_visibility && (
                                <Grid md={12} xs={12} sm={12}>
                                    <TextAreaRF label='Description'
                                        name="txt_description"
                                        title=''></TextAreaRF>
                                </Grid>
                            )}
                            <Grid md={12} xs={12} sm={12}>
                                {/* <FormLabelAT>Emargency Exit Instruction</FormLabelAT> */}
                                <CKEditorClientRF label="Emergency Exit Instruction" name="emergency_exit_instruction"></CKEditorClientRF>
                            </Grid>

                        </Grid>
                        {/* </Box> */}
                    </Grid>
                    <Grid container sm={3.5} sx={{ height: "100%", display: "flex", justifyContent: "center", alignItems: "center" }}>

                        {props?.editIndex !== null && vRoomImageFilter?.length > 0 && (
                            <Grid md={5} sm={5} xs={5} sx={{
                                ...containerSpacing2CSS,
                                display: 'flex', justifyContent: 'center', alignItems: 'center'
                            }}>
                                <div {...getRootProps({ className: 'dropzone' })} style={{
                                    border: '2px dashed #007475',
                                    borderRadius: '4px',
                                    width: "200px",
                                    // padding: '20px',
                                    textAlign: 'center',
                                    cursor: 'pointer',
                                }}>
                                    <input {...getInputProps()} />
                                    {isDragActive ? <Typography fontSize={"sm"}>Drop the file here...</Typography> :
                                        <Typography fontSize={"sm"}>drag Emergency Exit Plan or click to select files...</Typography>}

                                </div>
                            </Grid>
                        )}
                        {props?.editIndex !== null && vRoomImageFilter?.map((x: { upload_document_id: number | null }, index: number) => (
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
                                    onClick={() => remove(index)}>
                                    <HighlightOffIcon sx={{ ...iconSize_15px, color: "red" }}
                                    ></HighlightOffIcon>
                                </IconButton>
                                <Image
                                    style={{ flex: '1 1 auto' }}
                                    src={`${x.upload_document_id !== null && x.upload_document_id > 0 ?
                                        getImageFormat('ROOMS', x?.upload_document_id) : null}`}
                                    alt="Rooms"
                                    width={50}
                                    height={50}
                                />
                                <Badge
                                    sx={{ zIndex: 0, position: "absolute", bottom: "10px" }}
                                    overlap="circular"
                                    anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                                    badgeContent={
                                        <label htmlFor={`${index}`}>
                                            <FileInput
                                                onChange={(e) => handleChange(e, index)}
                                                accept="image/*"
                                                id={`${index}`}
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
                        {(props?.editIndex === null || !vRoomImageFilter || vRoomImageFilter?.length === 0) && (
                            <Grid md={12} sm={12} xs={12} sx={{
                                ...containerSpacing2CSS,
                                display: 'flex', justifyContent: 'center', alignItems: 'center'
                            }}>
                                <div {...getRootProps({ className: 'dropzone' })} style={{
                                    border: '2px dashed #007475',
                                    borderRadius: '4px',
                                    width: "200px",
                                    textAlign: 'center',
                                    cursor: 'pointer',
                                }}>
                                    <input {...getInputProps()} />
                                    {isDragActive ? <p>Drop the file here...</p> :
                                        <p>drag Emergency Exit Plan or click to select files...</p>}

                                </div>
                            </Grid>
                        )}
                    </Grid>


                </Grid>
                <Grid container sx={containerSpacing2CSS}>

                    <Grid sm={12} xs={12} sx={{ display: 'flex', justifyContent: 'center', alignItems: "center", mt: "10px" }} gap={1}>
                        <Button
                            onClick={() => props?.setOpen(false)}
                            size="sm" startDecorator={<Close sx={iconSize_15px} />} variant="soft" color="danger">Close</Button>
                        {columns?.btn_room_submit?.column_visibility && (
                            <Grid md={12} xs={12} sm={12} >
                                <Button onClick={handleOnSubmit}
                                    startDecorator={<SaveIcon sx={iconSize_15px} />}>Submit</Button>
                            </Grid>
                        )}
                    </Grid>
                </Grid>

            </LayoutSet1>
        </FormProvider >
    )
}
export default React.memo(Hcs_building_room_master_segment);
Hcs_building_room_master_segment.displayName = "Hcs_building_room_master_segment"
