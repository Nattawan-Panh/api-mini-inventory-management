import { Elysia, t } from "elysia";
import { cors } from "@elysia/cors";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const app = new Elysia()
  .use(cors())

  // Health check
  .get("/", () => {
    return {
      message: "Inventory REST API is running",
    };
  })

  // Lab 1: GET /inventory
  .get(
    "/inventory",
    async ({ query }) => {
      const lowStock = query.low_stock === "true";

      const products = await prisma.product.findMany({
        where: lowStock
          ? {
              quantity: {
                lte: 10,
              },
            }
          : undefined,
        orderBy: {
          name: "asc",
        },
      });

      return {
        success: true,
        data: products,
      };
    },
    {
      query: t.Object({
        low_stock: t.Optional(t.String()),
      }),
    }
  )

  // Lab 2: POST /inventory
  .post(
    "/inventory",
    async ({ body, set }) => {
      const existingSku = await prisma.product.findUnique({
        where: {
          sku: body.sku,
        },
      });

      if (existingSku) {
        set.status = 400;
        return {
          success: false,
          message: "SKU already exists",
        };
      }

      const product = await prisma.product.create({
        data: {
          name: body.name,
          sku: body.sku,
          quantity: body.quantity ?? 0,
          zone: body.zone,
        },
      });

      set.status = 201;

      return {
        success: true,
        message: "Product created successfully",
        data: product,
      };
    },
    {
      body: t.Object({
        name: t.String({
          minLength: 1,
        }),
        sku: t.String({
          minLength: 1,
        }),
        quantity: t.Optional(
          t.Number({
            minimum: 0,
            default: 0,
          })
        ),
        zone: t.String({
          minLength: 1,
        }),
      }),
    }
  )

  // Lab 3: PATCH /inventory/:id/adjust
  .patch(
    "/inventory/:id/adjust",
    async ({ params, body, set }) => {
      const product = await prisma.product.findUnique({
        where: {
          id: params.id,
        },
      });

      if (!product) {
        set.status = 404;
        return {
          success: false,
          message: "Product not found",
        };
      }

      const newQuantity = product.quantity + body.change;

      if (newQuantity < 0) {
        set.status = 400;
        return {
          success: false,
          message: "Quantity cannot be less than 0",
        };
      }

      const updatedProduct = await prisma.product.update({
        where: {
          id: params.id,
        },
        data: {
          quantity: newQuantity,
        },
      });

      return {
        success: true,
        message: "Stock quantity updated successfully",
        data: updatedProduct,
      };
    },
    {
      params: t.Object({
        id: t.String(),
      }),
      body: t.Object({
        change: t.Number(),
      }),
    }
  )

  // Lab 4: DELETE /inventory/:id
  .delete(
    "/inventory/:id",
    async ({ params, set }) => {
      const product = await prisma.product.findUnique({
        where: {
          id: params.id,
        },
      });

      if (!product) {
        set.status = 404;
        return {
          success: false,
          message: "Product not found",
        };
      }

      if (product.quantity > 0) {
        set.status = 400;
        return {
          success: false,
          message: "ไม่สามารถลบสินค้าที่ยังมีอยู่ในสต็อกได้",
        };
      }

      await prisma.product.delete({
        where: {
          id: params.id,
        },
      });

      return {
        success: true,
        message: "Product deleted successfully",
      };
    },
    {
      params: t.Object({
        id: t.String(),
      }),
    }
  )

  .listen(3000);

console.log(
  `Inventory API is running at http://${app.server?.hostname}:${app.server?.port}`
);