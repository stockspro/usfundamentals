import config from "eslint-config-agent/recommended-incremental";

export default [
  ...config,
  {
    // tsconfig.json excludes tests/ from the build project; keep lint in sync.
    ignores: ["tests/**"],
  },
];
