<template>
  <v-container class="pa-4" fluid>
    <v-card title="Search Movie" flat>
      <template v-slot:text>
        <v-text-field v-model="name" label="Search" prepend-inner-icon="mdi-magnify" variant="outlined" hide-details
          single-line></v-text-field>
      </template>

      <v-data-table-server v-model:items-per-page="itemsPerPage" :headers="headers" item-value="name"
        :items="serverItems" :items-length="totalItems" :loading="loading" :search="search" @update:options="loadItems">

        <template v-slot:item.favourite="{ item }">
          <!-- <v-icon icon="mdi-star"></v-icon> -->
          <v-btn icon="mdi-star-outline" size="small"></v-btn>
        </template>

      </v-data-table-server>
    </v-card>
  </v-container>

</template>

<script lang="ts" setup>
import { ref, watch } from 'vue'

const itemsPerPage = ref(10)

const headers = ref([
  { title: 'Id', align: 'start', key: 'imdbID', },
  { title: 'Title', align: 'start', key: 'Title', },
  { title: 'Year', align: 'start', key: 'Year', },
  { title: 'Favourite', key: 'favourite', },
])

const serverItems = ref([])
const loading = ref(true)
const totalItems = ref(0)
const name = ref('')
const search = ref('')

const loadItems = async ({ page, itemsPerPage, sortBy }) => {
  loading.value = true

  const API_URL = import.meta.env.VITE_API_URL;

  try {
    let url = (search.value !== '') ? new URL(`${API_URL}/movies/search`) : new URL(`${API_URL}/movies`);

    let params = { page: page };
    if (search.value !== '') {
      params = { ...params, Title: name.value };
    }

    url.search = new URLSearchParams(params).toString();
    console.log(url.toString())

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

    console.log(data)
  } catch (error) {
    console.error('Error fetching data:', error);
  }
}

watch(name, () => {
  search.value = String(Date.now())
})
</script>