import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

const clerkPublishableKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;
const hasValidClerkKey =
  clerkPublishableKey &&
  clerkPublishableKey.startsWith("pk_") &&
  !clerkPublishableKey.includes("placeholder");

const isPublicRoute = createRouteMatcher([
  "/",
  "/about",
  "/resume",
  "/projects",
  "/research",
  "/services",
  "/contact",
  "/expertmind(.*)",
  "/complaints(.*)",
  "/blog(.*)",
  "/media(.*)",
  "/get-quote",
  "/api/services",
  "/api/tickets(.*)",
  "/api/leads",
  "/api/proposals(.*)",
  "/api/contact",
  "/api/chatbot(.*)",
  "/api/research/download(.*)",
  "/api/posts",
  "/api/webhooks(.*)",
]);

const isAdminRoute = createRouteMatcher(["/admin(.*)"]);

const isClientRoute = createRouteMatcher(["/portal(.*)"]);

export default hasValidClerkKey
  ? clerkMiddleware(async (auth, req) => {
      if (isAdminRoute(req)) {
        await auth.protect({
          role: "org:admin",
        });
      }

      if (isClientRoute(req)) {
        await auth.protect();
      }

      if (!isPublicRoute(req) && !isAdminRoute(req) && !isClientRoute(req)) {
        await auth.protect();
      }
    })
  : () => NextResponse.next();

export const config = {
  matcher: [
    "/((?!_next|static|favicon.ico|fonts|images).*)",
  ],
};
