//@ts-nocheck
//@ts-ignore
"use client";
import { Close } from "@mui/icons-material";
import AddIcon from "@mui/icons-material/Add";
import { Box, IconButton, Sheet, Typography } from "@mui/joy";
import { Upload, FileText } from "lucide-react";

import * as React from "react";
import Lightbox from "yet-another-react-lightbox";
import Captions from "yet-another-react-lightbox/plugins/captions";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/captions.css";

import { isImageSlide } from "yet-another-react-lightbox";
import {
  TransformComponent,
  TransformWrapper,
  useControls,
} from "react-zoom-pan-pinch";

import NextJsImage from "./NextJsImage";

const Controls: React.FC = () => {
  const { zoomIn, zoomOut, resetTransform } = useControls();

  return (
    <div
      style={{
        position: "absolute",
        bottom: 16,
        right: 16,
        display: "flex",
        gap: 4,
        zIndex: 10,
      }}
    >
      <button onClick={() => zoomIn()} title="Zoom in" style={buttonStyle}>
        +
      </button>

      <button onClick={() => zoomOut()} title="Zoom out" style={buttonStyle}>
        −
      </button>

      <button
        onClick={() => resetTransform()}
        title="Reset zoom"
        style={buttonStyle}
      >
        R
      </button>
    </div>
  );
};

const buttonStyle: React.CSSProperties = {
  width: 32,
  height: 32,
  borderRadius: "50%",
  border: "1px solid rgba(255,255,255,0.5)",
  background: "rgba(0,0,0,0.4)",
  color: "#fff",
  fontSize: 18,
  lineHeight: 1,
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const ZoomableSlide: React.FC<{
  slide: any;
  offset: number;
  rect: any;
}> = ({ slide, offset, rect }) => {
  const [scale, setScale] = React.useState(1);

  const hasValidDimensions =
    isImageSlide(slide) &&
    typeof slide.width === "number" &&
    typeof slide.height === "number";

  return (
    <TransformWrapper
      wheel={{
        wheelDisabled: false,
      }}
      pinch={{
        disabled: false,
      }}
      doubleClick={{
        disabled: true,
      }}
      minScale={0.5}
      maxScale={5}
      centerOnInit
      onTransform={(_ref, state) => {
        setScale(state.scale);
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
        }}
      >
        <TransformComponent
          wrapperStyle={{
            width: "100%",
            height: "100%",
            cursor: scale > 1 ? "move" : "zoom-in",
          }}
        >
          {hasValidDimensions ? (
            <NextJsImage slide={slide} offset={offset} rect={rect} />
          ) : (
            <img
              src={slide.src}
              alt={slide.title || ""}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                display: "block",
              }}
              draggable={false}
            />
          )}
        </TransformComponent>

        <Controls />
      </div>
    </TransformWrapper>
  );
};
interface IProps {
  flag: string;
  showLightBox: boolean;
  onItemDelete: () => void;
  onItemAdd: () => void;
  addNew: boolean;
  remove: boolean;
  imageList: any[];
  imageSx: any;
  onItemClick: () => void;
  sx: any;
  isWrap: boolean;
}

interface FileItem {
  id: string;
  url: string;
  type: "image" | "pdf";
  name: string;
  file?: File;
}

