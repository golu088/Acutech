"use client";

import * as React from "react";
import Dms_equipment_details_template from "../dms_templates/dms_equipment_details_template";

const Dms_test_result_Equipment_templete_seg = () => {
  const eqquipmentref = React.useRef(null);
  return <Dms_equipment_details_template machineId={1} ref={eqquipmentref} />;
};
export default React.memo(Dms_test_result_Equipment_templete_seg);
Dms_test_result_Equipment_templete_seg.displayName =
  "Dms_test_result_Equipment_templete_seg";
