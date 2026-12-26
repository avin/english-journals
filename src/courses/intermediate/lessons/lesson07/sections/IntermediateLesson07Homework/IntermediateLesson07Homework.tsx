import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function IntermediateLesson07Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 7</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>Переведите на русский язык:</p>
          <ol>
            <li>I had lost my pen, so I used my secretary’s.</li>
            <li>The dog’s nose is dry.</li>
            <li>She wore a blouse of her sister’s.</li>
            <li>The mother did not know what to do with the sick child.</li>
            <li>She was at her wits’ end when she found the post office closed.</li>
            <li>It is worth trying.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Я потеряла свою ручку, поэтому воспользовалась ручкой моей секретарши.",
              "Нос у собаки сухой.",
              "На ней была одна из блузок её сестры.",
              "Мать не знала, что делать с больным ребёнком.",
              "Она была в полной растерянности, когда обнаружила, что почта закрыта.",
              "Стоит попытаться.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>Переведите на английский язык:</p>
          <ol>
            <li>Она всегда держит его на расстоянии.</li>
            <li>Он вернулся ради своих детей.</li>
            <li>Ты довольна своей работой здесь?</li>
            <li>Они нас не слышали, так как они спали.</li>
            <li>Стоит попытаться.</li>
            <li>Это соседи моей племянницы.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "She always keeps him at arm’s length.",
              "He came back for his children’s sake.",
              "Are you pleased with your job here?",
              "They didn’t hear us, as they were asleep.",
              "It is worth trying.",
              "These are my niece’s neighbours.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C.">
        <Group>
          <p>Исправьте ошибку в каждом из следующих предложений:</p>
          <ol>
            <li>He is a colleague of my fathers.</li>
            <li>He enjoyed himself to his heart content.</li>
            <li>When did the asleep man wake up?</li>
            <li>It is a stone throw from here.</li>
            <li>The voice she heard was her mothers voice.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "He is a colleague of my father’s.",
              "He enjoyed himself to his heart’s content.",
              "When did the sleeping man wake up?",
              "It is a stone’s throw from here.",
              "The voice she heard was her mother’s voice.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <p>
        <em>Удачи!</em>
      </p>
    </>
  );
}
