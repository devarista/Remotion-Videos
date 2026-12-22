import path from 'node:path';
import {Config} from '@remotion/cli/config';

// Remocn / Snapcn components (src/components/remocn, src/components/snap-cn)
// import through the shadcn `@/` alias. tsc resolves it via tsconfig paths,
// but Remotion's webpack does not read tsconfig — add the same alias here so
// Studio / render / stills bundle registry components correctly.
//
// Brand marks are inlined as TS string constants in
// src/shared/components/brand/index.ts (DevIcon.tsx) — no webpack SVG rule
// needed, and renders never fetch remote assets (v3.13).
Config.overrideWebpackConfig((currentConfiguration) => {
  return {
    ...currentConfiguration,
    resolve: {
      ...currentConfiguration.resolve,
      alias: {
        ...(currentConfiguration.resolve?.alias ?? {}),
        '@': path.resolve(__dirname, 'src'),
      },
    },
  };
});
