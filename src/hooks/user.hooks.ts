import { useAppSelector } from "@/store/redux.hooks";
import { useMemo } from "react";

export const useUser = () => {
  const userState = useAppSelector((state) => state.user);

  const user = useMemo(() => {
    if (!userState.isLoaded) return undefined;
    return {
      id: userState.id,
      username: userState.username,
      email: userState.email,
      libraryId: userState.libraryId,
    };
  }, [userState]);

  return {
    user: user,
    isLoaded: userState.isLoaded,
  };
}