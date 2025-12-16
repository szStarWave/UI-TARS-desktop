/**
 * Copyright (c) 2025 Bytedance, Inc. and its affiliates.
 * SPDX-License-Identifier: Apache-2.0
 */
import { defineConfig } from '@rslib/core';

const BANNER = `/**
* Copyright (c) 2025 Bytedance, Inc. and its affiliates.
* SPDX-License-Identifier: Apache-2.0
*/`;

export default defineConfig({
  source: {
    entry: {
      index: 'src/index.ts',
    },
  },
  lib: [
    {
      format: 'esm',
      syntax: 'es2021',
      bundle: true,
      dts: {
        bundle: true,
      },
      banner: { js: BANNER },
      // autoExternal: {
      //   dependencies: true,
      //   optionalDependencies: true,
      //   peerDependencies: true,
      //   devDependencies: true,
      // },
      // output: {
      //   externals: ['@tarko/shared-media-utils'],
      // },
    },
  ],
  output: {
    target: 'node',
    cleanDistPath: false,
    sourceMap: false,
  },
});
