<template>
  <v-app>
    <v-app-bar color="teal-darken-4" image="https://picsum.photos/1920/1080?random">
      <template v-slot:image>
        <v-img gradient="135deg, rgba(102,126,234,0.8) 0%, rgba(118,75,162,0.8) 100%"></v-img>
      </template>


      <v-app-bar-title to="/">Movie Listing App</v-app-bar-title>

      <v-btn icon to="/">
        <v-icon>mdi-magnify</v-icon>
      </v-btn>

      <v-btn icon to="/favourites">
        <v-icon>mdi-heart</v-icon>
      </v-btn>

    </v-app-bar>


    <v-main>
      <router-view />
    </v-main>
  </v-app>
</template>

<script lang="ts" setup>
//
</script>
