import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-background flex items-center justify-center px-5">
      <div className="text-center max-w-lg">
        <p className="font-mono text-xs uppercase tracking-widest text-secondary-text mb-8">
          404 — Page Not Found
        </p>
        <h1 className="heading-1 text-primary-text mb-5">Page not found.</h1>
        <p className="body-lg text-secondary-text mb-12">
          The page you are looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/" className="btn-primary">
            Return Home <ArrowRight size={15} />
          </Link>
          <Link href="/products" className="btn-secondary">
            Browse Products <ArrowRight size={15} />
          </Link>
          <Link href="/contact" className="btn-ghost">
            Contact Us <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </main>
  );
}
