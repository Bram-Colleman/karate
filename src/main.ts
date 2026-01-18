import { mount } from 'svelte';
import './main.less';
import App from './App.svelte';

const app = mount(App, {
  target: document.getElementById('app')!,
})

export default app
