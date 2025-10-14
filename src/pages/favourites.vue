<template>
   <v-container class="pa-4" fluid>
      <v-card title="Favourite Movies" flat>
         <v-data-table v-model:page="page" :headers="headers" :items="movieList" :items-per-page="itemsPerPage">
            <template v-slot:item.favourite="{ item }">
               <v-icon-btn icon="mdi-delete" @click="movieStore.removeFavourite(item)" color="error" size="small" />
            </template>
            <template v-slot:bottom>
               <div class="text-center pt-2">
                  <v-pagination v-model="page" :length="pageCount"></v-pagination>
               </div>
            </template>
         </v-data-table>
      </v-card>
   </v-container>
</template>

<script setup>
import { computed, ref } from 'vue';
import { VIconBtn } from 'vuetify/labs/VIconBtn'
import { useMovieStore } from '@/stores/movieStore';
const movieStore = useMovieStore();
const page = ref(1)
const itemsPerPage = ref(10)
const headers = ref([
   { title: 'Id', align: 'start', key: 'imdbID', sortable: false },
   { title: 'Title', align: 'start', key: 'Title', sortable: false },
   { title: 'Year', align: 'start', key: 'Year', sortable: false },
   { title: 'Favourite', key: 'favourite', sortable: false },
])
const movieList = computed(() => movieStore.favouriteList)
const pageCount = computed(() => {
   return Math.ceil(movieList.value.length / itemsPerPage.value)
})
</script>
