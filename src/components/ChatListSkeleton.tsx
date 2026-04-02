export default function ChatListSkeleton() {
  return (
    <ul className="space-y-1 px-2">
      {Array.from({ length: 5 }).map((_, i) => (
        <li key={i} className="rounded-lg bg-gray-200 animate-pulse h-14" />
      ))}
    </ul>
  );
}
