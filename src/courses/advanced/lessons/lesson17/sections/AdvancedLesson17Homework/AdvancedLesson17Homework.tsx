import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";
import { MultipleChoice } from "@/components/common/MultipleChoice/MultipleChoice";
export function AdvancedLesson17Homework() {
  return (
    <>
      <h2>ДОМАШНЯЯ РАБОТА УРОКА 17</h2>
      <h3>A.</h3>
      <Group>
        <p>
          <em>Переведите на русский язык:</em>
        </p>
        <ol>
          <li>The students will soon be flocking around her.</li>
          <li>He insists that the conference be held as quickly as possible.</li>
          <li>If anyone is found guilty, they will be immediately expelled from our community.</li>
          <li>No one demands that you should benefit from what happened.</li>
          <li>The referee should have awarded a penalty kick.</li>
          <li>Luxury goods are usually heavily taxed.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "Студенты скоро будут толпиться вокруг неё.",
            "Он настаивает, чтобы конференция была проведена как можно скорее.",
            "Если кого-либо признают виновным, его немедленно исключат из нашего сообщества.",
            "Никто не требует, чтобы ты извлекал выгоду из того, что случилось.",
            "Судье следовало назначить пенальти.",
            "Предметы роскоши обычно облагаются высокими налогами.",
          ]}
        />
      </Group>
      <h3>B.</h3>
      <Group>
        <p>
          <em>Переведите предложения на английский язык:</em>
        </p>
        <ol>
          <li>Нет гарантии, что он говорит правду.</li>
          <li>Когда приезжал автобус, толпа двигалась вперед.</li>
          <li>Я жалею, что вышла за него замуж ради денег.</li>
          <li>Он выглядел так, как будто увидел привидение.</li>
          <li>Он был оштрафован за превышение (ограничения) скорости.</li>
          <li>Наш дом находится по соседству с полицейским участком.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "There is no guarantee that he is telling the truth.",
            "When the bus came, the crowd would move forward.",
            "I wish I hadn’t married him for money.",
            "He looked as if he had seen a ghost.",
            "He was fined for exceeding the speed limit.",
            "Our house is next door to the police station.",
          ]}
        />
      </Group>
      <h3>C.</h3>
      <Group>
        <p>
          <em>Дайте правильный ответ:</em>
        </p>
        <MultipleChoice
          items={[
            { prompt: "I wish I ______ here then.", options: ["a. had been", "b. was"] },
            { prompt: "He proposed ______ him.", options: ["a. we join", "b. us to join"] },
            {
              prompt: "______ they might, they couldn't see us.",
              options: ["a. Tried how", "b. Try as"],
            },
            {
              prompt: "I'd rather you ______ anybody about it.",
              options: ["a. don't tell", "b. didn't tell"],
            },
            { prompt: "He has never ______ alcohol.", options: ["a. abused", "b. abuse"] },
          ]}
        />
        <HomeworkAnswers
          items={["a. had been", "a. we join", "b. Try as", "b. didn’t tell", "a. abused"]}
        />
      </Group>
      <p>
        <em>Удачи!</em>
      </p>
    </>
  );
}
