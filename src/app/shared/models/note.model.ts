export interface Note {
  noteId: string;
  title: string;
  body: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateNote {
  title: string;
  body: string;
}

export interface UpdateNote {
  title: string;
  body: string;
}
