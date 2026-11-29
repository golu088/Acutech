import * as React from "react";
import Image from "next/image";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Box, Card, CardContent, Grid, Modal, ModalClose, ModalDialog, Stack, Typography } from '@mui/joy';
import { useBuildingSection } from "./hcs_building_room_bed_setup_section_store";
import { useQuery } from "@tanstack/react-query";
import { GetBedDetailsEP } from "@acutech_WEP_MASTER/HCS/hcs_bedsWEB/hcs_bedsWEB";
import Slider from "react-slick";
import { getImageFormat } from "@acutech_utils/appConstants";
import CribIcon from '@mui/icons-material/Crib';
import InfoIcon from '@mui/icons-material/Info';
import BedIcon from '@mui/icons-material/Bed';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
interface UploaderProps {
    alt?: string; // Add this line
    src: string;
    component: string;
    className: string;
    children: React.ReactNode;
}
interface IProps {
    floorIndex: number;
    buildingIndex: number;
    sectionIndex: number;
    editIndex: number;
    roomIndex: number;
    setViewOpen: React.Dispatch<React.SetStateAction<boolean>>;
    viewOpen: boolean
}
interface IDetailItem {
    label: string,
    value: string | undefined,
    icon: React.ReactNode
}

const Hcs_building_bed_master_view_popup_segment = (props: IProps) => {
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
        // infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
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
    const bedStore = useBuildingSection();
    const bedStoreList = React.useMemo(() =>
        bedStore.getBedDetailsByIndex(Number(props.buildingIndex), Number(props.floorIndex), Number(props.sectionIndex), Number(props.roomIndex)),
        [bedStore.getBedDetailsByIndex]);
    const edit = bedStoreList ? bedStoreList[Number(props.editIndex)] : null
    console.log("edit", props.editIndex);
    const { data: getBedDetails } = useQuery({
        queryKey: ['bedViewDetailsKey'],
        queryFn: async () => {
            return await GetBedDetailsEP(Number(edit?.bed_id), true,)
        },
    })
    console.log("getBedDetails", getBedDetails);
    const vBedPhoto = getBedDetails?.data[0].upload_documents.filter((x: { document_description: string, status: boolean }) => x.document_description === "BED_PHOTO"
        && x.status === true)
    const vExitPhoto = getBedDetails?.data[0].upload_documents.filter((x: { document_description: string, status: boolean }) => x.document_description === "EXIT_PHOTO"
        && x.status === true)
    return (

        <Modal open={props.viewOpen} onClose={() => props.setViewOpen(false)}>
            <ModalDialog
                sx={{
                    overflow: 'auto',
                    width: '90%',
                    maxWidth: '800px',
                    height: '100vh',
                }}
            >
                <ModalClose />
                <Grid container spacing={2} alignItems="center">
                    {/* Left side with building image */}
                    <Grid container sm={6} alignItems="center">
                        <Grid md={12} sm={12} xs={12}>

                            <Card variant="soft" sx={{ height: '240px', width: '100%' }}>
                                <CardContent>
                                    <Box textAlign="center">
                                        <Typography fontSize={'small'}>Bed Photo</Typography>
                                        <div className="slider-container">
                                            {vBedPhoto && vBedPhoto?.length > 0 ? (
                                                <Slider {...settings}>
                                                    {vBedPhoto?.map((x: {
                                                        document_description: string; upload_document_id: number;
                                                    }, index: number) => (
                                                        <div key={x.upload_document_id}>
                                                            <Image
                                                                src={`${x.upload_document_id > 0 ? getImageFormat('BEDS', x.upload_document_id) : null}`}
                                                                alt="BEDS"
                                                                width={400}
                                                                height={170}
                                                                placeholder="blur"
                                                            />
                                                            {/* <Badge
                                                                sx={{ zIndex: 0, position: "absolute", bottom: "30px" }}
                                                                overlap="circular"
                                                                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                                                                badgeContent={
                                                                    <label htmlFor={`${index + 100}`}>
                                                                        <FileInput
                                                                            onChange={(e) => handleChange(e, index, "BED_PHOTO")}
                                                                            accept="image/*"
                                                                            id={`${index + 100}`}
                                                                            type="file"
                                                                        />
                                                                        <React.Fragment>
                                                                            <Uploader alt="DP" src="/static/images/avatar/1.jpg" component="span" className="bg-white">
                                                                                <CameraAltIcon color="primary" />
                                                                            </Uploader>

                                                                        </React.Fragment>
                                                                    </label>
                                                                }
                                                            >

                                                            </Badge> */}
                                                        </div>
                                                    ))}
                                                </Slider>
                                            ) :
                                                <Typography>No Image</Typography>}

                                        </div>
                                    </Box>
                                </CardContent>
                            </Card>
                        </Grid>
                        <Grid md={12} sm={12} xs={12}>

                            <Card variant="soft" sx={{ height: '240px', width: '100%' }}>
                                <CardContent>
                                    <Box textAlign="center">
                                        <Typography fontSize={'small'}>Emergency Exit Plan</Typography>
                                        <div className="slider-container">
                                            {vExitPhoto && vExitPhoto?.length > 0 ? (
                                                <Slider {...settings}>
                                                    {vExitPhoto?.map((x: { upload_document_id: number; }, index: number) => (
                                                        <div key={x.upload_document_id}>
                                                            <Image
                                                                src={`${x.upload_document_id > 0 ? getImageFormat('BEDS', x.upload_document_id) : null}`}
                                                                alt="BEDS"
                                                                width={400}
                                                                height={170}
                                                                placeholder="blur"
                                                            />
                                                        </div>
                                                    ))}
                                                </Slider>
                                            ) :
                                                <Typography>No Image</Typography>}

                                        </div>
                                    </Box>
                                </CardContent>
                            </Card>
                        </Grid>
                    </Grid>
                    {/* Right side with building details */}
                    <Grid container sm={6} alignItems="center">
                        <Grid md={12} sm={12} xs={12}>
                            <Stack direction="column" spacing={1} sx={{ paddingLeft: '20px' }}>
                                <DetailItem icon={<BedIcon fontSize="small" sx={{ color: '#007475' }} />} label="Bed Code" value={edit?.txt_bed_code} />
                                <DetailItem icon={<BedIcon fontSize="small" sx={{ color: '#007475' }} />} label="Bed Name" value={edit?.txt_bed_name} />
                                <DetailItem icon={<BedIcon fontSize="small" sx={{ color: '#007475' }} />} label="Display Name" value={edit?.txt_display_name} />
                                <DetailItem icon={<BedIcon fontSize="small" sx={{ color: '#007475' }} />} label="Bed No" value={`${edit?.txt_bed_no}`} />
                                <DetailItem icon={<BedIcon fontSize="small" sx={{ color: '#007475' }} />} label="Bed Available for" value={`${edit?.ddl_bed_available_for}`} />
                                <DetailItem icon={<InfoIcon fontSize="small" sx={{ color: '#007475' }} />} label="Status" value={edit?.txt_status} />
                                <DetailItem icon={<AccountBalanceIcon fontSize="small" sx={{ color: '#007475' }} />} label="Admition Charge" value={edit?.atc_default_admission_charge_id?.item_name} />
                                <DetailItem icon={<AccountBalanceIcon fontSize="small" sx={{ color: '#007475' }} />} label="Bed Charge" value={edit?.atc_default_bed_charge_id?.item_name} />
                                <DetailItem icon={<AccountBalanceIcon fontSize="small" sx={{ color: '#007475' }} />} label="Consultation Charge" value={edit?.atc_default_consultation_charge_id?.item_name} />
                                <DetailItem icon={<AccountBalanceIcon fontSize="small" sx={{ color: '#007475' }} />} label="Nursing Charge" value={edit?.atc_default_nursing_charge_id?.item_name} />
                                <DetailItem icon={<LocationOnIcon fontSize="small" sx={{ color: '#007475' }} />} label="Location Row" value={edit?.txt_location_row} />
                                <DetailItem icon={<LocationOnIcon fontSize="small" sx={{ color: '#007475' }} />} label="Location Column" value={edit?.txt_location_column} />
                                <DetailItem icon={<CribIcon fontSize="small" sx={{ color: '#007475' }} />} label="Crib Bed" value={edit?.swt_has_attach_crib_bed === true ? "Active" : "Inactive"} />
                                <DetailItem icon={<BedIcon fontSize="small" sx={{ color: '#007475' }} />} label="Bed Description" value={edit?.txt_bed_description} />

                            </Stack>
                        </Grid>
                    </Grid>

                </Grid>
            </ModalDialog>
        </Modal >

    )
}

export default React.memo(Hcs_building_bed_master_view_popup_segment);
Hcs_building_bed_master_view_popup_segment.displayName = "Hcs_building_bed_master_view_popup_segment"

const DetailItem = ({ label, value, icon }: IDetailItem) => (
    <Stack direction='row' alignItems='center' spacing={1}>
        {icon}
        <Typography component="div" sx={{ minWidth: '130px', }} fontSize={'small'} fontWeight="bold">
            {label}
        </Typography>
        :
        <Typography fontSize={'small'}>{value}</Typography>
    </Stack>
);
