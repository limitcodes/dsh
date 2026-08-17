window.__ModuleLoader__.load({
	id: "@limitcodes/dsh-theme-cursor",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });

		/**
		* Cursor-inspired plain theme — the Waku graphite palette mapped onto the
		* dsh `--dsw-alias-*` token layer. Neutral surfaces; color is reserved for
		* meaning (coral accent, blue gauges, semantic states).
		*
		* Waku dark:  canvas #1A1A1A · raised #232323 · composer #212121 ·
		*             inset #151515 · borders white 7%/14% · text #E2E2E2/#A3A3A3/
		*             #7D7D7D/#575757 · accent coral #E2795B · gauge blue #3B82F6 ·
		*             inverse #E7E9EC on #17181C · danger #E2726A · success #62C987
		* Waku light: canvas #F6F5F6 · raised #ECECEC · composer #FFFFFF ·
		*             text #242424/#666666/#858585/#A4A4A4 · accent #C85F44 ·
		*             gauge #2563EB · inverse #202227 on #F8F8F9 · danger #C64A42 ·
		*             success #2F8F52
		*/
		const TOKENS = {
			// ── surfaces ─────────────────────────────────────────────────────────
			// Waku canvas/surface.
			"--dsw-alias-bg-base": { light: "#F6F5F6", dark: "#1A1A1A" },
			// Raised surfaces (cards, wells).
			"--dsw-alias-bg-layer-1": { light: "#F1F1F1", dark: "#202020" },
			// Nested surfaces.
			"--dsw-alias-bg-layer-2": { light: "#ECECEC", dark: "#262626" },
			// Menus (--dsw-specific-menu rides this).
			"--dsw-alias-bg-layer-3": { light: "#E8E8E8", dark: "#2C2C2C" },
			// Settings module platform / selected chips.
			"--dsw-alias-bg-module-platform": { light: "#F1F1F1", dark: "#1F1F1F" },
			// Multi-select wash.
			"--dsw-alias-bg-multi-select": { light: "#E8E8E8", dark: "#2A2A2A" },
			// Overlay and popover background (Waku overlay_strong).
			"--dsw-alias-bg-overlay": { light: "#FFFFFF", dark: "#242424" },
			// Drop mask over media.
			"--dsw-alias-bg-mask-drop": { light: "rgba(255, 255, 255, 0.7)", dark: "rgba(26, 26, 26, 0.7)" },
			// Skeleton shimmer wash.
			"--dsw-alias-bg-skeleton": { light: "rgba(0, 0, 0, 0.05)", dark: "rgba(255, 255, 255, 0.06)" },

			// ── borders ─────────────────────────────────────────────────────────
			// Waku border (white/black 7%).
			"--dsw-alias-border-l1": { light: "rgba(0, 0, 0, 0.07)", dark: "rgba(255, 255, 255, 0.07)" },
			// Waku border_strong (14%).
			"--dsw-alias-border-l2": { light: "rgba(0, 0, 0, 0.14)", dark: "rgba(255, 255, 255, 0.14)" },
			"--dsw-alias-border-l2-darkmode-thin": { light: "rgba(0, 0, 0, 0.07)", dark: "rgba(255, 255, 255, 0.07)" },
			"--dsw-alias-border-l3": { light: "rgba(0, 0, 0, 0.18)", dark: "rgba(255, 255, 255, 0.18)" },
			"--dsw-alias-border-l4": { light: "rgba(0, 0, 0, 0.24)", dark: "rgba(255, 255, 255, 0.24)" },

			// ── brand / accent ───────────────────────────────────────────────────
			// Primary button fill — Waku inverse pair (light fill, dark glyph).
			"--dsw-alias-brand-primary": { light: "#202227", dark: "#E7E9EC" },
			"--dsw-alias-brand-primary-invert": { light: "#E7E9EC", dark: "#17181C" },
			// The updated brand color — gauge blue (meaning, not structure).
			"--dsw-alias-brand-primary-new-colorprimary-new-color": { light: "#2563EB", dark: "#3B82F6" },
			// Brand glyph (logo wordmark).
			"--dsw-alias-brand-text": { light: "#242424", dark: "#E2E2E2" },

			// ── buttons ─────────────────────────────────────────────────────────
			// Contrast button = inverse pair.
			"--dsw-alias-button-contrast-fill": { light: "#202227", dark: "#E7E9EC" },
			"--dsw-alias-button-elevated-fill": { light: "#FFFFFF", dark: "#2A2A2A" },
			"--dsw-alias-button-floating-fill": { light: "#FFFFFF", dark: "#232323" },
			"--dsw-alias-button-floating-hover": { light: "#F1F1F1", dark: "#2A2A2A" },
			"--dsw-alias-button-ghost-active-border": { light: "rgba(0, 0, 0, 0.24)", dark: "rgba(255, 255, 255, 0.24)" },
			"--dsw-alias-button-ghost-active-fill": { light: "#E8E8E8", dark: "#2A2A2A" },
			"--dsw-alias-button-ghost-active-hover": { light: "#E3E3E3", dark: "#303030" },
			// Info buttons — Waku gauge blue.
			"--dsw-alias-button-info-fill": { light: "#2563EB", dark: "#3B82F6" },
			"--dsw-alias-button-info-hover": { light: "#1D4ED8", dark: "#2563EB" },
			"--dsw-alias-button-primary-dimmed": { light: "rgba(32, 34, 39, 0.30)", dark: "rgba(231, 233, 236, 0.30)" },
			"--dsw-alias-button-primary-fill": { light: "#202227", dark: "#E7E9EC" },
			"--dsw-alias-button-primary-hover": { light: "#2E3036", dark: "#F8F8F9" },

			// ── interactive washes ───────────────────────────────────────────────
			// Waku sidebar_item_background 6%.
			"--dsw-alias-interactive-bg-hover": { light: "rgba(0, 0, 0, 0.06)", dark: "rgba(255, 255, 255, 0.06)" },
			"--dsw-alias-interactive-bg-active": { light: "rgba(0, 0, 0, 0.10)", dark: "rgba(255, 255, 255, 0.10)" },
			"--dsw-alias-interactive-bg-hover-accent": { light: "rgba(0, 0, 0, 0.10)", dark: "rgba(255, 255, 255, 0.12)" },
			// Waku danger_soft.
			"--dsw-alias-interactive-bg-hover-danger": { light: "rgba(198, 74, 66, 0.08)", dark: "rgba(226, 114, 106, 0.12)" },
			"--dsw-alias-interactive-bg-hover-solid": { light: "#E6E6E6", dark: "#2E2E2E" },

			// ── labels ──────────────────────────────────────────────────────────
			// Waku text.
			"--dsw-alias-label-primary": { light: "#242424", dark: "#E2E2E2" },
			"--dsw-alias-label-primary-bluish": { light: "#242424", dark: "#E2E2E2" },
			// Waku text_tertiary, used for dimmed titles.
			"--dsw-alias-label-primary-dimmed": { light: "#767676", dark: "#9E9E9E" },
			// Glyph on primary-button fills (Waku on_inverse).
			"--dsw-alias-label-primary-foreground": { light: "#F8F8F9", dark: "#17181C" },
			"--dsw-alias-label-primary-inverted": { light: "#17181C", dark: "#F8F8F9" },
			// Waku text_secondary.
			"--dsw-alias-label-secondary": { light: "#666666", dark: "#A3A3A3" },
			// Waku text_tertiary.
			"--dsw-alias-label-tertiary": { light: "#858585", dark: "#7D7D7D" },
			"--dsw-alias-label-caption": { light: "#6E6E6E", dark: "#9E9E9E" },
			// Waku text_ghost.
			"--dsw-alias-label-dimmed": { light: "#A4A4A4", dark: "#575757" },

			// ── markdown / code ──────────────────────────────────────────────────
			"--dsw-alias-markdown-citation": { light: "#ECECEC", dark: "#262626" },
			// Waku terminal: paper-white light / near-black dark.
			"--dsw-alias-markdown-code-block": { light: "#F6F5F6", dark: "#151515" },
			"--dsw-alias-markdown-code-block-banner": { light: "#ECECEC", dark: "#1F1F1F" },
			"--dsw-alias-markdown-code-segment-selected": { light: "#ECECEC", dark: "#232323" },
			"--dsw-alias-markdown-code-segment-unselected": { light: "#F1F1F1", dark: "#1A1A1A" },
			// Waku code_wash.
			"--dsw-alias-markdown-inline-code": { light: "rgba(0, 0, 0, 0.07)", dark: "rgba(255, 255, 255, 0.08)" },
			"--dsw-alias-markdown-placeholder": { light: "#F4F4F4", dark: "#202020" },
			"--dsw-alias-markdown-tag": { light: "#EDEDED", dark: "#262626" },

			// ── scrollbars ──────────────────────────────────────────────────────
			"--dsw-alias-scrollbar-bg-l1": { light: "rgba(0, 0, 0, 0.16)", dark: "rgba(255, 255, 255, 0.14)" },
			"--dsw-alias-scrollbar-bg-l2": { light: "rgba(0, 0, 0, 0.16)", dark: "rgba(255, 255, 255, 0.14)" },
			"--dsw-alias-scrollbar-hover-l1": { light: "rgba(0, 0, 0, 0.28)", dark: "rgba(255, 255, 255, 0.24)" },
			"--dsw-alias-scrollbar-hover-l2": { light: "rgba(0, 0, 0, 0.28)", dark: "rgba(255, 255, 255, 0.24)" },

			// ── semantic states ──────────────────────────────────────────────────
			// Waku gauge blue.
			"--dsw-alias-state-business-primary": { light: "#2563EB", dark: "#3B82F6" },
			"--dsw-alias-state-business-tertiary": { light: "rgba(37, 99, 235, 0.10)", dark: "rgba(59, 130, 246, 0.14)" },
			// Waku danger.
			"--dsw-alias-state-error-primary": { light: "#C64A42", dark: "#E2726A" },
			"--dsw-alias-state-error-secondary": { light: "#C64A42", dark: "#E2726A" },
			// Waku success.
			"--dsw-alias-state-success-primary": { light: "#2F8F52", dark: "#62C987" },
			"--dsw-alias-state-success-secondary": { light: "#2F8F52", dark: "#62C987" },
			"--dsw-alias-state-success-tertiary": { light: "rgba(47, 143, 82, 0.10)", dark: "rgba(98, 201, 135, 0.12)" },
			// Waku warning.
			"--dsw-alias-state-warn-primary": { light: "#A66B20", dark: "#E0B36A" },
			"--dsw-alias-state-warn-secondary": { light: "#A66B20", dark: "#E0B36A" },
			"--dsw-alias-state-warn-label": { light: "#A66B20", dark: "#E0B36A" },
			"--dsw-alias-state-warn-tertiary": { light: "rgba(166, 107, 32, 0.10)", dark: "rgba(224, 179, 106, 0.12)" },

			// ── toast / tooltip ──────────────────────────────────────────────────
			"--dsw-alias-toast-bg": { light: "#FFFFFF", dark: "#2A2A2A" },
			"--dsw-alias-tooltip-bg": { light: "#FFFFFF", dark: "#2A2A2A" },

			// ── feature-specific ─────────────────────────────────────────────────
			// User-message bubble: Waku composer dark / paper light.
			"--dsw-specific-bubble": { light: "#FFFFFF", dark: "#212121" },
			"--dsw-specific-bubble-highlight": { light: "#F1F1F1", dark: "#2A2A2A" },
			// Composer input well (Waku composer).
			"--dsw-specific-input-major": { light: "#FFFFFF", dark: "#212121" },
			"--dsw-specific-login-input": { light: "#F6F5F6", dark: "#151515" },
			"--dsw-specific-menu": { light: "#F0F0F0", dark: "#2C2C2C" },
			"--dsw-specific-selector": { light: "#F0F0F0", dark: "#232323" },
			// Sidebar column — Waku sidebar_drag_background (slightly darker
			// than canvas in dark, like Cursor's sidebar vs editor).
			"--dsw-specific-sidebar-fill": { light: "#F3F3F3", dark: "#181818" },
			// Waku sidebar_item_background 6%.
			"--dsw-specific-sidebar-nav-item-active": { light: "rgba(0, 0, 0, 0.06)", dark: "rgba(255, 255, 255, 0.06)" },
			"--dsw-specific-sidebar-nav-item-active-accent": { light: "rgba(0, 0, 0, 0.10)", dark: "rgba(255, 255, 255, 0.10)" },
			"--dsw-specific-sidebar-nav-item-hover": { light: "rgba(0, 0, 0, 0.04)", dark: "rgba(255, 255, 255, 0.04)" },
			"--dsw-specific-tip": { light: "#F4F4F4", dark: "#202020" }
		};

		/**
		* Selection wash (Waku selection: familiar browser blue, painted under the
		* glyphs) — the token sheets do not theme `::selection`, so this plugin
		* owns it via a tiny stylesheet, keyed to the dark-theme body flag.
		*/
		const SELECTION_CSS = [
			"::selection{background:rgba(0,123,255,0.35)}",
			"body[data-ds-dark-theme] ::selection{background:rgba(0,123,255,0.55)}"
		].join("");

		/**
		* Plugin body: stack this palette over the active built-in theme
		* (light/dark/system all keep working). `ctx.theme` is the ThemeRuntime
		* service provided by @deepseek-ai/dsh-client-ui-theme.
		* @param ctx - client cordis context.
		* @returns disposer removing the token layer and the selection stylesheet.
		*/
		function apply(ctx) {
			const disposeTokens = ctx.theme.overrideTokens("@limitcodes/dsh-theme-cursor", TOKENS);
			const style = document.createElement("style");
			style.dataset.plugin = "@limitcodes/dsh-theme-cursor";
			style.textContent = SELECTION_CSS;
			document.head.appendChild(style);
			return () => {
				disposeTokens();
				style.remove();
			};
		}

		exports.apply = apply;
		exports.inject = ["theme"];
		return module.exports;
	}
});
