import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function AdvancedLesson26Appendix() {
  return (
    <>
      <h2>ПРИЛОЖЕНИЕ К УРОКУ 26</h2>
      <Group>
        <p>
          26.1. Множественное число сложных существительных, состоящих из двух или трех элементов:
        </p>

        <p>1. Существительное, состоящее из главного слова (существительного) и предлога:</p>
        <VocabList
          items={[
            { en: "passer-by", ru: "пешеход" },
            { en: "passers-by", ru: "пешеходы" },
          ]}
        />

        <p>
          Множественное число таких существительных образуется путем добавления окончания -s к
          главному слову (существительному).
        </p>

        <p>2. Существительные, состоящие из предлога и другой части речи (не существительного):</p>
        <VocabList
          items={[
            { en: "forget-me-not", ru: "незабудка" },
            { en: "forget-me-nots", ru: "незабудки" },
            { en: "lay-off", ru: "увольнение с работы" },
            { en: "lay-offs", ru: "увольнения с работы" },
            { en: "take-off", ru: "взлет самолета" },
            { en: "take-offs", ru: "взлеты самолетов" },
          ]}
        />

        <p>
          Множественное число таких существительных образуется путем добавления окончания -s к
          последнему их элементу.
        </p>

        <p>
          3. Существительные, первый элемент которых принимает во множественном числе окончание -s:
        </p>
        <VocabList
          items={[
            { en: "court-martial", ru: "военный суд" },
            { en: "courts-martial", ru: "военные суды" },
            { en: "mother-in-law", ru: "теща" },
            { en: "mothers-in-law", ru: "тещи" },
            { en: "notary public", ru: "нотариус" },
            { en: "notaries public", ru: "нотариусы" },
            { en: "spoonful", ru: "ложка (полная)" },
            { en: "spoonful/spoonfuls", ru: "ложки (полные)" },
          ]}
        />
        <TransExercise
          direction="en-ru"
          items={[
            { en: "Two spoonful, please.", ru: "Две полных ложечки, пожалуйста." },
            {
              en: "The only grown-ups I know are my parents.",
              ru: "Единственные взрослые, которых я знаю, - мои родители.",
            },
            {
              en: "I don't want any forget-me-nots from him.",
              ru: "Я не хочу от него никаких незабудок.",
            },
          ]}
        />
      </Group>
    </>
  );
}
