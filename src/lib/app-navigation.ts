export function navigateToAppRoute(
  windowLike: Pick<Window, "history" | "location" | "dispatchEvent">,
  target: string,
): string {
  const normalizedTarget = target.startsWith("/") ? target : `/${target}`;
  const nextUrl = new URL(normalizedTarget, windowLike.location.origin || "http://localhost");
  const nextPath = `${nextUrl.pathname}${nextUrl.search}`;

  windowLike.history.pushState({}, "", nextPath);

  const event = typeof PopStateEvent === "function"
    ? new PopStateEvent("popstate")
    : ({ type: "popstate" } as Event);

  windowLike.dispatchEvent(event);

  return nextPath;
}
