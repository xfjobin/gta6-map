/**
 * "My Categories": save the filters that are on right now under a name, then apply them in one tap.
 * Saved in this browser, like the other filters.
 */

import { useState } from 'react';
import { useI18n } from '../i18n';
import type { SavedView } from '../hooks/useMapState';

interface MyCategoriesProps {
  views: readonly SavedView[];
  activeId: string | null;
  onSave: (name: string) => void;
  onApply: (id: string) => void;
  onRename: (id: string, name: string) => void;
  onDelete: (id: string) => void;
}

export function MyCategories({ views, activeId, onSave, onApply, onRename, onDelete }: MyCategoriesProps) {
  const { locale } = useI18n();
  const en = locale === 'en';
  const [naming, setNaming] = useState(false);
  const [draft, setDraft] = useState('');
  const [editing, setEditing] = useState(false);
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameDraft, setRenameDraft] = useState('');

  const submitNew = () => {
    if (draft.trim()) onSave(draft);
    setDraft('');
    setNaming(false);
  };
  const submitRename = () => {
    if (renamingId && renameDraft.trim()) onRename(renamingId, renameDraft);
    setRenamingId(null);
  };

  const inputClass =
    'h-7 min-w-0 flex-1 rounded-md border border-white/15 bg-black/30 px-2 text-[13px] text-[var(--text-primary)] outline-none focus:border-[var(--accent-sky)]';
  const smallBtn = 'hud-transition text-[13px] hover:underline';

  return (
    <div>
      <div className="flex items-center justify-between gap-2">
        <span className="menu-heading text-[15px]">{en ? 'My Categories' : '我的分类'}</span>
        <span className="flex items-center gap-3">
          {views.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setEditing((v) => !v);
                setRenamingId(null);
              }}
              className={`${smallBtn} text-[var(--text-muted)]`}
            >
              {editing ? (en ? 'Done' : '完成') : en ? 'Edit' : '编辑'}
            </button>
          )}
          {!naming && (
            <button type="button" onClick={() => setNaming(true)} className={`${smallBtn} text-[var(--accent-sky)]`}>
              {en ? 'Save current' : '保存当前'}
            </button>
          )}
        </span>
      </div>

      {naming && (
        <form
          className="mt-2 flex items-center gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            submitNew();
          }}
        >
          <input
            autoFocus
            value={draft}
            maxLength={40}
            onChange={(event) => setDraft(event.target.value)}
            placeholder={en ? 'Name, e.g. Drug runs' : '名称'}
            aria-label={en ? 'Name for this category' : '分类名称'}
            className={inputClass}
          />
          <button type="submit" className={`${smallBtn} font-semibold text-[var(--accent-sky)]`}>
            {en ? 'Save' : '保存'}
          </button>
          <button
            type="button"
            onClick={() => {
              setNaming(false);
              setDraft('');
            }}
            className={`${smallBtn} text-[var(--text-muted)]`}
          >
            {en ? 'Cancel' : '取消'}
          </button>
        </form>
      )}

      {views.length === 0 && !naming && (
        <p className="mt-1 text-[12px] leading-snug text-[var(--text-muted)]">
          {en
            ? 'Set the filters you want, then Save current to keep them as your own category.'
            : '设置好筛选后，点“保存当前”存为自己的分类。'}
        </p>
      )}

      {views.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {views.map((view) =>
            renamingId === view.id ? (
              <form
                key={view.id}
                className="flex w-full items-center gap-2"
                onSubmit={(event) => {
                  event.preventDefault();
                  submitRename();
                }}
              >
                <input
                  autoFocus
                  value={renameDraft}
                  maxLength={40}
                  onChange={(event) => setRenameDraft(event.target.value)}
                  aria-label={en ? 'New name' : '新名称'}
                  className={inputClass}
                />
                <button type="submit" className={`${smallBtn} font-semibold text-[var(--accent-sky)]`}>
                  {en ? 'Save' : '保存'}
                </button>
              </form>
            ) : (
              <span key={view.id} className="inline-flex items-center gap-1">
                <button
                  type="button"
                  aria-pressed={activeId === view.id}
                  onClick={() => (editing ? (setRenamingId(view.id), setRenameDraft(view.name)) : onApply(view.id))}
                  className={`hud-transition h-8 rounded-full border px-3.5 text-[13px] font-bold ${
                    activeId === view.id
                      ? 'border-transparent bg-[var(--accent-primary)] text-[var(--menu-ink)]'
                      : 'border-white/15 bg-white/[0.06] text-[var(--text-primary)] hover:bg-white/[0.12]'
                  }`}
                  title={editing ? (en ? 'Rename' : '重命名') : undefined}
                >
                  {view.name}
                  {editing && <span className="ml-1 text-[var(--text-muted)]">✎</span>}
                </button>
                {editing && (
                  <button
                    type="button"
                    onClick={() => onDelete(view.id)}
                    aria-label={en ? `Delete ${view.name}` : `删除${view.name}`}
                    className="hud-transition flex h-6 w-6 items-center justify-center rounded-full text-[14px] text-[var(--text-muted)] hover:bg-white/[0.1] hover:text-[#ff6b6b]"
                  >
                    ×
                  </button>
                )}
              </span>
            ),
          )}
        </div>
      )}
    </div>
  );
}
