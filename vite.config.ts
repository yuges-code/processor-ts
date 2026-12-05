import dts from 'vite-plugin-dts';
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
      outDirs: './dist/types',
      insertTypesEntry: true,
      tsconfigPath: './tsconfig.json',
    }),
  ],
})
