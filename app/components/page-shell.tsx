export function PageShell({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <div className="page-shell">{children}</div>;
}
