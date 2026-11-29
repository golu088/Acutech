"use client";

import * as React from "react";
import dynamic from "next/dynamic";

const IPDNavigatorLoader = dynamic(() => import("./IPDNavigatorLoader"), {
    ssr: false,
});

/**
 * Wrapper component that introduces a 1-second delay before rendering the IPD Navigator.
 * This is used in the root layout to avoid showing the navigator on initial page load.
 */
const IPDNavigatorLoaderWithDelay = () => {
    const [show, setShow] = React.useState(false);
    React.useEffect(() => {
        const timer = setTimeout(() => setShow(true), 1000);
        return () => clearTimeout(timer);
    }, []);
    if (!show) return null;
    return <IPDNavigatorLoader />;
};

export default IPDNavigatorLoaderWithDelay;