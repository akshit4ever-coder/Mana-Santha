import { createServerFn } from "@tanstack/react-start";
import type {
  OrderCancellationNotificationPayload,
  OrderNotificationPayload,
} from "../../api/lib/sendOrderEmail";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export const notifyOrder = createServerFn({
  method: "POST",
})
  .middleware([requireSupabaseAuth])
  .validator((data: { orderId: string }) => data)
  .handler(async ({ data, context }) => {
    try {
      // Use the request-scoped client built from the validated bearer token,
      // not the browser singleton, which has no server-side session state.
      // The user_id filter makes the ownership constraint explicit alongside RLS.
      const { data: savedOrder, error: orderError } = await context.supabase
        .from("orders")
        .select("*, order_items(*)")
        .eq("id", data.orderId)
        .eq("user_id", context.userId)
        .maybeSingle();

      if (orderError || !savedOrder) {
        throw orderError ?? new Error(`Saved order ${data.orderId} not found`);
      }

      const address =
        typeof savedOrder.address_snapshot === "string"
          ? (() => {
              try {
                return JSON.parse(savedOrder.address_snapshot);
              } catch {
                return {};
              }
            })()
          : (savedOrder.address_snapshot ?? {});

      const items = Array.isArray(savedOrder.order_items)
        ? savedOrder.order_items
        : [];

      const payload = {
        orderId: String(savedOrder.id),
        customerName:
          savedOrder.customer_name || address.full_name || "Customer",
        customerPhone:
          savedOrder.customer_phone || address.phone || "Not available",
        customerEmail: savedOrder.customer_email || "Not provided",
        deliveryAddress:
          [
            address.line1,
            address.line2,
            address.city,
            address.state,
            address.pincode,
          ]
            .filter(Boolean)
            .join(", ") || "Not available",
        deliveryDate: savedOrder.delivery_date,
        orderItems: items.map((item) => ({
          name: String(item.name || "Product"),
          size: item.variant_name || item.unit || undefined,
          quantity: Number(item.quantity || 0),
          price: Number(item.price || 0),
          subtotal: Number(
            item.subtotal ||
              Number(item.price || 0) * Number(item.quantity || 0),
          ),
        })),
        quantity: items.reduce(
          (sum, item) => sum + Number(item.quantity || 0),
          0,
        ),
        totalAmount: Number(savedOrder.total || 0),
        paymentMethod:
          savedOrder.payment_method === "cod"
            ? "Cash on delivery"
            : "Online payment",
        orderTime: savedOrder.created_at,
      };

      const { sendOrderNotificationEmail } =
        await import("../../api/lib/sendOrderEmail");
      await sendOrderNotificationEmail(payload);
      return { success: true };
    } catch (error) {
      console.error(
        "[notifyOrder] failed for saved order",
        data.orderId,
        error,
      );
      return {
        success: false,
        error: error instanceof Error ? error.message : String(error),
      };
    }
  });

export const notifyOrderCancellation = createServerFn({
  method: "POST",
})
  .validator((data: OrderCancellationNotificationPayload) => data)
  .handler(async ({ data }) => {
    console.log("🔔 serverFn notifyOrderCancellation called");

    try {
      const { sendOrderCancellationEmail } =
        await import("../../api/lib/sendOrderEmail");

      await sendOrderCancellationEmail(data);

      return {
        success: true,
      };
    } catch (error) {
      console.error(error);

      return {
        success: false,
        error: error instanceof Error ? error.message : String(error),
      };
    }
  });
