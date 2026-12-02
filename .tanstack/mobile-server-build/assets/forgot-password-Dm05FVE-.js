import { t as Button } from "./button-BvGaYObg.js";
import { t as Input } from "./input-Ceah8uUG.js";
import { t as Label } from "./label-CWAXRbd-.js";
import { n as Header, t as Footer } from "./Footer-DtqeTU_L.js";
import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { toast } from "sonner";
import { Leaf, Loader2 } from "lucide-react";
//#region src/routes/forgot-password.tsx?tsr-split=component
function ForgotPasswordPage() {
	const navigate = useNavigate();
	const [phone, setPhone] = useState("");
	const [fullName, setFullName] = useState("");
	const [newPassword, setNewPassword] = useState("");
	const [confirmPassword, setConfirmPassword] = useState("");
	const [loading, setLoading] = useState(false);
	const handleResetPassword = async (e) => {
		e.preventDefault();
		if (phone.replace(/\D/g, "").length !== 10) {
			toast.error("Please enter a valid 10-digit phone number");
			return;
		}
		if (!fullName.trim()) {
			toast.error("Please enter your full name");
			return;
		}
		if (newPassword.length < 6) {
			toast.error("Password must be at least 6 characters");
			return;
		}
		if (newPassword !== confirmPassword) {
			toast.error("Passwords do not match");
			return;
		}
		setLoading(true);
		try {
			const result = await (await import("./resetPasswordByPhone.functions-DFIl2QL2.js")).resetPasswordByPhone({ data: {
				phone,
				fullName,
				newPassword
			} });
			if (!result || result.success === false) {
				toast.error(result?.error || "Failed to reset password");
				return;
			}
			toast.success("Password updated successfully. Please sign in with your new password.");
			navigate({ to: "/auth" });
		} catch (error) {
			toast.error(error?.message || "Reset failed");
		} finally {
			setLoading(false);
		}
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "min-h-screen bg-gradient-fresh flex flex-col justify-between",
		children: [
			/* @__PURE__ */ jsx(Header, {}),
			/* @__PURE__ */ jsx("main", {
				className: "container mx-auto flex items-center justify-center px-4 py-12",
				children: /* @__PURE__ */ jsxs("div", {
					className: "w-full max-w-md rounded-2xl border bg-card p-8 shadow-glow",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "mb-6 flex flex-col items-center text-center",
						children: [
							/* @__PURE__ */ jsx("div", {
								className: "mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-glow",
								children: /* @__PURE__ */ jsx(Leaf, { className: "h-7 w-7" })
							}),
							/* @__PURE__ */ jsx("h1", {
								className: "text-2xl font-bold",
								children: "Reset Password"
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mt-1 text-sm text-muted-foreground",
								children: "Use your registered phone number and full name to update your password."
							})
						]
					}), /* @__PURE__ */ jsxs("form", {
						onSubmit: handleResetPassword,
						className: "space-y-4",
						children: [
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(Label, {
								htmlFor: "reset-phone",
								className: "text-xs font-semibold uppercase text-muted-foreground",
								children: "Phone Number *"
							}), /* @__PURE__ */ jsx(Input, {
								id: "reset-phone",
								type: "tel",
								value: phone,
								onChange: (e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10)),
								placeholder: "9876543210",
								className: "mt-1"
							})] }),
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(Label, {
								htmlFor: "reset-name",
								className: "text-xs font-semibold uppercase text-muted-foreground",
								children: "Full Name *"
							}), /* @__PURE__ */ jsx(Input, {
								id: "reset-name",
								type: "text",
								value: fullName,
								onChange: (e) => setFullName(e.target.value),
								placeholder: "Your full name",
								className: "mt-1"
							})] }),
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(Label, {
								htmlFor: "reset-newpass",
								className: "text-xs font-semibold uppercase text-muted-foreground",
								children: "New Password *"
							}), /* @__PURE__ */ jsx(Input, {
								id: "reset-newpass",
								type: "password",
								value: newPassword,
								onChange: (e) => setNewPassword(e.target.value),
								placeholder: "Minimum 6 characters",
								className: "mt-1"
							})] }),
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(Label, {
								htmlFor: "reset-confpass",
								className: "text-xs font-semibold uppercase text-muted-foreground",
								children: "Confirm Password *"
							}), /* @__PURE__ */ jsx(Input, {
								id: "reset-confpass",
								type: "password",
								value: confirmPassword,
								onChange: (e) => setConfirmPassword(e.target.value),
								placeholder: "Re-enter new password",
								className: "mt-1"
							})] }),
							/* @__PURE__ */ jsxs(Button, {
								type: "submit",
								disabled: loading,
								className: "w-full rounded-full py-5 text-base font-semibold",
								children: [loading ? /* @__PURE__ */ jsx(Loader2, { className: "mr-2 h-4 w-4 animate-spin" }) : null, "Reset Password"]
							}),
							/* @__PURE__ */ jsx("div", {
								className: "text-center",
								children: /* @__PURE__ */ jsx(Link, {
									to: "/auth",
									className: "text-sm text-primary underline",
									children: "Back to Sign In"
								})
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ jsx(Footer, {})
		]
	});
}
//#endregion
export { ForgotPasswordPage as component };
