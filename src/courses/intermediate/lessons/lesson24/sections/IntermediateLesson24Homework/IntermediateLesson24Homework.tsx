import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function IntermediateLesson24Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 24</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>Переведите на русский язык:</p>
          <ol>
            <li>Fancy running into him and not recognising him!</li>
            <li>They continue to resist everything we propose.</li>
            <li>The meeting takes place tomorrow. Can you manage to be there?</li>
            <li>Many people prefer getting a benefit to earning a living.</li>
            <li>I hate to tell you this but I cannot lend you any more money.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Представь себе: столкнуться с ним и не узнать его!",
              "Они продолжают сопротивляться всему, что мы предлагаем.",
              "Собрание состоится завтра. Ты сможешь там быть?",
              "Многие люди предпочитают получать пособие, а не зарабатывать на жизнь.",
              "Мне неприятно говорить тебе это, но я не могу больше одалживать тебе денег.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>Переведите на английский язык:</p>
          <ol>
            <li>(Этот) аккумулятор нуждается в ремонте.</li>
            <li>Ты когда-нибудь пробовала сначала ее сварить?</li>
            <li>Не забудь ему сказать, что его просят к телефону.</li>
            <li>Никогда не забуду, как я услышала эти голоса.</li>
            <li>Стоит посмотреть этот фильм.</li>
            <li>Я очень хотел бы услышать твою новую пластинку.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "The battery needs repairing.",
              "Have you ever tried boiling it first?",
              "Don’t forget to tell him that he is wanted on the phone.",
              "I will never forget hearing these voices.",
              "This film is worth seeing.",
              "I would love to hear your new record.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C.">
        <Group>
          <p>Найдите ошибку в каждом из следующих предложений:</p>
          <ol>
            <li>It’s really to bad.</li>
            <li>The sink needs to clean.</li>
            <li>We forgot turn off the light before leaving.</li>
            <li>We tried see the plane, but we could only hear it.</li>
            <li>I hate to having to wait.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "It’s really too bad.",
              "The sink needs cleaning.",
              "We forgot to turn off the light before leaving.",
              "We tried to see the plane, but we could only hear it.",
              "I hate having to wait.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <p>
        <em>Успехов!</em>
      </p>
    </>
  );
}
