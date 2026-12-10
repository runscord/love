export function SectionTitle({ id, children, hint }: { id: string; children: React.ReactNode; hint?: string }) {
  return (
    <div className="flex flex-col items-center gap-1 text-center">
      <h2 id={id} className="text-balance text-3xl text-primary pixel-text-shadow md:text-4xl">
        {children}
      </h2>
      {hint && <p className="font-serif text-2xl text-muted-foreground">{hint}</p>}
    </div>
  )
}
