import type { MessageModel } from '@/models/MessageModel';
import type { ChatModel } from '@/models/ChatModel';

// AILoadingBar
export interface AILoadingBarProps {
  isLoading: boolean;
}

// FadeInText
export interface FadeInTextProps {
  text: string;
  /** true일 때만 순차 애니메이션 재생, false면 즉시 전체 표시 */
  animate: boolean;
  /** 단어 간 딜레이 (ms) */
  wordDelay?: number;
  onComplete?: () => void;
}

// MessageForm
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

// MessageItem
export interface MessageItemProps {
  message: MessageModel;
  /** AI 응답 중 새로 받은 메시지면 true → 순차 페이드인 애니메이션 */
  isNew?: boolean;
}

// MessageList
export interface MessageListProps {
  chatId: string;
  isAILoading: boolean;
  aiError: string | null;
  newAIMessageId: string | null;
  onRetry: () => void;
}

// LoadingDots
export interface LoadingDotsProps {
  size: 'sm' | 'md';
}

// Sidebar
export interface ChatItemProps {
  chat: ChatModel;
  isActive: boolean;
  isDeleting: boolean;
  onDelete: (e: React.MouseEvent, chatId: string) => void;
}
