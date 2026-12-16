import './assets/main.css'
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { onBeforeUnmount, onMounted, type Ref } from 'vue';

export default function useClickOutside(component: Ref, excludeComponent: Ref, callback: Function) {
    if (!component) return

    const listener = (event: PointerEvent) => {
        const path = event.composedPath()
        if (path.includes(component.value) || path.includes(excludeComponent.value)) {
            return
        }
        callback()
    }

    onMounted(() => { window.addEventListener("click", listener) })
    onBeforeUnmount(() => { window.removeEventListener("click", listener) })

    return { listener }
}

// Opt out of the browser's scroll-position restoration. With the default
// 'auto', a reload or a restored tab reopens the page at the previous scroll
// offset, so the "initial load" starts slightly scrolled down. Manual makes
// every load start at the top.
history.scrollRestoration = 'manual'

const app = createApp(App)
app.use(router)
app.mount('#app')
