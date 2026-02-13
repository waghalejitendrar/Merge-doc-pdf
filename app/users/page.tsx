import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100 py-2">
      <Link href={'/admin'}>Admin Home</Link>
      <Link href={'/users'}>User Home</Link>
      <Link href={'/shopping'}>Shopping Home</Link>
    
      <p>Please enter your credentials to log in.</p>
    </div>
  );
}   