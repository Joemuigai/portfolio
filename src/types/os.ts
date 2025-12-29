import type { Component } from 'vue'

export interface WindowPosition {
  x: number
  y: number
}

export interface WindowSize {
  width: number
  height: number
}

export type WindowState = 'normal' | 'minimized' | 'maximized'

export interface OsWindow {
  id: string
  appId: string
  title: string
  icon: Component | string // Component type or string URL
  component: string // Name of the component to render in the content body
  zIndex: number
  state: WindowState
  position: WindowPosition
  size: WindowSize
  isFocused: boolean
}

export interface OsApp {
  id: string
  title: string
  icon: Component | string // Lucide icon component or string
  component: string // Component name to load for window content
  defaultWidth?: number
  defaultHeight?: number
}
