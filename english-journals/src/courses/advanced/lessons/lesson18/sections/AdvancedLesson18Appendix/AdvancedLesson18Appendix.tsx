import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function AdvancedLesson18Appendix() {
  return (
    <>
      <h2>ПРИЛОЖЕНИЕ К УРОКУ 18</h2>
      <Group>
        <p>
          <strong>18.1.</strong> Некоторые слова играют роль глагола или существительного в
          зависимости от ударения в слове.
        </p>
        <p>В глаголах ударение падает на второй слог:</p>
        <VocabList
          items={[
            { en: "conduct", ru: "руководить, дирижировать" },
            { en: "conflict", ru: "конфликтовать" },
            { en: "contract", ru: "заразиться (болезнью), съежиться, сжиматься" },
            { en: "decrease", ru: "уменьшаться" },
            { en: "export", ru: "экспортировать" },
            { en: "import", ru: "импортировать" },
            { en: "increase", ru: "увеличивать" },
            { en: "progress", ru: "прогрессировать" },
            { en: "protest", ru: "протестовать" },
            { en: "record", ru: "записывать, регистрировать" },
          ]}
        />
        <p>В существительных ударение падает на первый слог:</p>
        <VocabList
          items={[
            { en: "conduct", ru: "поведение" },
            { en: "conflict", ru: "конфликт" },
            { en: "contract", ru: "контракт" },
            { en: "decrease", ru: "уменьшение" },
            { en: "export", ru: "экспорт" },
            { en: "import", ru: "импорт" },
            { en: "increase", ru: "увеличение" },
            { en: "progress", ru: "прогресс" },
            { en: "protest", ru: "протест" },
            { en: "record", ru: "запись, пластинка, регистрация" },
          ]}
        />
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I've already listened to this record.",
              ru: "Я уже слушал эту запись.",
            },
            { en: "What do they import?", ru: "Что они импортируют?" },
            {
              en: "We are conducting new research.",
              ru: "Мы проводим новые исследования.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          После существительных <strong>decrease</strong> и <strong>increase</strong> часто
          используется предлог <strong>in</strong>, например:
        </p>
        <p>
          <strong>decrease in production</strong> — спад производства
        </p>
        <p>
          <strong>increase in crime</strong> — рост преступности
        </p>
      </Group>
    </>
  );
}
