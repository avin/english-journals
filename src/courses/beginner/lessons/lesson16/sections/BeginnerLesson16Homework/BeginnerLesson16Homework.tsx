import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function BeginnerLesson16Homework() {
  return (
    <>
      <h2>ДОМАШНЯЯ РАБОТА 16</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>
            <em>Переведите на русский язык:</em>
          </p>
          <ol>
            <li>If you can wait I will try them on.</li>
            <li>You have worn that for years.</li>
            <li>She knitted this jersey for me last week.</li>
            <li>We have sold the most expensive hats.</li>
            <li>I have bought this for less money.</li>
            <li>This handbag is worse than hers.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Если ты можешь подождать, я их примерю.",
              "Ты носишь это уже много лет.",
              "Она связала мне этот свитер на прошлой неделе.",
              "Мы продали самые дорогие шляпы.",
              "Я купил это за меньшие деньги.",
              "Эта сумочка хуже, чем её.",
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
            <li>Самая дешёвая одежда немодная.</li>
            <li>Сейчас изготавливают блузки с меньшим количеством карманов.</li>
            <li>Ты уже оделась?</li>
            <li>На ней было (это) некрасивое ожерелье.</li>
            <li>С прошлого года ты вырос.</li>
            <li>Не носи промокшей одежды.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "The cheapest clothes are not fashionable.",
              "They now make blouses with fewer pockets.",
              "Have you dressed yet?",
              "She was wearing the ugly necklace.",
              "You have grown since last year.",
              "Don’t wear wet clothes.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C.">
        <Group>
          <p>
            <em>Исправьте ошибки в каждом предложении:</em>
          </p>
          <ol>
            <li>I tried on much blouses.</li>
            <li>We have know her a long time.</li>
            <li>She has worn it yesterday.</li>
            <li>I try to spend few money.</li>
            <li>I like woolen jeseys.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "I tried on many blouses.",
              "We have known her a long time.",
              "She wore it yesterday.",
              "I try to spend little money.",
              "I like woollen jerseys.",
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
