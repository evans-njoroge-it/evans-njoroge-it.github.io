import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-8 text-center font-sans">
      <div className="max-w-md">
        <h1 className="text-9xl font-extrabold text-blue-600 opacity-20">404</h1>
        <div className="relative -mt-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Page Not Found</h2>
          <p className="text-slate-600 mb-8 leading-relaxed">
            Oops! It looks like you've followed a broken link or entered a URL that doesn't exist on Evans' portfolio.
          </p>
          <Link 
            href="/" 
            className="inline-block bg-slate-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-600 transition-all shadow-lg active:scale-95"
          >
            Return to Home Base
          </Link>
        </div>
      </div>
    </div>
  );
}