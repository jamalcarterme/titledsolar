import Link from 'next/link';
export default function NotFound() {
  return (
    <div className="wrap py-32 text-center">
      <h1 className="mb-4 text-3xl font-bold">Page not found</h1>
      <Link href="/" className="btn-primary">Back to home</Link>
    </div>
  );
}
