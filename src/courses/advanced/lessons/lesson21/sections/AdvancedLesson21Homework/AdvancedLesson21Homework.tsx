import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";
import { MultipleChoice } from "@/components/common/MultipleChoice/MultipleChoice";
export function AdvancedLesson21Homework() {
  return (
    <>
      <h2>ДОМАШНЯЯ РАБОТА УРОКА 21</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>Переведите предложения на русский язык:</p>
          <ol>
            <li>
              In no other country are there so many cases of heart attack or cancer during the last
              few years.
            </li>
            <li>
              It is hardly imaginable that not a single word did he utter during the four days of
              our journey back home.
            </li>
            <li>I dislike it when he looks down on me.</li>
            <li>
              It doesn't really interest me whether they're enthusiastic or not about the campaign
              we're about to launch.
            </li>
            <li>It seems there is only a superficial resemblance between those two strangers.</li>
            <li>We saw the silhouette of the tower against the sky.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Ни в одной другой стране за последние несколько лет не было столько случаев сердечных приступов или рака.",
              "Трудно себе представить, что за четыре дня нашего пути домой он не произнёс ни единого слова.",
              "Мне не нравится, когда он смотрит на меня свысока.",
              "Мне в общем-то неинтересно, с энтузиазмом ли они относятся к кампании, которую мы собираемся начать.",
              "Кажется, между теми двумя незнакомцами есть лишь поверхностное сходство.",
              "Мы видели силуэт башни на фоне неба.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>
            Переведите предложения на английский язык. Там, где это возможно, используйте слова, с
            которыми Вы познакомились в этом уроке:
          </p>
          <ol>
            <li>Едва он вошел домой, как заметил, что кто-то выскакивает из окна.</li>
            <li>Едва он увидел нас издали, как громко сказал: «Ну, начинайте».</li>
            <li>
              Никто из нас не знал, сколько времени заняло у него, чтобы добраться до цели
              путешествия.
            </li>
            <li>
              Я сомневаюсь в том, что ему пришло в голову обсудить этот вопрос с нашим
              работодателем.
            </li>
            <li>Его соседка упала вчера с лестницы и сломала два ребра.</li>
            <li>Мы бы не погасили пожар, если бы не ваша помощь.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Hardly had he entered the house when he noticed somebody jumping out of the window.",
              "No sooner had he seen us from a distance than he said loudly, “Well, start!”",
              "None of us knew how long it had taken him to reach his destination.",
              "I doubt whether it has occurred to him to discuss this issue with our employer.",
              "His neighbour fell down the stairs yesterday and broke two ribs.",
              "We wouldn’t have put out the fire had it not been for your help.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C.">
        <Group>
          <p>Дайте правильный ответ:</p>
          <MultipleChoice
            items={[
              {
                prompt: "“Don’t do that” ________.",
                options: ["a. said he to me", "b. he said to me"],
              },
              { prompt: "Here ________.", options: ["a. comes he", "b. he comes"] },
              {
                prompt: "We can't do that. ________.",
                options: ["a. Neither can they.", "b. Neither they can."],
              },
              {
                prompt:
                  "We only ________ to see the results of our enormous efforts after many years.",
                options: ["a. did begin", "b. began"],
              },
            ]}
          />
          <HomeworkAnswers
            items={["b. he said to me", "b. he comes", "a. Neither can they.", "b. began"]}
          />
        </Group>
      </ExerciseSection>
      <p>
        <em>Удачи!</em>
      </p>
    </>
  );
}
