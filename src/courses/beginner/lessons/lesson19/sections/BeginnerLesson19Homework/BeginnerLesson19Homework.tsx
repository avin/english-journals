import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function BeginnerLesson19Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 19</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>
            <em>Переведите на русский язык:</em>
          </p>
          <ol>
            <li>Hardly any people were killed when the house was burnt down.</li>
            <li>I was offered these glasses.</li>
            <li>When the sun came out, the ice soon melted.</li>
            <li>Will three pairs of shoes be enough?</li>
            <li>Today is the thirtieth day of the month.</li>
            <li>He bought three pairs of trousers.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Когда дом сгорел дотла, почти никто не погиб.",
              "Мне предложили эти очки.",
              "Когда вышло солнце, лёд вскоре растаял.",
              "Трёх пар туфель будет достаточно?",
              "Сегодня тридцатый день месяца.",
              "Он купил три пары брюк.",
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
            <li>Я часто просыпаюсь, когда на улице шумно.</li>
            <li>Её очки более современные, чем твои?</li>
            <li>(Эти) Деревья были повалены тем ураганом.</li>
            <li>В (этом) кошмарном сне я тону пять раз.</li>
            <li>В эту (душную) жару я не сплю под одеялом.</li>
            <li>Ты видел когда-нибудь более грязные брюки?</li>
          </ol>
          <HomeworkAnswers
            items={[
              "I often wake up when it is noisy outside.",
              "Are her glasses more modern than yours?",
              "The trees were blown down by that hurricane.",
              "In the nightmare I drown five times.",
              "In this heat I don’t sleep under a blanket.",
              "Have you ever seen dirtier trousers?",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C.">
        <Group>
          <p>
            <em>Исправьте ошибки в каждом из следующих предложений:</em>
          </p>
          <ol>
            <li>We have waited for fourty days.</li>
            <li>Where have you bought this scissor?</li>
            <li>Her son drown last week.</li>
            <li>They need eight pair of socks.</li>
            <li>The wind blowed very hard.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "We have waited for forty days.",
              "Where did you buy these scissors?",
              "Her son drowned last week.",
              "They need eight pairs of socks.",
              "The wind blew very hard.",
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
