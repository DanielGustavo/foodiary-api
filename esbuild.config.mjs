import esbuildPluginTsc from 'esbuild-plugin-tsc';

export default () => ({
  minify: true,
  bundle: true,
  sourcemap: false,
  plugins: [esbuildPluginTsc()],
});
