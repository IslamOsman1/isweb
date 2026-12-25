import { useEffect, useState } from 'react';
import { Download, Inbox, Mail, Phone, RefreshCw, Search, Trash2 } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { useSiteData } from '../data/DataContext';

const statuses = ['new', 'review', 'contacted', 'completed'];
const labels = {
  ar: ['جديد', 'قيد المراجعة', 'تم التواصل', 'مكتمل'],
  en: ['New', 'In review', 'Contacted', 'Completed'],
};

const statusBadgeStyle = {
  new: 'border-sky-400/40 bg-sky-500/15 text-sky-300',
  review: 'border-amber-400/40 bg-amber-500/15 text-amber-300',
  contacted: 'border-cyan-400/40 bg-cyan-500/15 text-cyan-300',
  completed: 'border-[#7ce832]/45 bg-[#7ce832]/15 text-[#7ce832]',
};

export default function RequestInbox() {
  const { lang } = useLanguage();
  const ar = lang === 'ar';
  const { content, loadRequests, changeRequestStatus, removeRequest } = useSiteData();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(null);
  const [error, setError] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(null);

  useEffect(() => {
    let active = true;
    const refresh = async () => {
      try {
        await loadRequests();
        if (active) setError('');
      } catch {
        if (active) {
          setError(
            ar
              ? 'تعذر تحميل الطلبات. تحقق من اتصال قاعدة البيانات وأعد المحاولة.'
              : 'Unable to load requests. Check the database connection and retry.'
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    refresh();
    const timer = setInterval(refresh, 30000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [loadRequests, ar]);

  const run = async (id, action) => {
    setBusy(id);
    setError('');
    try {
      await action();
      setConfirmDelete(null);
    } catch {
      setError(ar ? 'تعذر حفظ التغيير. حاول مرة أخرى.' : 'Could not save this change. Please retry.');
    } finally {
      setBusy(null);
    }
  };

  const requests = (content.requests || []).filter(
    (item) =>
      (filter === 'all' || item.status === filter) &&
      [item.name, item.email, item.service, item.company, item.message].some((value) =>
        (value || '').toLowerCase().includes(search.toLowerCase())
      )
  );

  const exportCsv = () => {
    const headers = ['ID', 'Name', 'Email', 'Phone', 'Company', 'Service', 'Budget', 'Timeline', 'Status', 'CreatedAt', 'Message'];
    const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const rows = [
      headers.join(','),
      ...requests.map((r) =>
        [r.id, r.name, r.email, r.phone, r.company, r.service, r.budget, r.timeline, r.status, r.createdAt, r.message]
          .map(esc)
          .join(',')
      ),
    ];
    const blob = new Blob([`\uFEFF${rows.join('\n')}`], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `isweb-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <label className="relative min-w-0 flex-1">
          <Search size={17} className="absolute start-3.5 top-3.5 text-slate-500" />
          <input
            aria-label={ar ? 'البحث في الطلبات' : 'Search requests'}
            placeholder={ar ? 'ابحث بالاسم أو البريد أو المشروع…' : 'Search name, email, or project…'}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-slate-800 bg-[#050810] py-3 ps-10 pe-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
          />
        </label>
        <select
          aria-label={ar ? 'تصفية الحالة' : 'Filter status'}
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="rounded-xl border border-slate-800 bg-[#050810] px-3.5 py-3 text-sm text-white focus:outline-none focus:border-cyan-400"
        >
          <option value="all">{ar ? 'كل الحالات' : 'All statuses'}</option>
          {statuses.map((status, i) => (
            <option key={status} value={status}>
              {labels[lang][i]}
            </option>
          ))}
        </select>
        <button
          type="button"
          disabled={loading || !requests.length}
          onClick={exportCsv}
          className="inline-flex items-center gap-1.5 rounded-xl border border-sky-400/30 bg-sky-500/12 hover:bg-sky-500/20 px-3.5 py-3 text-xs font-bold text-sky-300 disabled:opacity-40"
        >
          <Download size={15} />
          <span>{ar ? 'تصدير CSV' : 'Export CSV'}</span>
        </button>
        <button
          type="button"
          disabled={loading}
          onClick={() => run('refresh', loadRequests)}
          className="rounded-xl border border-slate-800 bg-[#050810] hover:border-cyan-400 p-3 text-slate-300 disabled:opacity-40"
          aria-label={ar ? 'تحديث الطلبات' : 'Refresh requests'}
        >
          <RefreshCw size={17} className={busy === 'refresh' ? 'animate-spin' : ''} />
        </button>
      </div>

      {error && (
        <p role="alert" className="rounded-xl border border-red-400/25 bg-red-500/10 p-4 text-sm text-red-200">
          {error}
        </p>
      )}

      <p className="text-xs text-slate-400">
        {ar ? 'تحديث تلقائي كل 30 ثانية · ' : 'Auto-refreshes every 30s · '}
        <strong className="text-sky-300">{requests.length}</strong> {ar ? 'طلب' : 'requests'}
      </p>

      {loading ? (
        <p role="status" className="py-12 text-center text-slate-400">
          {ar ? 'جاري تحميل الطلبات…' : 'Loading requests…'}
        </p>
      ) : !requests.length ? (
        <div className="rounded-2xl border border-dashed border-slate-700/80 p-12 text-center bg-[#070c17]/60">
          <Inbox className="mx-auto mb-4 text-[#7ce832]" size={34} />
          <h3 className="font-bold text-white">{ar ? 'لا توجد طلبات لعرضها' : 'No requests to show'}</h3>
          <p className="mt-2 text-sm text-slate-400">
            {ar ? 'طلبات نموذج التواصل ستظهر هنا فور إرسالها.' : 'Incoming contact inquiries will appear here immediately.'}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {requests.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-slate-800 bg-[#070c17] p-5 hover:border-sky-400/30 transition-colors"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-white">{item.name}</h3>
                  <div className="mt-1.5 flex flex-wrap items-center gap-4 text-xs">
                    <a
                      href={`mailto:${item.email}`}
                      dir="ltr"
                      className="inline-flex items-center gap-1.5 text-sky-300 hover:text-[#7ce832] break-all"
                    >
                      <Mail size={13} />
                      <span>{item.email}</span>
                    </a>
                    {item.phone && (
                      <a
                        href={`tel:${item.phone}`}
                        dir="ltr"
                        className="inline-flex items-center gap-1.5 text-slate-300 hover:text-[#7ce832]"
                      >
                        <Phone size={13} />
                        <span>{item.phone}</span>
                      </a>
                    )}
                  </div>
                  <p className="mt-2 text-[11px] text-slate-500">
                    {item.createdAt ? new Date(item.createdAt).toLocaleString(ar ? 'ar-EG' : 'en-GB') : '—'}
                  </p>
                </div>

                <select
                  aria-label={`${ar ? 'حالة طلب' : 'Status for'} ${item.name}`}
                  value={item.status}
                  disabled={busy === item.id}
                  onChange={(e) => run(item.id, () => changeRequestStatus(item.id, e.target.value))}
                  className={`rounded-xl border px-3 py-2 text-xs font-bold focus:outline-none ${
                    statusBadgeStyle[item.status] || statusBadgeStyle.new
                  }`}
                >
                  {statuses.map((status, i) => (
                    <option key={status} value={status} className="bg-[#0a101f] text-white">
                      {labels[lang][i]}
                    </option>
                  ))}
                </select>
              </div>

              <dl className="my-4 grid gap-3 text-xs sm:grid-cols-2 xl:grid-cols-4">
                {[
                  [ar ? 'الخدمة' : 'Service', item.service],
                  [ar ? 'الشركة' : 'Company', item.company],
                  [ar ? 'الميزانية' : 'Budget', item.budget],
                  [ar ? 'الموعد المستهدف' : 'Timeline', item.timeline],
                ]
                  .filter(([, value]) => value)
                  .map(([label, value]) => (
                    <div key={label} className="rounded-xl bg-white/[0.03] border border-slate-800/80 px-3 py-2">
                      <dt className="text-[10px] text-slate-500 mb-0.5">{label}</dt>
                      <dd className="text-slate-200 font-semibold break-words">{value}</dd>
                    </div>
                  ))}
              </dl>

              <p className="whitespace-pre-wrap break-words rounded-xl bg-[#050810] border border-slate-800/90 p-4 text-sm leading-7 text-slate-300">
                {item.message}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                {confirmDelete === item.id ? (
                  <>
                    <span className="text-xs text-red-200">
                      {ar ? 'حذف هذا الطلب نهائيًا؟' : 'Permanently delete this request?'}
                    </span>
                    <button
                      type="button"
                      disabled={busy === item.id}
                      onClick={() => run(item.id, () => removeRequest(item.id))}
                      className="rounded-lg bg-red-500/20 border border-red-400/30 px-3 py-1.5 text-xs font-bold text-red-200"
                    >
                      {ar ? 'تأكيد الحذف' : 'Confirm delete'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(null)}
                      className="px-3 py-1.5 text-xs text-slate-400 hover:text-white"
                    >
                      {ar ? 'إلغاء' : 'Cancel'}
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(item.id)}
                    className="ms-auto flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs text-red-300 hover:bg-red-500/10"
                  >
                    <Trash2 size={14} />
                    <span>{ar ? 'حذف الطلب' : 'Delete request'}</span>
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
