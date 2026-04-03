'use client';

import { useNetworkStatus } from '@/hooks/useNetworkStatus';

export default function NetworkStatus() {
  const isOnline = useNetworkStatus();

  if (isOnline) {
    return null;
  }

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-red-500 text-white text-center py-2 text-sm font-medium">
      네트워크 연결이 불안정합니다. 인터넷 연결 상태를 확인해주세요.
    </div>
  );
}
