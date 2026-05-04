export default function OptimizerAppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 flex overflow-hidden bg-background">
      {children}
    </div>
  );
}
