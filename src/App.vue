<script setup>
	
	import NavbarComponent from './components/NavbarComponent.vue';
	import FooterComponent from './components/FooterComponent.vue';
	import { notyf } from './stores/notyf';

</script>

<template>
	<div id="app" class="d-flex flex-column min-vh-100">
		<NavbarComponent />

  		<router-view />

  		<FooterComponent />
  	</div>

</template>

<style>
	#app {
		min-height: 100vh;
	}
</style>