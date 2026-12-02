import { a as supabase, n as getRememberMePreference, r as resetSupabaseClient, t as clearSupabaseAuthStorage } from "./client-CgxpJSBq.js";
import { createContext, useContext, useEffect, useState } from "react";
import { jsx } from "react/jsx-runtime";
//#region src/lib/auth.tsx
var Ctx = createContext({
	session: null,
	user: null,
	isAdmin: false,
	loading: true,
	signOut: async () => {}
});
function AuthProvider({ children }) {
	const [session, setSession] = useState(null);
	const [isAdmin, setIsAdmin] = useState(false);
	const [loading, setLoading] = useState(true);
	const checkAdminRole = async (user) => {
		try {
			const { data } = await supabase.from("user_roles").select("role").eq("user_id", user.id).eq("role", "admin").maybeSingle();
			if (data) {
				setIsAdmin(true);
				return;
			}
			if (user.user_metadata?.role === "admin") {
				setIsAdmin(true);
				try {
					await supabase.from("user_roles").insert({
						user_id: user.id,
						role: "admin"
					});
				} catch {}
				return;
			}
			setIsAdmin(false);
		} catch {
			const metaRole = user.user_metadata?.role;
			setIsAdmin(metaRole === "admin");
		}
	};
	useEffect(() => {
		resetSupabaseClient(getRememberMePreference());
		let isMounted = true;
		const syncSession = async () => {
			const { data } = await supabase.auth.getSession();
			if (!isMounted) return;
			setSession(data.session);
			setLoading(false);
			if (data.session?.user) checkAdminRole(data.session.user);
		};
		syncSession();
		const { data: sub } = supabase.auth.onAuthStateChange((_event, s) => {
			if (!isMounted) return;
			setSession(s);
			setLoading(false);
			if (s?.user) checkAdminRole(s.user);
			else setIsAdmin(false);
		});
		return () => {
			isMounted = false;
			try {
				if (sub && sub.subscription && typeof sub.subscription.unsubscribe === "function") sub.subscription.unsubscribe();
			} catch (e) {
				console.warn("Failed to unsubscribe auth listener", e);
			}
		};
	}, []);
	const signOut = async () => {
		try {
			await supabase.auth.signOut();
		} finally {
			clearSupabaseAuthStorage();
			setSession(null);
			setIsAdmin(false);
		}
	};
	return /* @__PURE__ */ jsx(Ctx.Provider, {
		value: {
			session,
			user: session?.user ?? null,
			isAdmin,
			loading,
			signOut
		},
		children
	});
}
var useAuth = () => useContext(Ctx);
//#endregion
export { useAuth as n, AuthProvider as t };
