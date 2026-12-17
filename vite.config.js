import { defineConfig } from 'vite';
import { fileURLToPath } from 'url';
import { cpSync, existsSync } from 'fs';
import { dirname, resolve } from 'path';

// Every page is registered as an entry point so `npm run dev` serves all of
// them and `npm run build` bundles them.
const root = dirname(fileURLToPath(import.meta.url));
const page = (name) => resolve(root, name);

// The HTML references images as images/<file>, so the images folder is
// copied into dist/ unchanged after the build.
const copyImages = () => ({
  name: 'copy-images',
  closeBundle() {
    const src = resolve(root, 'images');
    if (existsSync(src)) cpSync(src, resolve(root, 'dist/images'), { recursive: true });
  },
});

export default defineConfig({
  root,
  publicDir: false,
  server: { port: 5173 },
  plugins: [copyImages()],
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: page('index.html'),
        about: page('about.html'),
        departments: page('departments.html'),
        doctors: page('doctors.html'),
        facilities: page('facilities.html'),
        appointment: page('appointment.html'),
        testimonials: page('testimonials.html'),
        contact: page('contact.html'),
      },
    },
  },
});
