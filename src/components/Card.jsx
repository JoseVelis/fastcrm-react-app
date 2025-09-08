export default function Card({ title, children, actions }) {
  return (
    <div className="rounded-lg border bg-white shadow-sm">
      {title || actions ? (
        <div className="flex items-center justify-between border-b px-4 py-2">
          <h3 className="text-sm font-medium text-slate-800">{title}</h3>
          <div className="flex items-center gap-2">{actions}</div>
        </div>
      ) : null}
      <div className="p-4">{children}</div>
    </div>
  )
}


