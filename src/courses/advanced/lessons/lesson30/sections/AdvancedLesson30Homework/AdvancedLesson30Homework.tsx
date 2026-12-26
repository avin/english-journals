import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";
export function AdvancedLesson30Homework() {
  return (
    <>
      <h2>ДОМАШНЯЯ РАБОТА УРОКА 30</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>Переведите на русский язык:</p>
          <ol>
            <li>When will he finally overcome his shyness and tell us the truth?</li>
            <li>As far as I can remember he has always kept to himself.</li>
            <li>Nothing can stop him from having numerous affairs with his female colleagues.</li>
            <li>We’re going to organize a get-together for all our classmates.</li>
            <li>His stammering made it difficult for him to find a well-paid job.</li>
            <li>You’ll be informed about the results of the test by letter.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Когда он наконец преодолеет свою застенчивость и скажет нам правду?",
              "Насколько я помню, он всегда держался особняком.",
              "Ничто не может помешать ему заводить многочисленные романы с коллегами-женщинами.",
              "Мы собираемся организовать встречу для всех наших одноклассников.",
              "Из-за заикания ему было трудно найти хорошо оплачиваемую работу.",
              "О результатах теста Вам сообщат письмом.",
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
            <li>Большинство моих одноклассников владеют процветающими предприятиями.</li>
            <li>Его сократили за два года до пенсии.</li>
            <li>Методы воспитания детей в прошлом были гораздо более жесткими, чем сегодня.</li>
            <li>Среди выпускников этой школы при женском монастыре есть много известных людей.</li>
            <li>
              Мы будем поддерживать контакты путем переписки, если ты уедешь из нашего города.
            </li>
            <li>Не будь с ними слишком строгим.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Most of my classmates own prosperous businesses.",
              "He was made redundant two years before retirement.",
              "Methods of bringing up children were much stricter in the past than today.",
              "There are many famous people among the former pupils of this convent school.",
              "We will keep in touch by letter if you leave our town.",
              "Don’t be too strict with them.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C.">
        <Group>
          <p>
            Напишите рядом со словами, к какому варианту английского языка они относятся (BE) или
            (AE):
          </p>
          <ol>
            <li>to practice</li>
            <li>a license</li>
            <li>realise</li>
            <li>programme</li>
            <li>plough</li>
            <li>centre</li>
            <li>levelling</li>
          </ol>
          <HomeworkAnswers
            items={[
              "AE (BE - to practise)",
              "AE (BE - a licence)",
              "BE (AE - realize)",
              "BE (AE - program)",
              "BE (AE - plow)",
              "BE (AE - center)",
              "BE (AE - leveling)",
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
