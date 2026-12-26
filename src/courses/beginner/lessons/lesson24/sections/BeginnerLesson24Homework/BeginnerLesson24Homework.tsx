import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function BeginnerLesson24Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 24</h2>
      <Group>
        <p>
          <strong>A.</strong> <em>Переведите на русский язык:</em>
        </p>
        <ol>
          <li>The people who had no cars went on foot.</li>
          <li>What delicious apples these are!</li>
          <li>The rivers which are too shallow cannot be used.</li>
          <li>The potatoes that have been dug are ready to be stocked.</li>
          <li>Many inhabitants have moved this year.</li>
          <li>This region, which is mountainous, has also many lakes.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "Люди, у которых не было машин, пошли пешком.",
            "Какие это вкусные яблоки!",
            "Реками, которые слишком мелкие, нельзя пользоваться.",
            "Выкопанный картофель готов к закладке на хранение.",
            "Многие жители переехали в этом году.",
            "В этом регионе, который является гористым, есть также много озёр.",
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>B.</strong> <em>Переведите на английский язык:</em>
        </p>
        <ol>
          <li>У тебя есть для меня запасная покрышка?</li>
          <li>Фермеры, которые тут всегда жили, выращивают пшеницу.</li>
          <li>Мы выезжаем, как только перепашем эти поля.</li>
          <li>Много дождей выпало в этом году?</li>
          <li>Это те люди, которые бросили курить.</li>
          <li>Есть много магистралей, которые очень широки.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "Have you got a spare tyre for me?",
            "The farmers, who have always lived here, grow wheat.",
            "We will leave as soon as we have ploughed these fields.",
            "Has there been much rain this year?",
            "These are the people who have stopped smoking.",
            "There are many thoroughfares which are very wide.",
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>C.</strong> <em>Исправьте ошибки в каждом из следующих предложений:</em>
        </p>
        <ol>
          <li>Our parents, that are very old, live here.</li>
          <li>I will do it when I finished this letter.</li>
          <li>Cars what are expensive are usually fast.</li>
          <li>What a beautiful valleys!</li>
          <li>This man what is my neighbour has caused the accident.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "Our parents, who are very old, live here.",
            "I will do it when I have finished this letter.",
            "Cars which are expensive are usually fast.",
            "What beautiful valleys!",
            "This man, who is my neighbour, has caused the accident.",
          ]}
        />
      </Group>
      <p>
        <em>Удачи!</em>
      </p>
    </>
  );
}
