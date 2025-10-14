import type { IMovieItem } from '@/types/movie';
import { defineStore } from 'pinia';

export const useMovieStore = defineStore('movie', {
    state: () => ({
        favouriteList: [] as IMovieItem[],
    }),
    actions: {
        addToFavourite(movie: IMovieItem) {
            // Save movie in favourite
            const isExists = this.favouriteList.find((m) => m.imdbID === movie.imdbID);
            if (!isExists) {
                this.favouriteList.push(movie);
            }
        },
        removeFavourite(movie: IMovieItem) {
            // Remove movie from favourite
            this.favouriteList = this.favouriteList.filter((m) => m.imdbID !== movie.imdbID);
        }

    }
})