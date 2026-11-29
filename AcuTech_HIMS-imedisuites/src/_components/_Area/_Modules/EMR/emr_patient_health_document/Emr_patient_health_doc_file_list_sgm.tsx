import * as React from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Checkbox,
  CircularProgress,
  IconButton,
  Sheet,
  Stack,
  Table,
  Tooltip,
  Typography,
} from "@mui/joy";
import "@acutech_appearance/responsive_tabel.css";
import { CSSEditIconBtn1 } from "@acutech_appearance/customStyle";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import DownloadIcon from "@mui/icons-material/Download";
import {
  arrow,
  autoUpdate,
  flip,
  FloatingArrow,
  FloatingFocusManager,
  FloatingPortal,
  offset,
  shift,
  useClick,
  useDismiss,
  useFloating,
  useInteractions,
  useRole,
} from "@floating-ui/react";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import CloseIcon from "@mui/icons-material/Close";
import DoneIcon from "@mui/icons-material/Done";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import { downloadPdf, getImageFormat } from "@acutech_utils/appConstants";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { GetPDFEP } from "@acutech_WEP_GLOBAL/SYM/sym_all_uploaded_documentsWEB/sym_all_uploaded_documentsWEB";
import { toast } from "react-toastify";
import Image from "next/image";
import { IDocumentList } from "./emr_patient_health_doc_file_upload_sgm";
import { UpdateDeleteUploadedDocumentsEP } from "@acutech_WEP_GLOBAL/EMR/emr_health_documentWEB/emr_health_documentWEB";
import { IHealthDocPermission } from "./iemr_patient_health_document";
interface IUploadDocumentList {
  upload_document_id: number;
  ref_id: string;
}

const ARROW_WIDTH = 15;
const ARROW_HEIGHT = 10;


const CustomPdfRender = React.memo(({ item, uploadDocumentList, upload_table_name }: { item: IDocumentList, uploadDocumentList: IUploadDocumentList[], upload_table_name: string }) => {

  const [isLoading, setIsLoading] = React.useState(false);

  const onHandleDownloadPdf = async (item: IDocumentList) => {

    try {
      setIsLoading(true);
      let id = item?.upload_document_id;

      if (Number(id ?? 0) < 1) {
        const obj = uploadDocumentList && uploadDocumentList?.find((x) => x?.ref_id === item?.ref_id);
        id = obj?.upload_document_id ?? 0;
      }

      if (id && id > 0) {
        let Pdfdata = await GetPDFEP({ flag: upload_table_name, id: item?.upload_document_id });
        const url = URL.createObjectURL(Pdfdata.body as Blob);
        downloadPdf({ pdfUrl: url, fileName: item?.document_name ?? item?.file_name ?? "document" });
      } else {
        toast?.error("File not found. Please try again");
      }
    } catch (error) {
      toast?.error("Something went wrong.");
    } finally {
      setIsLoading(false);
    }

  }

  return (
    <Tooltip title="Download PDF">
      <IconButton loading={isLoading} size="sm" onClick={() => {
        onHandleDownloadPdf(item);
      }}>
        <PictureAsPdfIcon color="error" fontSize="medium" />
      </IconButton>
    </Tooltip>
  )
})

CustomPdfRender.displayName = 'CustomPdfRender';

interface IProps {
  itemList?: IDocumentList[];
  onHandleRowSelected?: (data: IDocumentList) => void;
  selectedItemRow?: IDocumentList;
  removeItemByIndex: (removeIndex: number) => void;
  disabled?: boolean;
  uploadDocumentList: IUploadDocumentList[] | undefined;
  upload_table_name: string;
  refreshDocumentList: () => void;
  getPermission: IHealthDocPermission;
}

