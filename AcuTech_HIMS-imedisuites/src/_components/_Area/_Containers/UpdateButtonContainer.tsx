import * as React from 'react'
import { Button, Sheet, Tooltip } from '@mui/joy';
import { SxProps } from '@mui/material';
import SaveIcon from "@mui/icons-material/Save";
import CloseIcon from '@mui/icons-material/Close';
import EditIcon from '@mui/icons-material/Edit';
import { Box } from '@mui/system';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';

export interface IButtonSet {
    isUpdateVisible?: boolean;
    isEditVisible?: boolean;
    isCancelVisible?: boolean;

    isUpdateTooltip?: string,
    isEditTooltip?: string,
    isCancelTooltip?: string,

    isUpdateLoading?: boolean;
    isEditLoading?: boolean;
    isCancelLoading?: boolean;

    isUpdateLabel?: string,
    isEditLabel?: string,
    isCancelLabel?: string,

    isUpdateDisable?: boolean,
    isEditDisable?: boolean,
    isCancelDisable?: boolean,
}

export interface IIsValid {
    action?: string,
    valid?: boolean,
}
export type buttonCodes = "EDIT" | "UPDATE" | "CANCEL";
interface IOptions {
    icon: React.ReactNode,
    action: null,
    label: string,
    code: buttonCodes,
}
interface Props {
    handleOnSubheaderButtonClick?: (flag: buttonCodes, value: string) => void;
    id?: number | null | string,
    P_onClick?: React.ReactNode;
    P_StartIcon?: React.ReactNode;
    P_ButtonSet?: IButtonSet;
    children?: React.ReactNode;
    is_Valid?: IIsValid,
    is_Disable?: (disabled?: boolean, isCancel?: boolean, isEditing?: boolean) => void
    sx?: {
        isContainerSx?: SxProps,
        isUpdateSx?: SxProps,
        isEditSx?: SxProps,
        isCancelSx?: SxProps,
    };
}

