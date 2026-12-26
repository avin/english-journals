import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";
export function AdvancedLesson04Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 4</h2>
      <h3>A.</h3>
      <Group>
        <p>Переведите на русский язык:</p>
        <ol>
          <li>
            How dare you say you love your wife to distraction? You walked out on her a year ago.
          </li>
          <li>
            If you want to maintain your friendship with these people, you shouldn&apos;t confine
            yourself to discussing economic issues with them.
          </li>
          <li>
            I would really appreciate it if you could inform me about that as soon as possible.
          </li>
          <li>
            This sort of scientific experiment calls for a good deal of patience and precision.
          </li>
          <li>I&apos;m nearly driven to distraction by your ignorance.</li>
          <li>Do you think my degree will be recognized in England?</li>
        </ol>
        <HomeworkAnswers
          items={[
            "Как ты смеешь говорить, что безумно любишь свою жену? Ты ушёл от неё год назад.",
            "Если ты хочешь сохранить дружбу с этими людьми, тебе не следует ограничиваться обсуждением с ними экономических вопросов.",
            "Я был бы очень признателен, если бы Вы сообщили мне об этом как можно скорее.",
            "Такой научный эксперимент требует большого терпения и точности.",
            "Твоё невежество почти сводит меня с ума.",
            "Как ты думаешь, мой диплом признают в Англии?",
          ]}
        />
      </Group>
      <h3>B.</h3>
      <Group>
        <p>Переведите на английский язык:</p>
        <ol>
          <li>Я не знаю, узнаю ли я его. Я не видел его двадцать лет.</li>
          <li>Мы сейчас принимаем участие в историческом событии.</li>
          <li>Ты сам напрашиваешься на неприятности, когда ведешь автомобиль так невнимательно.</li>
          <li>Передавай привет от меня своим родителям.</li>
          <li>Я не думаю, что смогу уговорить его на такое длинное путешествие.</li>
          <li>Оба автомобиля были совершенно разбиты в том лобовом столкновении.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "I don’t know whether I’ll recognise him. I haven’t seen him for twenty years.",
            "We are now taking part in a historic event.",
            "You are asking for trouble when you drive so carelessly.",
            "Give my regards to your parents.",
            "I don’t think I can talk him into such a long journey.",
            "Both cars were completely wrecked in that head-on collision.",
          ]}
        />
      </Group>
      <h3>C.</h3>
      <Group>
        <p>Правильно объедините между собой фрагменты предложений из первой и второй группы:</p>
        <p>
          <strong>I</strong>
        </p>
        <ol type="a">
          <li>I appreciate that</li>
          <li>Actually, I need more time</li>
          <li>This cannot be regarded as</li>
          <li>I love this girl</li>
        </ol>
        <p>
          <strong>II</strong>
        </p>
        <ol>
          <li>to get it done.</li>
          <li>you did it for me.</li>
          <li>to distraction.</li>
          <li>historical evidence.</li>
        </ol>
        <p>
          <strong>Ответы:</strong> a) ... b) ... c) ... d) ...
        </p>
        <HomeworkAnswers
          items={[
            "a) 2. I appreciate that you did it for me.",
            "b) 1. Actually, I need more time to get it done.",
            "c) 4. This cannot be regarded as historical evidence.",
            "d) 3. I love this girl to distraction.",
          ]}
        />
      </Group>
      <p>Удачи!</p>
    </>
  );
}
