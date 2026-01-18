import * as TE from 'fp-ts/TaskEither';
import type { User } from '../types/user';

export const getUsers = (): TE.TaskEither<Error, User[]> =>
  TE.tryCatch(
    async () => {
      const response = await fetch('https://jsonplaceholder.typicode.com/users');
      
      if (!response.ok) {
        throw new Error(`Failed to fetch users: ${response.status} ${response.statusText}`);
      }
      
      return response.json();
    },
    (reason) => reason instanceof Error ? reason : new Error(String(reason))
  );
