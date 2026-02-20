// app/notes/page.tsx
import {
  QueryClient,
  HydrationBoundary,
  dehydrate,
} from '@tanstack/react-query';
import NotesClient from './Notes.client';
import { fetchNotes } from '@/lib/api';

export default async function NotesPage() {
  const queryClient = new QueryClient();

  // Початкові параметри (мають збігатися з Notes.client.tsx)
  const page = 1;
  const perPage = 10;
  const search = '';
  const tag = undefined;
  const sortBy: 'created' | 'updated' = 'created';

  await queryClient.prefetchQuery({
    queryKey: ['notes', page, perPage, search, tag, sortBy],
    queryFn: () => fetchNotes({ page, perPage, search, tag, sortBy }),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient />
    </HydrationBoundary>
  );
}
