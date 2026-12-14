export function MedicalRecordStatusBadge({
  completed,
}: {
  completed: boolean;
}) {
  return completed ? (
    <span className="rounded bg-green-100 px-2 py-0.5 text-xs text-green-700">
      ✅ выполнено
    </span>
  ) : (
    <span className="rounded bg-yellow-100 px-2 py-0.5 text-xs text-yellow-700">
      ⏳ ожидает
    </span>
  );
}
