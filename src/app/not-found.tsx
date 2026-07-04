import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center p-6" data-theme="night">
      <div className="text-center max-w-md">
        <div className="text-8xl font-black text-primary/20 mb-2 select-none">404</div>
        <h1 className="text-2xl font-bold mb-2">Page not found</h1>
        <p className="text-base-content/50 text-sm mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="flex gap-3 justify-center">
          <Link href="/dashboard" className="btn btn-primary">
            Go to Dashboard
          </Link>
          <Link href="/reports" className="btn btn-ghost">
            View Reports
          </Link>
        </div>
      </div>
    </div>
  );
}
