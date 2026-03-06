"use client";

import { Provider } from "react-redux";
import { store } from "./store";
import { ReactNode, useEffect } from "react";
import { useSelector } from "react-redux";
import { RootState } from "./store";

function ThemeWrapper({ children }: { children: ReactNode }) {
    const darkMode = useSelector((state: RootState) => state.theme.darkMode);

    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }
    }, [darkMode]);

    return <>{children}</>;
}

export default function Providers({ children }: { children: ReactNode }) {
    return (
        <Provider store={store}>
            <ThemeWrapper>{children}</ThemeWrapper>
        </Provider>
    );
}
