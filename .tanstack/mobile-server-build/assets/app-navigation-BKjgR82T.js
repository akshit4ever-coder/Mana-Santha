//#region src/lib/app-navigation.ts
function navigateToAppRoute(windowLike, target) {
	const normalizedTarget = target.startsWith("/") ? target : `/${target}`;
	const nextUrl = new URL(normalizedTarget, windowLike.location.origin || "http://localhost");
	const nextPath = `${nextUrl.pathname}${nextUrl.search}`;
	windowLike.history.pushState({}, "", nextPath);
	const event = typeof PopStateEvent === "function" ? new PopStateEvent("popstate") : { type: "popstate" };
	windowLike.dispatchEvent(event);
	return nextPath;
}
//#endregion
export { navigateToAppRoute as t };
