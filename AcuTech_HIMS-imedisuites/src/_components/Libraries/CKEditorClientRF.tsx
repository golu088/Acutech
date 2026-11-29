//@ts-ignore
//@ts-nocheck
'use client'
import dynamic from 'next/dynamic';
import React from 'react'

const CKEditorNewRF = dynamic(() => import('@acutech_lib/CKEditorNewRF'), {
    ssr: false,
    loading: () => <h4>Loading</h4>
});

export default function CKEditorClientRF(props) {
    return (
        <CKEditorNewRF {...props}></CKEditorNewRF>
    )
}
