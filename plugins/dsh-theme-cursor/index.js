/**
* Host half of the Cursor-plain theme pack. The browser half (@local/dsh-theme-cursor/client)
* retints the GUI through the theme service; the host half exists only so the
* loader entry resolves a plugin body. Nothing to do in the host process.
* @param ctx - host cordis context.
*/
export function apply(ctx) {
	// Intentionally empty: this bundle's work happens in the browser half.
}
