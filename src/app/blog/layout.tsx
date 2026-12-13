import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";

export default function BlogLayout({ children }: LayoutProps<"/blog">) {
  return (
    <>
      <Navbar />
      <main id="main" className="relative">
        {/* soft sky wash behind the top of every blog page */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(60%_80%_at_50%_0%,rgb(156_185_242/0.45),transparent_70%)]"
        />
        {children}
      </main>
      <Footer />
    </>
  );
}
