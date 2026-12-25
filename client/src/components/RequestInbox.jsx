import { useEffect, useState } from 'react';
import { Inbox, RefreshCw, Search, Trash2 } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { useSiteData } from '../data/DataContext';

const statuses = ['new', 'review', 'contacted', 'completed'];
const labels = { ar: ['جديد', 'قيد المراجعة', 'تم التواصل', 'مكتمل'], en: ['New', 'In review', 'Contacted', 'Completed'] };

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
      try { await loadRequests(); if (active) setError(''); }
      catch { if (active) setError(ar ? 'تعذر تحميل الطلبات. تحقق من اتصال قاعدة البيانات وأعد المحاولة.' : 'Unable to load requests. Check the database connection and retry.'); }
      finally { if (active) setLoading(false); }
    };
    refresh();
    const timer = setInterval(refresh, 30000);
    return () => { active = false; clearInterval(timer); };
  }, [loadRequests, ar]);

  const run = async (id, action) => {
    setBusy(id); setError('');
    try { await action(); setConfirmDelete(null); }
    catch { setError(ar ? 'تعذر حفظ التغيير. حاول مرة أخرى.' : 'Could not save this change. Please retry.'); }
    finally { setBusy(null); }
  };
  const requests = (content.requests || []).filter((item) =>
    (filter === 'all' || item.status === filter) &&
    [item.name, item.email, item.service, item.company, item.message].some((value) => (value || '').toLowerCase().includes(search.toLowerCase()))
  );

  return <div className="space-y-5">
    <div className="flex flex-wrap items-center gap-3">
      <label className="relative min-w-0 flex-1"><Search size={18} className="absolute start-3 top-3.5 text-gray-500" /><input aria-label={ar ? 'البحث في الطلبات' : 'Search requests'} placeholder={ar ? 'ابحث بالاسم أو البريد أو المشروع…' : 'Search name, email, or project…'} value={search} onChange={(e) => setSearch(e.target.value)} className="w-full rounded-xl border border-white/10 bg-black/20 py-3 ps-10 pe-3 text-sm" /></label>
      <select aria-label={ar ? 'تصفية الحالة' : 'Filter status'} value={filter} onChange={(e) => setFilter(e.target.value)} className="rounded-xl border border-white/10 bg-[#101a2b] p-3 text-sm"><option value="all">{ar ? 'كل الحالات' : 'All statuses'}</option>{statuses.map((status, i) => <option key={status} value={status}>{labels[lang][i]}</option>)}</select>
      <button disabled={loading} onClick={() => run('refresh', loadRequests)} className="rounded-xl border border-white/10 p-3 disabled:opacity-40" aria-label={ar ? 'تحديث الطلبات' : 'Refresh requests'}><RefreshCw size={18} className={busy === 'refresh' ? 'animate-spin' : ''} /></button>
    </div>
    {error && <p role="alert" className="rounded-xl border border-red-400/20 bg-red-400/10 p-4 text-sm text-red-200">{error}</p>}
    <p className="text-xs text-gray-400">{ar ? 'تحديث تلقائي كل ٣٠ ثانية · ' : 'Refreshes every 30 seconds · '}{requests.length} {ar ? 'طلب' : 'requests'}</p>
    {loading ? <p role="status" className="py-12 text-center text-gray-400">{ar ? 'جاري تحميل الطلبات…' : 'Loading requests…'}</p> : !requests.length ? <div className="rounded-2xl border border-dashed border-white/15 p-12 text-center"><Inbox className="mx-auto mb-4 text-[#77e4d2]" size={32} /><h3 className="font-bold">{ar ? 'لا توجد طلبات لعرضها' : 'No requests to show'}</h3><p className="mt-2 text-sm text-gray-400">{ar ? 'طلبات نموذج التواصل ستظهر هنا بمجرد إرسالها.' : 'Contact form submissions will appear here as they arrive.'}</p></div> : <div className="space-y-4">{requests.map((item) => <article key={item.id} className="rounded-2xl border border-white/10 bg-black/15 p-5">
      <div className="flex flex-wrap items-start justify-between gap-4"><div><h3 className="text-lg font-bold">{item.name}</h3><p dir="ltr" className="mt-1 break-all text-sm text-[#7ddff4]">{item.email}</p><p className="mt-2 text-xs text-gray-500">{item.createdAt ? new Date(item.createdAt).toLocaleString(ar ? 'ar-EG' : 'en-GB') : '—'}</p></div><select aria-label={`${ar ? 'حالة طلب' : 'Status for'} ${item.name}`} value={item.status} disabled={busy === item.id} onChange={(e) => run(item.id, () => changeRequestStatus(item.id, e.target.value))} className="rounded-lg border border-[#77e4d2]/20 bg-[#101f2b] px-3 py-2 text-sm text-[#77e4d2]">{statuses.map((status, i) => <option key={status} value={status}>{labels[lang][i]}</option>)}</select></div>
      <dl className="my-5 grid gap-4 text-sm sm:grid-cols-2 xl:grid-cols-3">{[[ar ? 'الخدمة' : 'Service', item.service], [ar ? 'الشركة' : 'Company', item.company], [ar ? 'الهاتف' : 'Phone', item.phone], [ar ? 'الميزانية' : 'Budget', item.budget], [ar ? 'الموعد المستهدف' : 'Timeline', item.timeline]].filter(([, value]) => value).map(([label, value]) => <div key={label}><dt className="mb-1 text-xs text-gray-500">{label}</dt><dd className="break-words">{value}</dd></div>)}</dl>
      <p className="whitespace-pre-wrap break-words rounded-xl bg-white/[0.03] p-4 text-sm leading-7 text-gray-300">{item.message}</p>
      <div className="mt-4 flex flex-wrap items-center gap-3">{confirmDelete === item.id ? <><span className="text-sm text-red-200">{ar ? 'حذف هذا الطلب نهائيًا؟' : 'Permanently delete this request?'}</span><button disabled={busy === item.id} onClick={() => run(item.id, () => removeRequest(item.id))} className="rounded-lg bg-red-500/20 px-3 py-2 text-sm text-red-200">{ar ? 'تأكيد الحذف' : 'Confirm delete'}</button><button onClick={() => setConfirmDelete(null)} className="px-3 py-2 text-sm">{ar ? 'إلغاء' : 'Cancel'}</button></> : <button onClick={() => setConfirmDelete(item.id)} className="ms-auto flex items-center gap-2 rounded-lg px-3 py-2 text-xs text-red-300 hover:bg-red-500/10"><Trash2 size={14} />{ar ? 'حذف الطلب' : 'Delete request'}</button>}</div>
    </article>)}</div>}
  </div>;
}
