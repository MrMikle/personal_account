'use client';

import { createContext, type PropsWithChildren, useContext, useMemo } from 'react';

import { type AppDependencies, createClientDependencies } from '@/app/composition-root';

const DependenciesContext = createContext<AppDependencies | null>(null);

export function DependenciesProvider({ children }: PropsWithChildren) {
    const dependencies = useMemo(() => createClientDependencies(), []);

    return (
        <DependenciesContext.Provider value={dependencies}>{children}</DependenciesContext.Provider>
    );
}

export function useDependencies(): AppDependencies {
    const dependencies = useContext(DependenciesContext);

    if (!dependencies) {
        throw new Error('useDependencies must be used inside DependenciesProvider');
    }

    return dependencies;
}
