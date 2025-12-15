export function formatTimeAgo(createdAt: string): string {
  const created = new Date(createdAt).getTime();
  const now = Date.parse("2025-12-15T12:00:00.000Z");
  const diffMs = Math.max(0, now - created);
  const minutes = Math.floor(diffMs / (1000 * 60));
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (minutes < 1) return "az önce";
  if (minutes < 60) return `${minutes} dakika önce`;
  if (hours < 24) return `${hours} saat önce`;
  if (days === 1) return "1 gün önce";
  return `${days} gün önce`;
}


