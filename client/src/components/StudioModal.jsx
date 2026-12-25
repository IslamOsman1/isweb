import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

export default function StudioModal({ title, onClose, children }) {
  const ref = useRef(null);
  const { lang } = useLanguage();
  useEffect(() => {
    const dialog = ref.current;
    const previous = document.activeElement;
    const overflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => { dialog.close(); document.body.style.overflow = overflow; previous?.focus(); };
  }, []);
  return createPortal(<dialog ref={ref} className="studio-modal" aria-labelledby="studio-dialog-title" onCancel={(event) => { event.preventDefault(); onClose(); }} onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}><div className="modal-content"><div className="modal-header"><h2 id="studio-dialog-title">{title}</h2><button onClick={onClose} aria-label={lang === 'ar' ? 'إغلاق' : 'Close'}><X size={22} /></button></div>{children}</div></dialog>, document.body);
}