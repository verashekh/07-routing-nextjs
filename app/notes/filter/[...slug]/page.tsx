// app/notes/filter/[...slug]/page.tsx

import { fetchNotes } from '@/lib/api';
import NoteList from '@/components/NoteList/NoteList';
import type { NoteTag } from '@/types/note';

type Props = {
  params: { slug?: string[] };
};

export default async function NotesByTag({ params }: Props) {
  const slug = params.slug ?? ['all']; // ✅ якщо нема — вважаємо "all"

  const tag = slug[0] === 'all' ? undefined : (slug[0] as NoteTag);

  const response = await fetchNotes({ tag });

  return (
    <div>
      <h1>Notes List</h1>
      {response?.notes?.length > 0 && <NoteList notes={response.notes} />}
    </div>
  );
}
