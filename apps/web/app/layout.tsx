export const metadata = { title: "OtowebAI", description: "Demo shell v0.1.0" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="id"><body style={{fontFamily:"system-ui",margin:0}}>{children}</body></html>;
}
