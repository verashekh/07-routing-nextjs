// app/notes/Notes.client.tsx
'use client';

import { useState } from 'react';
import { useDebouncedCallback } from 'use-debounce';
import { useQuery, keepPreviousData } from '@tanstack/react-query';

import css from './NotesPage.module.css';

import NoteList from '@/components/NoteList/NoteList';
import SearchBox from '@/components/SearchBox/SearchBox';
import Pagination from '@/components/Pagination/Pagination';
import NoteForm from '@/components/NoteForm/NoteForm';
import Modal from '@/components/Modal/Modal';

// ⚠️ Перевір, що ці компоненти в тебе існують саме тут.
// Якщо вони лежать в іншому місці/називаються інакше — змінимо імпорт.

import type { NoteTag } from '@/types/note';
import { fetchNotes } from '@/lib/api';

export default function NotesClient() {
  // modal state
  const [isModalOpen, setIsModalOpen] = useState(false);

  // параметри
  const [page, setPage] = useState(1);
  const [perPage] = useState(10);
  const [tag] = useState<NoteTag | undefined>(undefined);
  const [sortBy] = useState<'created' | 'updated'>('created');

  // 1) пошук, що в інпуті
  const [searchInput, setSearchInput] = useState('');

  // 2) що йде в запит
  const [search, setSearch] = useState('');

  // debounce
  const debouncedSetSearch = useDebouncedCallback((value: string) => {
    setSearch(value.trim());
    setPage(1);
  }, 300);

  const handleSearchChange = (value: string) => {
    setSearchInput(value);
    debouncedSetSearch(value);
  };

  const { data, isLoading, isError, isFetching } = useQuery({
    queryKey: ['notes', page, perPage, search, tag, sortBy],
    queryFn: () => fetchNotes({ page, perPage, search, tag, sortBy }),
    placeholderData: keepPreviousData,
  });

  const notes = data?.notes ?? [];
  const totalPages = data?.totalPages ?? 0;

  return (
    <div className={css.app}>
      <header className={css.toolbar}>
        <SearchBox value={searchInput} onChange={handleSearchChange} />

        {totalPages > 1 && (
          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        )}

        <button className={css.button} onClick={() => setIsModalOpen(true)}>
          Create note +
        </button>
      </header>

      {isModalOpen && (
        <Modal onClose={() => setIsModalOpen(false)}>
          <NoteForm onClose={() => setIsModalOpen(false)} />
        </Modal>
      )}
      {isLoading && <p>Loading...</p>}
      {!isLoading && isFetching && <p>Updating...</p>}

      {isError && <p>Could not fetch the list of notes.</p>}

      {!isLoading && !isError && notes.length === 0 && (
        <p className={css.empty}>No notes found. Try another search</p>
      )}

      {!isLoading && !isError && notes.length > 0 && <NoteList notes={notes} />}
    </div>
  );
}
