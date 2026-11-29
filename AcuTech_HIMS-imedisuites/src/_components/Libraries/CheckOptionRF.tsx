import { Checkbox, Option, Select } from "@mui/joy";
import * as React from "react";

interface CheckOptionRFProps {
  label?: string[];
  value?: string[];
}

const CheckOptionRF: React.FC<CheckOptionRFProps> = ({ label, value }) => {
  return (
    <Option value={value}>
      <Checkbox overlay label={label}></Checkbox>
    </Option>
  );
};

export default React.memo(CheckOptionRF);
