import { o as __toESM } from "../_runtime.mjs";
import { t as require_nodemailer } from "../_libs/nodemailer+unenv.mjs";
import processModule from "node:process";
//#region node_modules/.nitro/vite/services/ssr/assets/sendOrderEmail-BgZd2IAK.js
var import_nodemailer = /* @__PURE__ */ __toESM(require_nodemailer());
function formatMoney(amount) {
	const numeric = Number(amount ?? 0);
	if (Number.isNaN(numeric)) return String(amount ?? "0");
	return new Intl.NumberFormat("en-IN", {
		style: "currency",
		currency: "INR",
		maximumFractionDigits: 2
	}).format(numeric);
}
async function sendOrderNotificationEmail(payload) {
	console.log("========== EMAIL FUNCTION STARTED ==========");
	console.log({
		SMTP_USER: !!processModule.env.SMTP_USER,
		SMTP_PASS: !!processModule.env.SMTP_PASS,
		ADMIN_EMAIL: !!processModule.env.ADMIN_EMAIL,
		EMAIL_FROM: processModule.env.EMAIL_FROM
	});
	const smtpUser = processModule.env.SMTP_USER || processModule.env.GMAIL_USER;
	const smtpPass = processModule.env.SMTP_PASS || processModule.env.GMAIL_APP_PASSWORD;
	const adminEmail = processModule.env.ADMIN_EMAIL;
	const fromEmail = processModule.env.EMAIL_FROM || processModule.env.GMAIL_USER || smtpUser;
	if (!adminEmail) {
		console.warn("ADMIN_EMAIL is not configured");
		return;
	}
	if (!smtpUser || !smtpPass) throw new Error("Missing SMTP configuration. Please set SMTP_USER/SMTP_PASS or GMAIL_USER/GMAIL_APP_PASSWORD in the deployment environment.");
	const transporter = import_nodemailer.default.createTransport({
		host: processModule.env.SMTP_HOST || "smtp.gmail.com",
		port: Number(processModule.env.SMTP_PORT || 465),
		secure: (processModule.env.SMTP_SECURE ?? "true") === "true",
		auth: {
			user: smtpUser,
			pass: smtpPass
		}
	});
	try {
		await transporter.verify();
		console.log("✅ SMTP verified");
	} catch (err) {
		console.error("❌ SMTP verify failed", err);
		throw err;
	}
	const rowsHtml = payload.orderItems.map((item) => `
        <tr>
          <td style="padding: 10px 12px; border-bottom: 1px solid #f1f5f9;">
            <div style="font-weight: 600; margin-bottom: 4px;">${item.name}</div>
            ${item.size ? `<div style="font-size: 12px; color: #64748b;">${item.size}</div>` : ""}
          </td>
          <td style="padding: 10px 12px; border-bottom: 1px solid #f1f5f9; text-align: center;">${item.quantity}</td>
          <td style="padding: 10px 12px; border-bottom: 1px solid #f1f5f9; text-align: right;">${formatMoney(item.price)}</td>
          <td style="padding: 10px 12px; border-bottom: 1px solid #f1f5f9; text-align: right;">${formatMoney(item.subtotal)}</td>
        </tr>
      `).join("");
	const html = `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>New Order Received</title>
      </head>
      <body style="margin:0; padding:0; background:#f5f7fb; font-family:Arial, Helvetica, sans-serif; color:#111827;">
        <div style="max-width: 700px; margin: 32px auto; background:#ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 30px rgba(15, 23, 42, 0.08);">
          <div style="background: linear-gradient(135deg, #14532d, #166534); padding: 24px 32px; color: #ffffff;">
            <h1 style="margin:0; font-size:28px;">🛒 New Order Received</h1>
            <p style="margin: 8px 0 0; font-size: 14px; opacity: 0.9;">Mana Santha</p>
          </div>

          <div style="padding: 28px 32px 16px;">
            <p style="margin:0 0 20px; font-size: 15px; line-height: 1.7; color: #374151;">
              A new customer order has been placed successfully. Please review the details below.
            </p>

            <table cellpadding="0" cellspacing="0" border="0" style="width:100%; border-collapse: collapse; margin-bottom: 24px;">
              <tr>
                <td style="padding: 10px 0; font-weight: 700; width: 200px; color:#111827;">Order ID</td>
                <td style="padding: 10px 0; color:#374151;">${payload.orderId}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: 700; color:#111827;">Customer Name</td>
                <td style="padding: 10px 0; color:#374151;">${payload.customerName}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: 700; color:#111827;">Phone</td>
                <td style="padding: 10px 0; color:#374151;">${payload.customerPhone}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: 700; color:#111827;">Email</td>
                <td style="padding: 10px 0; color:#374151;">${payload.customerEmail}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: 700; color:#111827;">Delivery Address</td>
                <td style="padding: 10px 0; color:#374151;">${payload.deliveryAddress}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: 700; color:#111827;">Payment Method</td>
                <td style="padding: 10px 0; color:#374151;">${payload.paymentMethod}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: 700; color:#111827;">Order Time</td>
                <td style="padding: 10px 0; color:#374151;">${new Date(payload.orderTime).toLocaleString("en-IN")}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: 700; color:#111827;">Delivery Date</td>
                <td style="padding: 10px 0; color:#374151;">${payload.deliveryDate ? new Date(payload.deliveryDate).toLocaleDateString("en-IN", {
		day: "numeric",
		month: "short",
		year: "numeric"
	}) : "Not available"}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: 700; color:#111827;">Total Quantity</td>
                <td style="padding: 10px 0; color:#374151; font-weight: 700;">${payload.quantity ?? 0}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: 700; color:#111827;">Total</td>
                <td style="padding: 10px 0; color:#374151; font-weight: 700;">${formatMoney(payload.totalAmount)}</td>
              </tr>
            </table>

            <h2 style="margin: 0 0 12px; font-size: 22px; color: #111827;">Products Ordered</h2>
            <table cellpadding="0" cellspacing="0" border="0" style="width:100%; border-collapse: collapse; background:#f8fafc; border-radius: 12px; overflow: hidden;">
              <thead>
                <tr style="background:#e2e8f0;">
                  <th style="padding: 12px; text-align:left; font-size: 12px; text-transform: uppercase; letter-spacing: 0.04em; color:#374151;">Product</th>
                  <th style="padding: 12px; text-align:center; font-size: 12px; text-transform: uppercase; letter-spacing: 0.04em; color:#374151;">Qty</th>
                  <th style="padding: 12px; text-align:right; font-size: 12px; text-transform: uppercase; letter-spacing: 0.04em; color:#374151;">Price</th>
                  <th style="padding: 12px; text-align:right; font-size: 12px; text-transform: uppercase; letter-spacing: 0.04em; color:#374151;">Subtotal</th>
                </tr>
              </thead>
              <tbody>
                ${rowsHtml || "<tr><td colspan=\"4\" style=\"padding: 16px; color:#374151;\">No items available</td></tr>"}
              </tbody>
            </table>
          </div>
        </div>
      </body>
    </html>
  `;
	try {
		await transporter.sendMail({
			from: `Mana Santha <${fromEmail}>`,
			to: adminEmail,
			replyTo: payload.customerEmail || smtpUser,
			subject: "🛒 New Order Received - Mana Santha",
			html,
			text: `
New Order Received

Order ID: ${payload.orderId}
Customer Name: ${payload.customerName}
Phone: ${payload.customerPhone}
Email: ${payload.customerEmail}
Delivery Address: ${payload.deliveryAddress}
Payment Method: ${payload.paymentMethod}
Order Time: ${new Date(payload.orderTime).toLocaleString("en-IN")}
Delivery Date: ${payload.deliveryDate ? new Date(payload.deliveryDate).toLocaleDateString("en-IN", {
				day: "numeric",
				month: "short",
				year: "numeric"
			}) : "Not available"}
Total Quantity: ${payload.quantity ?? 0}
Total: ${formatMoney(payload.totalAmount)}

Products:
${payload.orderItems.map((item) => `${item.name}${item.size ? ` — ${item.size}` : ""} × ${item.quantity} — ${formatMoney(item.subtotal)}`).join("\n")}
      `
		});
		console.log("✅ Admin notification email sent successfully");
	} catch (error) {
		const errObj = {
			message: error?.message,
			stack: error?.stack
		};
		if (error && typeof error === "object") {
			errObj.code = error.code;
			errObj.response = error.response;
			errObj.responseCode = error.responseCode;
		}
		console.error("SMTP send failed:", JSON.stringify(errObj, null, 2));
		throw error;
	}
}
async function sendOrderCancellationEmail(payload) {
	const smtpUser = processModule.env.SMTP_USER || processModule.env.GMAIL_USER;
	const smtpPass = processModule.env.SMTP_PASS || processModule.env.GMAIL_APP_PASSWORD;
	const adminEmail = processModule.env.ADMIN_EMAIL;
	const fromEmail = processModule.env.EMAIL_FROM || processModule.env.GMAIL_USER || smtpUser;
	if (!smtpUser || !smtpPass) throw new Error("Missing SMTP configuration. Please set SMTP_USER/SMTP_PASS or GMAIL_USER/GMAIL_APP_PASSWORD in the deployment environment.");
	if (!adminEmail) console.warn("ADMIN_EMAIL is not configured");
	const transporter = import_nodemailer.default.createTransport({
		host: processModule.env.SMTP_HOST || "smtp.gmail.com",
		port: Number(processModule.env.SMTP_PORT || 465),
		secure: (processModule.env.SMTP_SECURE ?? "true") === "true",
		auth: {
			user: smtpUser,
			pass: smtpPass
		}
	});
	await transporter.verify();
	const adminHtml = `
    <div style="font-family: Arial, sans-serif; max-width: 700px; margin: 0 auto; background: #ffffff; padding: 24px; border-radius: 16px; border: 1px solid #e5e7eb;">
      <h2 style="margin: 0 0 16px; color: #111827;">Order Cancellation Request</h2>
      <p style="margin: 0 0 16px; color: #374151;">The following order was cancelled by the customer.</p>
      <table style="width:100%; border-collapse: collapse; color:#111827;">
        <tr><td style="padding: 8px 0; font-weight: 700; width: 220px;">Order Number</td><td>${payload.orderNumber}</td></tr>
        <tr><td style="padding: 8px 0; font-weight: 700;">Customer Name</td><td>${payload.customerName}</td></tr>
        <tr><td style="padding: 8px 0; font-weight: 700;">Customer Phone</td><td>${payload.customerPhone}</td></tr>
        <tr><td style="padding: 8px 0; font-weight: 700;">Total Amount</td><td>${formatMoney(payload.totalAmount)}</td></tr>
        <tr><td style="padding: 8px 0; font-weight: 700;">Cancellation Reason</td><td>${payload.cancellationReason}</td></tr>
        <tr><td style="padding: 8px 0; font-weight: 700;">Cancellation Time</td><td>${new Date(payload.cancellationTime).toLocaleString("en-IN")}</td></tr>
      </table>
    </div>
  `;
	const customerHtml = `
    <div style="font-family: Arial, sans-serif; max-width: 700px; margin: 0 auto; background: #ffffff; padding: 24px; border-radius: 16px; border: 1px solid #e5e7eb;">
      <h2 style="margin: 0 0 16px; color: #166534;">Your order cancellation was successful</h2>
      <p style="margin: 0 0 16px; color: #374151;">Order #${payload.orderNumber} has been cancelled successfully.</p>
      <p style="margin: 0 0 8px; color: #374151;">Reason: ${payload.cancellationReason}</p>
      <p style="margin: 0; color: #374151;">Cancelled on: ${new Date(payload.cancellationTime).toLocaleString("en-IN")}</p>
    </div>
  `;
	if (adminEmail) await transporter.sendMail({
		from: `Mana Santha <${fromEmail}>`,
		to: adminEmail,
		subject: `Order Cancelled - ${payload.orderNumber}`,
		html: adminHtml,
		text: `Order cancelled by customer\nOrder Number: ${payload.orderNumber}\nCustomer Name: ${payload.customerName}\nCustomer Phone: ${payload.customerPhone}\nTotal Amount: ${formatMoney(payload.totalAmount)}\nCancellation Reason: ${payload.cancellationReason}\nCancellation Time: ${new Date(payload.cancellationTime).toLocaleString("en-IN")}`
	});
	if (payload.customerEmail) await transporter.sendMail({
		from: `Mana Santha <${fromEmail}>`,
		to: payload.customerEmail,
		subject: `Cancellation Confirmed - Order ${payload.orderNumber}`,
		html: customerHtml,
		text: `Your order ${payload.orderNumber} has been cancelled successfully.\nReason: ${payload.cancellationReason}\nCancelled on: ${new Date(payload.cancellationTime).toLocaleString("en-IN")}`
	});
}
//#endregion
export { sendOrderCancellationEmail, sendOrderNotificationEmail };
