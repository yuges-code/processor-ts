import dts from 'unplugin-dts/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    minify: false,
    lib: {
      entry: './src/main.ts',
      formats: ['es'],
      fileName: 'processor-ts',
    },
  },
  plugins: [
    dts({
      copyDtsFiles: true,
      outDirs: './dist/types',
      insertTypesEntry: true,
      tsconfigPath: './tsconfig.json',
    }),
  ],
});
