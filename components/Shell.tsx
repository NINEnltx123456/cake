export default function Shell({ title, children, footer }: { title: React.ReactNode; children: React.ReactNode; footer?: React.ReactNode }) {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-[430px] flex-col px-3 pb-6 pt-4">
      <div className="flex flex-1 flex-col overflow-hidden rounded-[28px] border-2 border-stvc-gold bg-stvc-cream shadow-2xl">
        <header className="bg-stvc-green px-5 py-4 text-center text-white border-b-4 border-stvc-gold">
          {title}
        </header>
        <div className="flex-1 px-5 py-5">{children}</div>
        {footer && <div className="px-5 pb-5">{footer}</div>}
      </div>
    </main>
  );
}
