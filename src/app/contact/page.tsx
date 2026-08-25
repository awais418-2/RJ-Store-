import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact RJ Store in Iqbal Town, Lahore.",
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-10">
      <h1 className="text-3xl font-bold">Contact RJ Store</h1>
      <p className="mt-3">Location: Iqbal Town, Lahore</p>
      <p>Phone: +92-300-0000000</p>
      <p>Email: rjstore@example.com</p>
      <div className="mt-6 overflow-hidden rounded-2xl border">
        <iframe
          title="Iqbal Town Map"
          src="https://maps.google.com/maps?q=Iqbal%20Town%20Lahore&t=&z=13&ie=UTF8&iwloc=&output=embed"
          className="h-80 w-full"
        />
      </div>
    </main>
  );
}
