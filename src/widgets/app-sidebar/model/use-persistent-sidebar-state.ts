'use client';

import { useState } from 'react';

const SIDEBAR_STORAGE_KEY = 'app-sidebar-expanded';

function getInitialSidebarExpandedState() {
    if (typeof window === 'undefined') {
        return false;
    }

    return window.sessionStorage.getItem(SIDEBAR_STORAGE_KEY) === 'true';
}

function saveSidebarExpandedState(isExpanded: boolean) {
    if (typeof window === 'undefined') {
        return;
    }

    window.sessionStorage.setItem(SIDEBAR_STORAGE_KEY, String(isExpanded));
}

export function usePersistentSidebarState() {
    const [isSidebarExpanded, setIsSidebarExpandedState] = useState(getInitialSidebarExpandedState);

    function setIsSidebarExpanded(isExpanded: boolean) {
        setIsSidebarExpandedState(isExpanded);
        saveSidebarExpandedState(isExpanded);
    }

    return {
        isSidebarExpanded,
        setIsSidebarExpanded,
    };
}
