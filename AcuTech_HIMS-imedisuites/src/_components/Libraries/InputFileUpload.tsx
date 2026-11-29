import * as React from "react";
import { Stack, Button, Box, Tooltip, IconButton, styled } from "@mui/joy";
import UploadIcon from "@mui/icons-material/Upload";
import CloseIcon from "@mui/icons-material/Close";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import { toast } from "react-toastify";

export type AllowFileType = "IMAGE" | "PDF" | "IMAGE_PDF";

const MAX_PDF_SIZE = 4 * 1024 * 1024;   // 4MB
const MAX_IMAGE_SIZE = 3 * 1024 * 1024; // 3MB

const VisuallyHiddenInput = styled("input")`
  clip: rect(0 0 0 0);
  clip-path: inset(50%);
  height: 1px;
  overflow: hidden;
  position: absolute;
  width: 1px;
`;

export interface InputFileUploadRef {
  reset: () => void;
}

interface Props {
  allowType?: AllowFileType;
  onFileChange?: (file: File | null) => void;
  buttonText?: string;
}

const InputFileUpload = React.forwardRef<InputFileUploadRef, Props>(
  ({ allowType = "IMAGE_PDF", onFileChange, buttonText = "Upload File" }, ref) => {
    const [previewUrl, setPreviewUrl] = React.useState<string | null>(null);
    const [fileType, setFileType] = React.useState<string | null>(null);
    const [fileName, setFileName] = React.useState<string | null>(null);

    const inputRef = React.useRef<HTMLInputElement>(null);

    const clearFile = () => {
      setPreviewUrl(null);
      setFileType(null);
      setFileName(null);
      if (inputRef.current) inputRef.current.value = "";
      onFileChange?.(null);
    };

    React.useImperativeHandle(ref, () => ({
      reset: clearFile,
    }));

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;

      const isPdf = file.type === "application/pdf";
      const isImage = file.type.startsWith("image/");

      // Type validation
      if (allowType === "PDF" && !isPdf) {
        toast.error("Only PDF file allowed");
        clearFile();
        return;
      }

      if (allowType === "IMAGE" && !isImage) {
        toast.error("Only Image file allowed");
        clearFile();
        return;
      }

      if (allowType === "IMAGE_PDF" && !isPdf && !isImage) {
        toast.error("Only Image or PDF allowed");
        clearFile();
        return;
      }

      // Size validation
      if (isPdf && file.size > MAX_PDF_SIZE) {
        toast.error("PDF must be ≤ 4 MB");
        clearFile();
        return;
      }

      if (isImage && file.size > MAX_IMAGE_SIZE) {
        toast.error("Image must be ≤ 3 MB");
        clearFile();
        return;
      }

      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      setFileType(file.type);
      setFileName(file.name);
      onFileChange?.(file);
    };

    return (
      <Stack width={'100%'}>
        <Button
        fullWidth
          component="label"
          variant="soft"
          startDecorator={<UploadIcon />}
          endDecorator={
            previewUrl && (
              <Box display="flex" alignItems="center" gap={1}>
                <Tooltip title={fileName ?? ""}>
                  {fileType?.startsWith("image/")
                    ? <img src={previewUrl} width={20} height={20} />
                    : <PictureAsPdfIcon color="error" fontSize="small" />}
                </Tooltip>
                <IconButton size="sm" onClick={clearFile}>
                  <CloseIcon fontSize="small" />
                </IconButton>
              </Box>
            )
          }
        >
          {previewUrl ? "Change File" : buttonText}
          <VisuallyHiddenInput
            ref={inputRef}
            type="file"
            accept={
              allowType === "PDF"
                ? "application/pdf"
                : allowType === "IMAGE"
                ? "image/*"
                : "image/*,application/pdf"
            }
            onChange={handleFileChange}
          />
        </Button>
      </Stack>
    );
  }
);

InputFileUpload.displayName = "InputFileUpload";

export default React.memo(InputFileUpload);
