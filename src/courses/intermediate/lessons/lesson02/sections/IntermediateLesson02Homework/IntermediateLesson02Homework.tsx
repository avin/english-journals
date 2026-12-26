import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function IntermediateLesson02Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 2</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>Переведите на русский язык:</p>
          <ol>
            <li>Wearing a hat is no longer in fashion.</li>
            <li>He was chosen at the expense of his friend.</li>
            <li>We could put the enemy to flight.</li>
            <li>I have a half bottle of Spanish wine.</li>
            <li>They had to walk double the distance.</li>
            <li>The Dutchmen are on duty.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Носить шляпу больше не модно.",
              "Его выбрали за счёт его друга.",
              "Мы смогли обратить врага в бегство.",
              "У меня есть полбутылки испанского вина.",
              "Им пришлось пройти двойное расстояние.",
              "Голландцы на дежурстве.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>Переведите на английский язык:</p>
          <ol>
            <li>Ко всеобщему удивлению, она говорила по-испански.</li>
            <li>Они потеряли терпение, когда немцы не ответили.</li>
            <li>Мы скоро потеряем из виду норвежское побережье.</li>
            <li>Она почувствовала себя лучше, когда выпила полстакана воды.</li>
            <li>Датчане поймали вдвое больше рыбы.</li>
            <li>Не что иное, как мир, поставлен на карту.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "To everyone’s surprise, she spoke Spanish.",
              "They lost patience when the Germans didn’t answer.",
              "We will soon lose sight of the Norwegian coast.",
              "She felt better when she had drunk half a glass of water.",
              "The Danes caught double the amount of fish.",
              "Nothing less than peace is at stake.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C.">
        <Group>
          <p>Исправьте ошибки в следующих предложениях:</p>
          <ol>
            <li>She got it on an occasion of her birthday.</li>
            <li>Do you speak Denish?</li>
            <li>He put his life at the stake.</li>
            <li>As the rule I go alone.</li>
            <li>Those Germen are late.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "She got it on the occasion of her birthday.",
              "Do you speak Danish?",
              "He put his life at stake.",
              "As a rule I go alone.",
              "Those Germans are late.",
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
