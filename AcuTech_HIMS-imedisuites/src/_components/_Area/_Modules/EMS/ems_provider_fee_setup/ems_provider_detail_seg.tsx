"use client";
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import {
  AutocompleteOption,
  Button,
  Grid,
  IconButton,
  Option,
  Stack,
} from "@mui/joy";
import SelectRF from "@acutech_lib/SelectRF";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import SearchIcon from "@mui/icons-material/Search";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import EditIcon from "@mui/icons-material/Edit";
import * as allVs from "@acutech_utils/validationSchema";
import Ems_provider_detail_type1_templete_seg from "./ems_provider_detail_type1_templete_seg";
import Ems_provider_services_seg from "./ems_provider_services_seg";
import { IProviderTabDetails } from "./Iems_provider_fee_setup_sec";
import { CustomPageLoadError } from "@acutech_utils/uErrors/CustomPageLoadError";
import DetailsIcon from "@mui/icons-material/Details";
interface IProps {
  tab_provider_detail: IProviderTabDetails;
}

interface ICommodity {
  reference_id: string | number | null;
  product_family_id: number | null;
  product_family_name: string | null;
  product_family_code: string | null;
  sponsor_reference_id: number | null;
}
const Ems_provider_detail_seg = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const columns = props?.tab_provider_detail?.columns;

  const psRef = React.useRef<null>(null);

  return (
    <LayoutSet1
      title={props?.tab_provider_detail?.tab_display_name_1}
      widgetIcon={<DetailsIcon sx={{ color: "#007475" }}></DetailsIcon>}
    >
      <Grid
        xs={12}
        sx={{ order: Number(columns?.btn_search?.column_sequence_no) + 1 }}
      >
        <Ems_provider_detail_type1_templete_seg ref={psRef} />
      </Grid>
    </LayoutSet1>
  );
};
export default React.memo(Ems_provider_detail_seg);
Ems_provider_detail_seg.displayName = "Ems_provider_detail_seg";
