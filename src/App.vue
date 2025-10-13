<template>
  <v-app>
    <v-app-bar>
      <template v-slot:prepend>
        <v-menu>
          <template v-slot:activator="{ props }">
            <v-app-bar-nav-icon v-bind="props"></v-app-bar-nav-icon>
          </template>
          <v-list>
            <v-list-item title="Home" to="/"></v-list-item>
            <v-list-item title="Favorites" to="/favourites"></v-list-item>
          </v-list>
        </v-menu>
      </template>
      <v-app-bar-title>Movie Listing App</v-app-bar-title>
    </v-app-bar>

    <v-main>
      <router-view />
    </v-main>
  </v-app>
</template>

<script lang="ts" setup>
//
</script>
