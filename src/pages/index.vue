<template>
  <v-container class="pa-4" fluid>
    <v-card title="Search Movie" flat>
      <template v-slot:text>
        <v-text-field v-model="movieTitle" label="Search" prepend-inner-icon="mdi-magnify" variant="outlined" hide-details
          single-line></v-text-field>
      </template>

      <v-data-table-server v-model:items-per-page="itemsPerPage" :headers="headers" item-value="movieTitle"
        :items="serverItems" :items-length="totalItems" :loading="loading" :search="search" @update:options="loadItems">

        <template v-slot:item.favourite="{ item }">
          <v-icon-btn :icon="`${isInFavourite(item) ? 'mdi-star' : 'mdi-star-outline'}`" @click="onClickFavourite(item)" />
        </template>

      </v-data-table-server>
    </v-card>
  </v-container>

</template>

<script lang="ts" setup>
import { ref, watch } from 'vue';
import type { IMovieItem } from '@/types/movie';
import { VIconBtn } from 'vuetify/labs/VIconBtn'
import { useMovieStore } from '@/stores/movieStore';

const movieStore = useMovieStore();
const itemsPerPage = ref(10)
const headers = ref([
  { title: 'Id', align: 'start', key: 'imdbID', sortable: false },
  { title: 'Title', align: 'start', key: 'Title', sortable: false },
  { title: 'Year', align: 'start', key: 'Year', sortable: false },
  { title: 'Favourite', key: 'favourite', sortable: false },
])
const serverItems = ref([]);
const loading = ref(true);
const totalItems = ref(0);
const movieTitle = ref('');
const search = ref('');

const loadItems = async ({ page, itemsPerPage, sortBy }) => {
  loading.value = true
  const API_URL = import.meta.env.VITE_API_URL;
  try {
    let url = (search.value !== '') ? new URL(`${API_URL}/movies/search`) : new URL(`${API_URL}/movies`);
    let params = { page: page };
    if (search.value !== '') {
      params = { ...params, Title: movieTitle.value };
    }
    url.search = new URLSearchParams(params).toString();
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      }
    });
    const data = await response.json();
    if (response.ok) {
      serverItems.value = data.data;
      totalItems.value = data.total;
      loading.value = false;
    }
  } catch (error) {
    console.error('Error fetching data:', error);
  }
}

const onClickFavourite = (item: IMovieItem) => {
  // Toggle favourite
  if (isInFavourite(item)) {
    movieStore.removeFavourite(item);
    return;
  }
  movieStore.addToFavourite(item);
}

const isInFavourite = (item: IMovieItem) => {
  return (movieStore.favouriteList.some(fav => fav.imdbID === item.imdbID)) ? true : false;
}

watch(movieTitle, () => {
  search.value = String(Date.now())
})
</script>