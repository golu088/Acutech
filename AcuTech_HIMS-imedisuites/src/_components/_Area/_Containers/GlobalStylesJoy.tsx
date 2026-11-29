import { GlobalStyles } from "@mui/joy"
import { Theme } from '@mui/material/styles';
import { CssVarsProvider, useTheme } from '@mui/joy/styles';

export default function GlobalStyle() {
    return (
        <GlobalStyles
            styles={{
                ':root': {
                    '--Sidebar-width': '240px',
                    '@media (min-width: 1200px)': {
                        '--Sidebar-width': '245px',
                    },
                    '--Header-height': '36px',
                    '@media (min-width: 960px)': {
                        '--Header-height': '40px',
                    },
                    '--Main-Header-Background': '#0e7490',

                    // '--Highlighter-Background': '#ecfeff',
                    // '--Highlighter-Background': 'rgba(255, 255, 0, 0.5)',
                    '--Highlighter-Background': '#FFFACD',
                    '--Highlighter-Hover-Active-Background': 'rgba(6, 182, 212, 0.24)',
                    '--Highlighter-Foreground-Color': '#0e7490',
                    '--Primary-Font-Color': '#06588b',
                },
            }}
        />
    );



}