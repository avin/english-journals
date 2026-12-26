import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";
import { MultipleChoice } from "@/components/common/MultipleChoice/MultipleChoice";
export function AdvancedLesson32Homework() {
  return (
    <>
      <h2>ДОМАШНЯЯ РАБОТА УРОКА 32</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>Переведите предложения на русский язык:</p>
          <ol>
            <li>The man was run over by a van before our eyes.</li>
            <li>It’s hard to look after accident-prone children.</li>
            <li>When jumping over the fence he broke a rib and sprained his ankle.</li>
            <li>The more I read about it, the less I understand.</li>
            <li>Don’t you think you’re asking for the impossible?</li>
            <li>I tore a ligament on a skiing holiday.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Мужчину переехал фургон на наших глазах.",
              "Трудно присматривать за детьми, с которыми постоянно что-то случается.",
              "Перепрыгивая через забор, он сломал ребро и растянул лодыжку.",
              "Чем больше я об этом читаю, тем меньше понимаю.",
              "Не кажется ли тебе, что ты просишь невозможного?",
              "Я порвал связку во время лыжного отпуска.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>Переведите предложения на английский язык:</p>
          <ol>
            <li>Это Рождество, которое мы часто вспоминаем.</li>
            <li>За этот дом заплатили полтора миллиона долларов.</li>
            <li>Автомобили сейчас можно брать напрокат почти в каждом аэропорту мира.</li>
            <li>Эта встреча будет отличаться от любой, которая состоялась до сих пор.</li>
            <li>Этот город расположен в каких-то двухстах милях на север от столицы.</li>
            <li>Какая-то госпожа Джонс ждет тебя.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "It is a Christmas we often remember.",
              "A million and a half dollars was paid for this house.",
              "Cars can now be hired at almost every airport in the world.",
              "This meeting will be different from any that has taken place so far.",
              "This town is situated some two hundred miles north of the capital.",
              "A Mrs Jones is waiting for you.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C.">
        <Group>
          <p>Выберите правильный ответ.</p>
          <MultipleChoice
            items={[
              {
                prompt: "I haven’t seen him since _____ 1950s.",
                options: ["a. the", "b. a", "c. —"],
              },
              { prompt: "Someone is on _____ phone for you.", options: ["a. the", "b. a", "c. —"] },
              { prompt: "Would you like _____ potatoes?", options: ["a. some", "b. any", "c. —"] },
              {
                prompt: "She was _____ Johnson before she got married.",
                options: ["a. a", "b. the", "c. any"],
              },
            ]}
          />
          <HomeworkAnswers items={["a. the", "a. the", "a. some", "a. a"]} />
        </Group>
      </ExerciseSection>
      <p>
        <em>Удачи!</em>
      </p>
    </>
  );
}
