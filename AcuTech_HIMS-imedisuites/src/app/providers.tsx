"use client";
import * as React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from "react-dnd-html5-backend";
import 'regenerator-runtime/runtime';

type props = {
    children: React.ReactNode;
};


const QueryProviders = ({ children }: props) => {
    const [queryClient] = React.useState(() => new QueryClient({ defaultOptions: { queries: { refetchOnWindowFocus: false } } }));

    return (
        <DndProvider backend={HTML5Backend}>
            <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>

        </DndProvider>
    );

};

// export default function Providers<props>({ children }) {

//     const [queryClient] = React.useState(() => new QueryClient())

//     return (
//         <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
//     )
// }
export default QueryProviders;