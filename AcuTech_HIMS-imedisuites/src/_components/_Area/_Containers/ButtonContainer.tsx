//@ts-nocheck
//@ts-ignore

import * as React from "react";
import { InsertUserActivityEP } from "@acutech_WEP_GLOBAL/SYM/sym_user_login_web_page_activityWEB/sym_user_login_web_page_activityWEB";
import { Box, Button, ButtonGroup, Divider, Dropdown, IconButton, ListItemDecorator, Menu, MenuButton, MenuItem, MenuList, Sheet, Stack, Tooltip } from "@mui/joy";
import { SxProps } from "@mui/joy/styles/types";
import ClickAwayListener from 'react-click-away-listener';
import EditIcon from '@mui/icons-material/Edit';
import PrintIcon from "@mui/icons-material/Print";
import AddBoxIcon from "@mui/icons-material/AddBox";

import SaveIcon from "@mui/icons-material/Save";
import AddIcon from "@mui/icons-material/Add";
import ActionButtonWrapper1 from "../../_Layouts/ActionButtonWrapper1";
import UndoIcon from '@mui/icons-material/Undo';
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import CancelIcon from "@mui/icons-material/Cancel";
import { inputEndDecorator2CSS } from "@acutech_appearance/customStyle";

export interface IButtonSet {
    isSaveVisible?: boolean;
    isEditVisible?: boolean;
    isNewVisible?: boolean;
    isSaveandNewVisible?: boolean;
    isSaveandOPDVisible?: boolean;
    isSaveandPrintVisible?: boolean;
    isPrintVisible?: boolean;
    isWhoVisible?: boolean;
    isAuditVisible?: boolean;
    isSearchIconVisible?: boolean;
    isExportVisible?: boolean;
    isImportVisible?: boolean;


    isSaveLoading?: boolean;
    isUpdateLoading?: boolean;
    isNewLoading?: boolean;
    isSaveandNewLoading?: boolean;
    isSaveandOPDLoading?: boolean;
    isSaveandPrintLoading?: boolean;
    isPrintLoading?: boolean;
    isWhoLoading?: boolean;
    isAuditLoading?: boolean;
    isSearchIconLoading?: boolean;
    isExportLoading?: boolean;
    isImportLoading?: boolean;

}
export type IButtonContainerActionMode = "SAVE" | "EDIT" | "UPDATE";
interface Props {
    handleOnSubheaderButtonClick?: (flag: buttonCodes, value: string, anchor?: HTMLElement | null, isEditable?: boolean) => Promise<boolean | undefined | void> | boolean | void | undefined;
    handleOnSearchIconClick?: () => void;

    P_label?: string;
    P_onClick?: React.ReactNode;
    P_StartIcon?: React.ReactNode;
    P_ButtonSet?: IButtonSet;
    children?: React.ReactNode;
    sx?: SxProps;
    actionMode?: IButtonContainerActionMode,
    isShowTextInCancelEdit?: boolean;
    contextMenuList?: React.ReactNode;

    // isUpdateMode?: boolean;
}

export type buttonTypeCodes = "NEW" | "SAVEOPD" | "SAVEPRINT" | "SAVENEW" | "SAVE" | "WHO" | "AUDIT" | "PRINT" | "EXPORT" | "IMPORT" | "CANCEL" | "EDIT" | "UPDATE" | "ABHA_LINK" | "CANCEL_EDIT";

export type buttonCodes = buttonTypeCodes;

interface IOptions {
    icon: React.ReactNode,
    action: null,
    label: string,
    code: buttonCodes,
}

const save_options: IOptions[] = [
    {
        icon: <SaveIcon></SaveIcon>,
        action: null,
        label: "Save",
        code: "SAVE",
    },
    {
        icon: <AddIcon></AddIcon>,
        action: null,
        label: "Save & New",
        code: "SAVENEW",
    },

    {
        icon: <PrintIcon></PrintIcon>,
        action: null,
        label: "Save & Print",
        code: "SAVEPRINT",
    },

    {
        icon: <AddBoxIcon></AddBoxIcon>,
        action: null,
        label: "Save & Opd",
        code: "SAVEOPD",
    },
    // {
    //     icon: <CancelIcon ></CancelIcon>,
    //     action: null,
    //     label: "Cancel",
    //     code: "CANCEL",
    // },
];


