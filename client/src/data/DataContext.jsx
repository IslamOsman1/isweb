import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { defaultContent } from './defaultContent';

const STORAGE_KEY = 'isweb_content_v3';
const API_URL = import.meta.env.VITE_API_URL || '/api';
const DataContext = createContext(null);

const makeId = (prefix) => `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2, 7)}`;

function mergeContent(base, incoming) {
  return { ...base, ...incoming, settings: { ...base.settings, ...(incoming?.settings || {}) }, jobs: incoming?.jobs || base.jobs || [], requests: [] };
}

export const getAdminPassword = () => sessionStorage.getItem('isweb_admin_password') || '';
export const loginAdmin = async (password) => {
  const requests = await api('/requests', { headers: { 'Content-Type': 'application/json', 'x-admin-password': password } });
  if (!Array.isArray(requests)) throw new Error('Invalid login response');
  sessionStorage.setItem('isweb_admin_password', password);
};

async function api(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(getAdminPassword() ? { 'x-admin-password': getAdminPassword() } : {}) },
    ...options,
  });
  const text = await res.text();
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    data = text;
  }
  if (!res.ok) {
    const message = data?.error || data || `API request failed: ${res.status} ${res.statusText}`;
    throw new Error(message);
  }
  return data;
}

export function DataProvider({ children }) {
  const [content, setContent] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return mergeContent(defaultContent, saved || {});
    } catch {
      return { ...defaultContent, requests: [] };
    }
  });
  const [isOnlineDb, setIsOnlineDb] = useState(false);

  useEffect(() => {
    api('/content')
      .then((data) => {
        setIsOnlineDb(true);
        if (data) {
          const merged = mergeContent(defaultContent, data);
          setContent((current) => ({ ...merged, requests: current.requests }));
          localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...merged, requests: [] }));
          setIsOnlineDb(true);
        }
      })
      .catch(() => setIsOnlineDb(false));
  }, []);

  const persist = async (next) => {
    setContent(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...next, requests: [] }));
    try {
      const result = await api('/content', { method: 'PUT', body: JSON.stringify({ ...next, requests: undefined }) });
      if (result) {
        setIsOnlineDb(true);
        console.log('✅ Data saved to MongoDB');
      }
    } catch (error) {
      setIsOnlineDb(false);
      console.warn('⚠️ Failed to save to MongoDB. Data saved locally only.', error.message || error);
    }
  };

  const addItem = (section, item) => persist({ ...content, [section]: [{ ...item, id: makeId(section) }, ...(content[section] || [])] });
  const updateItem = (section, id, patch) => persist({ ...content, [section]: (content[section] || []).map((item) => item.id === id ? { ...item, ...patch } : item) });
  const deleteItem = (section, id) => persist({ ...content, [section]: (content[section] || []).filter((item) => item.id !== id) });
  const updateSettings = (patch) => persist({ ...content, settings: { ...content.settings, ...patch } });
  const addRequest = async (request) => {
    const result = await api('/requests', { method: 'POST', body: JSON.stringify(request) });
    if (!result?.id) throw new Error('The server did not confirm the request');
    return result;
  };
  const loadRequests = useCallback(async () => {
    const requests = await api('/requests');
    if (!Array.isArray(requests)) throw new Error('Invalid requests response');
    setContent((current) => ({ ...current, requests }));
    setIsOnlineDb(true);
  }, []);
  const changeRequestStatus = async (id, status) => {
    await api(`/requests/${encodeURIComponent(id)}`, { method: 'PATCH', body: JSON.stringify({ status }) });
    setContent((current) => ({ ...current, requests: current.requests.map((item) => item.id === id ? { ...item, status } : item) }));
  };
  const removeRequest = async (id) => {
    await api(`/requests/${encodeURIComponent(id)}`, { method: 'DELETE' });
    setContent((current) => ({ ...current, requests: current.requests.filter((item) => item.id !== id) }));
  };

  const uploadImage = async (file) => {
    const toDataUrl = (selectedFile) => new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(selectedFile);
    });
    const fileData = await toDataUrl(file);
    try {
      const result = await api('/upload', { method: 'POST', body: JSON.stringify({ file: fileData, folder: 'isweb-studio' }) });
      return result.url;
    } catch {
      return fileData;
    }
  };

  const value = { content, isOnlineDb, addItem, updateItem, deleteItem, updateSettings, addRequest, loadRequests, changeRequestStatus, removeRequest, uploadImage, persist };
  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export const useSiteData = () => useContext(DataContext);
