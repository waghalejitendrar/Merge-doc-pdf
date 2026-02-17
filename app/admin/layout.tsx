export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      <h2 className="text-xl font-bold p-4 border-b">Admin Panel</h2>
      {children}
    </div>
  );
}
