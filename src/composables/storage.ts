import type { IMovieItem } from "@/types/movie";

export function useStorage() {
  const storeList = (list: IMovieItem[]) => {
    try {
      localStorage.setItem("favouriteList", JSON.stringify(list));
    } catch (error) {
      console.error(error);
    }
  };
  const getList = () => {
    try {
      return JSON.parse(localStorage.getItem("favouriteList")) || [];
    } catch (error) {
      console.error(error);
    }
  };
  return { storeList, getList };
}
