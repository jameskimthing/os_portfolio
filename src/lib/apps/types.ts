import type { Component } from 'svelte';

/**
 * AppDefinition — the contract every app registers with the WM.
 *
 * `icon` is the basename (no extension) of the app's icon set in
 * `src/lib/icons/`. The title bar consumes `${icon}-16.{svg,png}`; the
 * desktop/taskbar consume `${icon}.{svg,png}` (32px). If a 16px variant is
 * missing the WindowFrame falls back to a placeholder.
 *
 * `component` is a dynamic import of the app's presentational
 * component. Svelte 5 resolves it lazily inside WindowFrame so the
 * app code is code-split.
 */
export interface AppDefinition {
	readonly id: string;
	readonly title: string;
	readonly icon: string;
	readonly defaultWidth: number;
	readonly defaultHeight: number;
	readonly component: () => Promise<{ default: Component }>;
}

/**
 * AppRegistry — the registry contract the shell/apps workers extend.
 *
 * Apps are registered eagerly at module load (see `src/lib/apps/index.ts`).
 * The WM queries the registry by id when opening a window to resolve the
 * default size, title and component.
 */
export interface AppRegistry {
	registerApp(def: AppDefinition): void;
	getApp(id: string): AppDefinition | undefined;
	listApps(): AppDefinition[];
}