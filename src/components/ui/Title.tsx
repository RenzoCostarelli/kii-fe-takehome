export default function Title({ children }: { children: React.ReactNode }) {
  return (
    <h1 className="text-xl font-medium text-neutral-200 flex items-center gap-2">
      {children}
    </h1>
  );
}
