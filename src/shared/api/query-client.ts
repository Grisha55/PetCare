import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Данные медицинских записей меняются редко — 1 минута ок
      staleTime: 60_000,

      // Если запрос упал (сеть, Supabase моргнул) — 2 ретрая
      retry: 2,

      // Не дёргать запрос при каждом фокусе окна —
      // для медицинских данных это лишний трафик и мигание UI
      refetchOnWindowFocus: false,

      // При монтировании компонента — не перезапрашивать,
      // если данные уже свежие (staleTime отработает)
      refetchOnMount: true,

      // При возврате на вкладку — не перезапрашивать
      refetchOnReconnect: true,
    },
    mutations: {
      // Мутации (appendEvents, saveSnapshot) не ретраим автоматически —
      // иначе можно задвоить append в append-only лог
      retry: 0,
    },
  },
});
