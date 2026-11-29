//@ts-nocheck
//@ts-ignore
import * as React from "react";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { Box, Button, Divider, FormControl, IconButton, Input, Modal, ModalClose, ModalDialog, Option, Select, Sheet, Stack, Tooltip, Typography } from "@mui/joy";


import FilterAltIcon from '@mui/icons-material/FilterAlt';
import SearchIcon from '@mui/icons-material/Search';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import BlockIcon from '@mui/icons-material/Block';
import AutorenewRoundedIcon from '@mui/icons-material/AutorenewRounded';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';
import MoreHorizRoundedIcon from '@mui/icons-material/MoreHorizRounded';
import ClearAllIcon from '@mui/icons-material/ClearAll';
import { FormProvider, useForm } from "react-hook-form";
import SelectRF from "@acutech_lib/SelectRF";
import ScrollerTrigger from "@acutech_lib/ScrollerTrigger";

interface IProps {
    children?: React.ReactNode
    renderFilters?;
    renderMain?
    showFiletr?
}

const ActionContainer = ({ children, renderFilters, renderMain, showFiletr = false }: IProps) => {

    const [order, setOrder] = React.useState('desc');
    const [selected, setSelected] = React.useState<readonly string[]>([]);
    const [open, setOpen] = React.useState(false);

    const formMethods = useForm<IDefaultValue>({
        mode: "onBlur",

    });
    // const renderFilters = () => (
    //     <FormProvider {...formMethods}>





    //         <SelectRF
    //             name="ddl_status"
    //             label="Status"
    //             size="sm"
    //             placeholder="Filter by status"
    //         // slotProps={{ button: { sx: { whiteSpace: 'nowrap' } } }}
    //         >
    //             <Option value="paid">Paid</Option>
    //             <Option value="pending">Pending</Option>
    //             <Option value="refunded">Refunded</Option>
    //             <Option value="cancelled">Cancelled</Option>
    //         </SelectRF>




    //         <SelectRF size="sm" placeholder="All" name="ddl_customer" label="Customer">
    //             <Option value="all">All</Option>
    //             <Option value="olivia">Olivia Rhye</Option>
    //             <Option value="steve">Steve Hampton</Option>
    //             <Option value="ciaran">Ciaran Murray</Option>
    //             <Option value="marina">Marina Macdonald</Option>
    //             <Option value="charles">Charles Fulton</Option>
    //             <Option value="jay">Jay Hoper</Option>
    //         </SelectRF>
    //         <Button size="sm" color="primary" onClick={() => setOpen(false)}>
    //             Search
    //         </Button>
    //         <Tooltip title="Clear Filters">
    //             <IconButton size="sm" color="danger" variant="soft">
    //                 <ClearAllIcon></ClearAllIcon>
    //             </IconButton>
    //         </Tooltip>
    //     </FormProvider>
    // );
    return (
        <React.Fragment>
            <Sheet

                variant="soft"
                color="neutral"
                sx={{
                    display: { xs: 'flex', sm: 'none' },
                    my: 1,
                    gap: 1,
                    p: 1,

                    borderRadius: 'sm', backgroundColor: "#e8f9fd99"
                }}
            >
                {/* <Input
                    size="sm"
                    placeholder="Search"
                    startDecorator={<SearchIcon />}
                    sx={{ flexGrow: 1 }}
                /> */}
                {renderMain}

                {children && (
                    <Stack sx={{ flexBasis: '100%' }}>
                        {children}
                    </Stack>

                )}
                {renderMain && showFiletr && (<IconButton
                    size="sm"
                    variant="outlined"
                    color="neutral"
                    onClick={() => setOpen(true)}
                >
                    <FilterAltIcon />
                </IconButton>)}

                <Modal open={open} onClose={() => setOpen(false)}>
                    <ModalDialog aria-labelledby="filter-modal" layout="fullscreen">
                        <ModalClose />
                        <Typography id="filter-modal" level="h2">
                            Filters
                        </Typography>
                        <Divider sx={{ my: 2 }} />
                        <Sheet variant="soft"
                            color="neutral" sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                            {renderFilters}
                            <Button color="primary" onClick={() => setOpen(false)}>
                                Search
                            </Button>
                            <IconButton size="sm" color="danger" variant="soft">
                                <ClearAllIcon></ClearAllIcon>
                            </IconButton>
                        </Sheet>
                    </ModalDialog>
                </Modal>
            </Sheet>
            <ScrollerTrigger threshold={0}>

                <Sheet
                    variant="soft"
                    color="neutral"
                    sx={{
                        borderRadius: 'sm',
                        px: 1.5,
                        py: .75,
                        display: { xs: 'none', sm: 'flex' },
                        flexWrap: 'wrap',
                        gap: .8,
                        '& > *': {
                            minWidth: { xs: '120px', md: '160px' },
                        },
                        alignItems: "flex-end",
                        backgroundColor: "#e8f9fd45",
                        background: '#d0ecf4',
                        borderColor: "rgb(177 207 237)",
                        borderWidth: ".66px",
                        borderStyle: "solid",
                        pt: .5
                    }}
                >




                    {children && (
                        <Stack sx={{ flexBasis: '100%' }}>
                            {children}
                        </Stack>

                    )}


                    {(renderMain || renderFilters) && (

                        <Stack flex={1}>
                            {renderMain}

                            {renderFilters}
                        </Stack>
                    )}
                </Sheet>

            </ScrollerTrigger>



        </React.Fragment>)
}

export default ActionContainer;
