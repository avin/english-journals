import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";
export function AdvancedLesson24Homework() {
  return (
    <>
      <h2>ДОМАШНЯЯ РАБОТА УРОКА 24</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>Переведите предложения на русский язык:</p>
          <ol>
            <li>It'll take two weeks to draw up the report and have it published.</li>
            <li>
              Today I've talked to several entrepreneurs who are willing to employ some of this
              year's graduates from our university.
            </li>
            <li>I've never been by the sea - I've never seen the sea with my own eyes.</li>
            <li>He was hit with a stone and is now being operated on in hospital.</li>
            <li>I think all these measures are disincentives to work.</li>
            <li>I've never tried singing in such a high voice.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Понадобится две недели, чтобы составить отчёт и опубликовать его.",
              "Сегодня я поговорил с несколькими предпринимателями, которые готовы принять на работу некоторых выпускников нашего университета этого года.",
              "Я никогда не был у моря - я никогда не видел моря собственными глазами.",
              "Его ударили камнем, и сейчас ему делают операцию в больнице.",
              "Я думаю, что все эти меры отбивают желание работать.",
              "Я никогда не пробовал петь таким высоким голосом.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>Переведите предложения на английский язык:</p>
          <ol>
            <li>“Я не верю ни в какие авторитеты”, - сказал мужчина в черной шляпе.</li>
            <li>Должен ли я подписать эти документы перьевой или шариковой ручкой?</li>
            <li>
              При отсутствии такого количества больных сотрудников мы не можем гарантировать, что
              выполним эту работу до конца недели.
            </li>
            <li>Он по-прежнему на меня зол.</li>
            <li>Он дрожит от холода, а она красная от злости.</li>
            <li>Этот стол я сделал такими простыми инструментами.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "“I don’t believe in any authorities,” said the man in the black hat.",
              "Should I sign these documents with a fountain pen or a ballpoint pen?",
              "In the absence of so many sick employees we can’t guarantee that we’ll finish this work by the end of the week.",
              "He is still angry with me.",
              "He is shivering with cold, and she is red with anger.",
              "I made this table with such simple tools.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C.">
        <Group>
          <p>Исправьте ошибку в каждом из следующих предложений:</p>
          <ol>
            <li>She was red by anger.</li>
            <li>He was hit in a hammer.</li>
            <li>Why are you singing with such a low voice?</li>
            <li>He is white with embarassment.</li>
            <li>This teacher is really patient to the children.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "She was red with anger.",
              "He was hit with a hammer.",
              "Why are you singing in such a low voice?",
              "He is white with embarrassment.",
              "This teacher is really patient with the children.",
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
