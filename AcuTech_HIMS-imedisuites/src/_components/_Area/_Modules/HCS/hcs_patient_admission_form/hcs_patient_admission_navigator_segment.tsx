"use client";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import { AV_FadeInOut } from "@acutech_utils/AnimationVariant";
import {
    Box,
    Button, Grid,
    IconButton,
    List,
    ListDivider,
    ListItem,
    ListItemButton,
    ListItemContent,
    ListItemDecorator,
    ListItemProps,
    Option,
    Stack,
    Tooltip,
    Typography
} from "@mui/joy";
import { useQuery } from "@tanstack/react-query";
import { AnimatePresence, motion } from "framer-motion";
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import SearchIcon from "@mui/icons-material/Search";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import { Components, Virtuoso } from "react-virtuoso";
import { useRouter } from "next/navigation";
import { GlobalDateTimeFormat, isParseDateFormatter } from "@acutech_utils/appConstants";
import { GetPatientAdmissionListsEP } from "@acutech_WEP_FORMS/EMR/emr_patient_encountersWEB/emr_patient_encountersWEB";
import { IAdmission } from "@acutech_WEP_FORMS/EMR/emr_patient_encountersWEB/Iemr_patient_encountersWEB";
import { GetStatusValueEP } from "@acutech_WEP_GLOBAL/SYM/SYM_StatusWEB/SYM_StatusWEB";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import { iconSize_13px, iconSize_14px, iconSize_15px } from "@acutech_appearance/iconSize";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import SwitchRF from "@acutech_lib/SwitchRF";
type MUIComponentsListProps = {
    style?: React.CSSProperties;
    children: React.ReactNode;
};
const MUIComponentsList = ({
    ref: listRef,
    style,
    children,
}: MUIComponentsListProps & {
    ref: React.RefObject<HTMLDivElement>;
}) => {
    return (
        <List
            size="sm"
            style={{ padding: 0, ...style, margin: 0 } as React.CSSProperties}
            sx={{ "--ListItemDecorator-size": "56px" }}
            component="div"
            ref={listRef}
        >
            {children}
        </List>
    );
};

MUIComponentsList.displayName = "MUIComponentsList";
const ToolTipLabel = React.memo(
    ({ label, value }: { label: string; value: string }) => {
        return (
            <Typography
                sx={{
                    fontSize: "11px",
                    color: "black",
                }}
                endDecorator={
                    <FormLabelAT
                        sx={{
                            fontSize: "11px",
                        }}
                    >
                        {value}
                    </FormLabelAT>
                }
            >
                {label ?? "HI"}
                {" : "}
            </Typography>
        );
    },
);

interface BEDToolTipProps {
    patient?: IAdmission;
}
const BedToolTip = React.memo(({ patient }: BEDToolTipProps) => {
    return (
        <Box
            sx={{
                width: "240px",
                rowGap: "5px",
                border: "grey 1px solid",
                borderRadius: "8px",
                padding: "3px",
            }}
        >
            <ToolTipLabel
                label="Room No."
                value={patient?.room_number ?? ""}
            ></ToolTipLabel>
            <ToolTipLabel
                label="Bed No."
                value={patient?.bed_number ?? ""}
            ></ToolTipLabel>
            <ToolTipLabel
                label="Facility"
                value={patient?.facility_name ?? ""}
            ></ToolTipLabel>
            <ToolTipLabel
                label="Floor Name"
                value={patient?.floor_name ?? ""}
            ></ToolTipLabel>

        </Box>
    );
});
type MUIComponentsItemProps = {
    children?: React.ReactNode;
} & ListItemProps;
const MUIComponents = {
    List: MUIComponentsList,

    Item: ({ children, ...props }: MUIComponentsItemProps) => {
        return (
            <React.Fragment>
                <ListItem
                    component="div"
                    {...props}
                    style={{ margin: 0, paddingBlock: 0 }}
                >
                    {children}
                </ListItem>
                <ListDivider sx={{ marginBlockEnd: 0 }} inset={"gutter"} />
            </React.Fragment>
        );
    },
} as Components;
type Iclkick = {
    // onHandleItemClick: (pSponsorID: number) => void;
    sectionProperty: boolean;
    checkSelected: boolean;
    patientId?: number;

};
interface IinitValues {
    txt_search_key: string;
    swt_status: number;
    dt_from_date: Date | null;
    dt_to_date: Date | null;
    swt_filter_type?: boolean

}
const initValues: IinitValues = {
    txt_search_key: "",
    swt_status: 455,
    dt_from_date: null,
    dt_to_date: null,
    swt_filter_type: true
    // dt_from_date: new Date(),
    // dt_to_date: new Date(),
};

