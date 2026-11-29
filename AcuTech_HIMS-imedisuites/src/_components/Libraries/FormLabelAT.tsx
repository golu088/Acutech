import * as React from 'react';
import { styled } from '@mui/joy/styles';
import { FormLabel } from '@mui/joy';

export const FormLabelAT = styled(FormLabel, {
    name: 'FormLabelAT', // The component name
    slot: 'root', // The slot name
})(({ }) => ({
    "--FormLabel-fontSize": "var(--joy-fontSize-xs)",
    "--FormLabel-lineHeight": "var(--joy-lineHeight-xs)",
    fontSize: "var(--FormLabel-fontSize, var(--joy-fontSize-sm))",
    lineHeight: "var(--FormLabel-lineHeight, var(--joy-lineHeight-sm))",
    color: "var(--FormLabel-color, var(--joy-palette-text-primary))",
    margin: "var(--FormLabel-margin, 0px)"

}));