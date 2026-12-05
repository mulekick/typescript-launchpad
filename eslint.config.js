import muleslint from "@mulekick/eslint-config-muleslint";
import {defineConfig, globalIgnores} from "eslint/config";

export default defineConfig(
    // ignore node_modules and build directories, ignore js source files
    globalIgnores([ `**/node_modules/**`, `**/dist/**`, `**/build/**`, `**/src/*.js` ]),
    // apply shareable config
    ...muleslint,
    // lint config files with types (typescript-eslint)
    {
        languageOptions: {
            parserOptions: {
                projectService: {
                    allowDefaultProject: [ `*.config.js` ]
                },
                tsconfigRootDir: import.meta.dirname
            }
        }
    }
);