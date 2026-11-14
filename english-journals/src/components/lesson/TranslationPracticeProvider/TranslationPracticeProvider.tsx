import { createContext, useCallback, useContext, useEffect, useId, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { collectPracticePairs } from "@/lib/translation-practice";
import type { PracticePair } from "@/lib/translation-practice";

type Register = (id: string, pairs: PracticePair[]) => () => void;
const RegistrationContext = createContext<Register | null>(null);
const PairsContext = createContext<PracticePair[]>([]);

interface Props {
  children: ReactNode;
}

export function TranslationPracticeProvider({ children }: Props) {
  const [groups, setGroups] = useState(new Map<string, PracticePair[]>());
  const register = useCallback<Register>((id, pairs) => {
    setGroups((current) => new Map(current).set(id, pairs));
    return () => {
      setGroups((current) => {
        const next = new Map(current);
        next.delete(id);
        return next;
      });
    };
  }, []);
  const pairs = useMemo(() => collectPracticePairs(groups.values()), [groups]);

  return (
    <RegistrationContext value={register}>
      <PairsContext value={pairs}>{children}</PairsContext>
    </RegistrationContext>
  );
}

export function useRegisterPracticePairs(pairs: PracticePair[], vocabulary: boolean) {
  const register = useContext(RegistrationContext);
  const id = useId();
  useEffect(() => {
    if (!vocabulary) {
      return register?.(id, pairs);
    }
  }, [register, id, pairs, vocabulary]);
}

export function usePracticePairs() {
  return useContext(PairsContext);
}
