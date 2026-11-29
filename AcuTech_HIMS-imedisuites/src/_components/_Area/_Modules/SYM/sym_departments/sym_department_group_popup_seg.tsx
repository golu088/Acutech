"use client";

import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import LayoutSet1 from "@acutech_LAYOUTS/LayoutSet1";
import { Button, Grid, Stack } from "@mui/joy";
import * as React from "react";
import Sym_departments_group_segment from "../sym_departments_group/sym_departments_group_segment";
import Sym_departments_group_list_segment from "../sym_departments_group_list/sym_departments_group_list_segment";

import CloseIcon from "@mui/icons-material/Close";
import { IDepartmentGroup } from "@acutech_WEP_GLOBAL/SYM/sym_department_groupsWEB/Isym_department_groupsWEB";
interface IProps {
  onEditGroup: (data: IDepartmentGroup) => void;
  handleOnClose: () => Promise<void>;
  currentgroupId: number;
  DepartmentgroupId: (department_group_id: number | null) => void;
  groupData: IDepartmentGroup | undefined;
  currentDepartment: (department_group_id: number) => void;
}
const Sym_department_group_popup_seg = ({
  groupData,
  handleOnClose,
  currentDepartment,
  onEditGroup,
  DepartmentgroupId,
  currentgroupId,
}: IProps) => {
  return (
    <LayoutSet1
      title={""}
      sx={{
        borderRadius: "16px",
        margin: 0,
        boxShadow: "none",
        borderColor: "divider",
      }}
    >
      {/* <DialogTitle
                      > */}
      <Grid container sx={containerSpacing2CSS}>
        <Grid xs={12} md={12} sm={12}>
          <Sym_departments_group_segment
            data={groupData}
            handleOnClose={handleOnClose}
            currentDepartment={currentDepartment}
          />
        </Grid>

        <Grid
          sm={12}
          xs={12}
          md={12}
          // sx={{ overflowY: 'auto', overflowX: "hidden" }}
        >
          <Sym_departments_group_list_segment
            onEdit={onEditGroup}
            handleOnClose={handleOnClose}
            DepartmentgroupId={DepartmentgroupId}
            currentgroupId={Number(currentgroupId)}
          ></Sym_departments_group_list_segment>
        </Grid>

        <Grid sm={12} xs={12} md={12}>
          <Stack
            direction="row"
            sx={{
              flex: "1 1 auto",
              columnGap: 1,
              justifyContent: "flex-start",
              alignItems: "center",
            }}
          >
            <Button
              color="danger"
              variant="soft"
              sx={{
                minWidth: "100px",
              }}
              onClick={handleOnClose}
              startDecorator={<CloseIcon />}
            >
              Close
            </Button>
          </Stack>
        </Grid>
      </Grid>
    </LayoutSet1>
  );
};
export default React.memo(Sym_department_group_popup_seg);
Sym_department_group_popup_seg.displayName = "Sym_department_group_popup_seg";
