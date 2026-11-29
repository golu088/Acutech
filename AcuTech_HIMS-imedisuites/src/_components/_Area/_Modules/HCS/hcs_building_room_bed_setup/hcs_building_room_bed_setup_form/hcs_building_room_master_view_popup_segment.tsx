import * as React from "react";
import { Modal, ModalDialog, Stack, Box, Typography, Card, CardContent, ModalClose } from '@mui/joy';
import { Grid } from '@mui/material';
import BusinessIcon from '@mui/icons-material/Business';
import MeetingRoomIcon from '@mui/icons-material/MeetingRoom';
import { IBuildingRoomDefault } from "./hcs_building_room_master_segment";
import { useBuildingSection } from "./hcs_building_room_bed_setup_section_store";
import Image from "next/image";
import { useQuery } from "@tanstack/react-query";
import { GetRoomDetailsEP } from "@acutech_WEP_MASTER/HCS/hcs_roomsWEB/hcs_roomsWEB";
import Slider from "react-slick";
import { getImageFormat } from "@acutech_utils/appConstants";
import InfoIcon from '@mui/icons-material/Info';
import LocationCityIcon from '@mui/icons-material/LocationCity';
import BedIcon from '@mui/icons-material/Bed';
import CategoryIcon from '@mui/icons-material/Category';
import LayersIcon from '@mui/icons-material/Layers';
interface UploaderProps {
    alt?: string; // Add this line
    src: string;
    component: string;
    className: string;
    children: React.ReactNode;
}
interface IProps {
    buildingIndex: number;
    floorIndex: number;
    sectionIndex: number;
    editIndex: number;
    setViewOpen: React.Dispatch<React.SetStateAction<boolean>>;
    rows?: IBuildingRoomDefault
    viewOpen: boolean
}

const Hcs_building_room_master_view_popup_segment = (props: IProps) => {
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
    const roomStore = useBuildingSection();
    const roomStoreList = React.useMemo(() =>
        roomStore.getRoomDetailsByIndex(Number(props.buildingIndex), Number(props.floorIndex), Number(props.sectionIndex)),
        [roomStore.getRoomDetailsByIndex]);
    const edit = roomStoreList && roomStoreList[Number(props.editIndex)]

    const { data: roomData } = useQuery({
        queryKey: ['roomDataKey'],
        queryFn: async () => {
            return await GetRoomDetailsEP(edit?.room_id, true)
        },
    })
    console.log("buildingData//", roomData?.data);


    const vFilterRoomImg = edit?.upload_documents?.filter((x: { status: boolean; }) => x.status === true)
    return (

        <Modal open={props.viewOpen} onClose={() => props.setViewOpen(false)}>
            <ModalDialog
                sx={{
                    overflow: 'auto',
                    width: '90%',
                    maxWidth: '850px',
                    height: {
                        xs: '100vh',
                        sm: "450px"
                    },
                    // maxHeight: '90vh',
                }}
            >
                <ModalClose />
                <Grid container spacing={2} alignItems="center">
                    {/* Left side with building image */}
                    <Grid item md={6} sm={6} xs={12}>
                        <Card variant="soft" sx={{ height: '400px', width: '100%' }}>
                            <CardContent>
                                <Box textAlign="center" >
                                    <Typography fontSize={'small'}>Emergency Exit Plan</Typography>
                                    <div className="slider-container">
                                        {vFilterRoomImg && vFilterRoomImg.length > 0 ? (
                                            <Slider {...settings}>
                                                {vFilterRoomImg && vFilterRoomImg.map((x: { upload_document_id: number | null }) => (
                                                    <div key={x?.upload_document_id}>
                                                        <Image
                                                            src={`${x.upload_document_id !== null && x.upload_document_id > 0 ?
                                                                getImageFormat('ROOMS', x.upload_document_id) : null}`}
                                                            alt="Building"
                                                            width={400}
                                                            height={320}
                                                            placeholder="blur"
                                                        />
                                                    </div>
                                                ))}
                                            </Slider>
                                        ) :
                                            <Typography>No Images</Typography>
                                        }

                                    </div>
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>
                    <Grid item md={6} sm={6} xs={12}>
                        <Stack direction="column" spacing={1} sx={{ paddingLeft: '20px' }}>
                            <DetailItem icon={<CategoryIcon fontSize="small" sx={{ color: '#007475' }} />} label="Category" value={edit?.txt_category} />
                            <DetailItem icon={<LayersIcon fontSize="small" sx={{ color: '#007475' }} />} label="Facility" value={edit?.txt_facility} />
                            <DetailItem icon={<BusinessIcon fontSize="small" sx={{ color: '#007475' }} />} label="Building Name" value={edit?.txt_room_building_name} />
                            <DetailItem icon={<MeetingRoomIcon fontSize="small" sx={{ color: '#007475' }} />} label="Room Code" value={edit?.txt_room_code} />
                            <DetailItem icon={<MeetingRoomIcon fontSize="small" sx={{ color: '#007475' }} />} label="Room Name" value={edit?.txt_room_name} />
                            <DetailItem icon={<MeetingRoomIcon fontSize="small" sx={{ color: '#007475' }} />} label="Display Name" value={edit?.txt_room_display_name} />
                            <DetailItem icon={<MeetingRoomIcon fontSize="small" sx={{ color: '#007475' }} />} label="Room Number" value={`${edit?.txt_room_number}`} />
                            <DetailItem icon={<BedIcon fontSize="small" sx={{ color: '#007475' }} />} label="No Of Bed" value={`${edit?.txt_no_of_bed}`} />
                            <DetailItem icon={<LocationCityIcon fontSize="small" sx={{ color: '#007475' }} />} label="Department Name" value={`${edit?.txt_department_name}`} />
                            <DetailItem icon={<InfoIcon fontSize="small" sx={{ color: '#007475' }} />} label="Status" value={edit?.swt_status === true ? "Active" : "Inactive"} />
                        </Stack>
                    </Grid>
                </Grid>
            </ModalDialog>
        </Modal>


    )
}

export default React.memo(Hcs_building_room_master_view_popup_segment);
Hcs_building_room_master_view_popup_segment.displayName = "Hcs_building_room_master_view_popup_segment"


interface IDetailItem {
    label: string,
    value: string | undefined
    icon: React.ReactNode
}
const DetailItem = ({ label, value, icon }: IDetailItem) => (
    <Stack direction='row' alignItems='center' spacing={1}>
        {/* <BusinessIcon /> */}
        {icon}

        <Typography component="div" sx={{ minWidth: '122px', }} fontSize={'small'} fontWeight="bold">
            {label}
        </Typography>
        :
        <Typography fontSize={'small'}>{value}</Typography>
    </Stack>
);
