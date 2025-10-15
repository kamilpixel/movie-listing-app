import type { IMovieItem } from '@/types/movie';
import { defineStore } from 'pinia';
import { useStorage } from '@/composables/storage';
const { getList, storeList } = useStorage();

export const useMovieStore = defineStore('movie', {
    state: () => ({
        favouriteList: getList() as IMovieItem[],
    }),
    actions: {
        addToFavourite(movie: IMovieItem) {
            // Save movie in favourite
            const isExists = this.favouriteList.find((m) => m.imdbID === movie.imdbID);
            if (!isExists) {
                this.favouriteList.push(movie);
                storeList(this.favouriteList);
            }
        },
        removeFavourite(movie: IMovieItem) {
            // Remove movie from favourite
            this.favouriteList = this.favouriteList.filter((m) => m.imdbID !== movie.imdbID);
            storeList(this.favouriteList);
        },
    }
})