const ImageViewerAT = ({
  flag,
  showLightBox = true,
  onItemDelete,
  onItemAdd,
  addNew = true,
  remove = true,
  imageList = [],
  imageSx,
  onItemClick,
  sx,
  isWrap = false,
}: IProps) => {
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const [files, setFiles] = React.useState<FileItem[]>(() =>
    imageList.map((item: any, index: number) => ({
      id: `existing-${index}`,
      url: typeof item === "string" ? item : item.url,
      type:
        typeof item === "string"
          ? item.toLowerCase().endsWith(".pdf")
            ? "pdf"
            : "image"
          : item.type === "pdf"
            ? "pdf"
            : "image",
      name:
        typeof item === "string"
          ? item.split("/").pop() || `File ${index + 1}`
          : item.name || `File ${index + 1}`,
    })),
  );

  const [isLightboxOpen, setIsLightboxOpen] = React.useState(false);
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const [updateIndex, setUpdateIndex] = React.useState<number | null>(null);

  const handleAddFile = () => {
    setUpdateIndex(null);
    fileInputRef.current?.click();
  };

  const handleUpdateFile = (index: number) => {
    setUpdateIndex(index);
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(event.target.files || []);

    if (!selectedFiles.length) return;

    if (updateIndex !== null) {
      const newFile = selectedFiles[0];

      const newFileItem: FileItem = {
        id: `${newFile.name}-${newFile.lastModified}-${Math.random()}`,
        url: URL.createObjectURL(newFile),
        type: newFile.type === "application/pdf" ? "pdf" : "image",
        name: newFile.name,
        file: newFile,
      };

      setFiles((prev) =>
        prev.map((item, index) => {
          if (index !== updateIndex) {
            return item;
          }

          if (item.file) {
            URL.revokeObjectURL(item.url);
          }

          return newFileItem;
        }),
      );

      onItemClick?.(newFileItem, updateIndex);

      setUpdateIndex(null);
    } else {
      const newFiles: FileItem[] = selectedFiles.map((file) => ({
        id: `${file.name}-${file.lastModified}-${Math.random()}`,
        url: URL.createObjectURL(file),
        type: file.type === "application/pdf" ? "pdf" : "image",
        name: file.name,
        file,
      }));

      setFiles((prev) => [...prev, ...newFiles]);

      onItemAdd?.(selectedFiles);
    }

    event.target.value = "";
  };

  const handleRemove = (index: number) => {
    const file = files[index];

    if (file?.file) {
      URL.revokeObjectURL(file.url);
    }

    setFiles((prev) => prev.filter((_, i) => i !== index));

    onItemDelete?.(file, index);
  };

  const handleFileClick = (index: number) => {
    const file = files[index];

    if (!file) return;

    if (file.type === "pdf") {
      window.open(file.url, "_blank");
      return;
    }

    const imageIndex = files
      .slice(0, index)
      .filter((item) => item.type === "image").length;

    setSelectedIndex(imageIndex);
    setIsLightboxOpen(true);
  };

  const imageFiles = React.useMemo(
    () => files.filter((file) => file.type === "image"),
    [files],
  );

  const slides = React.useMemo(
    () =>
      imageFiles.map((file, index) => ({
        src: file.url,
        title: file.name || `Photo ${index + 1}`,
        description: file.name || `Photo ${index + 1}`,
      })),
    [imageFiles],
  );

  return (
    <React.Fragment>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,.pdf,application/pdf"
        multiple={updateIndex === null}
        hidden
        onChange={handleFileChange}
      />

      <Sheet
        variant="soft"
        color="primary"
        sx={{
          borderRadius: "20px",
          p: 1,
          display: "flex",
          flexWrap: isWrap ? "wrap" : "nowrap",
          gap: 1,
          justifyContent: isWrap ? "center" : "flex-start",
          overflowX: isWrap ? "hidden" : "auto",
          overflowY: "hidden",
          width: "100%",
          boxSizing: "border-box",
          ...sx,
        }}
      >
        {files.map((file, index) => (
          <Box
            key={file.id}
            sx={{
              position: "relative",
              width: "100px",
              minWidth: "100px",
              height: "100px",
              borderRadius: "16px",
              flexShrink: 0,
              overflow: "hidden",
              ...imageSx,
            }}
          >
            {file.type === "image" ? (
              <img
                src={file.url}
                alt={file.name}
                onClick={() => handleFileClick(index)}
                style={{
                  objectFit: "cover",
                  width: "100%",
                  height: "100%",
                  cursor: "pointer",
                  display: "block",
                  borderRadius: "16px",
                }}
              />
            ) : (
              <Box
                onClick={() => handleFileClick(index)}
                sx={{
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: "#fff",
                  cursor: "pointer",
                  borderRadius: "16px",
                  gap: 0.5,
                }}
              >
                <FileText size={35} color="#d32f2f" />

                <Typography
                  level="body-xs"
                  sx={{
                    maxWidth: "90%",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {file.name}
                </Typography>

                <Typography
                  level="body-xs"
                  sx={{
                    color: "danger.500",
                    fontWeight: "bold",
                  }}
                >
                  PDF
                </Typography>
              </Box>
            )}

            <IconButton
              size="sm"
              variant="solid"
              color="neutral"
              sx={{
                position: "absolute",
                bottom: 6,
                left: 6,
                zIndex: 2,
              }}
              onClick={(e) => {
                e.stopPropagation();
                handleUpdateFile(index);
              }}
            >
              <Upload size={16} />
            </IconButton>

            {remove && (
              <IconButton
                size="sm"
                variant="solid"
                color="danger"
                sx={{
                  position: "absolute",
                  top: 6,
                  right: 6,
                  zIndex: 2,
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  handleRemove(index);
                }}
              >
                <Close />
              </IconButton>
            )}
          </Box>
        ))}

        {addNew && (
          <IconButton
            variant="outlined"
            color="primary"
            sx={{
              width: 100,
              minWidth: 100,
              height: 100,
              flexShrink: 0,
              borderRadius: "16px",
              border: "2px dashed",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              ...imageSx,
            }}
            onClick={handleAddFile}
          >
            <AddIcon sx={{ fontSize: 48 }} />
          </IconButton>
        )}

        {showLightBox && imageFiles.length > 0 && (
          <Lightbox
            open={isLightboxOpen}
            close={() => setIsLightboxOpen(false)}
            slides={slides}
            index={selectedIndex}
            plugins={[Captions]}
            render={{
              slide: ZoomableSlide,
            }}
            captions={{
              showToggle: true,
              descriptionTextAlign: "center",
            }}
          />
        )}
      </Sheet>
    </React.Fragment>
  );
};

export default ImageViewerAT;
