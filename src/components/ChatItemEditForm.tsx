import type { ChatItemEditFormProps } from './types';

export default function ChatItemEditForm({
  isActive,
  editValue,
  onEditValueChange,
  onKeyDown,
  onSave,
  isUpdating,
  inputRef,
}: ChatItemEditFormProps) {
  return (
    <li>
      <div className={`flex flex-col gap-1 px-4 py-3 ${isActive ? 'bg-indigo-50 border-r-2 border-indigo-500' : 'bg-gray-100'}`}>
        <input
          ref={inputRef}
          value={editValue}
          onChange={(e) => onEditValueChange(e.target.value)}
          onKeyDown={onKeyDown}
          onBlur={onSave}
          disabled={isUpdating}
          className="w-full rounded-md border border-indigo-400 bg-white px-2 py-1 text-sm font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-50"
          aria-label="채팅방 제목 편집"
        />
        <p className="text-xs text-gray-400">Enter 저장 · Esc 취소</p>
      </div>
    </li>
  );
}
