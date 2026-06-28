/**
 * Theme helper for the OS Portfolio.
 *
 * Valid themes: 'classic' (default) and 'modern'.
 * Call `setTheme(name)` from the client to switch palettes by setting the
 * `data-theme` attribute on `<html>`.
 */

export type ThemeName = 'classic' | 'modern';

const STORAGE_KEY = 'os-portfolio-theme';
const DEFAULT_THEME: ThemeName = 'classic';

export function getInitialTheme(): ThemeName {
	if (typeof document === 'undefined') return DEFAULT_THEME;

	const stored = localStorage.getItem(STORAGE_KEY);
	if (stored === 'classic' || stored === 'modern') return stored;

	return DEFAULT_THEME;
}

export function setTheme(name: ThemeName): void {
	if (typeof document === 'undefined') return;

	document.documentElement.setAttribute('data-theme', name);
	localStorage.setItem(STORAGE_KEY, name);
}

export function initTheme(): void {
	setTheme(getInitialTheme());
}
