export default function Footer() {
  return (
    <footer id="footer" className="border-t border-white/10 bg-black px-6 py-10 text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-8 text-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-lg font-semibold text-white">Batnkitty Porto</p>
          <p className="mt-2 max-w-md text-neutral-500">
            Software development, AI integration, and digital product engineering for ambitious teams.
          </p>
        </div>

        <div className="space-y-2 text-right text-neutral-400">
          <p>hello@batnkitty.dev</p>
          <p>© 2026 Batnkitty Porto. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
