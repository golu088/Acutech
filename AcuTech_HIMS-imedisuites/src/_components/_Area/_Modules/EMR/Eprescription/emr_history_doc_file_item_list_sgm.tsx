import * as React from "react";
import {
  IconButton,
  Sheet,
  Table,
  Tooltip,
} from "@mui/joy";
import "@acutech_appearance/responsive_tabel.css";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import { downloadPdf, getImageFormat } from "@acutech_utils/appConstants";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { GetPDFEP } from "@acutech_WEP_GLOBAL/SYM/sym_all_uploaded_documentsWEB/sym_all_uploaded_documentsWEB";
import { toast } from "react-toastify";
import { IDocumentUpload } from "./IEmr_patient_prescription_history";

interface IUploadDocumentList {
  upload_document_id: number;
  ref_id: string;
}
interface IProps {
  itemList?: IDocumentUpload[];
}



const CustomPdfRender = React.memo(({item}:{item:IDocumentUpload})=>{

  const[isLoading,setIsLoading] = React.useState(false);

  const onHandleDownloadPdf = async (item:IDocumentUpload)=>{

    try {
      setIsLoading(true);
      let id = item?.upload_document_id;

      if(id && id > 0){
        let Pdfdata = await GetPDFEP({flag:'emr_patient_prescription_details',id:item?.upload_document_id as number});
        const url = URL.createObjectURL(Pdfdata.body as Blob);
        downloadPdf({ pdfUrl: url, fileName: item?.document_name ??  item?.file_name ?? "document" });
      }else{
        toast?.error("File not found. Please try again");
      }
    } catch (error) {
      toast?.error("Something went wrong.");
    }finally{
      setIsLoading(false);
    }

  }

  return(
    <Tooltip title="Download PDF">
    <IconButton loading={isLoading}  size="sm" onClick={()=>{
     onHandleDownloadPdf(item);
   }}>
     <PictureAsPdfIcon  color="error" fontSize="medium" />
   </IconButton>
  </Tooltip>
  )
})

CustomPdfRender.displayName = 'CustomPdfRender';

const Emr_history_doc_file_item_list_sgm = (
  {
    itemList
  }: IProps & {
    ref?: React.RefObject<unknown>;
  }
) => {
  const [stripe, setStripe] = React.useState("odd");

  interface ISetSegmentProps{
    isImagePreview:boolean,
    imageUrl?:any
  }

  const [segmentProps,setSegmentProps] = React.useState<ISetSegmentProps>({
    isImagePreview:false
  })

  const onHandlePreviewImage = (src:any) =>{
    setSegmentProps((prev)=>({...prev,isImagePreview:true,imageUrl:src}));
  }

  return (
    <React.Fragment>
      <Sheet
        // sx={{
        //   overflowY: "hidden",
        //   overflowX: "scroll",
        // }}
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
            },
            '& .doc':{
              textAlign: {
                xs: 'right !important',
                md: 'center !important',
              },
            }
          }}
          borderAxis="both"
        >
          <thead>
            <tr>
              <th className="doc" scope="col" style={{ width: 50 }}>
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

          
            </tr>
          </thead>

          <tbody>
            {itemList &&
              itemList?.map((item: IDocumentUpload, index) => {

                const imageSrc = getImageFormat(
                        "emr_patient_prescription_details",
                        Number(item?.upload_document_id),
                        ""
                      );                    

                return (
                  <tr
                    className="table-row"
                    key={`${item?.document_type?.document_type_name}_${item?.document_name}_${item?.file_name}`}
                  >
                    <td
                    className="doc"
                      scope="row"
                      data-label="SL No."
                      style={{ textAlign: "center" }}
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
                      scope="row"
                      className="doc"
                      data-label="Document"
                      style={{ textAlign: "center" }}
                    >
                      {item?.file_type?.startsWith("image/") ? (
                       <Tooltip arrow title="Click To View Image">
                        <IconButton  size="sm"   onClick={() => {
                            onHandlePreviewImage(imageSrc);
                          }}>
                        <img
                          src={imageSrc}
                          alt="Preview"
                          style={{
                            width: 20,
                            height: 20,
                            borderRadius: 4,
                            objectFit: "cover",
                          }}
                         
                        />
                        </IconButton>
                       </Tooltip>
                      ) : (
                       <CustomPdfRender 
                       item={item}></CustomPdfRender>
                      )}
                    </td>

                  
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
            disableSwipeNavigation:true
          }}
          slides={[{ src: segmentProps?.imageUrl }]}
        />
      )}
    </React.Fragment>
  );
};

export default React.memo(Emr_history_doc_file_item_list_sgm);
Emr_history_doc_file_item_list_sgm.displayName = "Emr_history_doc_file_item_list_sgm";
