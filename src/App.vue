<template>
  <div id="app">
    <RoleSwitcher />
    <router-view />
  </div>
</template>

<script setup lang="ts">
import RoleSwitcher from './components/RoleSwitcher.vue'
</script>

<style>
* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: 'Helvetica Neue', Helvetica, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', Arial, sans-serif; }
#app { height: 100vh; }
.role-switcher { position: fixed; top: 16px; right: 24px; z-index: 9999; }
</style>
