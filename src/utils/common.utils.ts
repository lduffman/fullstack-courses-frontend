import { CustomLocalStorageKeys } from "@/models/common.constants";

export const getAuthFromLocalStorage = (): { token?: string; userId?: string; } => {
    return {
        token: localStorage.getItem(CustomLocalStorageKeys.TOKEN) ?? undefined,
        userId: localStorage.getItem(CustomLocalStorageKeys.USER_ID) ?? undefined,
    }
}

export const resetAuthLocalStorage = () => {
    localStorage.removeItem(CustomLocalStorageKeys.TOKEN);
    localStorage.removeItem(CustomLocalStorageKeys.USER_ID);
}

export const setAuthToLocalStorage = (token: string, userId: string) => {
    localStorage.setItem(CustomLocalStorageKeys.TOKEN, token);
    localStorage.setItem(CustomLocalStorageKeys.USER_ID, userId);
}