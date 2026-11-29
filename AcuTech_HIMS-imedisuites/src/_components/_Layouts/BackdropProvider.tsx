"use client";

import React from 'react';
import { GlobalBackdrop } from './GlobalBackdrop';

export type BackdropContextType = {
    open: boolean;
    message: string;
    show: (message?: string) => void;
    update: (message: string) => void;
    hide: () => void;
    wrap: <T>(
        promise: Promise<T> | (() => Promise<T>),
        message?: string
    ) => Promise<T>;
};

const BackdropContext = React.createContext<BackdropContextType | null>(null);

export const BackdropProvider = ({
    children,
}: React.PropsWithChildren) => {
    const [open, setOpen] = React.useState(false);
    const [message, setMessage] = React.useState('');

    const show = React.useCallback((msg = '') => {
        setMessage(msg);
        setOpen(true);
    }, []);

    const update = React.useCallback((msg: string) => {
        setMessage(msg);
    }, []);

    const hide = React.useCallback(() => {
        setOpen(false);
        setMessage('');
    }, []);

    const wrap = React.useCallback(
        async <T,>(
            promise: Promise<T> | (() => Promise<T>),
            msg = 'Please wait...'
        ) => {
            try {
                show(msg);

                const result =
                    typeof promise === 'function'
                        ? await promise()
                        : await promise;

                return result;
            } finally {
                hide();
            }
        },
        [show, hide]
    );

    const value = React.useMemo(
        () => ({
            open,
            message,
            show,
            update,
            hide,
            wrap,
        }),
        [open, message, show, update, hide, wrap]
    );

    return (
        <BackdropContext.Provider value={value}>
            {children}
            <GlobalBackdrop />
        </BackdropContext.Provider>
    );
};

export const useBackdrop = () => {
    const context = React.useContext(BackdropContext);

    if (!context) {
        throw new Error(
            'useBackdrop must be used within BackdropProvider'
        );
    }

    return context;
};