import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const LoadingContext = createContext({
    isLoading: false
});

export const loadingStore = {
    count: 0,
    listeners: new Set(),
    subscribe(listener) {
        this.listeners.add(listener);
        return () => this.listeners.delete(listener);
    },
    notify() {
        const isLoading = this.count > 0;
        this.listeners.forEach((listener) => listener(isLoading));
    },
    increment() {
        this.count += 1;
        this.notify();
    },
    decrement() {
        this.count = Math.max(0, this.count - 1);
        this.notify();
    }
};

export const LoadingProvider = ({ children }) => {
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        return loadingStore.subscribe(setIsLoading);
    }, []);

    const value = useMemo(() => ({ isLoading }), [isLoading]);

    return (
        <LoadingContext.Provider value={value}>
            {children}
        </LoadingContext.Provider>
    );
};

export const useLoading = () => useContext(LoadingContext);
