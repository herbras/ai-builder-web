interface MaterialTableProps {
  items: { title: string; format: string; duration: string }[];
}

export default function MaterialTable({ items }: MaterialTableProps) {
  return (
    <div className="my-6 overflow-hidden rounded-2xl bg-white/80 dark:bg-neutral-900/70 shadow-beautiful-sm border border-neutral-200/70 dark:border-neutral-800">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-neutral-900 dark:bg-neutral-800 text-white">
            <th className="px-4 py-3 text-left font-semibold">Materi</th>
            <th className="px-4 py-3 text-left font-semibold">Format</th>
            <th className="px-4 py-3 text-right font-semibold">Durasi</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, i) => (
            <tr key={i} className="border-b border-neutral-100 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-800/50 transition-colors">
              <td className="px-4 py-3 font-medium text-neutral-900 dark:text-neutral-100">{item.title}</td>
              <td className="px-4 py-3">
                <span className="inline-block rounded-full bg-neutral-100 dark:bg-neutral-800 px-2.5 py-0.5 text-xs font-medium text-neutral-600 dark:text-neutral-400">
                  {item.format}
                </span>
              </td>
              <td className="px-4 py-3 text-right text-neutral-500 dark:text-neutral-400">{item.duration}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
