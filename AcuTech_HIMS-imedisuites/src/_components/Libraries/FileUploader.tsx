// file uploader
//@ts-nocheck
//@ts-ignore
import { Box, Grid } from "@mui/joy";
import React, { useState } from "react";
import { useDropzone } from "react-dropzone";
import "@acutech_appearance/drop_zone.css";
import { v4 as uuidv4 } from "uuid";
import Image from "next/image";

export interface IFileUploader {
  base_64?: string;
  blob_url?: string | null;
  file_name?: string;
  file_reference_id?: string;
  file_type?: string;
  uploaded_on?: Date;
}

interface Props {
  margin_top?: string,
  height?: string,
  reference_file_id?: string,
  onFilesChange?: (files: IFileUploader[]) => void
  accept?: Record<string, string[]> | null;
  multiple?:boolean;
}
const thumbsContainer = {
  display: "flex",
  flexDirection: "row",
  flexWrap: "wrap",
  marginTop: '-71px',
  zIndex: 1
};

const img = {
  display: "block",
  width: "auto",
  height: "100%",
};

const baseStyle = {
  flex: 1,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  padding: "20px",
  borderWidth: 2,
  borderRadius: 2,
  borderColor: "#eeeeee",
  borderStyle: "dashed",
  backgroundColor: "#fafafa",
  color: "#bdbdbd",
  outline: "none",
  transition: "border .24s ease-in-out",
};

const closes = {
  position: "relative",
  top: "1px",
  left: "50px",
  color: "red",
  backgroundColor: "white",
  borderRadius: "50%",
  height: "3px",
  width: "3px",
  cursor: "pointer",
  padding: "2px",
  fontSize: '12px'
};

const thumb = {
  display: "inline-flex",
  borderRadius: 2,
  border: "1px solid #eaeaea",
  marginBottom: 8,
  marginRight: 8,
  width: 90,
  height: 90,
  padding: 4,
  boxSizing: "border-box",
};

const thumbInner = {
  display: "flex",
  minWidth: 0,
  overflow: "hidden",
};

const image = {
  position: "relative",
};

const FileUploader: React.FC<Props> = (props) => {

  const {accept =  undefined,multiple = true } = props;

  const [files, setFiles] = useState<[]>([]);
  const { getRootProps, getInputProps } = useDropzone({
    accept: accept,
    multiple:multiple,
    onDrop: (acceptedFiles) => {
      const fileReaders = acceptedFiles.map(file => {
        return new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onloadend = () => {
            resolve(reader.result as string);
          };
          reader.onerror = () => {
            reject("Failed to read file");
          };
          reader.readAsDataURL(file);
        });
      });

      Promise.all(fileReaders).then(base64Files => {

        acceptedFiles.forEach((file, index) => {
          const cFile = {
            file_reference_id: uuidv4(),
            file_name: file.name,
            file_type: file.type,
            uploaded_on: new Date(),
            base_64: base64Files[index],
            blob_url: null
          }
          files.push(cFile)
        });
        setFiles((previousFiles) => {
          if (props.onFilesChange) {

            props.onFilesChange(files);
            return files;
          }
          return []
        });
      });
    },
  });

  function deleteFile(fdelIndx: string) {
    setFiles((prevFiles) => {

      prevFiles.splice(fdelIndx, 1);
      props.onFilesChange(prevFiles);
      return prevFiles;
    });
  }




  const thumbs = React.useMemo(() => {
    return files.map((fItem, findex) => (
      <div style={thumb} key={fItem.file_reference_id}>
        <div style={thumbInner}>
          <div style={image}>
            <span style={closes} title="Delete" onClick={() => deleteFile(findex)}>
              x
            </span>
          </div>
          <Image alt="UPLOAD" src={fItem.base_64} style={img} placeholder="blur"  />
        </div>
      </div>
    ));
  }, [files.length]);

  return (
    <React.Fragment>
      <Box mt={2}>
        <Grid container spacing={1} className="align-items-center">
          <Grid item xs={12} sm={12} color={"text.secondary"}>
            <Box sx={{ padding: '0px', height: props?.height ? props?.height : "92px" }} {...getRootProps({ className: "dropzone" })}>
              <input {...getInputProps()} />
              <p style={{ marginTop: props?.margin_top ? props?.margin_top : '31px' }}>Click to select files</p>
              <aside style={thumbsContainer}>{thumbs} </aside>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </React.Fragment>
  );
};

export default React.memo(FileUploader);
FileUploader.displayName = "FileUploader";