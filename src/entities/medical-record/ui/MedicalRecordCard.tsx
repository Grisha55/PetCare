import type { MedicalRecordState } from "../model/domain/medical-record";
import { MedicalRecordStatusBadge } from "./MedicalRecordStatusBadge";

type Props = {
  record: MedicalRecordState;
  onComplete?: (id: string) => void;
  onReschedule?: (id: string, dueDate: string) => void;
  onDelete?: (id: string) => void;
};

export function MedicalRecordCard({
  record,
  onComplete,
  // onReschedule,
  onDelete,
}: Props) {
  const isCompleted = Boolean(record.completedAt);

  return (
    <div className="flex items-center justify-between rounded-lg border p-4">
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <span className="font-medium">{record.title}</span>
          <MedicalRecordStatusBadge completed={isCompleted} />
        </div>
        <span className="text-sm text-gray-500">
          {record.kind === "vaccination" ? "💉 Прививка" : "💊 Лекарство"} ·{" "}
          {record.dueDate}
        </span>
      </div>

      <div className="flex gap-2">
        {!isCompleted && onComplete && (
          <button
            className="rounded bg-green-500 px-3 py-1 text-white"
            onClick={() => onComplete(record.id)}
          >
            Выполнено
          </button>
        )}
        {onDelete && (
          <button
            className="rounded bg-red-500 px-3 py-1 text-white"
            onClick={() => onDelete(record.id)}
          >
            Удалить
          </button>
        )}
      </div>
    </div>
  );
}