const UpdateButtonContainer = ({
    handleOnSubheaderButtonClick,
    id = null,
    P_ButtonSet = {
        isUpdateVisible: false,
        isEditVisible: true,
        isCancelVisible: false,

        isUpdateLoading: false,
        isEditLoading: false,
        isCancelLoading: false,

        isUpdateLabel: "Update",
        isEditLabel: "Edit",
        isCancelLabel: "Discard",

        isUpdateTooltip: "Update",
        isEditTooltip: "Edit",
        isCancelTooltip: "Discard",

        isUpdateDisable: false,
        isEditDisable: true,
        isCancelDisable: false,
    },
    is_Disable,
    is_Valid = {
        action: "",
        valid: true,
    },
    sx = {
        isContainerSx: {},
        isUpdateSx: {},
        isEditSx: {},
        isCancelSx: {},
    },
    children
}: Props & {
    ref?: React.RefObject<unknown>;
}
) => {

    const theme = useTheme();
    const matches = useMediaQuery(theme.breakpoints.down('sm'));
    const [segmentProperties, setSegmentProperties] = React.useState({
        isUpdateVisible: false,
        isEditVisible: true,
        isCancelVisible: false,
    });
    React.useEffect(() => {
        if (P_ButtonSet?.isUpdateLoading) {
            setSegmentProperties((prev) => ({
                ...prev,
                isUpdateVisible: true,
                isEditVisible: false,
                isCancelVisible: true,
            }));
        }
        if (P_ButtonSet?.isUpdateLoading === false && is_Valid?.action === "success" && is_Valid?.valid) {
            setSegmentProperties((prev) => ({
                ...prev,
                isUpdateVisible: false,
                isEditVisible: true,
                isCancelVisible: false,
            }));
            is_Disable && is_Disable(true)
        }


    }, [P_ButtonSet?.isUpdateLoading, is_Valid?.action])
    React.useEffect(() => {
        if (Number(id) > 0) {
            setSegmentProperties((prev) => ({
                ...prev,
                isCancelVisible: false,
                isUpdateVisible: false,
                isEditVisible: true
            }))
        }
        if (id === null || Number(id) === 0) {
            setSegmentProperties((prev) => ({
                ...prev,
                isCancelVisible: false,
                isUpdateVisible: false,
                isEditVisible: false
            }))
        }
    }, [id])
    const handleOnClick = (flag: buttonCodes, value: string) => {
        if (handleOnSubheaderButtonClick) {
            handleOnSubheaderButtonClick(flag, value);
        }
        if (flag === "EDIT") {
            setSegmentProperties((prev) => ({
                ...prev,
                isUpdateVisible: true,
                isEditVisible: false,
                isCancelVisible: true,
            }));
            is_Disable && is_Disable(false, false, true)
        }

        if (flag === "CANCEL") {
            setSegmentProperties((prev) => ({
                ...prev,
                isUpdateVisible: false,
                isEditVisible: true,
                isCancelVisible: false,
            }));
            is_Disable && is_Disable(true, true)
        }
    };



    return (
        <Sheet sx={{ background: "inherit", flex: 1, ...(sx?.isContainerSx ?? {}) }}>
            <Box about="UpdateButtonSubheader" sx={{ flexWrap: { xs: "wrap", sm: "nowrap" }, display: "flex", alignItems: "center", columnGap: .75, justifyContent: "flex-end" }}>
                {P_ButtonSet.isCancelVisible && segmentProperties?.isCancelVisible && segmentProperties?.isCancelVisible && (
                    <Tooltip title={(P_ButtonSet.isCancelTooltip ?? "Discard")}>
                        <Button
                            size="sm"
                            loading={Boolean(P_ButtonSet.isCancelLoading)}
                            variant="soft"
                            color="danger"
                            sx={{ ...sx?.isCancelSx }}
                            startDecorator={<CloseIcon />}
                            onClick={() => handleOnClick("CANCEL", "")}
                            disabled={P_ButtonSet?.isUpdateLoading ?? false}
                        >
                            {matches ? "" : P_ButtonSet?.isCancelLabel ?? "Discard"}
                        </Button>
                    </Tooltip>
                )}
                {P_ButtonSet.isUpdateVisible && segmentProperties?.isUpdateVisible && segmentProperties?.isUpdateVisible && (
                    <Tooltip title={(P_ButtonSet.isUpdateTooltip ?? "Update")}>
                        <Button
                            title={P_ButtonSet?.isCancelTooltip}
                            onClick={() => handleOnClick("UPDATE", "")}
                            size="sm"
                            loading={Boolean(P_ButtonSet.isUpdateLoading)}
                            variant="solid"
                            color="primary"
                            sx={{ ...sx?.isUpdateSx }}
                            startDecorator={<SaveIcon />}
                        >
                            {matches ? "" : P_ButtonSet?.isUpdateLabel ?? "Update"}
                        </Button>
                    </Tooltip>
                )}
                {P_ButtonSet.isEditVisible && (Number(id) > 0) && segmentProperties?.isEditVisible && (
                    <Tooltip title={(P_ButtonSet.isEditTooltip ?? "Edit")}>
                        <Button
                            title={P_ButtonSet?.isCancelTooltip}
                            onClick={() => handleOnClick("EDIT", "")}
                            size="sm"
                            loading={Boolean(P_ButtonSet.isEditLoading)}
                            variant="soft"
                            color="primary"
                            sx={{ ...sx?.isEditSx }}
                            startDecorator={<EditIcon />}
                        >
                            {matches ? "" : P_ButtonSet?.isEditLabel ?? "Edit"}
                        </Button>
                    </Tooltip>
                )}
                {(Number(id) > 0) && children}
            </Box>
        </Sheet>
    );
};
export default UpdateButtonContainer;
UpdateButtonContainer.displayName = "UpdateButtonContainer";
