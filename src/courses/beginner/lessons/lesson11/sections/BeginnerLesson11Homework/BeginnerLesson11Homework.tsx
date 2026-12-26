import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function BeginnerLesson11Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 11</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>
            <em>Переведите на русский язык:</em>
          </p>
          <ol>
            <li>We went to the market on a windy day.</li>
            <li>They are at work outside.</li>
            <li>He is a baker.</li>
            <li>Is it cloudy or sunny?</li>
            <li>This cold is bad for my feet.</li>
            <li>Have you bought this novel?</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Мы ходили на рынок в ветреный день.",
              "Они работают на улице.",
              "Он пекарь.",
              "Сейчас облачно или солнечно?",
              "Этот холод вреден для моих ног.",
              "Ты купил этот роман?",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>
            <em>Переведите на английский язык:</em>
          </p>
          <ol>
            <li>(Эта) Секретарь забыла свой кошелек.</li>
            <li>Ее муж доктор?</li>
            <li>(Этот) Телефон стоит в углу.</li>
            <li>Они съели (эти) яблоки.</li>
            <li>Я заплатил ей (эти) деньги.</li>
            <li>Ты показал свои почтовые марки?</li>
          </ol>
          <HomeworkAnswers
            items={[
              "The secretary has forgotten her purse.",
              "Is her husband a doctor?",
              "The telephone is in the corner.",
              "They have eaten the apples.",
              "I have paid her the money.",
              "Have you shown your stamps?",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C.">
        <Group>
          <p>
            <em>Исправьте ошибку в каждом из следующих предложений.</em>
          </p>
          <ol>
            <li>I have drank coffee.</li>
            <li>Her daughter is secretary.</li>
            <li>Was it a fogy day?</li>
            <li>We have payed for the tickets.</li>
            <li>They sung a nice song.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "I have drunk coffee.",
              "Her daughter is a secretary.",
              "Was it a foggy day?",
              "We have paid for the tickets.",
              "They sang a nice song.",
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
