// OWNER: ស្រិល ម៉េងទី ONLY — ហាម ភិរ៉ាក់នាន់ កែ ឬ លុប!
// TODO (ម៉េងទី): សរសេរ Sidebar បំបែក Role TEACHER / ADMIN + ប៊ូតុងភាសា ខ្មែរ|EN (Style 9 Ocean Blue)
export default function Layout({ children, title = 'SmartAttend' }) {
  return (
    <div className="min-h-screen bg-[#F0F9FF] p-6">
      <header className="mb-6 flex items-center justify-between rounded-2xl bg-white p-4 shadow-sm border border-sky-200">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="SmartAttend" className="h-9 w-9 rounded-lg" />
          <h1 className="text-lg font-bold text-[#0C4A6E]">{title}</h1>
        </div>
      </header>
      <main>{children}</main>
    </div>
  );
}
