//@ts-nocheck
//@ts-ignore
import * as React from "react";
import {
  Box,
  Button,
  MenuItem,
  ButtonGroup,
  MenuList,
  MenuButton,
  Menu,
  Dropdown,
  ListItemDecorator

} from "@mui/joy";
import ClickAwayListener from 'react-click-away-listener';


import PrintIcon from "@mui/icons-material/Print";
import AddBoxIcon from "@mui/icons-material/AddBox";

import SaveIcon from "@mui/icons-material/Save";
import AddIcon from "@mui/icons-material/Add";

import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import LayoutSubHeader1 from "./LayoutSubHeader1";
import ActionButtonWrapper1 from "./ActionButtonWrapper1";
import { IUserActivityJson } from "@acutech_WEP_GLOBAL/SYM/sym_user_login_web_page_activityWEB/Isym_user_login_web_page_activityWEB";
import { InsertUserActivityEP } from "@acutech_WEP_GLOBAL/SYM/sym_user_login_web_page_activityWEB/sym_user_login_web_page_activityWEB";
import { buttonTypeCodes } from "@acutech_CONTAINTER/ButtonContainer";

export interface IButtonSet {
  isSaveVisible?: boolean;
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
interface Props {
  handleOnSubheaderButtonClick?: (flag: buttonCodes, value: string) => void;
  handleOnSearchIconClick?: () => void;

  P_label?: string;
  P_onClick?: React.ReactNode;
  P_StartIcon?: React.ReactNode;
  P_ButtonSet?: IButtonSet;
  children?: React.ReactNode;

}

export type buttonCodes = buttonTypeCodes;

interface IOptions {
  icon: React.ReactNode,
  action: null,
  label: string,
  code: buttonCodes,
}



const CommonSubheaderButton1 = (
  {
    ref,
    handleOnSubheaderButtonClick,
    handleOnSearchIconClick,
    P_label = "Welcome",

    P_ButtonSet = {
      isSaveVisible: true,
      isNewVisible: true,
      isSaveandNewVisible: true,
      isSaveandOPDVisible: false,
      isSaveandPrintVisible: false,
      isPrintVisible: false,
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

    },

    children
  }: Props & {
    ref: React.RefObject<unknown>;
  }
) => {

  // console.log("P_ButtonSet_Common", P_ButtonSet);
  // const P_ButtonSet=deepMerge(P_ButtonSet,P_ButtonSet)

  const options: IOptions[] = [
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
  ];
  const [Buttonopen, setButtonOpen] = React.useState(false);


  const [selectedIndex, setSelectedIndex] = React.useState(0);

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



  const handleMenuItemClick = (event: React.MouseEvent<HTMLDivElement, MouseEvent>, index: number) => {
    if (index === 0) {
      handleOnClick("SAVE", "");
    } else if (index === 1) {
      handleOnClick("SAVENEW", "");
    } else if (index === 2) {
      handleOnClick("SAVEPRINT", "");
    }
    setSelectedIndex(index);
    setButtonOpen(false);
  };



  const handleOnClick = (flag: buttonCodes, value: string) => {
    if (handleOnSubheaderButtonClick) {
      handleOnSubheaderButtonClick(flag, value);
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
  return (

    <LayoutSubHeader1
      page_name={P_label}
      rightToolbar={
        <React.Fragment>
          <Box about="buttonSetSubheader" sx={{ flexWrap: { xs: "wrap", sm: "nowrap" }, display: "flex", alignItems: "center" }}>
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
                sx={{ ml: "4px" }}
                variant="outlined"
                color="success"
                startDecorator={<AddIcon></AddIcon>}
              >
                New
              </Button>
            )}


            {P_ButtonSet.isSaveVisible && (

              <ButtonGroup size="sm"

                variant="solid"
                color="primary"
                aria-label="split button" sx={{ ml: "4px" }}>
                <Button

                  loading={Boolean(P_ButtonSet.isSaveLoading)}
                  onClick={() => handleOnClick("SAVE", "")}
                  startDecorator={options[selectedIndex].icon}>
                  {options[selectedIndex].label}
                </Button>
                <Dropdown open={Buttonopen} onOpenChange={handleOpenChange} >
                  <MenuButton variant="solid" sx={{
                    backgroundColor: "rgb(17 156 177)"
                  }}
                    color="primary"> <ArrowDropDownIcon fontSize="small" /></MenuButton>

                  <Menu>
                    <ClickAwayListener onClickAway={handleClose}>
                      <MenuList id="split-button-menu" size="sm">
                        {options.map((option, index) => (
                          <MenuItem
                            sx={{ display: ShowHideMenuItem(option.code) }}
                            key={option.code}
                            selected={index === selectedIndex}
                            onClick={(event) => handleMenuItemClick(event, index)}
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
              </ButtonGroup>

            )}

            {P_ButtonSet.isPrintVisible && (

              <Button variant="soft" color="primary" size="sm" loading={Boolean(P_ButtonSet.isPrintLoading)} startDecorator={<PrintIcon></PrintIcon>} sx={{ ml: "4px" }}>

                Print
              </Button>
            )}
            {P_ButtonSet.isExportVisible && (
              <Button
                onClick={() => handleOnClick("EXPORT", "")}
                size="sm"
                sx={{ ml: "4px" }}
                variant="solid"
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
                sx={{ ml: "4px" }}
                variant="solid"
                color="primary"
                startDecorator={<AddIcon></AddIcon>}
              >
                IMPORT
              </Button>
            )}

            {/* <ActionBarBox></ActionBarBox> */}
            <ActionButtonWrapper1 P_ButtonSet={P_ButtonSet} handleOnActionButtonClick={handleOnSubheaderButtonClick}></ActionButtonWrapper1>
          </Box>
        </React.Fragment>
      }
    >

      {children}
    </LayoutSubHeader1>

  );
};
export default React.memo(CommonSubheaderButton1);
CommonSubheaderButton1.displayName = "CommonSubheaderButton1";