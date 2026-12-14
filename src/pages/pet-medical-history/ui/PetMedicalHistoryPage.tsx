import { useQuery } from "@tanstack/react-query";
import { nanoid } from "@reduxjs/toolkit";
import { useAppDispatch, useAppSelector } from "../../../shared/lib/redux/redux";
import { getMedicalRecordQueryOptions } from "../../../entities/medical-record/model/api/medical-record.api";
import { recordsByPetSelector } from "../../../entities/medical-record/model/selectors/medical-record.selector";
import { medicalEventsSlice } from "../../../entities/medical-record/model/store/medical-events.store";
import { MedicalRecordList } from "../../../entities/medical-record/ui/MedicalRecordList";
import { useParams } from "react-router-dom";


const PetMedicalHistoryPage = () => {
  const {petId} = useParams();

  if (!petId) return <p>Питомец не выбран</p>
  return <PetMedicalHistoryContent petId={petId} />
};

const PetMedicalHistoryContent = ({ petId }: { petId: string }) => {
  const dispatch = useAppDispatch();
  const query = useQuery(getMedicalRecordQueryOptions(petId));
  const records = useAppSelector((state) =>
    recordsByPetSelector(state, petId, query.data?.base),
  );

  const handleComplete = (recordId: string) =>
    dispatch(
      medicalEventsSlice.actions.recordEvent({
        type: "recordCompleted",
        petId,
        recordId,
        completedAt: new Date().toISOString(),
      }),
    );

  const handleDelete = (recordId: string) =>
    dispatch(
      medicalEventsSlice.actions.recordEvent({
        type: "recordDeleted",
        petId,
        recordId,
      }),
    );

  const handleAdd = () =>
    dispatch(
      medicalEventsSlice.actions.recordEvent({
        type: "recordAdded",
        petId,
        recordId: nanoid(),
        kind: "vaccination",
        title: "Новая прививка",
        dueDate: new Date().toISOString().slice(0, 10),
      }),
    );

  if (query.isLoading) return <p>Загрузка...</p>;
  if (query.isError) return <p>Ошибка: {String(query.error)}</p>;

  return (
    <div className="p-6">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Медицинская история</h1>
        <button
          className="rounded bg-blue-500 px-4 py-2 text-white"
          onClick={handleAdd}
        >
          + Добавить запись
        </button>
      </div>
      <MedicalRecordList
        records={records}
        onComplete={handleComplete}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default PetMedicalHistoryPage;
