import * as React from "react";
import { Card, CardContent, Stack, Typography, Grid } from '@mui/joy';
import { Box } from '@mui/material';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { useDropzone } from "react-dropzone";
import Image from "next/image";

const Dms_component_xray_mri_slider_seg = (props: {
    className: string | undefined;
    style: React.CSSProperties | undefined;
    onClick: undefined;
}) => {

    function SampleNextArrow(props: {
        className: string | undefined;
        style: React.CSSProperties | undefined;
        onClick: undefined;
    }) {
        const { className, style, onClick } = props;
        return (
            <div
                className={className}
                style={{
                    ...style,
                    display: "block",
                    background: "black",
                    borderRadius: "50%",
                }}
                onClick={onClick}
            />
        );
    }

    function SamplePrevArrow(props: {
        className: string | undefined;
        style: React.CSSProperties | undefined;
        onClick: undefined;
    }) {
        const { className, style, onClick } = props;
        return (
            <div
                className={className}
                style={{
                    ...style,
                    display: "block",
                    background: "black",
                    borderRadius: "50%",
                }}
                onClick={onClick}
            />
        );
    }

    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 5,
        slidesToScroll: 5,
        arrow: true,
        // initialSlide: 0,
        nextArrow: (
            <SampleNextArrow
                className={undefined}
                style={undefined}
                onClick={undefined}
            />
        ),
        prevArrow: (
            <SamplePrevArrow
                className={undefined}
                style={undefined}
                onClick={undefined}
            />
        ),

    };


    const [uploadedFiles, setUploadedFiles] = React.useState<(File | string)[]>([]);
    const onDrop = (file: File[]) => {
        console.log("file", file);

        const cData = file.map((x) => URL.createObjectURL(x));
        setUploadedFiles((prev) => [...prev, ...cData]);

    };
    console.log("uploadedFiles", uploadedFiles);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
    });
    return (
        <Grid container spacing={2} sm={12}>
            <Grid sm={12} md={12} sx={{
                ...containerSpacing2CSS,
                display: 'flex', justifyContent: 'center', alignItems: 'center'
            }}>
                <div {...getRootProps({ className: 'dropzone' })} style={{
                    border: '2px dashed #007475',
                    borderRadius: '4px',
                    width: "290px",
                    height: "20px",
                    textAlign: 'center',
                    cursor: 'pointer',
                }}>
                    <input {...getInputProps()} />
                    {isDragActive ? <Typography fontSize="small">Drop the file here...</Typography> :
                        <Typography fontSize="small">drag Text image or click to select files...</Typography>}

                </div>
            </Grid>
            <Grid md={12} sm={12} xs={12} sx={{ display: "flex", justifyContent: "center", alignItems: "center", ml: 0.8 }}>
                {uploadedFiles && uploadedFiles?.length > 0 && (
                    <Card variant="soft" sx={{ minHeight: 40, width: '90%' }}>
                        <CardContent>
                            <Box textAlign="center">
                                <Typography fontSize={'small'}> Image</Typography>

                                <div className="slider-container">
                                    <Slider {...settings}>
                                        {uploadedFiles?.map((x, index) => (
                                            <Box sx={{ padding: "2px" }} key={index}>
                                                <Image src={`${x}`}
                                                    alt="image not avalibale"
                                                    fill
                                                    height={70}
                                                    placeholder="blur"
                                                ></Image>
                                            </Box>
                                        ))}

                                    </Slider>
                                </div>
                            </Box>
                        </CardContent>
                    </Card>
                )}
            </Grid>
        </Grid>
    )
}

export default React.memo(Dms_component_xray_mri_slider_seg);
Dms_component_xray_mri_slider_seg.displayName = "Dms_component_xray_mri_slider_seg"