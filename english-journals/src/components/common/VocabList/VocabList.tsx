import { TransExercise } from "@/components/common/TransExercise/TransExercise";

export interface VocabItem {
  en: string;
  ru: string;
}

interface Props {
  items: VocabItem[];
}

export function VocabList({ items }: Props) {
  return <TransExercise direction="en-ru" vocabulary items={items} />;
}
