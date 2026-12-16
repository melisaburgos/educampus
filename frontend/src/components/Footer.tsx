interface FooterProps {
  appName: string
  version: string
}

export default function Footer({
  appName,
  version,
}: FooterProps) {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-blue-950 text-slate-300 px-6 py-4 border-t border-blue-800">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-2 text-sm">
        <p>
          © {year} {appName}. Todos los derechos reservados.
        </p>

        <p>Versión {version}</p>
      </div>
    </footer>
  )
}