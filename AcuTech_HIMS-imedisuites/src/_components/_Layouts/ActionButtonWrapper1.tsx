
import * as React from "react";
import TextSnippetIcon from '@mui/icons-material/TextSnippet';
import MoreVert from '@mui/icons-material/MoreVert';
import { MenuItem, Dropdown, IconButton, ListItemDecorator, Menu, MenuButton } from "@mui/joy";
import PsychologyAltIcon from '@mui/icons-material/PsychologyAlt';
import { IButtonSet, buttonCodes } from "./CommonSubheaderButton1";

interface Props {
  handleOnActionButtonClick?: (flag: buttonCodes, value: string) => void | undefined;
  P_ButtonSet?: IButtonSet;
  contextMenuList: React.ReactNode;
}

const ActionButtonWrapper1: React.FC<Props> = ({ handleOnActionButtonClick, P_ButtonSet,contextMenuList }) => {


  const [open, setOpen] = React.useState(false);

  const handleOpenChange = React.useCallback(
    (event: React.SyntheticEvent | null, isOpen: boolean) => {
      setOpen(isOpen);
    },
    [],
  );

  const handleOnClick = (flag: buttonCodes, value: string) => {
    if (handleOnActionButtonClick) {
      handleOnActionButtonClick(flag, value);
    }

  };

  return (

    <React.Fragment>

      {(P_ButtonSet?.isAuditVisible === true || P_ButtonSet?.isWhoVisible === true || contextMenuList) && (
        <React.Fragment>
          <Dropdown>
            <MenuButton size="sm"

              slots={{ root: IconButton }}
              slotProps={{ root: { variant: 'outlined', color: 'neutral' } }}
            >
              <MoreVert fontSize="small" />
            </MenuButton>
            <Menu>
                 {contextMenuList}

              {P_ButtonSet?.isWhoVisible && (
                <MenuItem onClick={() => {
                  handleOnClick("WHO", "");
                }}>
                  <ListItemDecorator>
                    <PsychologyAltIcon fontSize="small" />
                  </ListItemDecorator>Who</MenuItem>
              )}
              {P_ButtonSet?.isAuditVisible && (
                <MenuItem onClick={() => {

                  handleOnClick("AUDIT", "");
                }}>
                  <ListItemDecorator>
                    <TextSnippetIcon fontSize="small" />
                  </ListItemDecorator>Audit</MenuItem>
              )}
            </Menu>
          </Dropdown>
        </React.Fragment>
      )}

    </React.Fragment>



  );
};
export default React.memo(ActionButtonWrapper1);
