export const API_BASE = '/api';

export const PENDING_MSG_KEY = 'pendingMessage';
export const HOME_DRAFT_KEY = 'homeDraft';

export const QUERY_KEYS = {
  chats: ['chats'] as const,
  messages: (chatId: string) => ['messages', chatId] as const,
};

export const ERROR_MESSAGES = {
  sendMessage: '메시지 전송에 실패했습니다.',
  aiResponse: 'AI 응답을 받지 못했습니다. 다시 시도해주세요.',
  unknownError: '알 수 없는 오류',
  requestFailed: '요청에 실패했습니다.',
  chatNotFound: '채팅방을 찾을 수 없습니다.',
};

export const LOADING_BAR = {
  fillTargetWidth: 85,
  fillStartDelay: 30,
  completeToFadeDelay: 250,
  fadeToHiddenDelay: 600,
};

export const DUMMY_RESPONSES = [
  '안녕하세요! 저는 AI 어시스턴트입니다. 무엇을 도와드릴까요?',
  '좋은 질문이에요! 최선을 다해 답변해 드릴게요.',
  '네, 이해했습니다. 조금 더 구체적으로 알려주시면 더 잘 도와드릴 수 있을 것 같아요.',
  '흥미로운 주제네요! 이에 대해 자세히 이야기해 볼까요?',
  '물론입니다. 제가 알고 있는 범위 내에서 최대한 정확한 정보를 제공해 드리겠습니다.',
  '좋습니다! 해당 내용에 대해 설명해 드릴게요. 궁금한 점이 있으면 언제든지 질문해 주세요.',
  '감사합니다. 질문을 잘 이해했습니다. 다음과 같이 생각해볼 수 있을 것 같아요.',
  '맞습니다! 그 부분에 대해 더 자세히 살펴보겠습니다. 추가로 필요한 정보가 있으신가요?',
  '좋은 포인트를 짚어주셨어요. 이 주제는 여러 관점에서 바라볼 수 있습니다.',
  '도움이 되셨으면 좋겠습니다! 다른 질문이 있으시면 언제든지 말씀해 주세요.',
];
