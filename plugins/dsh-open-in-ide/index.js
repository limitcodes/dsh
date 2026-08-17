/**
* Host half of the Open-in-IDE pack. The browser half
* (@local/dsh-open-in-ide/client) adds the header utility button and opens
* VSCodium through the `vscodium://` URL scheme the app registers. Nothing to
* do in the host process.
* @param ctx - host cordis context.
*/
export function apply(ctx) {
	// Intentionally empty: this bundle's work happens in the browser half.
}
