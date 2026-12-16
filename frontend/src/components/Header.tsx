interface HeaderProps {
  title: string
  userName: string
  role: 'administrador' | 'alumno'
}

export default function Header({
  title,
  userName,
  role,
}: HeaderProps) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 bg-blue-950 px-6 py-4 text-white shadow-md">
      <div>
        <h1 className="text-2xl font-bold">
          {title}
        </h1>

        <p className="text-sm text-blue-200">
          Gestión académica
        </p>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-700 font-bold">
          {userName.charAt(0).toUpperCase()}
        </div>

        <div>
          <p className="font-medium">{userName}</p>

          <p className="text-xs capitalize text-blue-200">
            {role}
          </p>
        </div>
      </div>
    </header>
  )
}
