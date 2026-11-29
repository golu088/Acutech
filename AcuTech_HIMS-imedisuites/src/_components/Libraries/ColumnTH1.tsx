
import * as React from "react";
import { SxProps } from "@mui/joy/styles/types";
import { styled } from '@mui/joy/styles';

interface ColumnTH1Props extends React.ThHTMLAttributes<HTMLTableCellElement> {
    sx?: SxProps;
}


const ColumnTH1RAW = styled('th', {
    name: 'ColumnTH1', // The component name
    slot: 'root', // The slot name

})(({ }) => ({

}));
const ColumnTH1 = (props: ColumnTH1Props) => <ColumnTH1RAW {...props} scope="col" />;

export default React.memo(ColumnTH1);

