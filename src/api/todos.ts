import * as TE from 'fp-ts/TaskEither';
import type { Todo } from '../types/todo';

export const getTodos = (userId: number): TE.TaskEither<Error, Todo[]> =>
  TE.tryCatch(
    async () => {
      const response = await fetch(`https://jsonplaceholder.typicode.com/todos?userId=${userId}`);
      
      if (!response.ok) {
        throw new Error(`Failed to fetch todos: ${response.status} ${response.statusText}`);
      }
      
      return response.json();
    },
    (reason) => reason instanceof Error ? reason : new Error(String(reason))
  );
