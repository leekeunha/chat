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
  animate: boolean;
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
