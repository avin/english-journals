import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function IntermediateLesson04Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 4</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>Переведите на русский язык:</p>
          <ol>
            <li>The mechanic says she needs a new engine.</li>
            <li>These pens are for your brother and you.</li>
            <li>They will have to resign themselves to it.</li>
            <li>The new time-table is now lying in front of you.</li>
            <li>She can do ninety miles an hour.</li>
            <li>These are my friends. They are leaving now.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Механик говорит, что ей (машине) нужен новый двигатель.",
              "Эти ручки для твоего брата и тебя.",
              "Им придётся смириться с этим.",
              "Новое расписание сейчас лежит перед тобой.",
              "Она (машина) может развивать скорость девяносто миль в час.",
              "Это мои друзья. Они сейчас уходят.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>Переведите на английский язык:</p>
          <ol>
            <li>Он (автомобиль) может развивать скорость сто миль в час.</li>
            <li>Его жена старше, чем он?</li>
            <li>Я часто встречал тех людей (мужчин). Они любят путешествовать так же, как и я.</li>
            <li>Вы знаете, что это за животное? - Да, это белка.</li>
            <li>Почему Вы не воспользовались этой возможностью?</li>
            <li>Что ты прячешь позади себя?</li>
          </ol>
          <HomeworkAnswers
            items={[
              "It can do a hundred miles an hour.",
              "Is his wife older than he is?",
              "I have often met those men. They like travelling as much as I do.",
              "Do you know what kind of animal that is? - Yes, it is a squirrel.",
              "Why didn’t you avail yourself of this opportunity?",
              "What are you hiding behind you?",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C.">
        <Group>
          <p>Исправьте ошибку в каждом из следующих предложений:</p>
          <ol>
            <li>The information I got was incomplet.</li>
            <li>We pride ourself on our beautiful house.</li>
            <li>The door is behind yourself.</li>
            <li>I’ll buy the tickets in my way home.</li>
            <li>Does he speak it fluent?</li>
          </ol>
          <HomeworkAnswers
            items={[
              "The information I got was incomplete.",
              "We pride ourselves on our beautiful house.",
              "The door is behind you.",
              "I’ll buy the tickets on my way home.",
              "Does he speak it fluently?",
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
