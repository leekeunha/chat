interface LoadingDotsProps {
  size: 'sm' | 'md';
}

export default function LoadingDots({ size }: LoadingDotsProps) {
  const dotClass =
    size === 'md'
      ? 'w-2 h-2 bg-gray-400 rounded-full animate-bounce'
      : 'w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce';

  return (
    <div className="flex gap-1 items-center">
      <span className={`${dotClass} [animation-delay:0ms]`} />
      <span className={`${dotClass} [animation-delay:150ms]`} />
      <span className={`${dotClass} [animation-delay:300ms]`} />
    </div>
  );
}
