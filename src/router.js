import { createRouter, createWebHistory } from 'vue-router';
import Home from './pages/Home.vue';
import About from './pages/About.vue';
import PhotoSearch from './pages/PhotoSearch.vue';
import EnhancedPhoto from './pages/EnhancedPhoto.vue';

const routes = [
    { path: '/', name: 'Home', component: Home },
    { path: '/about', name: 'About', component: About },
    { path: '/photo-search', name: 'PhotoSearch', component: PhotoSearch },
    { path: '/enhanced-photo', name: 'EnhancedPhoto', component: EnhancedPhoto },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router;