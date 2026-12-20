import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./schemaTypes";

export default defineConfig({
  name: "default",
  title: "Rey Rojo",
  projectId: "eewjzggh",
  dataset: "production",
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Rey Rojo")
          .items([
            S.listItem()
              .title("Productos")
              .schemaType("producto")
              .child(S.documentTypeList("producto").title("Productos").defaultOrdering([{ field: "orden", direction: "asc" }])),
            S.listItem()
              .title("Pedidos")
              .schemaType("pedido")
              .child(S.documentTypeList("pedido").title("Pedidos").defaultOrdering([{ field: "fecha", direction: "desc" }])),
          ]),
    }),
    visionTool(),
  ],
  schema: { types: schemaTypes },
});