const ButtonContainer = (
    {

        handleOnSubheaderButtonClick,
        handleOnSearchIconClick,
        P_label = "Welcome",
        P_ButtonSet = {
            isSaveVisible: true,
            isNewVisible: true,
            isSaveandNewVisible: true,
            isSaveandOPDVisible: true,
            isSaveandPrintVisible: false,
            isPrintVisible: true,
            isWhoVisible: true,
            isAuditVisible: true,
            isSearchIconVisible: false,
            isExportVisible: false,
            isImportVisible: false,

            isSaveLoading: false,
            isNewLoading: false,
            isSaveandNewLoading: false,
            isSaveandOPDLoading: false,
            isSaveandPrintLoading: false,
            isPrintLoading: false,
            isWhoLoading: false,
            isAuditLoading: false,
            isSearchIconLoading: false,
            isExportLoading: false,
            isImportLoading: false,
            isEditVisible: false,
            isUpdateLoading: false,
        },
        contextMenuList,
        sx,
        children,
        ref,
        actionMode = "SAVE",
        isShowTextInCancelEdit = true
    }: Props & {
        ref?: React.RefObject<unknown>;
    }
) => {


    const [Buttonopen, setButtonOpen] = React.useState(false);
    const cancelButtonRef = React.useRef<HTMLButtonElement | null>(null);
    const [internalMode, setInternalMode] = React.useState<"SAVE" | "EDIT" | "UPDATE">("SAVE");


    const [selectedIndex, setSelectedIndex] = React.useState(0);

    React.useEffect(() => {
        if (actionMode) {
            debugger;
            setInternalMode(actionMode);
        }
    }, [actionMode]);

    console.log("<ButtonContainer", internalMode);


    React.useImperativeHandle(ref, () => ({

        userActivityAudit: async (web_page_id: number, web_page_name: string, module_name: string, activity_type: buttonCodes, argument1: string,
            argument2: string, argument3: string, argument4: string, referrer_url: string) => {
            return handleUserActivityAudit(web_page_id, web_page_name, module_name, activity_type, argument1, argument2, argument3, argument4, referrer_url);
        }

    }), []);
    const handleUserActivityAudit = React.useCallback(async (web_page_id: number, web_page_name: string,
        module_name: string, activity_type: buttonCodes, argument1: string, argument2: string, argument3: string, argument4: string, referrer_url: string) => {

        var userActivityJson: IUserActivityJson = {
            json_user_activity: JSON.stringify([{
                web_page_id: web_page_id,
                web_page_name: web_page_name,
                activity_type: activity_type,
                module_name: module_name,
                argument_1: argument1
                , argument_2: argument2
                , argument_3: argument3,
                argument_4: argument4,
                referrer_url: referrer_url
            }])
        };

        let res = await InsertUserActivityEP(userActivityJson);
        return res;

    }, []);



    const handleMenuItemClick = (event: React.MouseEvent<HTMLDivElement, MouseEvent>, index: number, selectedCode: buttonCodes) => {

        // Bind selection to the currently visible (filtered) menu index
        if (selectedCode === "SAVE") {
            setSelectedIndex(index);
            setButtonOpen(false);
        }

        handleOnClick(selectedCode, "")

    };



    const handleOnClick = (flag: buttonCodes, value: string , anchor?: HTMLElement | null) => {
        if (handleOnSubheaderButtonClick) {
            handleOnSubheaderButtonClick(flag, value, cancelButtonRef.current ?? anchor);
        }

    };

    const ShowHideMenuItem = (code: buttonCodes) => {
        if (code === "SAVEOPD") {
            if (P_ButtonSet.isSaveandOPDVisible === true) {
                return "flex";
            } else {
                return "none";
            }
        } else if (code === "SAVEPRINT") {
            if (P_ButtonSet.isSaveandPrintVisible === true) {
                return "flex";
            } else {
                return "none";
            }
        } else if (code === "SAVENEW") {
            if (P_ButtonSet.isSaveandNewVisible === true) {
                return "flex";
            } else {
                return "none";
            }
        } else if (code === "SAVE") {
            if (P_ButtonSet.isSaveVisible === true) {
                return "flex";
            } else {
                return "none";
            }
        }
    };

    const handleOpenChange = React.useCallback(
        (event: React.SyntheticEvent | null, isOpen: boolean) => {
            setButtonOpen(isOpen);
        },
        [],
    );

    const handleClose = React.useCallback(() => {
        setButtonOpen(false);
    }, []);

    return <Sheet sx={{ background: "inherit", flex: 1, ...sx }}>

        <Box about="buttonSetSubheader" sx={{ flexWrap: { xs: "wrap", sm: "nowrap" }, display: "flex", alignItems: "center", columnGap: .75, justifyContent: "flex-end" }}>
            {/* {P_ButtonSet.isSearchIconVisible && (
              <IconButton sx={{ mr: "4px" }}>
                <SearchIcon fontSize="small" onClick={handleonIconClick} />
              </IconButton>
            )} */}

            {P_ButtonSet.isNewVisible && (
                <Button
                    onClick={() => handleOnClick("NEW", "")}
                    size="sm"
                    loading={Boolean(P_ButtonSet.isNewLoading)}
                    color="primary"
                    variant="solid"
                    startDecorator={<AddIcon></AddIcon>}
                >
                    New
                </Button>
            )}

            {(P_ButtonSet?.isEditVisible === true && internalMode === "EDIT") && (
                <Button
                    size="sm"
                    variant="solid"
                    color="primary"
                    loading={P_ButtonSet?.isUpdateLoading ?? P_ButtonSet?.isSaveLoading ?? false}
                    onClick={(e) => {
                        setInternalMode("UPDATE");
                        handleOnSubheaderButtonClick &&
                            handleOnSubheaderButtonClick("EDIT", "EDIT", e.currentTarget, true)
                    }}
                    startDecorator={<EditIcon />}
                >
                    Edit
                </Button>
            )}

            {(internalMode === "UPDATE") && (
                <React.Fragment>
                    <Button
                        size="sm"
                        color="primary"
                        variant="solid"
                        startDecorator={<SaveIcon />}
                        loading={P_ButtonSet?.isUpdateLoading ?? P_ButtonSet?.isSaveLoading ?? false}
                        onClick={(e) => {
                            const handleUpdate = async () => {
                                debugger;
                                if (handleOnSubheaderButtonClick) {
                                    let isSuccess = null;
                                    if (handleOnSubheaderButtonClick.constructor.name === "AsyncFunction") {
                                        isSuccess = await handleOnSubheaderButtonClick("UPDATE", "UPDATE", e.currentTarget) as Promise<boolean>;
                                    } else {
                                        isSuccess = handleOnSubheaderButtonClick("UPDATE", "UPDATE", e.currentTarget) as boolean | void | undefined;
                                    }

                                    if (isSuccess !== false) {
                                        setInternalMode("EDIT");
                                    }
                                }

                            }
                            handleUpdate();
                        }}
                    >
                        Update
                    </Button>

                    <Tooltip title="Cancel Edit" arrow>
                        <Button
                            size="sm"
                            color="danger"
                            variant="soft"
                            startDecorator={<UndoIcon />}
                            onClick={(e) => {
                                e.stopPropagation();
                                handleOnSubheaderButtonClick &&
                                    handleOnSubheaderButtonClick("CANCEL_EDIT", "CANCEL_EDIT", e.currentTarget, false)
                                setInternalMode("EDIT");
                            }}
                        >{`${isShowTextInCancelEdit === true ? 'Edit' : ''}`}</Button>
                    </Tooltip>
                </React.Fragment>
            )}



            {internalMode === "SAVE" && P_ButtonSet.isSaveVisible && (

                <ButtonGroup size="sm"
                    variant="solid"
                    color="primary"
                    aria-label="split button"
                    sx={{
                        '& .MuiMenuButton-root': {
                            padding: 0
                        }
                    }}
                >
                    <Button
                        loading={Boolean(P_ButtonSet.isSaveLoading)}
                        onClick={(e) => handleOnClick("SAVE", "", e.currentTarget)}
                        startDecorator={save_options[selectedIndex].icon}>
                        {save_options[selectedIndex].label}
                    </Button>
                    {save_options.filter((option) => ShowHideMenuItem(option.code) === "flex").length > 1 && (

                        <Dropdown open={Buttonopen} onOpenChange={handleOpenChange} >
                            <MenuButton ref={cancelButtonRef} size="sm" data-last-child variant="solid" sx={{
                                backgroundColor: "rgb(17 156 177)"
                            }}
                                color="primary"><ArrowDropDownIcon fontSize="small" /></MenuButton>

                            <Menu size="sm">
                                <ClickAwayListener onClickAway={handleClose}>
                                    <MenuList id="split-button-menu" size="sm">
                                        {save_options
                                            .filter((option) => ShowHideMenuItem(option.code) === "flex")
                                            .map((option, index) => (
                                                <MenuItem
                                                    key={option.code}
                                                    selected={index === selectedIndex}
                                                    onClick={(event) => handleMenuItemClick(event, index, option.code)}
                                                >
                                                    <ListItemDecorator>
                                                        {option.icon}
                                                    </ListItemDecorator>{' '}
                                                    {option.label}
                                                </MenuItem>
                                            ))}
                                    </MenuList>
                                </ClickAwayListener>
                            </Menu>
                        </Dropdown>
                    )}
                </ButtonGroup>

            )}

            {P_ButtonSet.isPrintVisible && (

                <Button onClick={() => handleOnClick("PRINT", "")} variant="soft" color="primary" size="sm" loading={Boolean(P_ButtonSet.isPrintLoading)} startDecorator={<PrintIcon></PrintIcon>} >

                    Print
                </Button>
            )}
            {P_ButtonSet.isExportVisible && (
                <Button
                    onClick={() => handleOnClick("EXPORT", "")}
                    size="sm"
                    sx={{ ml: "4px" }}
                    variant="soft"
                    color="primary"
                    startDecorator={<AddIcon></AddIcon>}
                >
                    EXPORT
                </Button>
            )}

            {P_ButtonSet.isImportVisible && (
                <Button
                    onClick={() => handleOnClick("IMPORT", "")}
                    size="sm"

                    variant="soft"
                    color="primary"
                    startDecorator={<AddIcon></AddIcon>}
                >
                    IMPORT
                </Button>
            )}
            {children}

            {/* <ActionBarBox></ActionBarBox> */}

            <ActionButtonWrapper1 P_ButtonSet={P_ButtonSet} handleOnActionButtonClick={handleOnSubheaderButtonClick} contextMenuList={contextMenuList}></ActionButtonWrapper1>
        </Box>

    </Sheet>
};

export default ButtonContainer;
ButtonContainer.displayName = "ButtonContainer";