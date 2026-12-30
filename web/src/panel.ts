/// <reference types="vite/client" />
import { createApp, type App as VueApp } from 'vue'
import App from './App.vue'
import styles from './style.css?inline'
import { haBridge, type Hass } from './services/haBridge'

class ScheduledScenesPanel extends HTMLElement {
  private app?: VueApp
  private currentHass?: Hass

  set hass(value: Hass | undefined) {
    this.currentHass = value
    if (this.isConnected) haBridge.setHass(value)
  }

  connectedCallback() {
    if (this.app) return
    haBridge.setEmbedded(true)
    haBridge.setHass(this.currentHass)
    const root = this.shadowRoot ?? this.attachShadow({ mode: 'open' })
    root.replaceChildren()
    const stylesheet = document.createElement('style')
    stylesheet.textContent = styles
    const mount = document.createElement('div')
    root.append(stylesheet, mount)
    this.app = createApp(App)
    this.app.mount(mount)
  }

  disconnectedCallback() {
    this.app?.unmount()
    this.app = undefined
    haBridge.setHass(undefined)
  }
}

if (!customElements.get('scheduled-scenes-panel')) {
  customElements.define('scheduled-scenes-panel', ScheduledScenesPanel)
}
