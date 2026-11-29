import * as React from "react";
import Hcs_user_help_desk_tabs_sgm from "./hcs_user_help_desk_tabs_sgm";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
interface IProps {
  userPermission: IPermissionData | undefined;
}
const Hcs_user_help_desk_section = (props: IProps) => {
  return <Hcs_user_help_desk_tabs_sgm></Hcs_user_help_desk_tabs_sgm>;
};

export default React.memo(Hcs_user_help_desk_section);
Hcs_user_help_desk_section.displayName = "Hcs_user_help_desk_section";
