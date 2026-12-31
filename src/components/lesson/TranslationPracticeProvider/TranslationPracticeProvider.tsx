import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import type { ReactNode, RefObject } from "react";
import { collectPracticePairs } from "@/lib/translation-practice";
import type { PracticePair } from "@/lib/translation-practice";

type Register = (id: string, pairs: PracticePair[]) => () => void;
const RegistrationContext = createContext<Register | null>(null);
type StartPractice = (pairs: PracticePair[]) => void;
const StartContext = createContext<RefObject<StartPractice | null> | null>(null);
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
  const startRef = useRef<StartPractice>(null);
  const pairs = useMemo(() => collectPracticePairs(groups.values()), [groups]);

  return (
    <RegistrationContext value={register}>
      <StartContext value={startRef}>
        <PairsContext value={pairs}>{children}</PairsContext>
      </StartContext>
    </RegistrationContext>
  );
}

export function useRegisterPracticePairs(pairs: PracticePair[] | null) {
  const register = useContext(RegistrationContext);
  const id = useId();
  useEffect(() => {
    if (pairs) {
      return register?.(id, pairs);
    }
  }, [register, id, pairs]);
}

/** Открывает тренировку с переданными парами. */
export function usePracticeStart() {
  return useContext(StartContext);
}

export function usePracticePairs() {
  return useContext(PairsContext);
}
