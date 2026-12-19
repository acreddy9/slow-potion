import { onBeforeUnmount, onMounted, type Ref } from 'vue'

// Lives outside main.ts on purpose: this module is imported by components
// (NavBar.vue), so keeping it in the app entry would create a circular
// import (main.ts -> App.vue -> NavBar.vue -> main.ts). The cycle survived
// initial load but broke HMR with "Cannot access 'App' before initialization"
// whenever App.vue was edited.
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
