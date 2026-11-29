"use client";

import * as React from "react";
import Dms_casuality_detail_template from "../dms_templates/dms_casuality_detail_template";

const Dms_test_result_Casulity_templete_seg = () => {
  const templateRef = React.useRef(null);
  return (
    <Dms_casuality_detail_template
      casualty_patient_detail_id={1}
      ref={templateRef}
    ></Dms_casuality_detail_template>
  );
};
export default React.memo(Dms_test_result_Casulity_templete_seg);
Dms_test_result_Casulity_templete_seg.displayName =
  "Dms_test_result_Casulity_templete_seg";
