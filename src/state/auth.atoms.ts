import { atom } from 'jotai';

export const authUserAtom = atom<{ username: string } | undefined>();

export const isAuthenticatedAtom = atom((get) => Boolean(get(authUserAtom)));
