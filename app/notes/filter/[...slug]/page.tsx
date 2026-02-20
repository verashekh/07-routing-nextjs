// app/notes/filter/[...slug]/page.tsx

import { fetchNotes } from '@/lib/api';
import type { NoteTag } from '@/types/note';
import NotesClient from './Notes.client';

type Props = {
  params: { slug?: string[] };
};

export default async function NotesByTag({ params }: Props) {
  const slug = params.slug ?? ['all'];

  const tag = slug[0] === 'all' ? undefined : (slug[0] as NoteTag);

  const response = await fetchNotes({ tag });

  return <NotesClient notes={response?.notes ?? []} />;
}
