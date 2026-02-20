'use client';

import NoteList from '@/components/NoteList/NoteList';
import type { Note } from '@/types/note';

type Props = {
  notes: Note[];
};

export default function NotesClient({ notes }: Props) {
  return (
    <div>
      <h1>Notes List</h1>
      {notes.length > 0 && <NoteList notes={notes} />}
    </div>
  );
}
