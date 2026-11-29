"use clients";
import { Grid, Link } from "@mui/joy";
import * as React from "react";
import parse, { DOMNode, Element } from "html-react-parser";
import ReactPlayer from "react-player";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { GetHelpContentDetailsEP } from "@acutech_WEP_MASTER/SYM/sym_help_masterWEB/sym_help_masterWEB";
import { useQuery } from "@tanstack/react-query";
import { IHelpContent } from "./Ihome_page_sec";
import LayoutSet2 from "../../../_Layouts/LayoutSet2";
import Loader2 from "../../../_Layouts/Loader2";
import LayoutSet3 from "../../../_Layouts/LayoutSet3";




export const transform = (node: DOMNode) => {
  if (node.type === 'tag') {
    const el = node as Element;
    if (el.name === 'oembed' && el.attribs?.url) {
      try {
        const url = new URL(el.attribs.url);
        const videoId = url.searchParams.get('v');
        if (videoId) {
          return (
            <iframe
              width="560"
              height="315"
              src={`https://www.youtube.com/embed/${videoId}`}
              title="YouTube video player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          );
        }
      } catch (err) {
        console.error('Invalid oembed URL:', el.attribs.url, err);
      }
    }

    //   if (el.name === 'img' && el.attribs?.src) {
    //     console.log(" el.attribs?", el.attribs);
    //     return (
    //       <img
    //         src={el.attribs.src}
    //         alt={el.attribs.alt || ''}
    //         className="rich-content-image"
    //         style={{ maxWidth: "100%", height: 'auto', aspectRatio: "1920/1080" }}
    //       />
    //     );
    //   }
    // }

    if (el.name === 'img' && el.attribs?.src) {
      const style = el.attribs.style || "";
      const widthMatch = style.match(/width\s*:\s*([\d.]+%)/);
      const aspectRatioMatch = style.match(/aspect-ratio\s*:\s*([\d/]+)/);

      const width = widthMatch ? widthMatch[1] : "auto";
      const aspectRatio = aspectRatioMatch ? aspectRatioMatch[1] : "auto";

      return (
        <img
          src={el.attribs.src}
          alt={el.attribs.alt || ""}
          className="rich-content-image"
          style={{
            width,
            height: "auto",
            aspectRatio,
            display: "block",
            maxWidth: "100%",
          }}
        />
      );
    }
  }

  return undefined;
};


export const renderRichContent = (encodedHtml: string) => {
  if (!encodedHtml) return null;
  let decoded = encodedHtml;
  try {
    decoded = decodeURIComponent(encodedHtml);
  } catch (e) {
    console.warn('Could not decode URI component, using raw HTML', e);
  }
  return parse(decoded, { replace: transform });
};
interface IProps {
  help_id: number;
  status: string;
}
const Help_center_common_seg = (props: IProps) => {


  const {
    isLoading: ishelpCenterDetailsLoading,
    error: helpCenterDetailserror,
    data: helpCenterDetails,
    isFetching: ishelpCenterDetailsFetching,
    isError: ishelpCenterDetailsError,
  } = useQuery({
    queryKey: ["helpCenter_details_nav", props?.help_id, props?.status],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const json_filter = JSON.stringify({ "status_code": props?.status ?? "" })
      return await GetHelpContentDetailsEP(props?.help_id, "", "", json_filter);
    },
  });
  // const segmnetData = helpContentData?.filter(
  //   (x) => x.help_id === props?.help_id
  // );
  const segmnetData = helpCenterDetails?.data ? helpCenterDetails?.data : [];
  if (
    ishelpCenterDetailsLoading === true &&
    ishelpCenterDetailsError === false
  ) {
    return (
      <Loader2
        sx={{ display: Boolean(ishelpCenterDetailsLoading) ? "flex" : "none" }}
        msg={ishelpCenterDetailsLoading === true ? "Loading..." : "Checking.."}
      ></Loader2>
    );
  }





  return (
    <Grid container sx={containerSpacing2CSS}>
      {segmnetData?.map((x: IHelpContent, index: number) => (
        <Grid
          key={index}
          // xs={6}
          sm={Number(x?.layout_sm_value)}
          md={Number(x?.layout_md_value)}
          // sm={12}
          // md={6}
          order={x?.sequence_number}
        >
          {x?.layout_type === "LAYOUTSET1" ? (
            <LayoutSet3
              sx={{
                width: "100%",
              }}
            >
              <Grid xs={12}
                sx={{ ...x?.layout_style ? JSON.parse(x?.layout_style) : {} }}
                display={"flex"}
                justifyContent={x?.layout_content_aligment}
              >
                {x?.content_type === "HTML" ? (
                  <span
                    className={x?.layout_css_class ? x?.layout_css_class : ""}
                  >
                    {renderRichContent(x?.rich_text_content ?? '')}
                    {/* {parse(decodeHTML(x.rich_text_content ?? ''), { replace: transform })} */}
                    {/* {parse(x.rich_text_content ?? "")} */}
                  </span>
                ) : x?.content_type === "VIDEO" && x?.video_content ? (
                  <ReactPlayer
                    className={x?.layout_css_class ? x?.layout_css_class : ""}
                    src={x?.video_content ? x?.video_content : ""}
                    style={{ width: "100%", height: "300px" }}
                  />
                ) :
                  x?.content_type === "LINK" ? (
                    // <Link href="#basics">Link</Link>
                    <Link className={x?.layout_css_class || ""}
                      href={x.link_content ?? ''}>
                      {x.rich_text_content ?? ""}
                    </Link>
                  ) :
                    x?.content_type === "MIXED" ? (
                      <span className={x?.layout_css_class ? x?.layout_css_class : ""}>
                        {renderRichContent(x?.rich_text_content ?? '')}
                        {/* {parse(decodeHTML(x.rich_text_content ?? ''), { replace: transform })} */}
                        {/* {parse(x.rich_text_content ?? "")} */}
                      </span>) : (
                      ""
                    )}
              </Grid>
            </LayoutSet3>
          ) : x?.layout_type === "LAYOUTSET2" ? (
            <LayoutSet2 title="">
              <Grid xs={12}
                sx={{ ...x?.layout_style ? JSON.parse(x?.layout_style) : {} }}
                display={"flex"}
                justifyContent={x?.layout_content_aligment}
              >
                {x?.content_type === "HTML" ? (
                  <span
                    className={x?.layout_css_class ? x?.layout_css_class : ""}
                  >
                    {renderRichContent(x?.rich_text_content ?? '')}
                  </span>
                ) : x?.content_type === "VIDEO" && x?.video_content ? (
                  <ReactPlayer
                    className={x?.layout_css_class ? x?.layout_css_class : ""}
                    src={x?.video_content ? x?.video_content : ""}
                    style={{ width: "100%", height: "300px" }}
                  />
                ) :

                  x?.content_type === "MIXED" ? (
                    <span className={x?.layout_css_class ? x?.layout_css_class : ""}>
                      {renderRichContent(x?.rich_text_content ?? '')}
                    </span>) :
                    x?.content_type === "LINK" ? (
                      // <Link href="#basics">Link</Link>
                      <Link className={x?.layout_css_class || ""}
                        href={x.link_content ?? ''}>
                        {x.rich_text_content ?? ""}
                      </Link>
                    ) : (
                      ""
                    )}{" "}
              </Grid>
            </LayoutSet2>
          ) :

            x?.content_type === "HTML" ? (
              <span className={x?.layout_css_class ? x?.layout_css_class : ""}>
                {renderRichContent(x?.rich_text_content ?? '')}
              </span>
            ) : x?.content_type === "VIDEO" && x?.video_content ? (
              <ReactPlayer
                className={x?.layout_css_class ? x?.layout_css_class : ""}
                src={x?.video_content ? x?.video_content : ""}
                style={{ width: "100%", height: "300px" }}
              />
            ) :
              x?.content_type === "MIXED" ? (
                <span className={x?.layout_css_class ? x?.layout_css_class : ""}>
                  {renderRichContent(x?.rich_text_content ?? '')}
                </span>) :
                x?.content_type === "LINK" ? (
                  <Link className={x?.layout_css_class || ""}
                    href={x.link_content ?? ''}>
                    {x.rich_text_content ?? ""}
                  </Link>) :
                  (
                    ""
                  )}
        </Grid>
      ))
      }
    </Grid >
  );
};

export default React.memo(Help_center_common_seg);
Help_center_common_seg.displayName = "Help_center_common_seg";
