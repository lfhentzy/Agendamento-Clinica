<template>
  <div>
    <nav>
      <router-link to="/login">Login</router-link> |
      <router-link to="/register">Cadastro</router-link> |
      <router-link to="/appointments">Painel</router-link>
    </nav>
    <router-view />
  </div>
</template>

<style>
nav { padding: 10px; background: #eee; margin-bottom: 20px; }
nav a { margin-right: 10px; text-decoration: none; }
</style>