const Hcs_patient_admission_navigator_segment = ({
    sectionProperty,
    checkSelected,
    patientId,
}: Iclkick) => {
    const [selectedIndex, setSelectedIndex] = React.useState<Number>();
    const [hoveredIndex, setHoveredIndex] = React.useState<number | null>(null);
    const router = useRouter();
    const formMethods = useForm({
        mode: "onBlur",
        defaultValues: initValues,
    });

    const {
        getValues,
        reset,
        handleSubmit,
        watch,
        setValue,
        control,
        register,

        formState: { isValid: fromIsValid },
    } = formMethods;
    const statusId = watch("swt_status")
    const swtchvalue = watch("swt_filter_type")
    const [segmentProperties, setSegmentProperty] = React.useState({
        navFlag: "LOADED",
        navLabel: "Searching..",
        forceKey: +new Date(),
    });


    const {
        isLoading: isAdmissionListLoading,
        error: AdmissionListError,
        data: Admissionlist,
        isFetching: isAdmisionListFetching,
        isError: isAdmisionListError,
        isRefetching: isAdmisionListRefetching,
        refetch: refetchAdmisionList,
    } = useQuery({
        queryKey: ["AdmisionListKey"],
        queryFn: async () => {
            const vValues = getValues();
            return await GetPatientAdmissionListsEP(
                "",
                vValues.txt_search_key ?? '',
                vValues.swt_status ?? 0,
                true,
                (statusCode !== "ADMITTED" && swtchvalue === false) ? vValues.dt_from_date?.toISOString() : "",
                (statusCode !== "ADMITTED" && swtchvalue === false) ? vValues.dt_to_date?.toISOString() : "",
                5,
                1
            );
        },
    });

    const { data: Status,

    } = useQuery({
        queryKey: ["Status"],
        queryFn: async () => {

            return await GetStatusValueEP("EMR_IPD_ENCOUNTER_STATUS");
        },
    });

    const statusCodeobj = Status?.data?.find((x: { id: number }) => x.id === statusId)
    const statusCode = statusCodeobj?.code;
    const handleOnSearchClick = () => {
        refetchAdmisionList();
    };
    React.useEffect(() => {
        if (statusCode !== "ADMITTED") {

            setValue("swt_filter_type", false)
        } else {
            setValue("swt_filter_type", true)
        }

    }, [statusCode, statusId])
    React.useEffect(() => {
        if (isAdmissionListLoading || isAdmisionListFetching) {
            setSegmentProperty((prev) => ({
                ...prev,
                navLabel: "Loading...",
                navFlag: "LOAD",
                forceKey: +new Date(),
            }));
        } else if (isAdmisionListError === true) {
            setSegmentProperty((prev) => ({
                ...prev,
                navLabel: `Something Went Wrong`,
                navFlag: "ERROR",
                forceKey: +new Date(),
            }));
        } else if (isAdmisionListFetching === false) {
            setSegmentProperty((prev) => ({
                ...prev,
                navLabel: `Count : ${Admissionlist.data ? Admissionlist.data.length : 0}`,
                navFlag: "LOADED",
                forceKey: +new Date(),
            }));
        }
    }, [isAdmissionListLoading, isAdmisionListFetching, Admissionlist]);

    const handleOnEdit = React.useCallback((data: IAdmission) => {
        router.push(
            `/HCS/hcs_patient_admission?patient_encounter_id=${data.patient_encounter_id}`
        );
    }, []);
    const handleOnClearClick = () => {
        reset(initValues);
        refetchAdmisionList();
    };
    React.useEffect(() => {
        if (sectionProperty) {
            refetchAdmisionList();
        }
    }, [sectionProperty]);

    React.useEffect(() => {
        if (patientId !== null && patientId) {
            setSelectedIndex(patientId);
        }
        if (checkSelected === true) {
            setSelectedIndex(undefined);
        }
    }, [checkSelected, patientId]);

    React.useEffect(() => {
        if (statusCode !== "ADMITTED") {
            const today = new Date();
            setValue("dt_from_date", today);
            setValue("dt_to_date", today);
        }
    }, [statusCode, setValue]);




    //  throw new Error('Oh no! Something went wrong.', {
    //       cause: "www",

    //   })
    //throw new CustomPageLoadError("SAN", "Oh no! Something went wrong.")
    return (
        <FormProvider {...formMethods}>
            <Stack sx={{ flexDirection: "column", flexGrow: 1, height: "100%" }}>
                <Box
                    sx={{ borderRadius: "sm", background: "#d0ecf4", px: 0.5, py: 0.45 }}
                    about="Nav Header"
                >
                    <Stack sx={{ flexDirection: "row", justifyContent: "space-between" }}>
                        <Box
                            sx={{
                                position: 'absolute',
                                left: '50%',
                                transform: 'translateX(-50%)',
                            }}
                        >
                            <Typography level="title-sm" color="primary">
                                IPD Navigator
                            </Typography>
                        </Box>
                        <Box ml="auto">
                            <AnimatePresence mode="wait">
                                <Typography
                                    component={motion.p}
                                    initial="enter"
                                    animate="center"
                                    exit="exit"
                                    level="title-sm"
                                    key={segmentProperties.forceKey}
                                    variants={AV_FadeInOut}
                                    color={
                                        segmentProperties.navFlag === 'ERROR' ? 'danger' : 'neutral'
                                    }
                                >
                                    {segmentProperties.navLabel}
                                </Typography>
                            </AnimatePresence>
                        </Box>
                    </Stack>
                    <ListDivider inset="gutter" sx={{ my: 1 }}></ListDivider>
                    <Grid container sx={containerSpacing2CSS}>

                        {(statusCode !== "ADMITTED" && swtchvalue === false) && (
                            <Grid sm={6}>
                                <DateTimePickerRF
                                    name="dt_from_date"
                                    label={null}
                                    variant="outlined"
                                    // formControlSx={{
                                    //     "& .MuiInput-root": {
                                    //         width: "100%",
                                    //     },
                                    //     "& .MuiSvgIcon-root": {
                                    //         width: "16px",
                                    //     },
                                    //     "& .MuiInput-endDecorator": {
                                    //         width: "18px",
                                    //     },
                                    //     "& .MuiInputAdornment-root": {
                                    //         marginLeft: "0px",
                                    //     },
                                    // }}
                                    format={"dd/MM/yyyy HH:mm"}
                                    ampm={false}
                                ></DateTimePickerRF>
                            </Grid>)}
                        {(statusCode !== "ADMITTED" && swtchvalue === false) && (
                            <Grid sm={6}>
                                <DateTimePickerRF
                                    name="dt_to_date"
                                    label={null}
                                    variant="outlined"
                                    // formControlSx={{
                                    //     "& .MuiInput-root": {
                                    //         width: "100%",
                                    //     },
                                    //     "& .MuiSvgIcon-root": {
                                    //         width: "16px",
                                    //     },
                                    //     "& .MuiInput-endDecorator": {
                                    //         width: "18px",
                                    //     },
                                    //     "& .MuiInputAdornment-root": {
                                    //         marginLeft: "0px",
                                    //     },
                                    // }}
                                    format={"dd/MM/yyyy HH:mm"}
                                    ampm={false}
                                ></DateTimePickerRF>
                            </Grid>)}
                        <Grid sm={4}>
                            <SelectRF name="swt_status">

                                {Status?.data?.map((data: { code: string, id: number, value: string }) =>
                                    <Option key={data.id} value={data.id}>{data.value}</Option>)}
                            </SelectRF>
                        </Grid>
                        <Grid sm={8}>
                            <InputRF
                                name="txt_search_key"
                                label={null}
                                autoComplete="off"
                                placeholder="Search"
                            // endDecorator={
                            // <SelectRF name="swt_status">

                            //     {
                            //         Status?.data?.map((data: { code: string, id: number, value: string }) =>
                            //             <Option key={data.id} value={data.id}>{data.value}</Option>
                            //         )
                            //     }
                            // </SelectRF>
                            // }
                            ></InputRF>
                        </Grid>
                        <Grid sm={12}>
                            <Stack
                                sx={{
                                    flexDirection: "row",
                                    justifyContent: "space-between",
                                    columnGap: 1,
                                }}
                            >
                                <SwitchRF
                                    name="swt_filter_type"
                                    startDecorator={"Between"}
                                    endDecorator={"All"}
                                    size="sm"
                                    sx={{
                                        alignSelf: "center",
                                    }}
                                ></SwitchRF>
                                <Button
                                    onClick={handleOnSearchClick}
                                    loading={isAdmisionListFetching}
                                    variant="soft"
                                    color="warning"
                                    sx={{ flexGrow: 1, height: "20px" }}
                                    startDecorator={<SearchIcon sx={{ ...iconSize_14px }} />}
                                >
                                    Search
                                </Button>
                                <IconButton
                                    variant="soft"
                                    color="danger"
                                    sx={{ minHeight: "unset", height: "23px" }}
                                    onClick={handleOnClearClick}
                                >
                                    <ClearAllIcon sx={{ ...iconSize_15px }} />
                                </IconButton>
                            </Stack>
                        </Grid>
                        {/* <Grid sm={4}>
                            <Stack
                                sx={{
                                    flexDirection: "row",
                                    justifyContent: "space-between",
                                    columnGap: 1,
                                }}
                            >
                                <Button
                                    onClick={handleOnSearchClick}
                                    variant="soft"
                                    color="warning"
                                    loading={isAdmissionListLoading || isAdmisionListFetching}
                                    sx={{
                                        flexGrow: 1,
                                        fontSize: '11px',
                                        minHeight: '0px',
                                        height: '25px',
                                        alignSelf: 'center',


                                    }}
                                    startDecorator={<SearchIcon sx={{ ...iconSize_13px }} />}
                                >

                                </Button>
                                <IconButton
                                    variant="soft"
                                    color="danger"
                                    onClick={handleOnClearClick}
                                    sx={{
                                        fontSize: '11px',
                                        minHeight: '0px',
                                        height: '25px',
                                        alignSelf: 'center',
                                    }}
                                >
                                    <ClearAllIcon sx={{ ...iconSize_15px }} />
                                </IconButton>
                            </Stack>
                        </Grid> */}
                    </Grid>
                </Box>
                <Virtuoso
                    className="scrollbox"
                    data={Admissionlist?.data ?? []}
                    components={MUIComponents}
                    style={{ flexGrow: 1 }}
                    itemContent={(index) => {
                        const Admision = Admissionlist.data[index];
                        const isSelected = selectedIndex === Admision?.patient_encounter_id;
                        const isHovered = hoveredIndex === index;
                        const isCancelled = Admision?.status_code === "CANCELLED";
                        return (
                            <ListItemButton
                                onClick={() => {
                                    handleOnEdit(Admision);
                                    setSelectedIndex(Admision?.patient_encounter_id);
                                }}

                                sx={{
                                    backgroundColor: isSelected
                                        ? isCancelled
                                            ? "#e05555"
                                            : "var(--Highlighter-Background)"
                                        : isCancelled
                                            ? "#ff6666"
                                            : "transparent",

                                    transition: "background-color 0.2s ease-in-out !important",

                                    "&:hover": {
                                        backgroundColor: isCancelled
                                            ? isSelected
                                                ? "#cc4444 !important"
                                                : "#ff7b7b !important"
                                            : "#E9EFF3 !important",
                                        "&::before": { display: "none !important" },
                                    },
                                    "& .MuiTypography-root, & .MuiListItemDecorator-root": {
                                        color: isCancelled ? "white" : "canvastext",
                                    },
                                    // backgroundColor: isSelected ? "var(--Highlighter-Background)" : "transparent"

                                }}
                            >
                                <ListItemDecorator sx={{ "--ListItemDecorator-size": "20px" }}>
                                    {index + 1}
                                </ListItemDecorator>
                                <ListItemContent>
                                    <Typography level="title-sm" sx={{ display: 'flex', gap: 0.1, flexWrap: 'wrap' }}>
                                        <Tooltip arrow title={"Name"}>
                                            <span>{Admision?.patient_full_name}</span>
                                        </Tooltip>

                                        <span>|</span>

                                        <Tooltip arrow title={"Age"}>
                                            <span>{Admision?.age}</span>
                                        </Tooltip>

                                        <span>|</span>

                                        <Tooltip arrow title={'Gender'}>
                                            <span>{Admision?.gender?.charAt(0).toUpperCase()}</span>
                                        </Tooltip>
                                    </Typography>
                                    {/* <Box sx={{ position: 'relative', width: '100%' }}> */}
                                    <Tooltip
                                        sx={{
                                            backgroundColor: "white",
                                            padding: 0,
                                        }}
                                        arrow
                                        title={
                                            <BedToolTip patient={Admision} />

                                        }
                                    >
                                        <Stack
                                            direction="row"
                                            columnGap={0.1}
                                            onMouseEnter={() => setHoveredIndex(index)}
                                            onMouseLeave={() => setHoveredIndex(null)}
                                            sx={{
                                                alignItems: 'center',
                                                whiteSpace: 'nowrap',
                                                overflow: 'hidden',
                                                width: '100%',
                                                position: 'relative', // Ensure the stack is positioned relative for absolute children
                                            }}
                                        >
                                            <Tooltip arrow title="Customer Code">
                                                <Typography level="body-sm" noWrap sx={{ flexShrink: 0 }}>
                                                    {Admision?.customer_code}
                                                </Typography>
                                            </Tooltip>

                                            <Typography level="body-sm" sx={{ px: 0.1 }}>
                                                |
                                            </Typography>

                                            <Tooltip arrow title="Admission Number">
                                                <Typography level="body-sm" noWrap sx={{ flexShrink: 0 }}>
                                                    {Admision?.patient_admission_number}
                                                </Typography>
                                            </Tooltip>

                                            {/* <Typography level="body-sm" sx={{ px: 0.1 }}>
                                            |
                                        </Typography>

                                        <Tooltip arrow title="Bed Number">
                                            <Typography level="body-sm" noWrap sx={{ flexShrink: 0 }}>
                                                {Admision?.bed_number}
                                            </Typography>
                                        </Tooltip> */}

                                            <Typography level="body-sm" sx={{ px: 0.1 }}>
                                                |
                                            </Typography>

                                            {/* Date display */}
                                            {/* <div style={{ position: 'relative', flexGrow: 1 }}> */}
                                            <Tooltip arrow title="Admission Date">
                                                <Typography
                                                    level="body-sm"
                                                    sx={{
                                                        px: 0.1,
                                                        maxWidth: hoveredIndex === index ? 'none' : '120px',
                                                        overflow: 'hidden',
                                                        textOverflow: 'ellipsis',
                                                        whiteSpace: hoveredIndex === index ? 'normal' : 'nowrap',
                                                        flexShrink: 0,
                                                    }}
                                                >
                                                    {isParseDateFormatter(
                                                        Admision?.in_time as Date,
                                                        GlobalDateTimeFormat()
                                                    )}
                                                </Typography>
                                            </Tooltip>

                                            {/* <AnimatePresence>
                                                {hoveredIndex === index && (
                                                    <motion.div
                                                        initial={{ opacity: 0, y: -10 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        exit={{ opacity: 0, y: -10 }}
                                                        transition={{ duration: 0.3 }}
                                                        style={{
                                                            position: 'absolute',
                                                            backgroundColor: 'white',
                                                            padding: '2px 6px',
                                                            borderRadius: 4,
                                                            boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
                                                            whiteSpace: 'normal',
                                                            zIndex: 999,
                                                            top: '100%',
                                                            left: '0', // Align with the date text
                                                            width: 'max-content',
                                                            maxWidth: 200,
                                                            display: 'block', // Change to block to ensure it takes a new line
                                                        }}
                                                    >
                                                        <Typography level="body-sm" sx={{ whiteSpace: 'normal' }}>
                                                            {isParseDateFormatter(
                                                                Admision?.in_time as Date,
                                                                GlobalDateTimeFormat()
                                                            )}
                                                        </Typography>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence> */}
                                            {/* </div> */}
                                        </Stack>

                                    </Tooltip>
                                    {/* </Box> */}



                                </ListItemContent>
                            </ListItemButton>
                        );
                    }}
                />

            </Stack>
        </FormProvider>
    );
};
export default React.memo(Hcs_patient_admission_navigator_segment);
Hcs_patient_admission_navigator_segment.displayName =
    "Hcs_patient_admission_navigator_segment";


