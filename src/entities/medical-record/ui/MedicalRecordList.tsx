import type { MedicalRecordState } from "../model/domain/medical-record";
import { MedicalRecordCard } from "./MedicalRecordCard";

type Props = {
  records: MedicalRecordState[];
  onComplete?: (id: string) => void;
  onDelete?: (id: string) => void;
};

export function MedicalRecordList({ records, onComplete, onDelete }: Props) {
  if (records.length === 0) {
    return <p className="text-gray-500">Записей пока нет</p>;
  }

  return (
    <div className="flex flex-col gap-2">
      {records.map((record) => (
        <MedicalRecordCard
          key={record.id}
          record={record}
          onComplete={onComplete}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
