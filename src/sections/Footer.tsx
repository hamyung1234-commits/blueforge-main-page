export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-bf-950 py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center text-sm text-bf-400">
        <p>© {new Date().getFullYear()} Blueforge AI. All rights reserved.</p>
      </div>
    </footer>
  )
}
