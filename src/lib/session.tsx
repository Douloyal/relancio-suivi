import { createContext, useContext } from 'react';
import type { User } from '@supabase/supabase-js';
export const SessionContext=createContext<User|null>(null);
export const useSession=()=>useContext(SessionContext);
export const RecoveryContext=createContext(false);
export const useRecovery=()=>useContext(RecoveryContext);
