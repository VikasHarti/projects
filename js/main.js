/**
 * Thiranex SPA - Main Entry Bootstrap Script
 * Initializes global layout components and registers routes for client-side navigation.
 */

import { Router } from './router.js';
import { initNavigation } from './components/navigation.js';
import { Cart } from './components/cart.js';

// Views
import { HomeView } from './views/home.js';
import { AboutView } from './views/about.js';
import { ProjectsView } from './views/projects.js';
import { ContactView } from './views/contact.js';
import { TodoView } from './views/todo.js';
import { WeatherView } from './views/weather.js';
import { StoreView } from './views/store.js';

// Route registrations
const routes = {
  '/': { view: HomeView, title: 'Home' },
  '/index.html': { view: HomeView, title: 'Home' },
  '/about': { view: AboutView, title: 'About' },
  '/projects': { view: ProjectsView, title: 'Projects' },
  '/contact': { view: ContactView, title: 'Contact' },
  '/tasks': { view: TodoView, title: 'Tasks Workspace' },
  '/weather': { view: WeatherView, title: 'Weather Hub' },
  '/store': { view: StoreView, title: 'Store' }
};

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Global Header components (Hamburger drawer & Theme toggler)
  initNavigation();

  // Instantiate Client-Side Router
  const router = new Router(routes);
  
  // Initialize Global Shopping Cart & Checkout engine
  Cart.init(router);

  // Trigger initial route load based on current window location
  router.handleRoute();
});
