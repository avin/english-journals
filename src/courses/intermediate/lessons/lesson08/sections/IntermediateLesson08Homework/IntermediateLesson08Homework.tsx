import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function IntermediateLesson08Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 8</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>Переведите на русский язык:</p>
          <ol>
            <li>His property was publicly sold.</li>
            <li>The most pleasant thing is that she will come back.</li>
            <li>The harder I try, the more difficult it gets.</li>
            <li>These kittens are more playful than Anna’s.</li>
            <li>My elder son is very keen on parrots.</li>
            <li>They were most helpful to us.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Его собственность была публично продана.",
              "Самое приятное то, что она вернётся.",
              "Чем больше я стараюсь, тем труднее это становится.",
              "Эти котята более игривые, чем котята Анны.",
              "Мой старший сын очень увлечён попугаями.",
              "Они нам чрезвычайно помогли.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>Переведите на английский язык:</p>
          <ol>
            <li>Я думаю, гиппопотамы более интересны.</li>
            <li>Пострадавший человек живет на моей улице.</li>
            <li>Мы никогда не встречали более неприятного человека.</li>
            <li>Дверь открывается автоматически.</li>
            <li>Чем раньше они уйдут, тем лучше.</li>
            <li>Вчера последние солдаты ушли домой.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "I think hippopotamuses are more interesting.",
              "The injured man lives in my street.",
              "We have never met a more unpleasant person.",
              "The door opens automatically.",
              "The sooner they leave, the better.",
              "The last soldiers went home yesterday.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C.">
        <Group>
          <p>Исправьте ошибку в каждом из следующих предложений:</p>
          <ol>
            <li>The poors asked me for some money.</li>
            <li>Is it much farrer?</li>
            <li>What is the last news?</li>
            <li>I shall take a latter train.</li>
            <li>We can impossibly come.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "The poor asked me for some money.",
              "Is it much farther?",
              "What is the latest news?",
              "I shall take a later train.",
              "We cannot possibly come.",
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
