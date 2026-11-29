//@ts-nocheck
//@ts-ignore
'use client'

import * as React from 'react';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import {
    BalloonToolbar, Font, Strikethrough,
    Subscript,
    Superscript,
    Underline, RemoveFormat,
    List,
    ListProperties,
    Fullscreen, Table, FontSize, ClassicEditor, Essentials, Paragraph, Bold, Italic, Image, ImageUpload, Base64UploadAdapter, ImageInlineEditing, Clipboard, ImageResizeEditing, ImageResizeHandles, ImageToolbar, ImageStyle, MediaEmbed, FontColor, FontBackgroundColor, TableCaption, TableCellProperties, TableColumnResize, TableProperties, TableToolbar,
    Alignment,
    Indent,
    IndentBlock
} from 'ckeditor5';


import 'ckeditor5/ckeditor5.css';
import { Controller, useFormContext } from 'react-hook-form';
import { FormControl, FormHelperText, FormLabel, Tooltip, Typography } from '@mui/joy';
import dynamic from 'next/dynamic';

interface ICKEditorProps {
    isHeaderLess?: boolean;
    items?: string[];
    data?: string | null | undefined,
    onReady?: any,
    onChange?: any,
    disable?: boolean
}





const CKEditorNewRF = (props: ICKEditorProps) => {
    const EditorRef = React.useRef<any>(null);
    const [isReady, setIsReady] = React.useState(false);
    const { name, control, rules, onBlur, isHeaderLess, items, onReady, onChange, disable } = props;

    let ctrl = props.control;
    const { control: ctl } = useFormContext();
    if (ctrl === undefined) {
        ctrl = ctl;
    }



    const handleOnReady = (editor: Editor) => {


        EditorRef.current = editor;
    }

    return (

        <Controller

            render={({ field, fieldState }) => {

                return (
                    <FormControl size="sm" sx={{
                        "--FormLabel-margin": "0 0 0.0rem 0"

                    }} error={props.error ? Boolean(props.error) : Boolean(fieldState.error)}>
                        <FormLabel>

                            {props.label}
                            {Boolean(props.isRequired) ? <Typography component={"span"} sx={{
                                color: "var(--FormLabel-asteriskColor)", p: 0, m: 0, lineHeight: "0.9"
                            }}>*</Typography> : ''}</FormLabel>
                        <Tooltip arrow title={fieldState.error?.message || props.title} color={fieldState.error?.message ? "danger" : "neutral"} placement="top" variant="soft">
                            <div>

                                {/* <CKEditor
                                    //  ref={field.ref}
                                    config={isHeaderLess ? emptyConfiguration : items && items?.length > 0 ? editorConfiguration : undefined}
                                    editor={Editor}
                                    onReady={(editor) => {
                                        setIsReady(true);
                                        handleOnReady(editor);

                                        if (props.onReady) {
                                            props.onReady(editor);
                                        }
                                    }}
                                    onBlur={(e, edit) => {
                                        if (EditorRef.current) {
                                            field.onBlur()
                                            field.onChange(edit.getData());
                                        }



                                    }}

                                    data={isReady ? field.value ?? "" : "<p></p>"}
                                    disableWatchdog={true}
                                    disabled={props?.disabled}
                                /> */}


                                <CKEditor
                                    onReady={(editor) => {
                                        setIsReady(true);
                                        handleOnReady(editor);

                                        if (props.onReady) {
                                            props.onReady(editor);
                                        }
                                    }}
                                    onBlur={(e, edit) => {
                                        if (EditorRef.current) {
                                            field.onBlur()
                                            field.onChange(edit.getData());
                                        }



                                    }}

                                    data={isReady ? field.value ?? "" : "<p></p>"}
                                    disableWatchdog={true}
                                    disabled={props?.disabled}
                                    editor={ClassicEditor}
                                    config={{

                                        balloonToolbar: ['bold', 'italic', 'link', 'fontSize', 'fontFamily', 'fontColor', 'fontBackgroundColor'],
                                        licenseKey: 'GPL', // Or 'GPL'.
                                        plugins: [Essentials, Fullscreen, Table, Paragraph, Bold, Italic, Image, ImageUpload, Base64UploadAdapter, ImageInlineEditing, Clipboard, ImageResizeEditing, ImageResizeHandles, ImageToolbar, ImageStyle, MediaEmbed, BalloonToolbar, FontSize, FontColor, FontBackgroundColor, Table,
                                            TableCaption,
                                            TableCellProperties,
                                            TableColumnResize,
                                            TableProperties, RemoveFormat,
                                            TableToolbar, Font, Strikethrough,
                                            Subscript,
                                            Superscript,
                                            Underline, Alignment,
                                            Indent,
                                            IndentBlock, List,
                                            ListProperties],
                                        toolbar: isHeaderLess ? [] :
                                            ['fontSize', '|', 'undo', 'redo', '|', 'bold', 'italic', 'underline',
                                                'strikethrough', 'superscript',
                                                'subscript', 'removeFormat', '|', 'fontColor', 'fontBackgroundColor', 'fontFamily', '|', '-', 'bulletedList',
                                                'numberedList', 'outdent', 'indent',
                                                '|', 'alignment',
                                                '|', 'image', 'imageUpload', 'imageInlineEditing', 'mediaEmbed', 'insertTable', 'fullscreen'],
                                        initialData: '<p>Hello from CKEditor 5 in React!</p>',
                                        image: {
                                            toolbar: [
                                                'imageStyle:inline',
                                                'imageStyle:block',
                                                'imageStyle:side',
                                                '|',
                                                'toggleImageCaption',
                                                'imageTextAlternative'

                                            ]
                                        },
                                        table: {
                                            contentToolbar: [
                                                'tableColumn',
                                                'tableRow',
                                                'mergeTableCells',
                                                'tableProperties',
                                                'tableCellProperties',
                                                'toggleTableCaption'
                                            ]
                                        }, list: {
                                            properties: {
                                                styles: true,
                                                startIndex: true,
                                                reversed: true
                                            }
                                        },
                                    }}
                                />
                            </div>
                        </Tooltip>

                        {props.helperText &&
                            <FormHelperText sx={{
                                fontSize: '11px'
                            }}>

                                {props.helperText}
                            </FormHelperText>
                        }

                    </FormControl>

                )
            }}
            name={name}
            rules={rules}

            control={ctrl}

        />

    )


};
// const CKEditorNOSSR = dynamic(() => <CKEditorNewRF></CKEditorNewRF>, {
//     ssr: false
// });
export default React.memo(CKEditorNewRF);
CKEditorNewRF.displayName = "CKEditorNewRF";