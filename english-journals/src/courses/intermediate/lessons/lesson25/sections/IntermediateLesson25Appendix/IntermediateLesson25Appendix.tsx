import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function IntermediateLesson25Appendix() {
  return (
    <>
      <h2>ПРИЛОЖЕНИЕ К УРОКУ 25</h2>
      <Group>
        <p>25.1. Простое прошедшее время для описания действия, повторявшегося в прошлом:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "After dinner he always smoked a cigarette.",
              ru: "После обеда он всегда курил сигарету.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          25.2. Прошедшее продолжительное время для выражения действия, повторявшегося в прошлом, в
          соединении с эмоциональным отношением к нему:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "My sister was always telling me what I could and could not do.",
              ru: "Моя сестра всегда мне говорила, что мне можно делать, а чего нельзя.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>25.3. Существительные в роли прилагательных:</p>
        <VocabList
          items={[
            { en: "the ground floor", ru: "первый этаж" },
            { en: "the office job", ru: "офисная работа" },
          ]}
        />
      </Group>
      <Group>
        <p>25.4. Имена собственные в роли прилагательных:</p>
        <VocabList
          items={[
            { en: "the Amsterdam Canals", ru: "Амстердамские каналы" },
            { en: "the Berlin Wall", ru: "Берлинская стена" },
          ]}
        />
      </Group>
      <Group>
        <p>25.5. Существительные, обозначающие материал, в роли прилагательных:</p>
        <VocabList
          items={[
            { en: "a gold watch", ru: "золотые часы" },
            { en: "a steel door", ru: "стальная дверь" },
          ]}
        />
      </Group>
      <Group>
        <p>
          25.6. Существительные, обозначающие материал и принимающие окончание <strong>-en</strong>,
          в роли прилагательных:
        </p>
        <VocabList
          items={[
            { en: "a wooden spoon", ru: "деревянная ложка" },
            { en: "a woollen jersey", ru: "шерстяной свитер" },
          ]}
        />
      </Group>
      <Group>
        <p>
          25.7. Существительные, обозначающие материал в качестве прилагательных. Форма этих
          существительных зависит от того, употребляются ли они в прямом или переносном смысле:
        </p>
        <VocabList
          items={[
            { en: "a silk dress", ru: "шелковое платье" },
            { en: "silken hair", ru: "шелковистые волосы" },
            { en: "a lead box", ru: "свинцовый ящик" },
            { en: "a leaden sky", ru: "свинцовое небо (о цвете)" },
          ]}
        />
      </Group>
      <Group>
        <p>
          25.8. Несколько примеров употребления существительных, обозначающих материал, в переносном
          значении:
        </p>
        <VocabList
          items={[
            { en: "a silver wedding", ru: "серебряная свадьба" },
            { en: "a wooden face", ru: "деревянное (по-русски говорят: каменное лицо)" },
          ]}
        />
      </Group>
      <Group>
        <p>
          25.9. Причастие совершенного вида с окончанием <strong>-en</strong> в роли
          прилагательного:
        </p>
        <VocabList
          items={[
            { en: "rotten apples", ru: "гнилые яблоки" },
            { en: "a swollen face", ru: "опухшее лицо" },
          ]}
        />
      </Group>
      <Group>
        <p>25.10. Некоторые разговорные обороты:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "He’s got a slight headache.", ru: "У него немного болит голова." },
            { en: "I’ll be down in a minute.", ru: "Я через минуту спущусь вниз." },
          ]}
        />
      </Group>
    </>
  );
}
