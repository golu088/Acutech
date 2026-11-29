"use client";

import React, { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import NextJsImage from "./NextJsImage";
import "yet-another-react-lightbox/plugins/captions.css";
import Captions from "yet-another-react-lightbox/plugins/captions";
import { TransformWrapper, TransformComponent, useControls } from "react-zoom-pan-pinch";
import { isImageSlide } from "yet-another-react-lightbox";

export interface ICaption {
  title?: string;
  description?: string;
}

export interface IAvatarUploaderPreviewer {
  open: boolean;
  imageUrl: string | null;
  onClose: () => void;
  caption?: ICaption;
}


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
      <button
        onClick={() => zoomIn()}
        title="Zoom in"
        style={{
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
        }}
      >
        +
      </button>
      <button
        onClick={() => zoomOut()}
        title="Zoom out"
        style={{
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
        }}
      >
        &minus;
      </button>
      <button
        onClick={() => resetTransform()}
        title="Reset zoom"
        style={{
          width: 32,
          height: 32,
          borderRadius: "50%",
          border: "1px solid rgba(255,255,255,0.5)",
          background: "rgba(0,0,0,0.4)",
          color: "#fff",
          fontSize: 14,
          lineHeight: 1,
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        R
      </button>
    </div>
  );
};

const ZoomableSlide: React.FC<{ slide: any; offset: number; rect: any }> = ({
  slide,
  offset,
  rect,
}) => {
  const [scale, setScale] = useState(1);

  const hasValidDimensions =
    isImageSlide(slide) &&
    typeof slide.width === "number" &&
    typeof slide.height === "number";

  const getCursor = (): string => {
    if (scale > 1) return "move";  // zoomed in -> pan cursor
    return "zoom-in";               // at base zoom -> zoom-in cursor
  };

  return (
    <TransformWrapper
      wheel={{ wheelDisabled: false }}
      pinch={{ disabled: false }}
      doubleClick={{ disabled: true }}
      minScale={0.5}
      maxScale={5}
      centerOnInit
      onTransform={(_ref, state) => {
        setScale(state.scale);
      }}
    >
      <div style={{ position: "relative", width: "100%", height: "100%" }}>
        <TransformComponent
          wrapperStyle={{
            width: "100%",
            height: "100%",
            cursor: getCursor(),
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




const AvatarUploaderPreviewer: React.FC<IAvatarUploaderPreviewer> = ({
  open,
  imageUrl,
  onClose,
  caption,
}) => {
  if (!imageUrl) return null;

  const slide: any = { src: imageUrl, title: caption?.title, description: caption?.description };


  return (
    <Lightbox
      open={open}
      plugins={[Captions]}
      close={onClose}
      slides={[slide]}

      render={{
        //@ts-ignore
        //@ts-nocheck
        slide: ZoomableSlide,


      }}
      captions={{
        showToggle: true,
        descriptionTextAlign: "center",

      }}
      controller={{
        disableSwipeNavigation: true,
      }}
    />
  );
};

export default React.memo(AvatarUploaderPreviewer);
