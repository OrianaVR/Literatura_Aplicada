module.exports = [
"[project]/components/admin-login.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AdminLogin",
    ()=>AdminLogin
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$theme$2d$provider$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/theme-provider.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
function AdminLogin({ onSuccess, onClose }) {
    const [password, setPassword] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const { theme } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$theme$2d$provider$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTheme"])();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const handleSubmit = (e)=>{
        e.preventDefault();
        if (password === "admin123") {
            sessionStorage.setItem("adminAuth", "true");
            onSuccess();
            router.push("/admin");
        } else {
            setError("Contraseña incorrecta");
            setPassword("");
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "rounded-sm p-8 max-w-md w-full mx-4 border",
            style: {
                backgroundColor: theme.backgroundColor,
                borderColor: `${theme.primaryColor}20`
            },
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    className: "text-3xl font-bold mb-8",
                    style: {
                        fontFamily: theme.headingFont,
                        color: theme.primaryColor
                    },
                    children: "Acceso Admin"
                }, void 0, false, {
                    fileName: "[project]/components/admin-login.tsx",
                    lineNumber: 41,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                    onSubmit: handleSubmit,
                    className: "space-y-5",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    className: "block text-sm font-medium mb-2",
                                    style: {
                                        color: theme.textColor
                                    },
                                    children: "Contraseña"
                                }, void 0, false, {
                                    fileName: "[project]/components/admin-login.tsx",
                                    lineNumber: 47,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    type: "password",
                                    value: password,
                                    onChange: (e)=>{
                                        setPassword(e.target.value);
                                        setError("");
                                    },
                                    className: "w-full px-4 py-3 border rounded-sm focus:outline-none transition-colors",
                                    style: {
                                        borderColor: error ? "#ef4444" : `${theme.accentColor}40`,
                                        backgroundColor: theme.backgroundColor,
                                        color: theme.textColor
                                    },
                                    placeholder: "Ingrese la contraseña",
                                    autoFocus: true
                                }, void 0, false, {
                                    fileName: "[project]/components/admin-login.tsx",
                                    lineNumber: 50,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/admin-login.tsx",
                            lineNumber: 46,
                            columnNumber: 11
                        }, this),
                        error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-red-600 text-sm font-medium",
                            children: error
                        }, void 0, false, {
                            fileName: "[project]/components/admin-login.tsx",
                            lineNumber: 68,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex gap-3 pt-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "submit",
                                    className: "flex-1 py-3 rounded-sm font-medium transition-all hover:opacity-80",
                                    style: {
                                        backgroundColor: theme.primaryColor,
                                        color: theme.backgroundColor
                                    },
                                    children: "Acceder"
                                }, void 0, false, {
                                    fileName: "[project]/components/admin-login.tsx",
                                    lineNumber: 71,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: onClose,
                                    className: "flex-1 py-3 rounded-sm border font-medium transition-all hover:opacity-70",
                                    style: {
                                        borderColor: `${theme.primaryColor}30`,
                                        color: theme.textColor
                                    },
                                    children: "Cancelar"
                                }, void 0, false, {
                                    fileName: "[project]/components/admin-login.tsx",
                                    lineNumber: 81,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/admin-login.tsx",
                            lineNumber: 70,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/admin-login.tsx",
                    lineNumber: 45,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/admin-login.tsx",
            lineNumber: 34,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/admin-login.tsx",
        lineNumber: 33,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/navbar.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Navbar",
    ()=>Navbar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$theme$2d$provider$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/theme-provider.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2d$login$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/admin-login.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/menu.js [app-ssr] (ecmascript) <export default as Menu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
"use client";
;
;
;
;
;
;
;
function Navbar() {
    const { theme } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$theme$2d$provider$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTheme"])();
    const [showAdminLogin, setShowAdminLogin] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isAdmin, setIsAdmin] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isOpen, setIsOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const handleAdminSuccess = ()=>{
        setIsAdmin(true);
        setShowAdminLogin(false);
    };
    const handleLogout = ()=>{
        setIsAdmin(false);
        sessionStorage.removeItem("adminAuth");
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                className: "sticky top-0 z-40 border-b",
                style: {
                    borderColor: `${theme.primaryColor}20`,
                    backgroundColor: theme.backgroundColor
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "max-w-7xl mx-auto px-6 sm:px-8 lg:px-10",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex justify-between items-center h-20",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/",
                                    className: "text-2xl font-bold tracking-tight flex items-center h-12",
                                    style: {
                                        fontFamily: 'Space Grotesk, sans-serif'
                                    },
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                        src: "/logo2.png",
                                        alt: "Logo Red Internacional de Literatura Aplicada",
                                        style: {
                                            height: "48px",
                                            width: "auto"
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/components/navbar.tsx",
                                        lineNumber: 41,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/navbar.tsx",
                                    lineNumber: 40,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "hidden md:flex items-center gap-8",
                                    style: {
                                        fontFamily: 'Space Grotesk, sans-serif'
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/about",
                                            className: "text-sm hover:opacity-60",
                                            style: {
                                                color: theme.textColor,
                                                fontFamily: 'Space Grotesk, sans-serif'
                                            },
                                            children: "Integrantes"
                                        }, void 0, false, {
                                            fileName: "[project]/components/navbar.tsx",
                                            lineNumber: 50,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/proyectos",
                                            className: "text-sm hover:opacity-60",
                                            style: {
                                                color: theme.textColor,
                                                fontFamily: 'Space Grotesk, sans-serif'
                                            },
                                            children: "Proyectos"
                                        }, void 0, false, {
                                            fileName: "[project]/components/navbar.tsx",
                                            lineNumber: 53,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/produccion",
                                            className: "text-sm hover:opacity-60",
                                            style: {
                                                color: theme.textColor,
                                                fontFamily: 'Space Grotesk, sans-serif'
                                            },
                                            children: "Producción"
                                        }, void 0, false, {
                                            fileName: "[project]/components/navbar.tsx",
                                            lineNumber: 56,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/actividades",
                                            className: "text-sm hover:opacity-60",
                                            style: {
                                                color: theme.textColor,
                                                fontFamily: 'Space Grotesk, sans-serif'
                                            },
                                            children: "Actividades"
                                        }, void 0, false, {
                                            fileName: "[project]/components/navbar.tsx",
                                            lineNumber: 59,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "border-l",
                                            style: {
                                                borderColor: `${theme.primaryColor}30`
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/components/navbar.tsx",
                                            lineNumber: 63,
                                            columnNumber: 15
                                        }, this),
                                        !isAdmin ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>setShowAdminLogin(true),
                                            className: "px-5 py-2 text-sm font-medium rounded-sm hover:opacity-75",
                                            style: {
                                                backgroundColor: theme.primaryColor,
                                                color: theme.backgroundColor,
                                                fontFamily: 'Space Grotesk, sans-serif'
                                            },
                                            children: "Admin"
                                        }, void 0, false, {
                                            fileName: "[project]/components/navbar.tsx",
                                            lineNumber: 66,
                                            columnNumber: 17
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-3",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                    href: "/admin",
                                                    className: "px-5 py-2 text-sm font-medium rounded-sm hover:opacity-75",
                                                    style: {
                                                        backgroundColor: theme.primaryColor,
                                                        color: theme.backgroundColor,
                                                        fontFamily: 'Space Grotesk, sans-serif'
                                                    },
                                                    children: "Panel"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/navbar.tsx",
                                                    lineNumber: 79,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: handleLogout,
                                                    className: "px-5 py-2 text-sm font-medium rounded-sm hover:opacity-75",
                                                    style: {
                                                        backgroundColor: theme.accentColor,
                                                        color: theme.backgroundColor,
                                                        fontFamily: 'Space Grotesk, sans-serif'
                                                    },
                                                    children: "Salir"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/navbar.tsx",
                                                    lineNumber: 90,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/navbar.tsx",
                                            lineNumber: 78,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/navbar.tsx",
                                    lineNumber: 49,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    className: "md:hidden p-2",
                                    onClick: ()=>setIsOpen(!isOpen),
                                    style: {
                                        color: theme.textColor
                                    },
                                    children: isOpen ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                        size: 26
                                    }, void 0, false, {
                                        fileName: "[project]/components/navbar.tsx",
                                        lineNumber: 111,
                                        columnNumber: 25
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__["Menu"], {
                                        size: 26
                                    }, void 0, false, {
                                        fileName: "[project]/components/navbar.tsx",
                                        lineNumber: 111,
                                        columnNumber: 43
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/navbar.tsx",
                                    lineNumber: 106,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/navbar.tsx",
                            lineNumber: 38,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/navbar.tsx",
                        lineNumber: 37,
                        columnNumber: 9
                    }, this),
                    isOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "md:hidden px-6 pb-6 flex flex-col gap-4 animate-fadeIn",
                        style: {
                            backgroundColor: theme.backgroundColor,
                            fontFamily: 'Space Grotesk, sans-serif'
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: "/about",
                                onClick: ()=>setIsOpen(false),
                                style: {
                                    color: theme.textColor,
                                    fontFamily: 'Space Grotesk, sans-serif'
                                },
                                children: "Integrantes"
                            }, void 0, false, {
                                fileName: "[project]/components/navbar.tsx",
                                lineNumber: 122,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: "/proyectos",
                                onClick: ()=>setIsOpen(false),
                                style: {
                                    color: theme.textColor,
                                    fontFamily: 'Space Grotesk, sans-serif'
                                },
                                children: "Proyectos"
                            }, void 0, false, {
                                fileName: "[project]/components/navbar.tsx",
                                lineNumber: 125,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: "/produccion",
                                onClick: ()=>setIsOpen(false),
                                style: {
                                    color: theme.textColor,
                                    fontFamily: 'Space Grotesk, sans-serif'
                                },
                                children: "Producción"
                            }, void 0, false, {
                                fileName: "[project]/components/navbar.tsx",
                                lineNumber: 128,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: "/actividades",
                                onClick: ()=>setIsOpen(false),
                                style: {
                                    color: theme.textColor,
                                    fontFamily: 'Space Grotesk, sans-serif'
                                },
                                children: "Actividades"
                            }, void 0, false, {
                                fileName: "[project]/components/navbar.tsx",
                                lineNumber: 131,
                                columnNumber: 13
                            }, this),
                            !isAdmin ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>{
                                    setShowAdminLogin(true);
                                    setIsOpen(false);
                                },
                                className: "px-5 py-2 text-sm font-medium rounded-sm",
                                style: {
                                    backgroundColor: theme.primaryColor,
                                    color: theme.backgroundColor,
                                    fontFamily: 'Space Grotesk, sans-serif'
                                },
                                children: "Admin"
                            }, void 0, false, {
                                fileName: "[project]/components/navbar.tsx",
                                lineNumber: 136,
                                columnNumber: 15
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/admin",
                                        onClick: ()=>setIsOpen(false),
                                        className: "px-5 py-2 text-sm font-medium rounded-sm text-center",
                                        style: {
                                            backgroundColor: theme.primaryColor,
                                            color: theme.backgroundColor,
                                            fontFamily: 'Space Grotesk, sans-serif'
                                        },
                                        children: "Panel"
                                    }, void 0, false, {
                                        fileName: "[project]/components/navbar.tsx",
                                        lineNumber: 152,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: handleLogout,
                                        className: "px-5 py-2 text-sm font-medium rounded-sm",
                                        style: {
                                            backgroundColor: theme.accentColor,
                                            color: theme.backgroundColor,
                                            fontFamily: 'Space Grotesk, sans-serif'
                                        },
                                        children: "Salir"
                                    }, void 0, false, {
                                        fileName: "[project]/components/navbar.tsx",
                                        lineNumber: 164,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/navbar.tsx",
                        lineNumber: 118,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/navbar.tsx",
                lineNumber: 30,
                columnNumber: 7
            }, this),
            showAdminLogin && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2d$login$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AdminLogin"], {
                onSuccess: handleAdminSuccess,
                onClose: ()=>setShowAdminLogin(false)
            }, void 0, false, {
                fileName: "[project]/components/navbar.tsx",
                lineNumber: 181,
                columnNumber: 26
            }, this)
        ]
    }, void 0, true);
}
}),
"[project]/components/theme-editor.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ThemeEditor",
    ()=>ThemeEditor
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$theme$2d$provider$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/theme-provider.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
;
function ThemeEditor() {
    const { theme, updateTheme, saveTheme } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$theme$2d$provider$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTheme"])();
    const [localTheme, setLocalTheme] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(theme);
    const [saving, setSaving] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [saved, setSaved] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const colorOptions = [
        {
            label: "Color Primario",
            key: "primaryColor",
            desc: "Usado en títulos y botones principales"
        },
        {
            label: "Color Secundario",
            key: "secondaryColor",
            desc: "Acentos y elementos secundarios"
        },
        {
            label: "Color Acentos",
            key: "accentColor",
            desc: "Detalles y bordes"
        },
        {
            label: "Color Vibrante",
            key: "vibrantColor",
            desc: "Color vivo para destacar elementos"
        },
        {
            label: "Fondo",
            key: "backgroundColor",
            desc: "Color de fondo de la página"
        },
        {
            label: "Texto",
            key: "textColor",
            desc: "Color principal del texto"
        }
    ];
    const fontOptions = [
        {
            label: "IBM Plex Serif (global)",
            value: '"IBM Plex Serif", serif'
        },
        {
            label: "Playfair Display",
            value: "Playfair Display, serif"
        },
        {
            label: "Georgia",
            value: "Georgia, serif"
        },
        {
            label: "Cormorant Garamond",
            value: "Cormorant Garamond, serif"
        }
    ];
    const bodyFontOptions = [
        {
            label: "Space Grotesk (global)",
            value: '"Space Grotesk"'
        },
        {
            label: "Inter",
            value: "Inter, system-ui, sans-serif"
        },
        {
            label: "System UI",
            value: "system-ui, sans-serif"
        },
        {
            label: "Georgia",
            value: "Georgia, serif"
        }
    ];
    const handleColorChange = (key, value)=>{
        const updated = {
            ...localTheme,
            [key]: value
        };
        setLocalTheme(updated);
        updateTheme(updated);
    };
    const handleFontChange = (fontType, value)=>{
        const updated = {
            ...localTheme,
            [fontType]: value
        };
        setLocalTheme(updated);
        updateTheme(updated);
    };
    const handleSave = async ()=>{
        setSaving(true);
        setError(false);
        const ok = await saveTheme();
        setSaving(false);
        if (ok) {
            setSaved(true);
            setTimeout(()=>setSaved(false), 3000);
        } else {
            setError(true);
            setTimeout(()=>setError(false), 4000);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-12",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-start gap-3 p-4 rounded-sm border text-sm",
                style: {
                    borderColor: `${theme.accentColor}40`,
                    backgroundColor: `${theme.accentColor}10`
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        style: {
                            color: theme.accentColor
                        },
                        children: "🌐"
                    }, void 0, false, {
                        fileName: "[project]/components/theme-editor.tsx",
                        lineNumber: 73,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        style: {
                            color: theme.textColor,
                            opacity: 0.8
                        },
                        children: [
                            "Los cambios que guardes aquí serán visibles para ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: "todos los visitantes"
                            }, void 0, false, {
                                fileName: "[project]/components/theme-editor.tsx",
                                lineNumber: 75,
                                columnNumber: 60
                            }, this),
                            " del sitio, en cualquier computador."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/theme-editor.tsx",
                        lineNumber: 74,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/theme-editor.tsx",
                lineNumber: 69,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "text-3xl font-bold mb-2",
                        style: {
                            fontFamily: theme.headingFont,
                            color: theme.primaryColor
                        },
                        children: "Colores"
                    }, void 0, false, {
                        fileName: "[project]/components/theme-editor.tsx",
                        lineNumber: 82,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-sm opacity-60 mb-8",
                        style: {
                            color: theme.textColor
                        },
                        children: "Personaliza la paleta de colores de tu sitio"
                    }, void 0, false, {
                        fileName: "[project]/components/theme-editor.tsx",
                        lineNumber: 85,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 gap-6",
                        children: colorOptions.map((option)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "p-6 rounded-sm border",
                                style: {
                                    borderColor: `${theme.primaryColor}20`
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex justify-between items-start mb-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        className: "block font-semibold mb-1",
                                                        style: {
                                                            color: theme.primaryColor
                                                        },
                                                        children: option.label
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/theme-editor.tsx",
                                                        lineNumber: 93,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-sm opacity-60",
                                                        style: {
                                                            color: theme.textColor
                                                        },
                                                        children: option.desc
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/theme-editor.tsx",
                                                        lineNumber: 96,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/theme-editor.tsx",
                                                lineNumber: 92,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                type: "color",
                                                value: localTheme[option.key],
                                                onChange: (e)=>handleColorChange(option.key, e.target.value),
                                                className: "w-16 h-16 rounded-sm cursor-pointer border",
                                                style: {
                                                    borderColor: `${theme.primaryColor}20`
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/components/theme-editor.tsx",
                                                lineNumber: 100,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/theme-editor.tsx",
                                        lineNumber: 91,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "text",
                                        value: localTheme[option.key],
                                        onChange: (e)=>handleColorChange(option.key, e.target.value),
                                        className: "w-full px-4 py-2 border rounded-sm focus:outline-none transition-colors",
                                        style: {
                                            borderColor: `${theme.accentColor}40`,
                                            backgroundColor: theme.backgroundColor,
                                            color: theme.textColor
                                        },
                                        placeholder: "#000000"
                                    }, void 0, false, {
                                        fileName: "[project]/components/theme-editor.tsx",
                                        lineNumber: 108,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, option.key, true, {
                                fileName: "[project]/components/theme-editor.tsx",
                                lineNumber: 90,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/theme-editor.tsx",
                        lineNumber: 88,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/theme-editor.tsx",
                lineNumber: 81,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "text-3xl font-bold mb-2",
                        style: {
                            fontFamily: theme.headingFont,
                            color: theme.primaryColor
                        },
                        children: "Tipografía"
                    }, void 0, false, {
                        fileName: "[project]/components/theme-editor.tsx",
                        lineNumber: 127,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-sm opacity-60 mb-8",
                        style: {
                            color: theme.textColor
                        },
                        children: "Elige las fuentes para tu sitio"
                    }, void 0, false, {
                        fileName: "[project]/components/theme-editor.tsx",
                        lineNumber: 130,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "p-6 rounded-sm border",
                                style: {
                                    borderColor: `${theme.primaryColor}20`
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "block font-semibold mb-3",
                                        style: {
                                            color: theme.primaryColor
                                        },
                                        children: "Fuente de Títulos"
                                    }, void 0, false, {
                                        fileName: "[project]/components/theme-editor.tsx",
                                        lineNumber: 135,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "grid grid-cols-1 gap-2",
                                        children: fontOptions.map((font)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: ()=>handleFontChange("headingFont", font.value),
                                                className: "px-4 py-3 rounded-sm text-left transition-all",
                                                style: {
                                                    backgroundColor: localTheme.headingFont === font.value ? theme.primaryColor : `${theme.primaryColor}08`,
                                                    color: localTheme.headingFont === font.value ? theme.backgroundColor : theme.primaryColor,
                                                    fontFamily: font.value
                                                },
                                                children: font.label
                                            }, font.value, false, {
                                                fileName: "[project]/components/theme-editor.tsx",
                                                lineNumber: 140,
                                                columnNumber: 17
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/components/theme-editor.tsx",
                                        lineNumber: 138,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/theme-editor.tsx",
                                lineNumber: 134,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "p-6 rounded-sm border",
                                style: {
                                    borderColor: `${theme.primaryColor}20`
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "block font-semibold mb-3",
                                        style: {
                                            color: theme.primaryColor
                                        },
                                        children: "Fuente de Cuerpo"
                                    }, void 0, false, {
                                        fileName: "[project]/components/theme-editor.tsx",
                                        lineNumber: 158,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "grid grid-cols-1 gap-2",
                                        children: bodyFontOptions.map((font)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: ()=>handleFontChange("bodyFont", font.value),
                                                className: "px-4 py-3 rounded-sm text-left transition-all",
                                                style: {
                                                    backgroundColor: localTheme.bodyFont === font.value ? theme.primaryColor : `${theme.primaryColor}08`,
                                                    color: localTheme.bodyFont === font.value ? theme.backgroundColor : theme.primaryColor,
                                                    fontFamily: font.value
                                                },
                                                children: font.label
                                            }, font.value, false, {
                                                fileName: "[project]/components/theme-editor.tsx",
                                                lineNumber: 163,
                                                columnNumber: 17
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/components/theme-editor.tsx",
                                        lineNumber: 161,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/theme-editor.tsx",
                                lineNumber: 157,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/theme-editor.tsx",
                        lineNumber: 133,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/theme-editor.tsx",
                lineNumber: 126,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col items-end gap-2",
                children: [
                    error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-sm text-red-500",
                        children: "⚠ Error al guardar en el servidor. Los cambios solo se guardaron localmente."
                    }, void 0, false, {
                        fileName: "[project]/components/theme-editor.tsx",
                        lineNumber: 185,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: handleSave,
                        disabled: saving,
                        className: "px-8 py-3 rounded-sm font-medium transition-all hover:opacity-80 disabled:opacity-50",
                        style: {
                            backgroundColor: saved ? theme.secondaryColor : theme.vibrantColor,
                            color: "#fff"
                        },
                        children: saving ? "Guardando..." : saved ? "✓ Guardado para todos" : "Guardar cambios para todos"
                    }, void 0, false, {
                        fileName: "[project]/components/theme-editor.tsx",
                        lineNumber: 189,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/theme-editor.tsx",
                lineNumber: 183,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/theme-editor.tsx",
        lineNumber: 67,
        columnNumber: 5
    }, this);
}
}),
"[project]/lib/useSharedContent.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "defaultPages",
    ()=>defaultPages,
    "useAllSharedContent",
    ()=>useAllSharedContent,
    "useSharedContent",
    ()=>useSharedContent
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/storage.ts [app-ssr] (ecmascript)");
"use client";
;
;
const defaultPages = {
    home: {
        title: "Red Internacional de Literatura Aplicada",
        description: "Plataforma dedicada a la investigación, análisis y aplicación de la literatura en contextos contemporáneos",
        sections: [
            {
                heading: "Investigación",
                content: "Estudios académicos sobre la aplicación de literatura en diferentes contextos"
            },
            {
                heading: "Publicaciones",
                content: "Acceso a artículos, ensayos y trabajos científicos de nuestros miembros"
            },
            {
                heading: "Comunidad",
                content: "Conecta con expertos y estudiosos de la literatura aplicada alrededor del mundo"
            }
        ],
        members: [],
        media: []
    },
    about: {
        title: "Integrantes de nuestra Red ",
        description: "",
        sections: [],
        members: [
            {
                name: "Dr. Juan Pablo Pino Posada ",
                collage: "Universidad EAFIT",
                descripcion: "Docente investigador de la Universidad Eafit. Doctor en Literatura de la Universidad de Hamburgo (Alemania), magíster en Literatura y profesional en Filosofía de la Universidad de Antioquia (Medellín, Colombia). ",
                image: "./Foto_Juan_Pablo.png"
            },
            {
                name: "Dr. Daniel Clavijo Tavera ",
                collage: "Universidad EAFIT",
                descripcion: "Comunicador social y periodista. Doctor en Humanidades de la Universidad EAFIT, magíster en Hermenéutica Literaria de la Misma Universidad y magíster en Literatura de la Pontificia Universidad Javeriana. ",
                image: "./Foto_Daniel_Clavijo.jpg"
            },
            {
                name: "Matilda Lara Viana",
                collage: "Universidad EAFIT",
                descripcion: "Profesional en Literatura de la Universidad EAFIT. Estudiante de la Maestría en Estudios Humanísticos de la misma Universidad. Investigadora en divulgación científica. ",
                image: "./Foto_Matilda.png"
            },
            {
                name: "Luisa Fernanda Montoya",
                collage: "Universidad EAFIT",
                descripcion: "Profesional en Literatura y antigua miembro del Semillero en Narrativas y Hermenéutica Literaria, así como del proyecto Literatura, Vida Buena y Convivencia.  ",
                image: "./Foto_LuisaMontoya.jpeg"
            }
        ],
        media: []
    },
    proyectos: {
        title: "Proyectos de Literatura Aplicada",
        description: "Conoce una serie de proyectos que emplean la literatura en escenarios pedagógicos, terapéuticos o sociopolíticos, que dan cuenta de las posibilidades de las prácticas literarias para beneficio de individuos y comunidades.",
        sections: [],
        members: [],
        media: [],
        categories: [
            "Proyectos Pedagógicos",
            "Proyectos Terapéuticos",
            "Proyectos Sociopolíticos"
        ],
        items: [
            {
                id: "1",
                name: "The Reader.org",
                organization: "The Reader Organization",
                description: "Conoce una serie de proyectos que emplean la literatura en escenarios pedagógicos, terapéuticos o sociopolíticos, que dan cuenta de las posibilidades de las prácticas literarias para beneficio de individuos y comunidades.",
                date: "2024",
                country: "Reino Unido",
                link: "https://www.thereader.org.uk/",
                category: "Proyectos Terapéuticos",
                image: "/foto_proyecto1.png"
            }
        ]
    },
    produccion: {
        title: "Producción Académica",
        description: "Conoce una serie de textos académicos que reflexionan alrededor de la noción de literatura aplicada o que de qué manera las prácticas literarias inciden en distintos escenarios de la vida práctica.",
        sections: [],
        members: [],
        media: [],
        categories: [
            "Artículos",
            "Capítulos",
            "Libros",
            "Divulgación"
        ],
        items: [
            {
                id: "1",
                name: "Sedative Power of Poetry: Study of Julia Darling's 'The Poetry Cure'",
                author: "Salloom, A. T.",
                summary: "Expresar los sentimientos de forma creativa ayuda a la mayoría de los pacientes a afrontar las vicisitudes de la vida y puede ser un salvavidas para los pacientes. Este estudio tiene como objetivo analizar los aspectos curativos de la poesía en 'The Poetry Cure' de Julia Darling.",
                description: "",
                date: "2021",
                country: "Iraq",
                link: "https://doi.org/10.5281/zenodo.4556183",
                category: "Artículos",
                doi: "10.5281/zenodo.4556183",
                journal: "Utopía y Praxis Latinoamericana",
                keywords: "life-save poems, sedative power, Julia Darling, poder sedativo, poemas que salvan vidas, terapia de poesía",
                image: "/img_evidencia_sedative.jpg"
            },
            {
                id: "2",
                name: "Implementing Developmental Bibliotherapy to Manage Anger in Students With Learning Disabilities",
                author: "Kaymaz, Çiğdem; Bayhan, Pinar",
                summary: "Los estudiantes con dificultades específicas de aprendizaje (SLD) a veces experimentan ira, que puede afectar negativamente su desempeño académico y relaciones sociales si no se maneja adecuadamente. La biblioterapia es un método efectivo para el manejo de la ira.",
                description: "",
                date: "2025",
                country: "Turquía",
                link: "https://doi.org/10.1177/10534512241305328",
                category: "Divulgaciones",
                doi: "10.1177/10534512241305328",
                journal: "Intervention in School & Clinic",
                keywords: "anger management, child development, developmental bibliotherapy, specific learning disability",
                image: "/placeholder.svg"
            },
            {
                id: "3",
                name: "Bibliotherapy and Social and Emotional Learning in the Elementary Music Setting",
                author: "Watts, Sarah H.; Piña, Kay",
                summary: "La biblioterapia es una técnica que invita a los niños a verse a sí mismos en los personajes de la literatura infantil cuidadosamente seleccionada con la intención de hacer conexiones, desarrollar empatía, desarrollar habilidades sociales, procesar situaciones difíciles y más.",
                description: "",
                date: "2023",
                country: "USA",
                link: "https://doi.org/10.1177/27527646231154541",
                category: "Artículos",
                doi: "10.1177/27527646231154541",
                journal: "Journal of General Music Education",
                keywords: "bibliotherapy, children's literature, elementary music, SEL",
                image: "/placeholder.svg"
            },
            {
                id: "4",
                name: "Use of Bibliotherapy in the Treatment of Grief and Loss: A Guide to Current Counseling Practices",
                author: "Briggs, Cynthia A.; Pehrsson, Dale-Elizabeth",
                summary: "El duelo es un proceso complejo y dinámico que influye en individuos de todas las edades. Este artículo proporciona una descripción general de los constructos históricos y contemporáneos del asesoramiento de duelo. La biblioterapia, una herramienta de asesoramiento creativa, se presenta como una intervención apropiada al asesorar a clientes en duelo.",
                description: "",
                date: "2008",
                country: "USA",
                link: "https://doi.org/10.1002/j.2161-0029.2008.tb00041.x",
                category: "Capítulos",
                doi: "10.1002/j.2161-0029.2008.tb00041.x",
                journal: "Adultspan Journal",
                keywords: "bibliotherapy, grief counseling, loss treatment, therapeutic reading",
                image: "/img_evidencia_counseling.jpg"
            },
            {
                id: "5",
                name: "Developing critical thinking among children and bibliotherapy in the library: an approach based on the traditional stories",
                author: "Bišćan, Frida; Krpan, Keti",
                summary: "El artículo tiene como objetivo señalar las posibilidades de desarrollar el pensamiento crítico en los niños mediante la realización de talleres de biblioterapia en la biblioteca, basados en la plantilla de un cuento infantil tradicional. Se presenta como parte del proyecto Erasmus+ Traditional children's stories for a common future - TRACE.",
                description: "",
                date: "2023",
                country: "Eslovenia",
                link: "https://doi.org/10.55741/knj.67.1-2.7",
                category: "Artículos",
                doi: "10.55741/knj.67.1-2.7",
                journal: "Library / Knjižnica",
                keywords: "bibliotherapy in the library, critical thinking, methods, traditional stories",
                image: "/img_evidencia_developing.jpg"
            },
            {
                id: "6",
                name: "Effect of forgiveness-based bibliotherapy on forgiveness, self-esteem and psychological symptoms in nursing students",
                author: "Avci, Dilek; Kuzu, Sila",
                summary: "Aunque el perdón es una virtud crucial tanto para el autocuidado de las enfermeras como para la atención holística del paciente, la educación sobre el perdón está poco representada en la mayoría de los planes de estudio de enfermería. Este estudio evalúa el efecto de la biblioterapia en el perdón, la autoestima, la depresión, la ansiedad y el estrés en estudiantes de enfermería.",
                description: "",
                date: "2025",
                country: "USA",
                link: "https://doi.org/10.1016/j.teln.2025.06.006",
                category: "Divulgaciones",
                doi: "10.1016/j.teln.2025.06.006",
                journal: "Teaching and Learning in Nursing",
                keywords: "Bibliotherapy, Forgiveness, Nursing students, Psychological symptoms, Self-esteem",
                image: "/placeholder.svg"
            }
        ]
    },
    actividades: {
        title: "Actividades de la Red",
        description: "Conoce los distintos escenarios académicos que hemos promovido o en los que hemos participado para posicionar y profundizar en las implicaciones y alcances de la literatura aplicada.. ",
        sections: [],
        members: [],
        media: [],
        categories: [
            "Jornadas",
            "Coloquios",
            "Congresos",
            "Seminarios"
        ],
        items: [
            {
                id: "1",
                name: "II Jornada de Literatura Aplicada",
                organization: "Universidad EAFIT",
                description: "Un escenario para el impulso del trabajo en red, la exploración de alianzas y la conversación sostenida alrededor de las posibilidades de incidencia de la literatura.",
                date: "7 de octubre de 2025",
                country: "Colombia",
                link: "",
                category: "Jornadas",
                location: "Universidad EAFIT, Medellín",
                participants: [
                    "José Sánchez Carbó, Universidad Ibero Puebla (Méx.)",
                    "Sneider Saavedra Rey, Universidad",
                    "Jorge Manuel Escobar, Universidad Nacional de Colombia sede Medellín",
                    "Vivian Mazón Zuleta, Universidad de Antioquia",
                    "José Dionisio Calderón, IE San Juan Bosco",
                    "Proyecto Literatura para el Diálogo Social, Universidad EAFIT"
                ],
                images: [
                    "./Pieza_LPDS_final-01.jpg",
                    "./IMG_20251007_151206177_HDR.jpg"
                ],
                image: "./Pieza_LPDS_final-01.jpg"
            },
            {
                id: "2",
                name: "Jornada de Literatura Aplicada",
                organization: "Universidad EAFIT",
                description: "Articulaciones, panorama y alcances",
                date: "25 de noviembre de 2025",
                country: "Colombia",
                link: "",
                category: "Jornadas",
                location: "Universidad EAFIT",
                participants: [
                    "Lina Marcela Trigos, Universidad del Norte",
                    "Wendy Vera, Biblioteca Comunitaria Sueños de Papel",
                    "Andrés Vásquez, Universidad EAFIT",
                    "Júlder Gómez, Universidad",
                    "Daniel Clavijo, Universidad EAFIT"
                ],
                images: [
                    "./Esquema_literatura.png"
                ],
                image: "./Esquema_literatura.png"
            }
        ]
    }
};
function useSharedContent(pageKey) {
    const [content, setContent] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(defaultPages[pageKey] || defaultPages.home);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getSharedData"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["STORAGE_KEYS"].CONTENT, defaultPages).then((allPages)=>{
            const merged = {
                ...defaultPages,
                ...allPages
            };
            setContent(merged[pageKey] || defaultPages[pageKey]);
            setLoading(false);
        });
    }, [
        pageKey
    ]);
    return {
        content,
        loading
    };
}
function useAllSharedContent() {
    const [pages, setPages] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(defaultPages);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getSharedData"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["STORAGE_KEYS"].CONTENT, defaultPages).then((allPages)=>{
            setPages({
                ...defaultPages,
                ...allPages
            });
            setLoading(false);
        });
    }, []);
    return {
        pages,
        loading
    };
}
}),
"[project]/components/content-editor.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ContentEditor",
    ()=>ContentEditor
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$theme$2d$provider$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/theme-provider.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/storage.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$useSharedContent$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/useSharedContent.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
// ─── Image Upload Helper ──────────────────────────────────────────────────────
function fileToBase64(file) {
    return new Promise((resolve, reject)=>{
        const reader = new FileReader();
        reader.onload = ()=>resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}
function MultiImageUploader({ images, onChange, primaryColor, accentColor, vibrantColor, backgroundColor, textColor }) {
    const fileInputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [dragging, setDragging] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [uploading, setUploading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [urlInput, setUrlInput] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [previewIndex, setPreviewIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const handleFiles = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async (files)=>{
        if (!files || files.length === 0) return;
        setUploading(true);
        const newImages = [];
        for (const file of Array.from(files)){
            if (!file.type.startsWith("image/")) continue;
            try {
                const b64 = await fileToBase64(file);
                newImages.push(b64);
            } catch  {
            // skip failed files
            }
        }
        onChange([
            ...images,
            ...newImages
        ]);
        setUploading(false);
    }, [
        images,
        onChange
    ]);
    const handleDrop = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((e)=>{
        e.preventDefault();
        setDragging(false);
        handleFiles(e.dataTransfer.files);
    }, [
        handleFiles
    ]);
    const handleAddUrl = ()=>{
        const trimmed = urlInput.trim();
        if (!trimmed) return;
        onChange([
            ...images,
            trimmed
        ]);
        setUrlInput("");
    };
    const handleRemove = (idx)=>{
        const updated = images.filter((_, i)=>i !== idx);
        onChange(updated);
        if (previewIndex === idx) setPreviewIndex(null);
    };
    const moveImage = (from, to)=>{
        if (to < 0 || to >= images.length) return;
        const updated = [
            ...images
        ];
        const [item] = updated.splice(from, 1);
        updated.splice(to, 0, item);
        onChange(updated);
    };
    const borderColor = `${primaryColor}30`;
    const softBg = `${primaryColor}08`;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-3",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                className: "block text-xs font-semibold uppercase tracking-wide",
                style: {
                    color: primaryColor
                },
                children: "Fotos del carrusel"
            }, void 0, false, {
                fileName: "[project]/components/content-editor.tsx",
                lineNumber: 101,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative border-2 border-dashed rounded-sm p-5 flex flex-col items-center justify-center gap-2 transition-all cursor-pointer",
                style: {
                    borderColor: dragging ? primaryColor : borderColor,
                    backgroundColor: dragging ? `${primaryColor}10` : softBg
                },
                onDragOver: (e)=>{
                    e.preventDefault();
                    setDragging(true);
                },
                onDragLeave: ()=>setDragging(false),
                onDrop: handleDrop,
                onClick: ()=>fileInputRef.current?.click(),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        ref: fileInputRef,
                        type: "file",
                        accept: "image/*",
                        multiple: true,
                        className: "hidden",
                        onChange: (e)=>handleFiles(e.target.files)
                    }, void 0, false, {
                        fileName: "[project]/components/content-editor.tsx",
                        lineNumber: 117,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-2xl",
                        children: "📷"
                    }, void 0, false, {
                        fileName: "[project]/components/content-editor.tsx",
                        lineNumber: 125,
                        columnNumber: 9
                    }, this),
                    uploading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-sm opacity-60",
                        style: {
                            color: textColor
                        },
                        children: "Procesando imágenes..."
                    }, void 0, false, {
                        fileName: "[project]/components/content-editor.tsx",
                        lineNumber: 127,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm font-medium",
                                style: {
                                    color: primaryColor
                                },
                                children: "Arrastra fotos aquí o haz clic para seleccionar"
                            }, void 0, false, {
                                fileName: "[project]/components/content-editor.tsx",
                                lineNumber: 130,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xs opacity-50",
                                style: {
                                    color: textColor
                                },
                                children: "Puedes seleccionar varias fotos a la vez · JPG, PNG, WEBP, GIF"
                            }, void 0, false, {
                                fileName: "[project]/components/content-editor.tsx",
                                lineNumber: 133,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true)
                ]
            }, void 0, true, {
                fileName: "[project]/components/content-editor.tsx",
                lineNumber: 106,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex gap-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        type: "text",
                        placeholder: "O pega una URL de imagen...",
                        value: urlInput,
                        onChange: (e)=>setUrlInput(e.target.value),
                        onKeyDown: (e)=>e.key === "Enter" && handleAddUrl(),
                        className: "flex-1 p-2 border rounded-sm focus:outline-none text-sm",
                        style: {
                            borderColor,
                            backgroundColor,
                            color: textColor
                        }
                    }, void 0, false, {
                        fileName: "[project]/components/content-editor.tsx",
                        lineNumber: 142,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: handleAddUrl,
                        className: "px-4 py-2 rounded-sm text-sm font-medium transition-all hover:opacity-80",
                        style: {
                            backgroundColor: `${primaryColor}20`,
                            color: primaryColor
                        },
                        children: "Agregar"
                    }, void 0, false, {
                        fileName: "[project]/components/content-editor.tsx",
                        lineNumber: 151,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/content-editor.tsx",
                lineNumber: 141,
                columnNumber: 7
            }, this),
            images.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs opacity-50",
                        style: {
                            color: textColor
                        },
                        children: [
                            images.length,
                            " foto",
                            images.length !== 1 ? "s" : "",
                            " · Usa las flechas para reordenar"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/content-editor.tsx",
                        lineNumber: 163,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-3 sm:grid-cols-4 gap-2",
                        children: images.map((src, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative group rounded-sm overflow-hidden border",
                                style: {
                                    borderColor,
                                    aspectRatio: "1"
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                        src: src,
                                        alt: `Foto ${idx + 1}`,
                                        className: "w-full h-full object-cover cursor-pointer",
                                        onClick: ()=>setPreviewIndex(previewIndex === idx ? null : idx)
                                    }, void 0, false, {
                                        fileName: "[project]/components/content-editor.tsx",
                                        lineNumber: 173,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "absolute top-1 left-1 text-xs font-bold px-1.5 py-0.5 rounded",
                                        style: {
                                            backgroundColor: primaryColor,
                                            color: "#fff",
                                            fontSize: "10px"
                                        },
                                        children: idx + 1
                                    }, void 0, false, {
                                        fileName: "[project]/components/content-editor.tsx",
                                        lineNumber: 180,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "absolute inset-0 flex items-center justify-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity",
                                        style: {
                                            backgroundColor: "rgba(0,0,0,0.45)"
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: (e)=>{
                                                    e.stopPropagation();
                                                    moveImage(idx, idx - 1);
                                                },
                                                disabled: idx === 0,
                                                className: "text-white text-xs px-1.5 py-1 rounded disabled:opacity-30 hover:bg-white/20",
                                                title: "Mover izquierda",
                                                children: "◀"
                                            }, void 0, false, {
                                                fileName: "[project]/components/content-editor.tsx",
                                                lineNumber: 189,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: (e)=>{
                                                    e.stopPropagation();
                                                    handleRemove(idx);
                                                },
                                                className: "text-white text-xs px-2 py-1 rounded hover:bg-red-500",
                                                title: "Eliminar",
                                                children: "✕"
                                            }, void 0, false, {
                                                fileName: "[project]/components/content-editor.tsx",
                                                lineNumber: 195,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: (e)=>{
                                                    e.stopPropagation();
                                                    moveImage(idx, idx + 1);
                                                },
                                                disabled: idx === images.length - 1,
                                                className: "text-white text-xs px-1.5 py-1 rounded disabled:opacity-30 hover:bg-white/20",
                                                title: "Mover derecha",
                                                children: "▶"
                                            }, void 0, false, {
                                                fileName: "[project]/components/content-editor.tsx",
                                                lineNumber: 200,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/content-editor.tsx",
                                        lineNumber: 187,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, idx, true, {
                                fileName: "[project]/components/content-editor.tsx",
                                lineNumber: 168,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/content-editor.tsx",
                        lineNumber: 166,
                        columnNumber: 11
                    }, this),
                    previewIndex !== null && images[previewIndex] && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-2 rounded-sm overflow-hidden border",
                        style: {
                            borderColor
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                src: images[previewIndex],
                                alt: `Vista previa ${previewIndex + 1}`,
                                className: "w-full max-h-72 object-contain",
                                style: {
                                    backgroundColor: `${primaryColor}05`
                                }
                            }, void 0, false, {
                                fileName: "[project]/components/content-editor.tsx",
                                lineNumber: 214,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xs text-center py-1.5 opacity-50",
                                style: {
                                    color: textColor
                                },
                                children: [
                                    "Foto ",
                                    previewIndex + 1,
                                    " de ",
                                    images.length,
                                    " · Haz clic en la miniatura para cerrar"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/content-editor.tsx",
                                lineNumber: 220,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/content-editor.tsx",
                        lineNumber: 213,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/content-editor.tsx",
                lineNumber: 162,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/content-editor.tsx",
        lineNumber: 100,
        columnNumber: 5
    }, this);
}
function ContentEditor() {
    const { theme } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$theme$2d$provider$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTheme"])();
    const [pages, setPages] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$useSharedContent$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["defaultPages"]);
    const [selectedPage, setSelectedPage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("home");
    const [activeTab, setActiveTab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("info");
    const [saving, setSaving] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [saved, setSaved] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [saveError, setSaveError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getSharedData"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["STORAGE_KEYS"].CONTENT, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$useSharedContent$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["defaultPages"]).then((data)=>{
            setPages({
                ...__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$useSharedContent$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["defaultPages"],
                ...data
            });
            setLoading(false);
        });
    }, []);
    const currentPage = pages[selectedPage];
    const handleSave = async ()=>{
        setSaving(true);
        setSaveError(false);
        const ok = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["setSharedData"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["STORAGE_KEYS"].CONTENT, pages);
        setSaving(false);
        if (ok) {
            setSaved(true);
            setTimeout(()=>setSaved(false), 3000);
        } else {
            setSaveError(true);
            setTimeout(()=>setSaveError(false), 4000);
        }
    };
    const updatePageField = (field, value)=>{
        setPages({
            ...pages,
            [selectedPage]: {
                ...currentPage,
                [field]: value
            }
        });
    };
    const updateSection = (index, field, value)=>{
        const updated = [
            ...currentPage.sections || []
        ];
        updated[index] = {
            ...updated[index],
            [field]: value
        };
        setPages({
            ...pages,
            [selectedPage]: {
                ...currentPage,
                sections: updated
            }
        });
    };
    const addSection = ()=>{
        const sections = [
            ...currentPage.sections || [],
            {
                heading: "",
                content: ""
            }
        ];
        setPages({
            ...pages,
            [selectedPage]: {
                ...currentPage,
                sections
            }
        });
    };
    const removeSection = (index)=>{
        const sections = (currentPage.sections || []).filter((_, i)=>i !== index);
        setPages({
            ...pages,
            [selectedPage]: {
                ...currentPage,
                sections
            }
        });
    };
    const updateMember = (index, field, value)=>{
        const members = [
            ...currentPage.members || []
        ];
        members[index] = {
            ...members[index],
            [field]: value
        };
        setPages({
            ...pages,
            [selectedPage]: {
                ...currentPage,
                members
            }
        });
    };
    const addMember = ()=>{
        const members = [
            ...currentPage.members || [],
            {
                name: "",
                collage: "",
                descripcion: "",
                image: ""
            }
        ];
        setPages({
            ...pages,
            [selectedPage]: {
                ...currentPage,
                members
            }
        });
    };
    const removeMember = (index)=>{
        const members = (currentPage.members || []).filter((_, i)=>i !== index);
        setPages({
            ...pages,
            [selectedPage]: {
                ...currentPage,
                members
            }
        });
    };
    const updateItem = (index, field, value)=>{
        const items = [
            ...currentPage.items || []
        ];
        items[index] = {
            ...items[index],
            [field]: value
        };
        setPages({
            ...pages,
            [selectedPage]: {
                ...currentPage,
                items
            }
        });
    };
    const updateItemImages = (index, images)=>{
        const items = [
            ...currentPage.items || []
        ];
        items[index] = {
            ...items[index],
            images,
            image: images[0] || ""
        };
        setPages({
            ...pages,
            [selectedPage]: {
                ...currentPage,
                items
            }
        });
    };
    const addItem = ()=>{
        const newItem = {
            id: Date.now().toString(),
            image: "",
            images: [],
            name: "",
            description: "",
            date: new Date().getFullYear().toString(),
            country: "",
            link: "",
            category: currentPage.categories?.[0] || ""
        };
        if (selectedPage === "produccion") {
            newItem.author = "";
            newItem.summary = "";
            newItem.doi = "";
            newItem.journal = "";
            newItem.keywords = "";
        } else if (selectedPage === "actividades") {
            newItem.organization = "";
            newItem.location = "";
            newItem.participants = [];
        } else {
            newItem.organization = "";
        }
        setPages({
            ...pages,
            [selectedPage]: {
                ...currentPage,
                items: [
                    ...currentPage.items || [],
                    newItem
                ]
            }
        });
    };
    const removeItem = (index)=>{
        const items = (currentPage.items || []).filter((_, i)=>i !== index);
        setPages({
            ...pages,
            [selectedPage]: {
                ...currentPage,
                items
            }
        });
    };
    const pageLabels = {
        home: "Inicio",
        about: "Integrantes",
        proyectos: "Proyectos",
        produccion: "Producción Académica",
        actividades: "Actividades"
    };
    const getTabs = ()=>{
        const tabs = [
            "info"
        ];
        if (![
            "proyectos",
            "produccion",
            "actividades"
        ].includes(selectedPage)) tabs.push("sections");
        if (selectedPage === "about") tabs.push("members");
        if ([
            "proyectos",
            "produccion",
            "actividades"
        ].includes(selectedPage)) tabs.push("items");
        return tabs;
    };
    const getTabLabel = (tab)=>{
        if (tab === "info") return "Información";
        if (tab === "sections") return "Secciones";
        if (tab === "members") return "Integrantes";
        if (tab === "items") {
            if (selectedPage === "proyectos") return "Proyectos";
            if (selectedPage === "produccion") return "Documentos";
            if (selectedPage === "actividades") return "Actividades";
        }
        return "";
    };
    const inputStyle = {
        borderColor: `${theme.accentColor}40`,
        backgroundColor: theme.backgroundColor,
        color: theme.textColor
    };
    if (loading) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center justify-center py-20",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "opacity-50",
                style: {
                    color: theme.textColor
                },
                children: "Cargando contenido del servidor..."
            }, void 0, false, {
                fileName: "[project]/components/content-editor.tsx",
                lineNumber: 388,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/content-editor.tsx",
            lineNumber: 387,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-8",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    className: "text-3xl font-bold mb-2",
                    style: {
                        fontFamily: theme.headingFont,
                        color: theme.primaryColor
                    },
                    children: "Gestor de Contenido"
                }, void 0, false, {
                    fileName: "[project]/components/content-editor.tsx",
                    lineNumber: 396,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-sm opacity-60 mb-2",
                    style: {
                        color: theme.textColor
                    },
                    children: "Edita el contenido de cada página"
                }, void 0, false, {
                    fileName: "[project]/components/content-editor.tsx",
                    lineNumber: 399,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-start gap-3 p-4 rounded-sm border text-sm mb-8",
                    style: {
                        borderColor: `${theme.accentColor}40`,
                        backgroundColor: `${theme.accentColor}10`
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            style: {
                                color: theme.accentColor
                            },
                            children: "🌐"
                        }, void 0, false, {
                            fileName: "[project]/components/content-editor.tsx",
                            lineNumber: 406,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            style: {
                                color: theme.textColor,
                                opacity: 0.8
                            },
                            children: [
                                "Al guardar, el contenido se actualiza para ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    children: "todos los visitantes"
                                }, void 0, false, {
                                    fileName: "[project]/components/content-editor.tsx",
                                    lineNumber: 408,
                                    columnNumber: 56
                                }, this),
                                " del sitio."
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/content-editor.tsx",
                            lineNumber: 407,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/content-editor.tsx",
                    lineNumber: 404,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex gap-2 mb-8 overflow-x-auto pb-2",
                    children: Object.keys(pages).filter((p)=>pageLabels[p]).map((page)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>{
                                setSelectedPage(page);
                                setActiveTab("info");
                            },
                            className: "px-5 py-2 rounded-sm font-medium text-sm transition-all whitespace-nowrap",
                            style: {
                                backgroundColor: selectedPage === page ? theme.primaryColor : `${theme.primaryColor}08`,
                                color: selectedPage === page ? theme.backgroundColor : theme.primaryColor
                            },
                            children: pageLabels[page]
                        }, page, false, {
                            fileName: "[project]/components/content-editor.tsx",
                            lineNumber: 415,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/components/content-editor.tsx",
                    lineNumber: 413,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex gap-2 mb-8 border-b",
                    style: {
                        borderColor: `${theme.primaryColor}20`
                    },
                    children: getTabs().map((tab)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>setActiveTab(tab),
                            className: "px-4 py-3 font-medium text-sm transition-colors border-b-2",
                            style: {
                                color: activeTab === tab ? theme.primaryColor : theme.textColor,
                                borderColor: activeTab === tab ? theme.primaryColor : "transparent"
                            },
                            children: getTabLabel(tab)
                        }, tab, false, {
                            fileName: "[project]/components/content-editor.tsx",
                            lineNumber: 430,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/components/content-editor.tsx",
                    lineNumber: 428,
                    columnNumber: 9
                }, this),
                activeTab === "info" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "space-y-6 p-6 rounded-sm border",
                    style: {
                        borderColor: `${theme.primaryColor}20`
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    className: "block font-semibold mb-2",
                                    style: {
                                        color: theme.primaryColor
                                    },
                                    children: "Título Principal"
                                }, void 0, false, {
                                    fileName: "[project]/components/content-editor.tsx",
                                    lineNumber: 445,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    type: "text",
                                    value: currentPage.title,
                                    onChange: (e)=>updatePageField("title", e.target.value),
                                    className: "w-full p-3 border rounded-sm focus:outline-none",
                                    style: inputStyle
                                }, void 0, false, {
                                    fileName: "[project]/components/content-editor.tsx",
                                    lineNumber: 446,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/content-editor.tsx",
                            lineNumber: 444,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    className: "block font-semibold mb-2",
                                    style: {
                                        color: theme.primaryColor
                                    },
                                    children: "Descripción"
                                }, void 0, false, {
                                    fileName: "[project]/components/content-editor.tsx",
                                    lineNumber: 451,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                    value: currentPage.description,
                                    onChange: (e)=>updatePageField("description", e.target.value),
                                    className: "w-full h-32 p-3 border rounded-sm focus:outline-none resize-none",
                                    style: inputStyle
                                }, void 0, false, {
                                    fileName: "[project]/components/content-editor.tsx",
                                    lineNumber: 452,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/content-editor.tsx",
                            lineNumber: 450,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/content-editor.tsx",
                    lineNumber: 443,
                    columnNumber: 11
                }, this),
                activeTab === "sections" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "space-y-4 p-6 rounded-sm border",
                    style: {
                        borderColor: `${theme.primaryColor}20`
                    },
                    children: [
                        (currentPage.sections || []).map((section, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "p-4 border rounded-sm space-y-3",
                                style: {
                                    borderColor: `${theme.primaryColor}20`
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "text",
                                        placeholder: "Encabezado",
                                        value: section.heading,
                                        onChange: (e)=>updateSection(i, "heading", e.target.value),
                                        className: "w-full p-2 border rounded-sm focus:outline-none text-sm font-semibold",
                                        style: inputStyle
                                    }, void 0, false, {
                                        fileName: "[project]/components/content-editor.tsx",
                                        lineNumber: 464,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                        placeholder: "Contenido",
                                        value: section.content,
                                        onChange: (e)=>updateSection(i, "content", e.target.value),
                                        className: "w-full h-24 p-2 border rounded-sm focus:outline-none resize-none text-sm",
                                        style: inputStyle
                                    }, void 0, false, {
                                        fileName: "[project]/components/content-editor.tsx",
                                        lineNumber: 467,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>removeSection(i),
                                        className: "text-sm px-3 py-1 rounded-sm hover:opacity-70",
                                        style: {
                                            backgroundColor: `${theme.vibrantColor}20`,
                                            color: theme.vibrantColor
                                        },
                                        children: "Eliminar"
                                    }, void 0, false, {
                                        fileName: "[project]/components/content-editor.tsx",
                                        lineNumber: 470,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, i, true, {
                                fileName: "[project]/components/content-editor.tsx",
                                lineNumber: 463,
                                columnNumber: 15
                            }, this)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: addSection,
                            className: "w-full px-4 py-3 rounded-sm font-medium text-sm",
                            style: {
                                backgroundColor: `${theme.primaryColor}20`,
                                color: theme.primaryColor
                            },
                            children: "+ Agregar sección"
                        }, void 0, false, {
                            fileName: "[project]/components/content-editor.tsx",
                            lineNumber: 477,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/content-editor.tsx",
                    lineNumber: 461,
                    columnNumber: 11
                }, this),
                activeTab === "members" && selectedPage === "about" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "space-y-4 p-6 rounded-sm border",
                    style: {
                        borderColor: `${theme.primaryColor}20`
                    },
                    children: [
                        (currentPage.members || []).map((member, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "p-4 border rounded-sm space-y-3",
                                style: {
                                    borderColor: `${theme.primaryColor}20`
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "text",
                                        placeholder: "Nombre",
                                        value: member.name,
                                        onChange: (e)=>updateMember(i, "name", e.target.value),
                                        className: "w-full p-2 border rounded-sm focus:outline-none text-sm font-semibold",
                                        style: inputStyle
                                    }, void 0, false, {
                                        fileName: "[project]/components/content-editor.tsx",
                                        lineNumber: 490,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "text",
                                        placeholder: "Universidad / Institución",
                                        value: member.collage || "",
                                        onChange: (e)=>updateMember(i, "collage", e.target.value),
                                        className: "w-full p-2 border rounded-sm focus:outline-none text-sm",
                                        style: inputStyle
                                    }, void 0, false, {
                                        fileName: "[project]/components/content-editor.tsx",
                                        lineNumber: 493,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                        placeholder: "Descripción / Biografía",
                                        value: member.descripcion || "",
                                        onChange: (e)=>updateMember(i, "descripcion", e.target.value),
                                        className: "w-full h-24 p-2 border rounded-sm focus:outline-none resize-none text-sm",
                                        style: inputStyle
                                    }, void 0, false, {
                                        fileName: "[project]/components/content-editor.tsx",
                                        lineNumber: 496,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "text",
                                        placeholder: "URL de foto",
                                        value: member.image || "",
                                        onChange: (e)=>updateMember(i, "image", e.target.value),
                                        className: "w-full p-2 border rounded-sm focus:outline-none text-sm",
                                        style: inputStyle
                                    }, void 0, false, {
                                        fileName: "[project]/components/content-editor.tsx",
                                        lineNumber: 499,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>removeMember(i),
                                        className: "text-sm px-3 py-1 rounded-sm hover:opacity-70",
                                        style: {
                                            backgroundColor: `${theme.vibrantColor}20`,
                                            color: theme.vibrantColor
                                        },
                                        children: "Eliminar"
                                    }, void 0, false, {
                                        fileName: "[project]/components/content-editor.tsx",
                                        lineNumber: 502,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, i, true, {
                                fileName: "[project]/components/content-editor.tsx",
                                lineNumber: 489,
                                columnNumber: 15
                            }, this)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: addMember,
                            className: "w-full px-4 py-3 rounded-sm font-medium text-sm",
                            style: {
                                backgroundColor: `${theme.primaryColor}20`,
                                color: theme.primaryColor
                            },
                            children: "+ Agregar integrante"
                        }, void 0, false, {
                            fileName: "[project]/components/content-editor.tsx",
                            lineNumber: 509,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/content-editor.tsx",
                    lineNumber: 487,
                    columnNumber: 11
                }, this),
                activeTab === "items" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "space-y-4 p-6 rounded-sm border",
                    style: {
                        borderColor: `${theme.primaryColor}20`
                    },
                    children: [
                        (currentPage.items || []).map((item, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "p-4 border rounded-sm space-y-3",
                                style: {
                                    borderColor: `${theme.primaryColor}20`
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "text",
                                        placeholder: "Nombre / Título",
                                        value: item.name,
                                        onChange: (e)=>updateItem(i, "name", e.target.value),
                                        className: "w-full p-2 border rounded-sm focus:outline-none text-sm font-semibold",
                                        style: inputStyle
                                    }, void 0, false, {
                                        fileName: "[project]/components/content-editor.tsx",
                                        lineNumber: 522,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(MultiImageUploader, {
                                        images: Array.isArray(item.images) ? item.images : item.image ? [
                                            item.image
                                        ] : [],
                                        onChange: (imgs)=>updateItemImages(i, imgs),
                                        primaryColor: theme.primaryColor,
                                        accentColor: theme.accentColor,
                                        vibrantColor: theme.vibrantColor,
                                        backgroundColor: theme.backgroundColor,
                                        textColor: theme.textColor
                                    }, void 0, false, {
                                        fileName: "[project]/components/content-editor.tsx",
                                        lineNumber: 527,
                                        columnNumber: 17
                                    }, this),
                                    selectedPage === "produccion" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                type: "text",
                                                placeholder: "Autor(es)",
                                                value: item.author || "",
                                                onChange: (e)=>updateItem(i, "author", e.target.value),
                                                className: "w-full p-2 border rounded-sm focus:outline-none text-sm",
                                                style: inputStyle
                                            }, void 0, false, {
                                                fileName: "[project]/components/content-editor.tsx",
                                                lineNumber: 540,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                                placeholder: "Resumen",
                                                value: item.summary || "",
                                                onChange: (e)=>updateItem(i, "summary", e.target.value),
                                                className: "w-full h-20 p-2 border rounded-sm focus:outline-none resize-none text-sm",
                                                style: inputStyle
                                            }, void 0, false, {
                                                fileName: "[project]/components/content-editor.tsx",
                                                lineNumber: 543,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                type: "text",
                                                placeholder: "Revista / Journal",
                                                value: item.journal || "",
                                                onChange: (e)=>updateItem(i, "journal", e.target.value),
                                                className: "w-full p-2 border rounded-sm focus:outline-none text-sm",
                                                style: inputStyle
                                            }, void 0, false, {
                                                fileName: "[project]/components/content-editor.tsx",
                                                lineNumber: 546,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                type: "text",
                                                placeholder: "DOI",
                                                value: item.doi || "",
                                                onChange: (e)=>updateItem(i, "doi", e.target.value),
                                                className: "w-full p-2 border rounded-sm focus:outline-none text-sm",
                                                style: inputStyle
                                            }, void 0, false, {
                                                fileName: "[project]/components/content-editor.tsx",
                                                lineNumber: 549,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                type: "text",
                                                placeholder: "Palabras clave",
                                                value: item.keywords || "",
                                                onChange: (e)=>updateItem(i, "keywords", e.target.value),
                                                className: "w-full p-2 border rounded-sm focus:outline-none text-sm",
                                                style: inputStyle
                                            }, void 0, false, {
                                                fileName: "[project]/components/content-editor.tsx",
                                                lineNumber: 552,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                type: "text",
                                                placeholder: "País",
                                                value: item.country || "",
                                                onChange: (e)=>updateItem(i, "country", e.target.value),
                                                className: "w-full p-2 border rounded-sm focus:outline-none text-sm",
                                                style: inputStyle
                                            }, void 0, false, {
                                                fileName: "[project]/components/content-editor.tsx",
                                                lineNumber: 555,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true),
                                    selectedPage === "proyectos" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                type: "text",
                                                placeholder: "Organización",
                                                value: item.organization || "",
                                                onChange: (e)=>updateItem(i, "organization", e.target.value),
                                                className: "w-full p-2 border rounded-sm focus:outline-none text-sm",
                                                style: inputStyle
                                            }, void 0, false, {
                                                fileName: "[project]/components/content-editor.tsx",
                                                lineNumber: 564,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                                placeholder: "Descripción",
                                                value: item.description || "",
                                                onChange: (e)=>updateItem(i, "description", e.target.value),
                                                className: "w-full h-20 p-2 border rounded-sm focus:outline-none resize-none text-sm",
                                                style: inputStyle
                                            }, void 0, false, {
                                                fileName: "[project]/components/content-editor.tsx",
                                                lineNumber: 567,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                type: "text",
                                                placeholder: "País",
                                                value: item.country || "",
                                                onChange: (e)=>updateItem(i, "country", e.target.value),
                                                className: "w-full p-2 border rounded-sm focus:outline-none text-sm",
                                                style: inputStyle
                                            }, void 0, false, {
                                                fileName: "[project]/components/content-editor.tsx",
                                                lineNumber: 570,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                type: "text",
                                                placeholder: "Enlace (URL)",
                                                value: item.link || "",
                                                onChange: (e)=>updateItem(i, "link", e.target.value),
                                                className: "w-full p-2 border rounded-sm focus:outline-none text-sm",
                                                style: inputStyle
                                            }, void 0, false, {
                                                fileName: "[project]/components/content-editor.tsx",
                                                lineNumber: 573,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true),
                                    selectedPage === "actividades" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                type: "text",
                                                placeholder: "Organización",
                                                value: item.organization || "",
                                                onChange: (e)=>updateItem(i, "organization", e.target.value),
                                                className: "w-full p-2 border rounded-sm focus:outline-none text-sm",
                                                style: inputStyle
                                            }, void 0, false, {
                                                fileName: "[project]/components/content-editor.tsx",
                                                lineNumber: 582,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                                placeholder: "Descripción",
                                                value: item.description || "",
                                                onChange: (e)=>updateItem(i, "description", e.target.value),
                                                className: "w-full h-20 p-2 border rounded-sm focus:outline-none resize-none text-sm",
                                                style: inputStyle
                                            }, void 0, false, {
                                                fileName: "[project]/components/content-editor.tsx",
                                                lineNumber: 585,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                type: "text",
                                                placeholder: "Lugar / Sede",
                                                value: item.location || "",
                                                onChange: (e)=>updateItem(i, "location", e.target.value),
                                                className: "w-full p-2 border rounded-sm focus:outline-none text-sm",
                                                style: inputStyle
                                            }, void 0, false, {
                                                fileName: "[project]/components/content-editor.tsx",
                                                lineNumber: 588,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "text",
                                        placeholder: "Año / Fecha",
                                        value: item.date || "",
                                        onChange: (e)=>updateItem(i, "date", e.target.value),
                                        className: "w-full p-2 border rounded-sm focus:outline-none text-sm",
                                        style: inputStyle
                                    }, void 0, false, {
                                        fileName: "[project]/components/content-editor.tsx",
                                        lineNumber: 595,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "text",
                                        placeholder: "Enlace (URL)",
                                        value: item.link || "",
                                        onChange: (e)=>updateItem(i, "link", e.target.value),
                                        className: "w-full p-2 border rounded-sm focus:outline-none text-sm",
                                        style: inputStyle
                                    }, void 0, false, {
                                        fileName: "[project]/components/content-editor.tsx",
                                        lineNumber: 598,
                                        columnNumber: 17
                                    }, this),
                                    currentPage.categories && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                        value: item.category,
                                        onChange: (e)=>updateItem(i, "category", e.target.value),
                                        className: "w-full p-2 border rounded-sm focus:outline-none text-sm",
                                        style: inputStyle,
                                        children: currentPage.categories.map((cat)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: cat,
                                                children: cat
                                            }, cat, false, {
                                                fileName: "[project]/components/content-editor.tsx",
                                                lineNumber: 607,
                                                columnNumber: 23
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/components/content-editor.tsx",
                                        lineNumber: 603,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>removeItem(i),
                                        className: "text-sm px-3 py-1 rounded-sm hover:opacity-70",
                                        style: {
                                            backgroundColor: `${theme.vibrantColor}20`,
                                            color: theme.vibrantColor
                                        },
                                        children: "Eliminar"
                                    }, void 0, false, {
                                        fileName: "[project]/components/content-editor.tsx",
                                        lineNumber: 612,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, i, true, {
                                fileName: "[project]/components/content-editor.tsx",
                                lineNumber: 521,
                                columnNumber: 15
                            }, this)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: addItem,
                            className: "w-full px-4 py-3 rounded-sm font-medium text-sm",
                            style: {
                                backgroundColor: `${theme.primaryColor}20`,
                                color: theme.primaryColor
                            },
                            children: [
                                "+ Agregar ",
                                selectedPage === "proyectos" ? "proyecto" : selectedPage === "produccion" ? "documento" : "actividad"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/content-editor.tsx",
                            lineNumber: 619,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/content-editor.tsx",
                    lineNumber: 519,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-col items-end gap-2 mt-8",
                    children: [
                        saveError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-sm text-red-500",
                            children: "⚠ Error al guardar. Verifica tu conexión."
                        }, void 0, false, {
                            fileName: "[project]/components/content-editor.tsx",
                            lineNumber: 630,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: handleSave,
                            disabled: saving,
                            className: "px-8 py-3 rounded-sm font-medium transition-all hover:opacity-80 disabled:opacity-50",
                            style: {
                                backgroundColor: saved ? theme.secondaryColor : theme.vibrantColor,
                                color: "#fff"
                            },
                            children: saving ? "Guardando..." : saved ? "✓ Guardado para todos" : "Guardar Cambios para todos"
                        }, void 0, false, {
                            fileName: "[project]/components/content-editor.tsx",
                            lineNumber: 632,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/content-editor.tsx",
                    lineNumber: 628,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/content-editor.tsx",
            lineNumber: 395,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/content-editor.tsx",
        lineNumber: 394,
        columnNumber: 5
    }, this);
}
}),
"[project]/app/admin/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AdminPanel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$navbar$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/navbar.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$theme$2d$provider$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/theme-provider.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$theme$2d$editor$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/theme-editor.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$content$2d$editor$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/content-editor.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
function AdminPanel() {
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const { theme, isLoaded } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$theme$2d$provider$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTheme"])();
    const [isAuthorized, setIsAuthorized] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [activeTab, setActiveTab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("theme");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
    }, [
        router
    ]);
    if (!isLoaded || !isAuthorized) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            backgroundColor: "#faf8f6",
            minHeight: "100vh"
        }
    }, void 0, false, {
        fileName: "[project]/app/admin/page.tsx",
        lineNumber: 27,
        columnNumber: 42
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            backgroundColor: theme.backgroundColor,
            color: theme.textColor
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$navbar$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Navbar"], {}, void 0, false, {
                fileName: "[project]/app/admin/page.tsx",
                lineNumber: 31,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "min-h-screen py-12",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-5xl mx-auto px-6",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mb-12",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                    className: "text-4xl md:text-5xl font-bold mb-3",
                                    style: {
                                        fontFamily: theme.headingFont,
                                        color: theme.primaryColor
                                    },
                                    children: "Panel de Administración"
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/page.tsx",
                                    lineNumber: 36,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-base opacity-60",
                                    style: {
                                        color: theme.textColor
                                    },
                                    children: "Personaliza tu sitio web editando colores, tipografía y contenido"
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/page.tsx",
                                    lineNumber: 42,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/admin/page.tsx",
                            lineNumber: 35,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex gap-1 mb-12 border-b",
                            style: {
                                borderColor: `${theme.primaryColor}20`
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>setActiveTab("theme"),
                                    className: "px-6 py-4 font-medium transition-all text-base",
                                    style: {
                                        color: activeTab === "theme" ? theme.primaryColor : theme.textColor,
                                        borderBottom: activeTab === "theme" ? `3px solid ${theme.primaryColor}` : "none",
                                        opacity: activeTab === "theme" ? 1 : 0.6
                                    },
                                    children: "Tema y Colores"
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/page.tsx",
                                    lineNumber: 49,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>setActiveTab("content"),
                                    className: "px-6 py-4 font-medium transition-all text-base",
                                    style: {
                                        color: activeTab === "content" ? theme.primaryColor : theme.textColor,
                                        borderBottom: activeTab === "content" ? `3px solid ${theme.primaryColor}` : "none",
                                        opacity: activeTab === "content" ? 1 : 0.6
                                    },
                                    children: "Contenido de Páginas"
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/page.tsx",
                                    lineNumber: 60,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/admin/page.tsx",
                            lineNumber: 48,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                activeTab === "theme" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$theme$2d$editor$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ThemeEditor"], {}, void 0, false, {
                                    fileName: "[project]/app/admin/page.tsx",
                                    lineNumber: 75,
                                    columnNumber: 39
                                }, this),
                                activeTab === "content" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$content$2d$editor$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ContentEditor"], {}, void 0, false, {
                                    fileName: "[project]/app/admin/page.tsx",
                                    lineNumber: 76,
                                    columnNumber: 41
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/admin/page.tsx",
                            lineNumber: 74,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/admin/page.tsx",
                    lineNumber: 34,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/admin/page.tsx",
                lineNumber: 33,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
                className: "py-12 px-6 border-t mt-20",
                style: {
                    borderColor: `${theme.primaryColor}20`,
                    backgroundColor: `${theme.primaryColor}05`
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-6xl mx-auto text-center text-sm opacity-60",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        style: {
                            color: theme.textColor
                        },
                        children: "© 2025 Red Internacional de Literatura Aplicada. Todos los derechos reservados."
                    }, void 0, false, {
                        fileName: "[project]/app/admin/page.tsx",
                        lineNumber: 90,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/app/admin/page.tsx",
                    lineNumber: 89,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/admin/page.tsx",
                lineNumber: 82,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/admin/page.tsx",
        lineNumber: 30,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=_bc1776a0._.js.map