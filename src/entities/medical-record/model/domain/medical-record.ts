export type Kind = 'vaccination' | 'medication';

export type MedicalRecordState = {
  id: string;
  petId: string;
  kind: Kind;
  title: string;
  dueDate: string;
  completedAt?: string;
  deleted?: boolean;
}

export type DefaultMedicalRecord = {
  records: MedicalRecordState[],
}

type RecordAdded = {
  type: 'recordAdded',
  recordId: string,
  petId: string,
  kind: Kind,
  title: string,
  dueDate: string,
};

type RecordRenamed = {
  type: 'recordRenamed',
  recordId: string,
  title: string,
  petId: string;
}

type RecordRescheduled = {
  type: 'recordRescheduled',
  recordId: string,
  dueDate: string;
  petId: string;
}

type RecordCompleted = {
  type: 'recordCompleted',
  recordId: string,
  completedAt: string,
  petId: string;
}

type RecordDeleted = {
  type: 'recordDeleted',
  recordId: string,
  petId: string;
}

export type MedicalRecordEvent =
  | RecordAdded
  | RecordRenamed
  | RecordRescheduled
  | RecordCompleted
  | RecordDeleted;
