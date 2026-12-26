import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function BeginnerLesson04Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 4</h2>
      <p>После выполнения сверьтесь с ответами под каждым заданием.</p>
      <ExerciseSection title="A.">
        <Group>
          <p>
            <em>Переведите на русский язык:</em>
          </p>
          <ol>
            <li>Do you think she wants to go by train to Kyiv?</li>
            <li>It’s a nice day for a long walk to that square.</li>
            <li>She will be at work in her office at five.</li>
            <li>It takes three minutes to go by bus to the shopping street.</li>
            <li>At half past ten I will not be at home.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Как Вы думаете, она хочет поехать в Киев на поезде?",
              "Сегодня хороший день для долгой прогулки до той площади.",
              "Она будет на работе в своём офисе в пять.",
              "До торговой улицы три минуты езды на автобусе.",
              "В половине одиннадцатого меня не будет дома.",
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
            <li>Ты входишь в комнату через голубые двери.</li>
            <li>Вам часто хочется пойти вечером на прогулку к её дому?</li>
            <li>В восемь (минут) девятого она получит там хорошие часы.</li>
            <li>Есть ли стул у (того) стола за теми голубыми статуями?</li>
            <li>Он хочет второй раз написать этой девушке?</li>
            <li>Я смотрю на часы и вижу, что половина четвертого пополудни.</li>
            <li>Сначала мы хотим поблагодарить тех мальчиков.</li>
            <li>Она хочет посмотреть на (те) зеленые машины?</li>
          </ol>
          <HomeworkAnswers
            items={[
              "You enter the room through the blue door.",
              "Do you often want to go for a walk to her house in the evening?",
              "At eight minutes past eight she will get a nice clock there.",
              "Is there a chair at the table behind those blue statues?",
              "Does he want to write to the girl a second time?",
              "I look at the clock and see that it’s half past three in the afternoon.",
              "First we want to thank those boys.",
              "Does she want to look at the green cars?",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C:">
        <Group>
          <p>
            <em>Исправьте ошибку в следующих предложениях.</em>
          </p>
          <ol>
            <li>It’s nice to see those green clock at home.</li>
            <li>Does he goes at six o’clock in the evening?</li>
            <li>I want you to have a good time in this houses.</li>
            <li>Do you are in Moscow today?</li>
            <li>The table is there, he’s red.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "It’s nice to see that green clock at home.",
              "Does he go at six o’clock in the evening?",
              "I want you to have a good time in this house.",
              "Are you in Moscow today?",
              "The table is there, it’s red.",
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
