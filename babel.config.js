// global babel options
export default {
    sourceType: `module`,
    sourceMaps: false,
    presets: [
        [ `@babel/preset-typescript`, {
            allowNamespaces: true,
            disallowAmbiguousJSXLike: true,
            ignoreExtensions: true,
            rewriteImportExtensions: true
        } ],
        [ `@babel/preset-env`, {
            corejs: `3.50.0`
        } ]
    ],
    plugins: [
        `babel-plugin-transform-import-meta`,
        [ `polyfill-corejs3`, {
            method: `usage-global`,
            version: `3.50.0`
        } ]
    ]
};