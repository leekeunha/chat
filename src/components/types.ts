import type { MessageModel } from '@/models/MessageModel';
import type { ChatModel } from '@/models/ChatModel';

export interface AILoadingBarProps {
  isLoading: boolean;
}

export interface AIErrorMessageProps {
  message: string;
  onRetry: () => void;
}

export interface DateSeparatorProps {
  label: string;
}

export interface FadeInTextProps {
  text: string;
  /** true일 때만 순차 애니메이션 재생, false면 즉시 전체 표시 */
  animate: boolean;
  /** 단어 간 딜레이 (ms) */
  wordDelay?: number;
  onComplete?: () => void;
}

export interface MessageFormProps {
  onSubmit: (content: string) => void | Promise<void>;
  disabled?: boolean;
  initialValue?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
}

export interface MessageFormHandle {
  focus: () => void;
}

export interface MessageItemProps {
  message: MessageModel;
  /** AI 응답 중 새로 받은 메시지면 true → 순차 페이드인 애니메이션 */
  isNew?: boolean;
}

export interface MessageListProps {
  chatId: string;
  isAILoading: boolean;
  aiError: string | null;
  newAIMessageId: string | null;
  onRetry: () => void;
}

export interface LoadingDotsProps {
  size: 'sm' | 'md';
}

export interface ChatItemProps {
  chat: ChatModel;
  isActive: boolean;
  isDeleting: boolean;
  onDelete: (e: React.MouseEvent, chatId: string) => void;
}

export interface ChatItemEditFormProps {
  isActive: boolean;
  editValue: string;
  onEditValueChange: (value: string) => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  onSave: () => void;
  isUpdating: boolean;
  inputRef: React.RefObject<HTMLInputElement | null>;
}
