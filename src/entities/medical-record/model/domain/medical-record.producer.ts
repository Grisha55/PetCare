import type { DefaultMedicalRecord, MedicalRecordEvent } from "./medical-record";
import { produce } from 'immer';

export const defaultMedicalRecord: DefaultMedicalRecord = {
  records: [],
}

export const medicalRecordProducer = (state = defaultMedicalRecord) => (event: MedicalRecordEvent): DefaultMedicalRecord  => {
  return produce(state, (draft) => {
    switch (event.type) {
      case 'recordAdded': {
        if (!draft.records.some(r => r.id === event.recordId)) {
          draft.records.push({
          id: event.recordId,
          petId: event.petId,
          kind: event.kind,
          title: event.title,
          dueDate: event.dueDate,
        });
        }
        break;
      }

      case 'recordRenamed': {
        const rec = draft.records.find(r => r.id === event.recordId && r.petId === event.petId);
        if (rec) rec.title = event.title;
        break;
      }

      case 'recordRescheduled': {
        const rec = draft.records.find(r => r.id === event.recordId);
        if (rec) rec.dueDate = event.dueDate;
        break;
      }

      case 'recordCompleted': {
        const rec = draft.records.find(r => r.id === event.recordId);
        if (rec) rec.completedAt = event.completedAt;
        break;
      }

      case 'recordDeleted': {
        const rec = draft.records.find(r => r.id === event.recordId);
        if (rec) rec.deleted = true;
        break;
      }
    }
  })
}
