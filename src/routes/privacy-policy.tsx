import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Mana Santa" },
      {
        name: "description",
        content:
          "Learn how Mana Santa collects, uses, stores and protects information used for accounts, orders and delivery.",
      },
    ],
  }),
  component: PrivacyPolicy,
});

const sections = [
  {
    title: "1. Company and contact information",
    content: (
      <>
        <p>
          Mana Santa (మన సంత) is a grocery shopping and delivery platform operated by <strong>CONTALK SOLUTIONS PVT. LTD.</strong>
        </p>
        <p>
          CONTALK SOLUTIONS PVT. LTD. is responsible for operating the Mana Santa website and mobile application and handling personal information as described in this Privacy Policy.
        </p>
        <p>
          <strong>Privacy and customer support contact</strong>
        </p>
        <p>
          Email: <a className="font-medium text-primary underline underline-offset-4" href="mailto:manasanta2026@gmail.com">manasanta2026@gmail.com</a><br />
          Phone: <a className="font-medium text-primary underline underline-offset-4" href="tel:+918099222790">+91 80992 22790</a>
        </p>
        <p>
          <strong>Mana Santa wear house and delivery location</strong><br />
          Uppalapadu, Kamavarapukota, Eluru - 534449, Andhra Pradesh, India.
        </p>
        <p>
          The shop and delivery location listed above is provided for customer and delivery-related purposes. It is not represented as the registered or corporate address of CONTALK SOLUTIONS PVT. LTD.
        </p>
      </>
    ),
  },
  {
    title: "2. Information we collect",
    content: (
      <>
        <p>Depending on how you use Mana Santa, we may collect or process:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Account details such as name, phone number and email address.</li>
          <li>Profile information, including your profile name and phone number.</li>
          <li>Saved delivery addresses, including recipient name, phone number, street/address text, city, state and pincode.</li>
          <li>GPS coordinates and location accuracy when you choose “Use my current location”.</li>
          <li>Cart contents, wishlist selections, orders and order items.</li>
          <li>Payment status and selected payment method. The website currently creates orders with Cash on Delivery.</li>
          <li>Customer support, cancellation and notification communications.</li>
        </ul>
        <p>
          A browser may also provide ordinary technical information through hosting, security or authentication logs. The application source does not contain a public, verified claim that additional analytics or advertising profiles are collected.
        </p>
      </>
    ),
  },
  {
    title: "3. Location and delivery address information",
    content: (
      <>
        <p>
          Location is requested only when you use the current-location feature or permit the app/browser to provide location. GPS coordinates are used to fill or save a delivery address and to determine whether the delivery location is within the configured delivery radius.
        </p>
        <p>
          The website uses browser GPS, Nominatim address/reverse-geocoding and a local village coordinate table for delivery-distance checks. Address text is stored in the saved-address record. If no usable GPS point is provided, address coordinates may be saved as null; the address text can still be stored.
        </p>
        <p>
          The application stores saved address information in Supabase. It also stores an address snapshot with eligible orders. Browser and app local storage may temporarily hold cart or preference data; this does not replace the saved address record in Supabase.
        </p>
      </>
    ),
  },
  {
    title: "4. Accounts and authentication",
    content: (
      <>
        <p>
          Account registration and sign-in are handled through Supabase authentication. The application supports email/password authentication and may use OTP or password-reset features where configured.
        </p>
        <p>
          Authentication details are processed to identify the current user, authorize account data, process carts and place or manage orders. Authentication secrets and passwords are not intended to be stored in website pages or publicly shared mobile configuration.
        </p>
      </>
    ),
  },
  {
    title: "5. Orders, payments and transactions",
    content: (
      <>
        <p>
          When you place an order, the application stores order details, ordered items, quantities, prices, totals, delivery information and the address snapshot associated with the order.
        </p>
        <p>
          Verified checkout behavior records <strong>Cash on Delivery</strong> as the current website payment method, with payment status initially pending. Razorpay integration code exists in the website source, but the application source inspected does not invoke it in the active checkout flow. This policy does not claim that online payments are currently processed unless the active checkout is confirmed by the business.
        </p>
        <p>
          A payment transaction should not be described as collected or processed by Mana Santa unless the relevant backend integration is actually enabled and verified.
        </p>
      </>
    ),
  },
  {
    title: "6. How information is used",
    content: (
      <>
        <p>Information is used to:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Create and maintain customer accounts and profiles.</li>
          <li>Save addresses and calculate or verify delivery availability.</li>
          <li>Create, display, update and cancel orders.</li>
          <li>Coordinate delivery and show order-status information.</li>
          <li>Send order and cancellation notifications to the configured administrator and, for cancellation, to the customer email where available.</li>
          <li>Maintain carts, wishlists and customer preferences.</li>
          <li>Protect the application, prevent abuse and troubleshoot service errors.</li>
        </ul>
      </>
    ),
  },
  {
    title: "7. Third-party services and data sharing",
    content: (
      <>
        <p>The source implementation uses or may contact the following categories of providers:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Supabase:</strong> authentication, database storage and server-side application functions.</li>
          <li><strong>OpenStreetMap/Nominatim:</strong> address and reverse-address geocoding.</li>
          <li><strong>SMTP/Gmail or another configured SMTP provider:</strong> order and cancellation email notifications.</li>
          <li><strong>Hosting/platform providers:</strong> delivery of the website and server functions.</li>
        </ul>
        <p>
          Personal information is shared only as needed for authentication, order processing, delivery notification, geocoding and email delivery, subject to the configuration used by Mana Santa. The source does not verify a separate advertising or analytics processor. Any additional provider should be listed here after confirmation.
        </p>
      </>
    ),
  },
  {
    title: "8. Data security",
    content: (
      <>
        <p>
          The application uses Supabase access controls, authenticated sessions and row-level security policies in the database implementation. Server-only SMTP and service-role credentials are intended to remain outside browser/mobile public configuration.
        </p>
        <p>
          No digital system can guarantee absolute security. Security depends on correct deployment configuration, secret management, account credentials and third-party provider controls.
        </p>
      </>
    ),
  },
  {
    title: "9. Data retention and deletion",
    content: (
      <>
        <p>
          Address, profile, cart, wishlist, order and delivery information is retained in Supabase according to the application’s operational and legal requirements. Exact legal or automated retention periods have not been verified in the source code.
        </p>
        <p>
          Customers may delete their own account from Mana Santa app Settings or from the authenticated <a className="font-medium text-primary underline underline-offset-4" href="https://www.mana-santa.com/delete-account">Delete Account webpage</a>. Signing out or uninstalling the app does not delete the account.
        </p>
        <p>
          Account deletion removes or anonymizes profile information, saved addresses, cart items, wishlist items, notifications, reviews, coupon usage, OTP records and the Supabase login account. An admin or delivery account cannot be deleted through the customer deletion process.
        </p>
        <p>
          Account deletion is blocked while an order is pending, confirmed, packed or out for delivery. Once no active order remains, completed, cancelled or refunded orders may be retained in anonymized form for accounting, fraud prevention, delivery and legal obligations. Retained order records do not retain the customer's name, phone number, email or address snapshot.
        </p>
        <p>
          Customers can also request deletion or correction by email through the privacy contact above. Identity verification may be required before a request is processed.
        </p>
      </>
    ),
  },
  {
    title: "10. User rights and privacy requests",
    content: (
      <>
        <p>
          Subject to identity and verification requirements, you may contact us to request access to or correction of profile/address information, ask questions about order data or request account/profile deletion information.
        </p>
        <p>
          Email privacy requests to{" "}
          <a className="font-medium text-primary underline underline-offset-4" href="mailto:manasanta2026@gmail.com">
            manasanta2026@gmail.com
          </a>
          . The company may need to retain limited records where required for order, accounting, fraud-prevention or delivery purposes.
        </p>
      </>
    ),
  },
  {
    title: "11. Children’s privacy",
    content: (
      <>
        <p>
          Mana Santa does not claim to provide a service directed specifically to children. A minimum age and parental-consent rule has not been verified in the source. Parents or guardians who believe a child has submitted personal information should contact us to have the matter reviewed.
        </p>
      </>
    ),
  },
  {
    title: "12. Changes to this policy",
    content: (
      <>
        <p>
          This policy may be updated when application features, providers or data practices change. The effective date below identifies the current published version. Continued use after an updated policy is published will be subject to the revised policy.
        </p>
      </>
    ),
  },
];

function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <article className="rounded-2xl border border-border bg-card px-5 py-7 shadow-card sm:px-8 sm:py-10 lg:px-12">
          <div className="border-b border-border pb-6">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-primary">Mana Santa</p>
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Privacy Policy</h1>
            <p className="mt-3 text-sm text-muted-foreground">Effective date: December 2, 2026</p>
          </div>

          <div className="mt-8 space-y-9">
            {sections.map((section) => (
              <section key={section.title} className="scroll-mt-24">
                <h2 className="text-xl font-bold text-foreground sm:text-2xl">{section.title}</h2>
                <div className="mt-3 space-y-3 text-sm leading-7 text-foreground/90 sm:text-[15px]">
                  {section.content}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-border pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
            <Link to="/" className="font-medium text-primary underline underline-offset-4">
              Return to Mana Santa
            </Link>
            <a className="text-muted-foreground hover:text-primary" href="https://www.mana-santa.com">
              www.mana-santa.com
            </a>
          </div>
        </article>
      </main>
    </div>
  );
}
