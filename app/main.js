// NationScope bootstrap: start the hash router once the page is ready.
import { start } from './views.js';

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', start);
} else {
  start();
}
