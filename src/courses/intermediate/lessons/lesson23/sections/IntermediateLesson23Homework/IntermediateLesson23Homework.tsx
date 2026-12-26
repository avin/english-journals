import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function IntermediateLesson23Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 23</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>Переведите предложения на русский язык:</p>
          <ol>
            <li>My wife suggested going by train.</li>
            <li>He will put off paying as long as he can.</li>
            <li>If it’s all the same to you I will continue seeing her.</li>
            <li>They prefer to stay at home, so I’ll come with you.</li>
            <li>Have you tried going to bed a little earlier?</li>
            <li>I want to know if they have a phone.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Моя жена предложила поехать поездом.",
              "Он будет откладывать оплату так долго, как сможет.",
              "Если тебе всё равно, я продолжу с ней видеться.",
              "Они предпочитают остаться дома, поэтому я пойду с тобой.",
              "Ты пробовал ложиться спать немного раньше?",
              "Я хочу знать, есть ли у них телефон.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>Переведите на английский:</p>
          <ol>
            <li>Всю вторую половину дня я пытался вступить в контакт с ним.</li>
            <li>Мои очки нуждаются в чистке.</li>
            <li>Нет смысла ежедневно беспокоиться о своем здоровье.</li>
            <li>Я хотел бы увидеть их выступление.</li>
            <li>Я надеюсь, что ты не забудешь написать свой адрес на конверте.</li>
            <li>Он отрицает, что имеет много долгов.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "I have been trying to get in touch with him all afternoon.",
              "My glasses need cleaning.",
              "It’s no use worrying about your health every day.",
              "I would like to see them perform.",
              "I hope you won’t forget to write your address on the envelope.",
              "He denies having many debts.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C.">
        <Group>
          <p>Исправьте ошибку в каждом английском предложении:</p>
          <ol>
            <li>He resented to be disinherited by his father.</li>
            <li>Someone are on the phone for you.</li>
            <li>I wanted to hear more about it, but he hanged up.</li>
            <li>He tried hearing what they were saying, but there was too much noise.</li>
            <li>He had omited to switch off the lights.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "He resented being disinherited by his father.",
              "Someone is on the phone for you.",
              "I wanted to hear more about it, but he hung up.",
              "He tried to hear what they were saying, but there was too much noise.",
              "He had omitted to switch off the lights.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <p>
        <i>Успехов!</i>
      </p>
    </>
  );
}
