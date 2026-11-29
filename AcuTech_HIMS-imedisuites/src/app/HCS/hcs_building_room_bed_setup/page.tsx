// import Hcs_building_room_bed_setup_section from '@acutech_modules/HCS/hcs_building_room_bed_setup/hcs_building_room_bed_setup_list/hcs_building_room_bed_setup_section'
"use client";
import * as React from "react";
import Hcs_building_room_bed_setup_section from "@acutech_modules/HCS/hcs_building_room_bed_setup/hcs_building_room_bed_setup_list/hcs_building_room_bed_setup_section";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";

function Hcs_building_room_bed_setup() {
  const {
    userPermission,
    isAuthLoading,
    isPermissionError,
    is_view_allowed,
  } = useCheckAuthentication();
  return (
    <PermissionStateHandler
      isLoading={isAuthLoading}
      isError={isPermissionError}
      isViewAllowed={is_view_allowed}
    >
      <Hcs_building_room_bed_setup_section></Hcs_building_room_bed_setup_section>
    </PermissionStateHandler>
  );
}
const page = () => {
  return <Hcs_building_room_bed_setup />;
};
export default page;