const Emr_patient_health_doc_file_list_sgm = ({
  ref,
  onHandleRowSelected,
  selectedItemRow,
  itemList,
  removeItemByIndex,
  disabled = false,
  uploadDocumentList,
  upload_table_name,
  refreshDocumentList,
  getPermission
}: IProps & {
  ref?: React.RefObject<unknown>;
}) => {
  const [stripe, setStripe] = React.useState("odd");

  console.log('itemList-setStripe-', itemList);


  const [segmentProperty, setSegmentProperties] = React.useState({
    isDeletePopoverVisible: false,
    removeIndex: 0,
  });

  const arrowRef = React.useRef(null);

  const { refs, floatingStyles, context, middlewareData } = useFloating({
    open: segmentProperty?.isDeletePopoverVisible,
    middleware: [
      offset(5),
      flip({ fallbackAxisSideDirection: "end", crossAxis: true }),
      shift(),
      arrow({
        element: arrowRef,
      }),
    ],
    whileElementsMounted: autoUpdate,
  });

  const org_popover_click = useClick(context);
  const org_popover_dismiss = useDismiss(context);
  const org_popover_role = useRole(context);

  const { getReferenceProps, getFloatingProps } = useInteractions([
    org_popover_click,
    org_popover_dismiss,
    org_popover_role,
  ]);

  const handleOnEdit = React.useCallback((item: IDocumentList) => {
    onHandleRowSelected && onHandleRowSelected(item);
  }, []);

  const handleonRemoveRemoveMedicine = () => {
    const removeIndex = segmentProperty?.removeIndex;
    removeItemByIndex && removeItemByIndex(removeIndex);
    setSegmentProperties((prev) => ({
      ...prev,
      isDeletePopoverVisible: false,
      removeIndex: 0,
    }));
  };


  interface ISetSegmentProps {
    isImagePreview: boolean,
    imageUrl?: any
  }

  const [segmentProps, setSegmentProps] = React.useState<ISetSegmentProps>({
    isImagePreview: false
  })

  const onHandlePreviewImage = (src: any) => {
    setSegmentProps((prev) => ({ ...prev, isImagePreview: true, imageUrl: src }));
  }


  const handleDownloadFile = async (item: IDocumentList) => {
    try {
      let blob: Blob | undefined;
      let fileName =
        item?.file_name ??
        item?.document_name ??
        "document";
      if (item?.file_type?.startsWith("image/")) {
        if (Number(item?.upload_document_id) !== 0) {
          const imageUrl = getImageFormat(
            upload_table_name,
            Number(item?.upload_document_id),
            ""
          );
          const res = await fetch(imageUrl);
          blob = await res.blob();
        } else if (item?.selected_file) {
          blob = item.selected_file;
        }
      }
      else {
        let id = item?.upload_document_id;

        if (Number(id ?? 0) < 1) {
          const obj = uploadDocumentList?.find(
            (x) => x?.ref_id === item?.ref_id
          );
          id = obj?.upload_document_id ?? 0;
        }

        if (!id || id < 1) {
          toast.error("File not found.");
          return;
        }

        const pdfRes = await GetPDFEP({
          flag: upload_table_name,
          id,
        });

        blob = pdfRes.body as Blob;
      }

      if (!blob) {
        toast.error("Unable to download file.");
        return;
      }
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    } catch (error) {
      toast.error("Download failed.");
    }
  };

  const handleDeleteDocument = async (item: IDocumentList, index: number) => {
    try {
      const payload = { upload_document_id: item.upload_document_id };

      const res = await UpdateDeleteUploadedDocumentsEP(JSON.stringify(payload), "DELETE");

      if (res?.action === "success") {
        toast.success(res?.title ?? "Document deleted");
        refreshDocumentList();
      } else {
        toast.error(res?.title ?? "Delete failed");
      }
    } catch {
      toast.error("Delete failed");
    } finally {
      setSegmentProperties((prev) => ({
        ...prev,
        isDeletePopoverVisible: false,
        removeIndex: 0,
      }));
    }
  };

  return (
    <React.Fragment>
      <Sheet
        sx={{
          overflowY: "hidden",
          overflowX: "scroll",
        }}
      >
        <Table
          className="list_table"
          stickyHeader
          stripe={stripe}
          size="sm"
          sx={{
            borderCollapse: "collapse",
            borderRadius: "100px",
            "& th": {
              backgroundColor: "var(--Main-Header-Background)",
              color: "white",
              minHeight: 0,
              height: "0.4rem",
              fontSize: "11px",
              padding: "3px",
            },
            "& td": {
              height: "unset !important",
              paddingLeft: '10px'
            },
            '& .doc': {
              textAlign: {
                xs: 'right !important',
                md: 'center !important',
              },
            },
            '& .action': {
              paddingBottom: {
                xs: '13px !important',
                md: '2px !important',
              },
            }
          }}
          borderAxis="both"
        >
          <thead>
            <tr>
              <th className="doc" scope="col" style={{ width: 50, textAlign: "center" }}>
                SL No.
              </th>
              <th scope="col" style={{ minWidth: 200 }}>
                Document Type
              </th>
              <th scope="col" style={{ minWidth: 200 }}>
                Document Name
              </th>

              <th scope="col" style={{ minWidth: 200 }}>
                File Name
              </th>

              <th className="doc" scope="col" style={{ width: 100, textAlign: "center" }}>
                Document
              </th>

              {disabled !== true && (
                <th className="action" scope="col" style={{ width: 120 }}>
                  Action
                </th>
              )}
            </tr>
          </thead>

          <tbody>
            {itemList &&
              itemList?.map((item: IDocumentList, index) => {
                const isSelected = selectedItemRow?.ref_id === item?.ref_id;

                const style: React.CSSProperties = {
                  backgroundColor: isSelected
                    ? "var(--Highlighter-Background)"
                    : undefined,
                  color: "var(--Highlighter-Foreground-Color)",
                };

                const imageSrc =
                  Number(item?.upload_document_id) !== 0
                    ? getImageFormat(
                      upload_table_name,
                      Number(item?.upload_document_id),
                      ""
                    )
                    : URL.createObjectURL(item?.selected_file);

                console.log('imageSrc---', imageSrc);


                return (
                  <tr
                    className="table-row"
                    key={`${item?.document_type?.document_type_name}_${item?.document_name}_${item?.upload_document_id}`}
                    style={isSelected === true ? style : undefined}
                  >
                    <td
                      className="doc"
                      scope="row"
                      data-label="SL No."

                    >
                      {index + 1}
                    </td>

                    <td scope="row" data-label=" Document Type">
                      {item?.document_type?.document_type_name}
                    </td>

                    <td scope="row" data-label=" Document Name">
                      {item?.document_name}
                    </td>

                    <td scope="row" data-label=" File Name">
                      {item?.file_name}
                    </td>

                    <td
                      className="doc"
                      scope="row"
                      data-label="Document"
                      style={{ textAlign: "center" }}
                    >
                      {item?.file_type?.startsWith("image/") ? (
                        <Tooltip arrow title="Click To View Image">
                          <IconButton size="sm" onClick={() => {
                            onHandlePreviewImage(imageSrc);
                          }}>
                            <Image
                              src={imageSrc}
                              alt="Preview"
                              width={20}
                              height={20}
                              style={{
                                borderRadius: 4,
                                objectFit: "cover",
                              }}

                            />
                          </IconButton>
                        </Tooltip>
                      ) : (
                        <CustomPdfRender
                          item={item}
                          uploadDocumentList={uploadDocumentList as IUploadDocumentList[]}
                          upload_table_name={upload_table_name}
                        ></CustomPdfRender>
                      )}
                    </td>

                    {disabled !== true && (
                      <td className="action" scope="row" data-label="Action">
                        <Stack
                          direction={"row"}
                          style={{
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                          spacing={1}
                        >
                          <Stack
                            direction={"row"}
                            spacing={2}
                            style={{ textAlign: "start" }}>

                            {getPermission.print_allowed && (
                              <Tooltip title="Download">
                                <IconButton
                                  sx={CSSEditIconBtn1}
                                  size="sm"
                                  variant="soft"
                                  color="success"
                                  onClick={() => handleDownloadFile(item)}
                                >
                                  <DownloadIcon sx={{ ...iconSize_15px }} />
                                </IconButton>
                              </Tooltip>
                            )}

                            {getPermission.update_allowed && (
                              <Tooltip title={"Edit"}>
                                <IconButton
                                  sx={CSSEditIconBtn1}
                                  onClick={() => {
                                    handleOnEdit({
                                      ...item,
                                      selectedIndex: index,
                                    });
                                  }}
                                  size="sm"
                                  variant="soft"
                                  color="primary"
                                >
                                  <EditIcon sx={{ ...iconSize_15px }} />
                                </IconButton>
                              </Tooltip>
                            )}

                            {getPermission.delete_allowed && (
                              <Tooltip title={"Delete"}>
                                <IconButton
                                  sx={CSSEditIconBtn1}
                                  ref={
                                    segmentProperty.removeIndex === index
                                      ? refs.setReference
                                      : null
                                  }
                                  onClick={() => {
                                    setSegmentProperties((prev) => ({
                                      ...prev,
                                      isDeletePopoverVisible: true,
                                      removeIndex: index,
                                    }));
                                  }}
                                  size="sm"
                                  variant="soft"
                                  color="danger"
                                >
                                  <DeleteIcon sx={{ ...iconSize_15px }} />
                                </IconButton>
                              </Tooltip>
                            )}

                            {segmentProperty?.isDeletePopoverVisible ===
                              true && (
                                <FloatingFocusManager
                                  context={context}
                                  modal={false}
                                >
                                  <FloatingPortal>
                                    <div
                                      style={{ zIndex: 999999, ...floatingStyles }}
                                      ref={refs.setFloating}
                                      {...getFloatingProps()}
                                    >
                                      <Card
                                        variant="soft"
                                        color="primary"
                                        sx={{
                                          display: "flex",
                                          justifyContent: "center",
                                        }}
                                      >
                                        <FloatingArrow
                                          fill="#c7dff7"
                                          ref={arrowRef}
                                          context={context}
                                          width={ARROW_WIDTH}
                                          height={ARROW_HEIGHT}
                                        />
                                        <CardContent orientation="vertical">
                                          <CardContent>
                                            <Alert
                                              size="sm"
                                              startDecorator={
                                                <WarningAmberIcon fontSize="small" />
                                              }
                                            >
                                              Are you sure to Remove this Item?
                                            </Alert>
                                          </CardContent>
                                        </CardContent>

                                        <CardActions
                                          sx={{
                                            display: "flex",
                                            justifyContent: "flex-end",
                                          }}
                                        >
                                          <Button
                                            size="sm"
                                            color="danger"
                                            variant="soft"
                                            onClick={() => {
                                              setSegmentProperties((prev) => ({
                                                ...prev,
                                                isDeletePopoverVisible: false,
                                                removeIndex: 0,
                                              }));
                                            }}
                                            startDecorator={
                                              <CloseIcon
                                                sx={{ ...iconSize_15px }}
                                              />
                                            }
                                          >
                                            No
                                          </Button>
                                          <Button
                                            size="sm"
                                            onClick={() => {
                                              const item = itemList?.[segmentProperty.removeIndex];
                                              if (item) {
                                                handleDeleteDocument(item, segmentProperty.removeIndex);
                                              }
                                            }}
                                            startDecorator={
                                              <DoneIcon
                                                sx={{ ...iconSize_15px }}
                                              />
                                            }
                                          >
                                            Yes
                                          </Button>
                                        </CardActions>
                                      </Card>
                                    </div>
                                  </FloatingPortal>
                                </FloatingFocusManager>
                              )}
                          </Stack>
                        </Stack>
                      </td>
                    )}
                  </tr>
                );
              })}
          </tbody>
        </Table>
      </Sheet>

      {segmentProps?.isImagePreview === true && (
        <Lightbox
          open={segmentProps?.isImagePreview}
          close={() => {
            setSegmentProps((prev) => ({
              ...prev,
              isImagePreview: false,
              imageUrl: undefined,
            }));
          }}
          controller={{
            disableSwipeNavigation: true
          }}
          slides={[{ src: segmentProps?.imageUrl }]}
        />
      )}
    </React.Fragment>
  );
};

export default React.memo(Emr_patient_health_doc_file_list_sgm);
Emr_patient_health_doc_file_list_sgm.displayName = "Emr_patient_health_doc_file_list_sgm";