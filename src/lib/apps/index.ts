import type { AppDefinition, AppRegistry } from './types';

/**
 * App registry — maps app ids to their AppDefinition.
 *
 * Contract (the shell and app workers extend this):
 *   registerApp(def) — register an app at module load time.
 *   getApp(id)       — resolve an AppDefinition by id (undefined if unknown).
 *   listApps()       — snapshot array of all registered apps.
 */
const registry = new Map<string, AppDefinition>();

export function registerApp(def: AppDefinition): void {
	registry.set(def.id, def);
}

export function getApp(id: string): AppDefinition | undefined {
	return registry.get(id);
}

export function listApps(): AppDefinition[] {
	return [...registry.values()];
}

// ---- Portfolio content apps ------------------------------------------------

registerApp({
	id: 'about',
	title: 'About.exe',
	icon: 'about',
	defaultWidth: 480,
	defaultHeight: 360,
	component: () => import('./AboutApp.svelte')
});

registerApp({
	id: 'experience',
	title: 'Experience.exe',
	icon: 'experience',
	defaultWidth: 640,
	defaultHeight: 440,
	component: () => import('./ExperienceApp.svelte')
});

registerApp({
	id: 'certificates',
	title: 'Certificates.exe',
	icon: 'certificates',
	defaultWidth: 480,
	defaultHeight: 360,
	component: () => import('./CertificatesApp.svelte')
});

registerApp({
	id: 'projects',
	title: 'Projects.exe',
	icon: 'projects',
	defaultWidth: 640,
	defaultHeight: 440,
	component: () => import('./ProjectsApp.svelte')
});

registerApp({
	id: 'contact',
	title: 'Contact.exe',
	icon: 'contact',
	defaultWidth: 480,
	defaultHeight: 360,
	component: () => import('./ContactApp.svelte')
});

registerApp({
	id: 'resume',
	title: 'Resume.exe',
	icon: 'resume',
	defaultWidth: 560,
	defaultHeight: 440,
	component: () => import('./ResumeApp.svelte')
});

// ---- Special apps ----------------------------------------------------------

registerApp({
	id: 'recycle-bin',
	title: 'Recycle Bin',
	icon: 'recycle-bin',
	defaultWidth: 480,
	defaultHeight: 360,
	component: () => import('./RecycleBinApp.svelte')
});

registerApp({
	id: 'minesweeper',
	title: 'Minesweeper',
	icon: 'minesweeper',
	defaultWidth: 320,
	defaultHeight: 400,
	component: () => import('./MinesweeperApp.svelte')
});
