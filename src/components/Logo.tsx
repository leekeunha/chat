'use client';

import Link from 'next/link';
import Image from 'next/image';

export default function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2 font-bold text-xl text-gray-900 hover:opacity-80 transition-opacity"
    >
      <Image
        src="/wrtn-logo.png"
        alt="wrtn"
        width={28}
        height={28}
        className="rounded"
      />
      뤼튼 채팅 과제 - 이근하</Link>
  );
}
