(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/components/theme-provider.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ThemeProvider",
    ()=>ThemeProvider,
    "useTheme",
    ()=>useTheme
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
const defaultTheme = {
    primaryColor: "#3d4c4f",
    secondaryColor: "#2d4a5e",
    accentColor: "#a89878",
    vibrantColor: "#d97757",
    backgroundColor: "#faf8f6",
    textColor: "#2b2b2b",
    headingFont: "Playfair Display, serif",
    bodyFont: "Inter, system-ui, sans-serif"
};
const ThemeContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
function ThemeProvider({ children }) {
    _s();
    const [theme, setTheme] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(defaultTheme);
    const [isLoaded, setIsLoaded] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ThemeProvider.useEffect": ()=>{
            const saved = localStorage.getItem("theme");
            if (saved) {
                try {
                    const parsed = JSON.parse(saved);
                    setTheme({
                        ...defaultTheme,
                        ...parsed
                    });
                } catch  {
                    setTheme(defaultTheme);
                }
            } else {
                setTheme(defaultTheme);
            }
            setIsLoaded(true);
        }
    }["ThemeProvider.useEffect"], []);
    const updateTheme = (newTheme)=>{
        const updated = {
            ...theme,
            ...newTheme
        };
        setTheme(updated);
        localStorage.setItem("theme", JSON.stringify(updated));
        document.documentElement.style.setProperty("--primary-color", updated.primaryColor);
        document.documentElement.style.setProperty("--secondary-color", updated.secondaryColor);
        document.documentElement.style.setProperty("--accent-color", updated.accentColor);
        document.documentElement.style.setProperty("--vibrant-color", updated.vibrantColor);
        document.documentElement.style.setProperty("--background-color", updated.backgroundColor);
        document.documentElement.style.setProperty("--text-color", updated.textColor);
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ThemeProvider.useEffect": ()=>{
            if (isLoaded) {
                document.documentElement.style.setProperty("--primary-color", theme.primaryColor);
                document.documentElement.style.setProperty("--secondary-color", theme.secondaryColor);
                document.documentElement.style.setProperty("--accent-color", theme.accentColor);
                document.documentElement.style.setProperty("--vibrant-color", theme.vibrantColor);
                document.documentElement.style.setProperty("--background-color", theme.backgroundColor);
                document.documentElement.style.setProperty("--text-color", theme.textColor);
            }
        }
    }["ThemeProvider.useEffect"], [
        isLoaded,
        theme
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ThemeContext.Provider, {
        value: {
            theme,
            updateTheme,
            isLoaded
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/components/theme-provider.tsx",
        lineNumber: 79,
        columnNumber: 10
    }, this);
}
_s(ThemeProvider, "Q3zod26ZnrTViNia8fMCxNcVYhI=");
_c = ThemeProvider;
function useTheme() {
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(ThemeContext);
    if (!context) {
        throw new Error("useTheme must be used within ThemeProvider");
    }
    return context;
}
_s1(useTheme, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "ThemeProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=components_theme-provider_tsx_23bae74a._.js.map