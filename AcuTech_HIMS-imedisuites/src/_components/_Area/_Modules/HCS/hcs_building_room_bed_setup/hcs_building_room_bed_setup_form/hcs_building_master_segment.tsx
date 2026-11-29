'use client'
import * as React from "react";
import InputRF from '@acutech_lib/InputRF';
import TextAreaRF from '@acutech_lib/TextAreaRF';
import { Box, Button, Grid, Typography } from '@mui/joy';
import { FieldErrors, FormProvider, useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { useBuildingSection } from './hcs_building_room_bed_setup_section_store';
import LayoutSet1 from '../../../../../_Layouts/LayoutSet1';
import { IBuildingFormTabDetails } from './Ihcs_building_room_bed_setup_section';
import { v4 as uuidv4 } from "uuid";
import * as allVs from '@acutech_utils/validationSchema';
import BusinessIcon from '@mui/icons-material/Business';
import { useDropzone } from "react-dropzone";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import CloseIcon from '@mui/icons-material/Close';
import { iconSize_15px } from "@acutech_appearance/iconSize";
import { Close } from "@mui/icons-material";
import SaveIcon from '@mui/icons-material/Save';
import { getImageFormat } from "@acutech_utils/appConstants";
import { GetBuildingDetailsEP } from "@acutech_WEP_MASTER/HCS/hcs_buildingsWEB/hcs_buildingsWEB";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import { experimentalStyled as styled } from "@mui/material/styles";
import Badge from "@mui/material/Badge";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import HighlightOffIcon from '@mui/icons-material/HighlightOff';
import { InsertAllDocumentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_all_uploaded_documentsWEB/sym_all_uploaded_documentsWEB";
import { IconButton } from "@mui/material";
import { ImmutableObject } from "@hookstate/core";
import { AxiosCore } from "@acutech_WEP/Base/baseEndPoints";
import Image from "next/image";

type AdditionalFieldType = 'BUILDINGCODE' | 'BUILDINGNAME' | 'BUILDINGNUMBER' | 'NO_OF_FLOOR' | 'FULL_ADDRESS'
interface UploaderProps {
    alt?: string; // Add this line
    src: string;
    component: string;
    className: string;
    children: React.ReactNode;
}
interface IProps {
    editIndex: number | null;
    setEditIndex: React.Dispatch<React.SetStateAction<number | null>>
    tab_building_master: IBuildingFormTabDetails | undefined
    setOpen: React.Dispatch<React.SetStateAction<boolean>>;
    addRow: (newRow: IBuildingPopupDefault) => void;
    // rows: IBuildingPopupDefault

    // Add other props if needed
}
interface IImg {
    building_reference_id: string | undefined;
    upload_document_id: number | null;
    document_name: string | undefined;
    document_description: string | undefined;
    building_id: number | null;
    status: boolean

}
export interface IBuildingPopupDefault {
    building_reference_id: string,
    building_id?: number,
    txt_building_code?: string | undefined
    txt_building_name?: string | undefined
    txt_building_number?: string | number | null | undefined
    txt_no_of_floor?: string | number | null | undefined
    txt_full_address?: string | undefined
    upload_documents?: IImg[]
}
const initValues: IBuildingPopupDefault = {
    building_reference_id: "",
    building_id: 0,
    txt_building_code: "",
    txt_building_name: '',
    txt_building_number: "",
    txt_no_of_floor: "",
    txt_full_address: '',
    upload_documents: [],
}
const Hcs_building_master_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const [buildingImg, setBuildingImg] = React.useState<IImg[]>([])
    const [updateImg, setUpdateImg] = React.useState(false)
    const vImageFilter = buildingImg?.filter((x) => x.status === true)
    console.log("vImageFilter", vImageFilter);

    const buildingSectionStore = useBuildingSection();
    const storeBuildingList = React.useMemo(() => buildingSectionStore.getBuildingDetails(),
        [buildingSectionStore.getBuildingDetails]);


    const tab_building_master = props?.tab_building_master;
    const columns = props?.tab_building_master?.columns;
    console.log('buildingProps', columns);
    const formMethods = useForm({
        defaultValues: initValues
    });
    const inputRef = React.useRef<HTMLInputElement | null>(null);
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

    const vBuilding = getValues();
    console.log('vBuilding..', vBuilding);
    const FileInput = styled("input")({
        display: "none",
    });
    const Uploader: React.FC<UploaderProps> = styled(IconButton)(({ theme }) => ({
        width: 2,
        height: 2,
        border: `2px solid ${theme.palette.background.paper}`,
    })) as React.FC<Omit<UploaderProps, 'className'>>;
    function handleChange(e: React.ChangeEvent<HTMLInputElement>, index: number) {
        if (e.target.files) {
            handleOnImageUpdate(e.target.files[0], index)
        } else {
            console.log("No file selected");
        }

    }

    const edit: ImmutableObject<IBuildingPopupDefault> | undefined = storeBuildingList && props.editIndex !== null ? storeBuildingList[props.editIndex] : undefined
    console.log("props.editIndex", edit?.upload_documents)

    const { data: buildingData, refetch: refechBuildingDetails } = useQuery({
        queryKey: ['buildingDataKey'],
        enabled: Number(edit?.building_id) > 0,
        queryFn: async () => {
            return await GetBuildingDetailsEP(Number(edit?.building_id), true)
        },
    })
    console.log("buildingData//", buildingData?.data);
    const queryClient = useQueryClient();
    React.useEffect(() => {
        if (props.editIndex === null && props.editIndex === undefined) {
            queryClient.removeQueries({
                queryKey: ['buildingDataKey'],
            });
        }
    }, [props.editIndex, queryClient]);
    // React.useEffect(() => {
    //     setBuildingImg([...vImageFilter])
    // }, [updateImg])
    React.useEffect(() => {
        setFocus("txt_building_code")
        if (props.editIndex !== null && props.editIndex !== undefined) {
            const resetData = {
                building_reference_id: edit?.building_reference_id,
                building_id: edit?.building_id,
                txt_building_code: edit?.txt_building_code ?? "",
                txt_building_name: edit?.txt_building_name ?? "",
                txt_building_number: edit?.txt_building_number ?? "",
                txt_no_of_floor: edit?.txt_no_of_floor ?? "",
                txt_full_address: edit?.txt_full_address ?? "",
                upload_documents: buildingImg
            };
            reset(resetData);
        }
        if (props.editIndex === null && !buildingImg) {
            reset({ ...initValues })
        }
    }, [props.editIndex, buildingData, buildingImg])

    const handleOnSubmit = async () => {
        // if (props.editIndex === null || props.editIndex === undefined) {
        await handleSubmit(

            async (param1: IBuildingPopupDefault) => {
                if (props.editIndex === null || props.editIndex === undefined) {
                    let vBuilding = param1;
                    const building_reference_id = uuidv4()
                    const building_id = Number(vBuilding?.building_id)
                    const newBuilding = {
                        building_reference_id: building_reference_id,
                        building_id: Number(building_id),
                        txt_building_code: vBuilding?.txt_building_code,
                        txt_building_name: vBuilding?.txt_building_name,
                        txt_building_number: vBuilding?.txt_building_number,
                        txt_no_of_floor: vBuilding?.txt_no_of_floor,
                        txt_full_address: vBuilding?.txt_full_address,
                        upload_documents: buildingImg?.map((x) => (
                            {
                                building_reference_id: building_reference_id,
                                upload_document_id: x?.upload_document_id,
                                document_description: "BUILDING",
                                building_id: building_id,
                                document_name: x?.document_name,
                                status: true,
                            }
                        ))
                    };
                    props?.addRow(newBuilding)
                    props?.setOpen(false)

                    buildingSectionStore.setBuildingDetails(newBuilding)

                    reset()
                } else {
                    const vBuilding = getValues();
                    console.log("vBuilding>>", vBuilding.upload_documents);
                    const building_reference_id = vBuilding.building_reference_id;
                    const updatedUploadDocuments = buildingImg?.map((document) => ({
                        ...document,
                        building_reference_id: building_reference_id,
                    })) || [];
                    vBuilding.upload_documents = updatedUploadDocuments
                    buildingSectionStore.updateBuildingDetails(vBuilding.building_reference_id, vBuilding);
                    props?.setOpen(false)
                    props?.setEditIndex(null)
                }
            },
            (param: FieldErrors<IBuildingPopupDefault>) => {
                const fieldError = Object.keys(param)[0] as unknown as IBuildingPopupDefault;
                const eProperty = fieldError as unknown as keyof FieldErrors<IBuildingPopupDefault>;
                toast.error(param[eProperty]?.message);
            }
        )();
    }

    const fieldValidations = React.useCallback((Flag: AdditionalFieldType) => {
        const defaultReturn = undefined;
        switch (Flag) {
            case "BUILDINGCODE": {
                return columns?.txt_building_code?.column_visibility ? {
                    ...allVs[columns?.txt_building_code?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_building_code?.column_display_name_1,
                            columns?.txt_building_code?.column_not_null)

                } : defaultReturn;
            }
            case 'BUILDINGNAME': {
                return columns?.txt_building_name?.column_visibility ? {
                    ...allVs[columns?.txt_building_name?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_building_name?.column_display_name_1,
                            columns?.txt_building_name?.column_not_null)


                } : defaultReturn;
            }
            case 'BUILDINGNUMBER': {
                return columns?.txt_building_number?.column_visibility ? {
                    ...allVs[columns?.txt_building_number?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_building_number?.column_display_name_1,
                            columns?.txt_building_number?.column_not_null)


                } : defaultReturn;
            }
            case 'NO_OF_FLOOR': {
                return columns?.txt_no_of_floor?.column_visibility ? {
                    ...allVs[columns?.txt_no_of_floor?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_no_of_floor?.column_display_name_1,
                            columns?.txt_no_of_floor?.column_not_null)

                } : defaultReturn;
            }
            case 'FULL_ADDRESS': {
                return columns?.txt_full_address?.column_visibility ? {
                    ...allVs[columns?.txt_full_address?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_full_address?.column_display_name_1,
                            columns?.txt_full_address?.column_not_null)


                } : defaultReturn
            }

        }
    }, [columns])
    const vReference = getValues("building_reference_id")
    console.log('vReference', vReference);
    const handleOnImageUpdate = async (file: File, AIndex: number) => {
        const vBuildingDetails = vImageFilter[AIndex]
        const formData = new FormData();
        console.log('uploadedFiles', [file]);
        formData.append('files', file);
        formData.append('reference_id', edit?.building_reference_id ?? "");
        formData.append('UploadDocumentId', `${vBuildingDetails?.upload_document_id}`);
        formData.append('SerialNumber', (AIndex + 1).toString());
        formData.append('UploadFromTable', 'hcs_buildings');
        formData.append('UploadFromTableId', `${vBuildingDetails?.building_id}`);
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
                setUpdateImg(!updateImg)
                const url = getImageFormat('BUILDINGS', response?.data[0]?.upload_document_id)
                const get = await fetch(url);
            }
        } catch (error) {
            toast.error("something went wrong");
        }
    };
    const handleImageUpload = async (files: File[]) => {
        const formData = new FormData();
        files.forEach((file, index) => {
            formData.append('files', file);
            formData.append('reference_id', vReference);
            formData.append('UploadDocumentId', "0");
            formData.append('SerialNumber', (index + 1).toString());
            formData.append('UploadFromTable', 'hcs_buildings');
            formData.append('UploadFromTableId', "0");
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
            setBuildingImg(prevState => [...prevState, ...response?.data]);
            console.log("response", response?.data)
        } catch (error) {
            toast.error("something went wrong");
        }
    };

    const [uploadedFiles, setUploadedFiles] = React.useState<File[]>([]);

    const onDrop = (file: File[]) => {
        setUploadedFiles(file);
        handleImageUpload(file);

    };

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
    });
    const index = props?.editIndex && props?.editIndex >= 0
    React.useEffect(() => {
        if (edit) {
            const vData = edit && edit?.upload_documents?.map((x: IImg) => (
                {
                    building_reference_id: x?.building_reference_id,
                    upload_document_id: x?.upload_document_id,
                    document_description: "BUILDING",
                    building_id: x?.building_id,
                    document_name: x?.document_name,
                    status: x?.status,
                }
            )) || []
            setBuildingImg(vData);
        }
    }, [index])


    const remove = async (AIndex: number) => {
        const updatedData = [...buildingImg];
        const imageToDelet = vImageFilter[AIndex];
        const imageIndexInAllStatus = updatedData.indexOf(imageToDelet);
        if (imageIndexInAllStatus !== -1) {
            updatedData[imageIndexInAllStatus].status = false;
        }
        setBuildingImg(updatedData);
    };
    console.log("buildingImg>>", buildingImg);
    return (

        <FormProvider {...formMethods}>
            <LayoutSet1
                widgetIcon={<BusinessIcon sx={{ color: '#007475' }}></BusinessIcon>}
                sx={{ margin: 0 }}
                title={tab_building_master?.tab_display_name_1}
                subtitle=''
                toolbar={
                    <CloseIcon onClick={() => props?.setOpen(false)}></CloseIcon>

                }
            >

                <Grid container md={12}
                    sx={{ ...containerSpacing2CSS, display: "flex", justifyContent: "center" }}
                >
                    {/* left item */}
                    <Grid container sm={8}>
                        <Box>
                            <Grid container sx={containerSpacing2CSS}>
                                {columns?.txt_building_code?.column_visibility && (
                                    <Grid sm={6} xs={12}>
                                        <InputRF label={columns?.txt_building_code?.column_display_name_1}
                                            name="txt_building_code" autoFocus
                                            title=''
                                            rules={fieldValidations('BUILDINGCODE')}
                                            isRequired={columns?.txt_building_code?.column_not_null}
                                        ></InputRF>
                                    </Grid>
                                )}

                                {columns?.txt_building_name?.column_visibility && (
                                    <Grid md={6} sm={6} xs={12}>
                                        <InputRF label='Building Name'
                                            name="txt_building_name"
                                            rules={fieldValidations('BUILDINGNAME')}
                                            isRequired={columns?.txt_building_name?.column_not_null}
                                            title='' ></InputRF>
                                    </Grid>
                                )}
                                {columns?.txt_building_name?.column_visibility && (
                                    <Grid md={6} sm={6} xs={12}>
                                        <InputRF label='Building Number'
                                            name="txt_building_number"
                                            title='' ></InputRF>
                                    </Grid>
                                )}
                                {columns?.txt_building_name?.column_visibility && (
                                    <Grid md={6} sm={6} xs={12}>
                                        <InputRF label='No Of Floor'
                                            name="txt_no_of_floor"
                                            title='' ></InputRF>
                                    </Grid>
                                )}
                                {columns?.txt_building_name?.column_visibility && (
                                    <Grid md={12} xs={12} sm={12}>
                                        <TextAreaRF label='Full Address'
                                            name="txt_full_address"
                                            title=''></TextAreaRF>
                                    </Grid>
                                )}

                            </Grid>
                        </Box>

                    </Grid>

                    {/* right item */}

                    <Grid container md={4} sm={4} sx={{ ...containerSpacing2CSS, height: "100%", display: "flex", justifyContent: "center", alignItems: "center" }}>
                        {props?.editIndex !== null && vImageFilter?.length > 0 && (
                            <Grid sm={6} xs={6} sx={{
                                ...containerSpacing2CSS,
                                display: 'flex', justifyContent: 'center', alignItems: 'center'
                            }}>
                                <div {...getRootProps({ className: 'dropzone' })} style={{
                                    border: '2px dashed #007475',
                                    borderRadius: '4px',
                                    width: "100%",
                                    textAlign: 'center',
                                    cursor: 'pointer',
                                }}>
                                    <input {...getInputProps()} />
                                    {isDragActive ? <Typography fontSize={"sm"}>Drop the file here...</Typography> :
                                        <Typography fontSize={"sm"}>drag building image or click to select files...</Typography>}

                                </div>
                            </Grid>
                        )}
                        {props?.editIndex !== null && vImageFilter?.map((x: { upload_document_id: number | null }, index: number) => (
                            <Grid key={x.upload_document_id} sm={3}
                                sx={{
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
                                    src={getImageFormat('BUILDINGS', Number(x.upload_document_id))}
                                    alt="Building"
                                    width={40}
                                    height={40}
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
                        {(props?.editIndex === null || !vImageFilter || vImageFilter?.length === 0) && (
                            <Grid sm={12} md={12} sx={{
                                ...containerSpacing2CSS,
                                display: 'flex', justifyContent: 'center', alignItems: 'center'
                            }}>
                                <div {...getRootProps({ className: 'dropzone' })} style={{
                                    border: '2px dashed #007475',
                                    borderRadius: '4px',
                                    width: "200px",
                                    height: "100px",
                                    textAlign: 'center',
                                    cursor: 'pointer',
                                }}>
                                    <input {...getInputProps()} />
                                    {isDragActive ? <Typography fontSize={"sm"}>Drop the file here...</Typography> :
                                        <Typography fontSize={"sm"}>drag building image or click to select files...</Typography>}

                                </div>
                            </Grid>
                        )}
                    </Grid>

                    <Grid sm={12} xs={12} sx={{ display: 'flex', justifyContent: 'center', alignItems: "center", mt: "10px" }} gap={1}>
                        <Button
                            onClick={() => props?.setOpen(false)}
                            size="sm" startDecorator={<Close sx={iconSize_15px} />} variant="soft" color="danger">Close</Button>
                        {columns?.txt_building_name?.column_visibility && (<Button onClick={handleOnSubmit}
                            startDecorator={<SaveIcon sx={iconSize_15px} />}>Submit</Button>
                        )}   </Grid>

                </Grid>

            </LayoutSet1>
        </FormProvider >

    )
}
export default React.memo(Hcs_building_master_segment);
Hcs_building_master_segment.displayName = "Hcs_building_master_segment"
