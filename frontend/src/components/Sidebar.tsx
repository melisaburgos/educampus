interface MenuItem {
  label: string
  path: string
}

interface SidebarProps {
  items: MenuItem[]
  activePath: string
  onNavigate: (path: string) => void
}

export default function Sidebar({
  items,
  activePath,
  onNavigate,
}: SidebarProps) {
  return (
    <aside className="w-full md:w-64 bg-blue-950 text-white p-4">
      <nav className="space-y-2">
        {items.map((item) => (
          <button
            key={item.path}
            type="button"
            onClick={() => onNavigate(item.path)}
            className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
              activePath === item.path
                ? 'bg-blue-600 font-semibold'
                : 'hover:bg-blue-800'
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </aside>
  )
}