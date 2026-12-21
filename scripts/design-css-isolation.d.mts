import type { Plugin } from 'vite'

export function designCssIsolationPlugin(projectRoot?: string): Plugin
export function isolateDesignCss(css: string, slug: string, keyframeNames?: string[]): string
