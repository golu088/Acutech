import * as React from "react";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import {
    Grid,
    IconButton,
    Option,
    Stack,
    styled,
    Tooltip,
    Button,
    Box,
    Typography,
    CircularProgress,
} from "@mui/joy";
import SelectRF from "@acutech_lib/SelectRF";
import { FormProvider, useForm } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import InputRF from "@acutech_lib/InputRF";
import { SxProps } from "@mui/joy/styles/types";
import { toast } from "react-toastify";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import { v4 as uuidv4 } from "uuid";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import CloseIcon from "@mui/icons-material/Close";
import UploadIcon from "@mui/icons-material/Upload";
import DownloadIcon from "@mui/icons-material/Download";
import { vsCheckSelect } from "@acutech_utils/validationSchema";
import { GetIdentityAgainstDocTypesEP } from "@acutech_WEP_GLOBAL/SYM/sym_documentWEB/sym_documentWEB";
import { IGetIdentityAgainstDocTypesEP } from "@acutech_WEP_GLOBAL/SYM/sym_documentWEB/Isym_documentWEB";
import { DocumentIcon } from "../../../_Svgs/CustomSvg";
import Emr_patient_health_doc_file_list_sgm from "./Emr_patient_health_doc_file_list_sgm";
import { InsertAllDocumentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_all_uploaded_documentsWEB/sym_all_uploaded_documentsWEB";
import { UpdateDeleteUploadedDocumentsEP } from "@acutech_WEP_GLOBAL/EMR/emr_health_documentWEB/emr_health_documentWEB";
import { GetPatientHealthDocumentPrintEP } from "@acutech_WEP/Report/EMR/emr_eprescription_printWEB/emr_eprescription_printWEB";
import { downloadPdf } from "@acutech_utils/appConstants";
import { IHealthDocPermission } from "./iemr_patient_health_document";
import InputFileUpload from "@acutech_lib/InputFileUpload";
const buttonSx: SxProps = {
    minHeight: "24.8px",
    height: "24.8px",
    alignSelf: "flex-end",
};
interface IDefaultValue {
    ddl_document_type_id: number;
    txt_document_name: string;
    txt_file_name: string;
    selected_file: File | null;
    upload_document_id: number | null;
}

const defaultValue: IDefaultValue = {
    ddl_document_type_id: 0,
    txt_document_name: "",
    txt_file_name: "",
    selected_file: null,
    upload_document_id: null,
};

export interface IDocumentList {
    upload_document_id: number;
    ref_id: string;
    document_type: {
        document_type_id: number;
        document_type_name: string;
    };
    document_name: string;
    file_name: string;
    selected_file: File;
    selectedIndex: number | null;
    file_type: string;
    file_path?: string;
}

interface ISegmentProperties {
    isLoading: boolean;
}

interface IProps {
    disabled?: boolean;
    defaultData: IDocumentList[];
    patient_encounter_id?: number;
    display_name?: string;
    expanded?: boolean;
    isHeaderLoading?: boolean;
    bill_type: "IPD" | "OPD";
    upload_table_name: string;
    isDocumentLoading: boolean;
    refreshDocumentList: () => void;
    getPermission: IHealthDocPermission;
}


const Emr_patient_health_doc_file_upload_sgm = (
    {
        ref,
        defaultData,
        patient_encounter_id,
        expanded = true,
        bill_type,
        disabled = false,
        isHeaderLoading = false,
        upload_table_name,
        isDocumentLoading,
        refreshDocumentList,
        getPermission
    }: IProps & { ref?: React.RefObject<unknown> }
) => {
    const fileUploadRef = React.useRef<{ reset: () => void } | null>(null);
    const [isLoading, setIsLoading] = React.useState(false);
    const [isEditMode, setIsEditMode] = React.useState(false);
    const [selectedItem, setSelectedItem] = React.useState<IDocumentList | null>(null);


    const formMethods = useForm<IDefaultValue>({
        mode: "onBlur",
        defaultValues: defaultValue,
    });

    const {
        getValues,
        reset,
        handleSubmit,
        setValue,
    } = formMethods;

    const [uploadDocumentList, setUploadDocumentList] =
        React.useState<{ upload_document_id: number; ref_id: string }[]>();
    const [segmentProperties, setSegmentProperties] =
        React.useState<ISegmentProperties>({
            isLoading: false,
        });


    const [itemList, setItemList] = React.useState<IDocumentList[]>();
    const [selectedRow, setSelectedRow] = React.useState<IDocumentList | null>();

    const { data: documentList } = useQuery<IGetIdentityAgainstDocTypesEP[]>({
        queryKey: ["GetIdentityAgainstDocTypesEP", "PatientHealthDocument"],
        queryFn: async () => {
            const res = await GetIdentityAgainstDocTypesEP(
                0,
                "",
                true,
                5,
                1
            );
            return res?.data as IGetIdentityAgainstDocTypesEP[];
        },
    });

    React.useEffect(() => {
        if (defaultData) setItemList(defaultData);
    }, [defaultData]);

    const onHandleClearAll = React.useCallback(() => {
        reset({ ...defaultValue });
        setSelectedItem(null);
        setIsEditMode(false);
        setSelectedRow(null);
        fileUploadRef.current?.reset();
    }, []);

    const hasAtLeastOneImage = React.useMemo(() => {
        return (
            defaultData?.some(
                (x) =>
                    x.file_type?.startsWith("image/") ||
                    /\.(jpg|jpeg|png|webp)$/i.test(x.file_name)
            ) ?? false
        );
    }, [defaultData]);


    const insertFile = async (x: IDocumentList) => {
        const formData = new FormData();

        const ref_Id = patient_encounter_id ?? 0;

        formData.append("files", x.selected_file);
        formData.append("reference_id", x.ref_id);
        formData.append("UploadDocumentId", `${x.upload_document_id ?? 0}`);
        formData.append("SerialNumber", "0");
        formData.append("UploadFromTable", upload_table_name);
        formData.append("UploadFromTableId", ref_Id.toString());
        formData.append("DocumentName", x.document_name);
        formData.append("DocumentDescription", x.selected_file.name);
        formData.append("CreationDate", new Date().toISOString());
        formData.append("DocumentType", x.selected_file.type);
        formData.append("CreatedBy", "1");
        formData.append("StatusNew", "1");
        formData.append("CreatedSessionId", "1");
        formData.append(
            "documentTypeId",
            x.document_type.document_type_id.toString()
        );
        formData.append("uploaded_form", "EMR/emr_patient_health_document");

        try {
            setIsLoading(true);
            const response = await InsertAllDocumentsEP(true, 1, 5, 1, formData);

             console.log("InsertAllDocumentsEP Response:", response);
            

            if (response?.action === "success") {
                const id = response?.data?.[0]?.upload_document_id;
                setUploadDocumentList([
                    ...(uploadDocumentList ?? []),
                    { upload_document_id: id, ref_id: x.ref_id },
                ]);
                setItemList([...(itemList ?? []), x]);
                reset(defaultValue);
                setSelectedRow(null);
                fileUploadRef.current?.reset();
                refreshDocumentList();
            } else {
                toast.error(response?.title);
            }
        } finally {
            setIsLoading(false);
        }
    };

    const onHandleAdd = async () => {
        await handleSubmit(async (param) => {
            if (!param.selected_file) {
                toast.error("Please Select File");
                return;
            }

            const docType = documentList?.find(
                (x) => x.identity_type_id === param.ddl_document_type_id
            );

            const data: IDocumentList = {
                upload_document_id: param.upload_document_id as number,
                ref_id: selectedRow?.ref_id ?? uuidv4(),
                document_type: {
                    document_type_id: param.ddl_document_type_id,
                    document_type_name: docType?.identity_type as string,
                },
                document_name: param.txt_document_name,
                file_name: param.txt_file_name,
                selected_file: param.selected_file,
                selectedIndex: null,
                file_type: param.selected_file.type,
            };

            insertFile(data);
        })();
    };

    const handleFileChange = (file: File | null) => {
        const preFileName = getValues().txt_file_name;

        if (file) {
            setValue("selected_file", file);
            if (!(preFileName && preFileName !== "")) {
                setValue("txt_file_name", file?.name);
            }
        } else {
            setValue("selected_file", null);
            if (!(preFileName && preFileName !== "")) {
                setValue("txt_file_name", "");
            }
        }
    };

    const onHandleRowSelected = (item: IDocumentList) => {
        setIsEditMode(true);
        setSelectedItem(item);

        reset({
            txt_document_name: item.document_name,
            txt_file_name: item.file_name,
            ddl_document_type_id: item.document_type?.document_type_id,
            upload_document_id: item.upload_document_id,
        });
    };


    const getHealthDocUrl = async () => {
        const pdfData = await GetPatientHealthDocumentPrintEP({
            patient_id:0,
            patient_encounter_id: patient_encounter_id ?? 0,
            argument_one:'',
            location_id:0,
            flag:'',
            json_filter:'',
            user_id:0,
            web_page_url: window.location.pathname.substring(1),
            report_code: "PATIENT_HEALTH_PRINT",
            status: true,
            org_id: 5,
            installation_id: 1,
        });

        return URL.createObjectURL(pdfData.body as Blob);
    };

    const onHandleDownloadAllImages = async () => {
        try {
            setSegmentProperties((prev) => ({ ...prev, isLoading: true }));

            const url = await getHealthDocUrl();

            downloadPdf({
                pdfUrl: url,
                fileName: "PatientHealthDocument",
            });
        } catch (error) {
            toast.error("Something went wrong. Please try again.");
        } finally {
            setSegmentProperties((prev) => ({ ...prev, isLoading: false }));
        }
    };



    const onHandleUpdate = async () => {
        try {
            setIsLoading(true);
            const payload = {
                upload_document_id: selectedItem?.upload_document_id,
                document_name: getValues().txt_document_name,
                file_name: getValues().txt_file_name,
                document_type_id: getValues().ddl_document_type_id,
            };

            const res = await UpdateDeleteUploadedDocumentsEP(
                JSON.stringify(payload),
                "UPDATE"
            );

            if (res?.action === "success") {
                toast.success(res?.title ?? "Updated successfully");

                setIsEditMode(false);
                setSelectedItem(null);
                reset(defaultValue);
                fileUploadRef.current?.reset();
                refreshDocumentList();
            } else {
                toast.error(res?.title ?? "Update failed");
            }
        } catch {
            toast.error("Update failed");
        } finally {
            setIsLoading(false);
        }
    };


    return (
        <LayoutSet2
            title={"Patient Health Documents"}
            expanded={expanded}
            widgetIcon={<DocumentIcon fontColor="#077263" fontSize="xs" />}
            toolbar={

               ( hasAtLeastOneImage && getPermission.download_allowed )  &&
                <Stack direction="row" spacing={2}
                    about="accordionToolbarContainer"
                    padding={'3px'}
                >
                    <Button

                        startDecorator={<DownloadIcon />}
                        loading={segmentProperties.isLoading}
                        onClick={onHandleDownloadAllImages}
                    >
                        Download All Images
                    </Button>
                </Stack>
            }
        >
            <FormProvider {...formMethods}>
                <Grid container spacing={2}>

                    {(disabled !== true && getPermission.add_allowed === true) && (
                        <Grid container xs={12}>
                            <Grid xs={12} sm={6} md={2}>
                                <SelectRF
                                    name="ddl_document_type_id"
                                    label={"Document Type"}
                                    isRequired
                                    rules={{ ...vsCheckSelect("Document Type", true) }}
                                >
                                    <Option value={0}>{"--Select--"}</Option>
                                    {documentList &&
                                        documentList?.map((x: IGetIdentityAgainstDocTypesEP) => (
                                            <Option
                                                key={x?.identity_type_id}
                                                value={x?.identity_type_id}
                                            >
                                                {x?.identity_type}
                                            </Option>
                                        ))}
                                </SelectRF>
                            </Grid>

                            <Grid xs={12} sm={6} md={2.5}>
                                <InputRF
                                    // ref={itemRef}
                                    name="txt_document_name"
                                    label={"Document Name"}
                                ></InputRF>
                            </Grid>

                            {!isEditMode && (
                                <Grid
                                    xs={12}
                                    sm={6}
                                    md={1.9}
                                    sx={{ display: "flex", alignItems: "flex-end" }}
                                >
                                    <InputFileUpload
                                        ref={fileUploadRef}
                                        onFileChange={handleFileChange}
                                    ></InputFileUpload>
                                </Grid>
                            )}


                            <Grid xs={12} sm={6} md={2.5}>
                                <InputRF name="txt_file_name" label={"File Name"}></InputRF>
                            </Grid>

                            <Grid
                                xs={12}
                                sm={6}
                                md={2}
                                sx={{
                                    display: "flex",
                                    justifyContent: "center",
                                }}
                            >
                                <Stack
                                    sx={{
                                        flexDirection: "row",
                                        justifyContent: "space-around",
                                        columnGap: "10px",
                                        width: "100%",
                                    }}
                                >
                                    <Tooltip
                                        arrow
                                        title={
                                            isEditMode ? "Update Item" : "Add To List"
                                        }
                                    >
                                        <Button
                                            loading={isLoading}
                                            size="sm"
                                            color="primary"
                                            variant="solid"
                                            sx={{
                                                ...buttonSx,
                                                paddingLeft: "10px",
                                                paddingRight: "10px",
                                            }}
                                            onClick={isEditMode ? onHandleUpdate : onHandleAdd} startDecorator={
                                                <React.Fragment>
                                                    {isEditMode ? (
                                                        <EditIcon sx={{ fontSize: "13px" }}></EditIcon>
                                                    ) : (
                                                        <AddIcon></AddIcon>
                                                    )}
                                                </React.Fragment>
                                            }
                                        >
                                            {isEditMode ? (
                                                <React.Fragment>{"Update"}</React.Fragment>
                                            ) : (
                                                <React.Fragment>{"Add"}</React.Fragment>
                                            )}
                                        </Button>
                                    </Tooltip>

                                    <Tooltip arrow title="Clear All">
                                        <IconButton
                                            variant="soft"
                                            color="danger"
                                            sx={buttonSx}
                                            onClick={onHandleClearAll}
                                        >
                                            <ClearAllIcon></ClearAllIcon>
                                        </IconButton>
                                    </Tooltip>
                                </Stack>
                            </Grid>
                        </Grid>
                    )}

                    {(isDocumentLoading) && (
                        <Grid xs={12}
                            sx={{
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                justifyContent: "center",
                                gap: 1,
                            }}
                        >
                            <CircularProgress size="sm" />
                            <Typography level="body-xs">
                                Loading documents...
                            </Typography>
                        </Grid>
                    )}

                    {/* {disabled === true &&
                        (Number(itemList?.length ?? 0) < 1 && isHeaderLoading === false) && (
                            <Grid xs={12} sx={{ display: 'flex', justifyContent: 'center' }}>
                                <Typography level="body-md" color="danger">Document Not Available.</Typography>
                            </Grid>
                        )} */}

                    {(itemList && itemList.length > 0 && getPermission.view_allowed === true) && (
                        <Grid xs={12}>
                            <Emr_patient_health_doc_file_list_sgm
                                itemList={itemList}
                                onHandleRowSelected={onHandleRowSelected}
                                selectedItemRow={selectedRow as IDocumentList}
                                removeItemByIndex={(i) =>
                                    setItemList((prev) => prev?.filter((_, idx) => idx !== i))
                                }
                                uploadDocumentList={uploadDocumentList}
                                upload_table_name={upload_table_name}
                                refreshDocumentList={refreshDocumentList}
                                getPermission={getPermission}
                            />
                        </Grid>
                    )}
                </Grid>
            </FormProvider>
        </LayoutSet2>
    );
};

export default React.memo(Emr_patient_health_doc_file_upload_sgm);
Emr_patient_health_doc_file_upload_sgm.displayName =
    "Emr_patient_health_doc_file_upload_sgm";
