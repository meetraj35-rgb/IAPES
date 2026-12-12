import React, { useState, useEffect, useCallback, useRef } from "react";
import { createPortal } from "react-dom";
import supabase from "../config/supabase";
import "../Style/TaskSubmissions.css";

const BUCKET = "task-submissions";
const MAX_BYTES = 6 * 1024 * 1024;
const EXTENSIONS = ["jpg", "jpeg", "png", "webp", "gif", "pdf", "doc", "docx", "xls", "xlsx", "ppt", "pptx", "zip", "txt", "csv", "mp4", "webm"];
const ACCEPT = EXTENSIONS.map(ext => `.${ext}`).join(",");
const EMPTY = { file: null, url: "", remarks: "" };

function safeLink(value) {
  if (!value) return "";
  try {
    const url = new URL(value);
    return ["https:", "http:"].includes(url.protocol) && url.hostname && !url.username && !url.password ? url.href : "";
  } catch { return ""; }
}

// Used by both My Tasks and Admin Tasks & Evaluation Hub.
export default function TaskSubmissions({ taskId, readOnly = false }) {
  const [rows, setRows] = useState([]);
  const [draft, setDraft] = useState(EMPTY);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [downloading, setDownloading] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const inputRef = useRef(null);
  const attemptRef = useRef(null);
  const busyRef = useRef(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const { data, error } = await supabase.from("task_submissions")
        .select("id,file_path,file_name,submission_url,remarks,submitted_at")
        .eq("task_id", taskId).order("submitted_at", { ascending: false });
      if (error) throw error;
      setRows(data || []);
    } catch (err) { setError(err.message || "Unable to load submissions."); }
    finally { setLoading(false); }
  }, [taskId]);
  useEffect(() => { load(); }, [load]);

  function change(key, value) {
    // Changing a draft starts a new submission attempt; retries with no changes reuse it.
    attemptRef.current = null;
    setDraft(previous => ({ ...previous, [key]: value }));
    setMessage("");
    setError("");
  }

  async function submit(e) {
    e.preventDefault();
    if (readOnly || busyRef.current) return;
    const file = draft.file;
    const url = draft.url.trim();
    const remarks = draft.remarks.trim();
    if (!file && !url) { setError("Choose a file or enter a submission link."); return; }
    if (url && (!safeLink(url) || url.length > 2048)) { setError("Enter a valid HTTP or HTTPS link."); return; }
    if (remarks.length > 2000) { setError("Remarks must be 2000 characters or fewer."); return; }
    const ext = file ? file.name.split(".").pop().toLowerCase() : "";
    if (file && (!EXTENSIONS.includes(ext) || file.size === 0 || file.size > MAX_BYTES || file.name.length > 255)) {
      setError("Choose a supported, non-empty file up to 6 MB. Use a ZIP or link for other formats."); return;
    }
    busyRef.current = true;
    setSaving(true); setError(""); setMessage("");
    try {
      const { data: auth, error: authError } = await supabase.auth.getUser();
      if (authError || !auth?.user) throw new Error("Please login again.");
      if (!attemptRef.current || attemptRef.current.uid !== auth.user.id) {
        const id = crypto.randomUUID();
        attemptRef.current = { id, uid: auth.user.id, path: file ? `${auth.user.id}/${taskId}/${id}.${ext}` : null, uploaded: false };
      }
      const attempt = attemptRef.current;
      if (file && !attempt.uploaded) {
        const { error } = await supabase.storage.from(BUCKET).upload(attempt.path, file, { upsert: false });
        if (error) throw error;
        attempt.uploaded = true;
      }
      const { error } = await supabase.rpc("submit_my_task_work", {
        p_submission_id: attempt.id, p_task_id: taskId, p_file_path: attempt.path,
        p_file_name: file?.name || null, p_url: url || null, p_remarks: remarks,
      });
      if (error) throw error;
      attemptRef.current = null;
      setDraft(EMPTY);
      if (inputRef.current) inputRef.current.value = "";
      setMessage("Task work submitted successfully. Admin can now review it.");
      await load();
    } catch (err) {
      setError(`${err.message || "Submission failed."} Retry without changing the form if your file already uploaded.`);
    } finally { setSaving(false); busyRef.current = false; }
  }

  async function download(row) {
    setDownloading(row.id); setError("");
    try {
      const { data, error } = await supabase.storage.from(BUCKET).download(row.file_path);
      if (error) throw error;
      const href = URL.createObjectURL(data);
      const anchor = document.createElement("a");
      anchor.href = href;
      anchor.download = row.file_name || "submission";
      document.body.appendChild(anchor); anchor.click(); anchor.remove();
      setTimeout(() => URL.revokeObjectURL(href), 30000);
    } catch (err) { setError(err.message || "Unable to download file."); }
    finally { setDownloading(null); }
  }

  return (
    <section className="ts-box">
      {!readOnly && <>
        <h3><i className="bi bi-cloud-upload" /> Submit Your Work</h3>
        <form className="ts-form" onSubmit={submit}>
          <label className="ts-field">Upload file (optional)
            <input ref={inputRef} type="file" accept={ACCEPT} disabled={saving} onChange={e => change("file", e.target.files?.[0] || null)} />
          </label>
          <small>Photo, PDF, Office, ZIP, text or video. Maximum 6 MB per file. Use a link for large files.</small>
          <label className="ts-field">Project / submission link (optional)
            <input type="url" placeholder="https://github.com/..." value={draft.url} maxLength={2048} disabled={saving} onChange={e => change("url", e.target.value)} />
          </label>
          <label className="ts-field">Remarks (optional)
            <textarea rows={3} maxLength={2000} placeholder="Describe your work..." value={draft.remarks} disabled={saving} onChange={e => change("remarks", e.target.value)} />
          </label>
          <button className="ts-primary" type="submit" disabled={saving || (!draft.file && !draft.url.trim())}>
            <i className="bi bi-send" /> {saving ? "Submitting..." : "Submit Task"}
          </button>
        </form>
      </>}
      {error && <p className="ts-error" role="alert">{error}</p>}
      {message && <p className="ts-success" role="status">{message}</p>}
      <div className="ts-heading"><h3>Submission History</h3><button type="button" className="ts-secondary" disabled={loading || saving} onClick={load}><i className="bi bi-arrow-clockwise" /> Refresh</button></div>
      {loading ? <p>Loading submissions...</p> : rows.length === 0 ? <p>No submissions yet.</p> : rows.map(row => (
        <article key={row.id} className="ts-record">
          <div className="ts-heading"><strong className="ts-badge">Submitted</strong><small>{new Date(row.submitted_at).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}</small></div>
          {row.file_path && <button type="button" className="ts-secondary" disabled={downloading !== null} onClick={() => download(row)}><i className="bi bi-download" /> {downloading === row.id ? "Downloading..." : row.file_name}</button>}
          {safeLink(row.submission_url) && <a className="ts-link" href={safeLink(row.submission_url)} target="_blank" rel="noopener noreferrer"><i className="bi bi-box-arrow-up-right" /> {row.submission_url}</a>}
          {row.remarks && <p className="ts-remarks">{row.remarks}</p>}
        </article>
      ))}
    </section>
  );
}

export function TaskSubmissionDialog({ task, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
    return () => { if (dialog?.open) dialog.close(); };
  }, []);
  return createPortal(
    <dialog ref={ref} className="ts-dialog" aria-labelledby="ts-dialog-title" onCancel={e => { e.preventDefault(); onClose(); }}>
      <header className="ts-dialog-header"><div><h2 id="ts-dialog-title">Task Submissions</h2><p>{task.title} · {task.intern_name || "Intern"}</p></div><button type="button" className="ts-secondary" aria-label="Close submissions" onClick={onClose}><i className="bi bi-x-lg" /></button></header>
      <TaskSubmissions key={task.id} taskId={task.id} readOnly />
      <footer className="ts-dialog-footer"><button type="button" className="ts-secondary" onClick={onClose}>Close</button></footer>
    </dialog>, document.body
  );
}
