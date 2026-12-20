// Empaqueta el código del cliente (src/cliente) en public/agi/js.
// El cliente nunca importa content/: el guion solo existe en el servidor.
import { build } from "esbuild";

await build({
  entryPoints: ["src/cliente/jugador.ts", "src/cliente/gm.ts"],
  outdir: "public/agi/js",
  bundle: true,
  minify: true,
  format: "esm",
  target: "es2020",
  sourcemap: false,
  logLevel: "info",
  plugins: [
    {
      name: "sin-guion",
      setup(b) {
        b.onResolve({ filter: /content\// }, (args) => ({
          errors: [{ text: `El cliente no puede importar el guion (${args.path} desde ${args.importer})` }],
        }));
      },
    },
  ],
});
