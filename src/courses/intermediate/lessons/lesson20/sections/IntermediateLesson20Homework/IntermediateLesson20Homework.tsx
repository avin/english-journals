import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function IntermediateLesson20Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 20</h2>
      <Group>
        <p>
          <em>A. Переведите на русский язык:</em>
        </p>
        <ol>
          <li>I judge him to be the right man to do it.</li>
          <li>Could you get him to agree?</li>
          <li>The weather caused him to stay at home.</li>
          <li>He allowed these records to be sold.</li>
          <li>I want the window to be closed.</li>
          <li>She persuaded her son to sing it.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "Я считаю его подходящим человеком, чтобы сделать это.",
            "Не мог бы ты добиться его согласия?",
            "Погода заставила его остаться дома.",
            "Он разрешил продать эти пластинки.",
            "Я хочу, чтобы окно закрыли.",
            "Она уговорила своего сына спеть это.",
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>B. Переведите на английский язык:</em>
        </p>
        <ol>
          <li>Мы знаем, что он выехал на прошедшей неделе.</li>
          <li>Она хотела, чтобы ее письма были сожжены.</li>
          <li>Он приказал, чтобы тех заключенных забрали.</li>
          <li>Я считаю это слишком опасным.</li>
          <li>Я уговорил ее проглотить те пилюли.</li>
          <li>Я предполагаю, что он болен.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "We know that he left last week.",
            "She wanted her letters to be burnt.",
            "He ordered those prisoners to be taken away.",
            "I consider it to be too dangerous.",
            "I persuaded her to swallow those pills.",
            "I suppose him to be ill.",
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>C. Найдите ошибку в каждом из следующих предложений:</em>
        </p>
        <ol>
          <li>I suppose them leave early.</li>
          <li>We thought them be poor.</li>
          <li>I’m going to be operated.</li>
          <li>She wouldn’t like he to help her.</li>
          <li>I want the money to be pay in instalments.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "I suppose them to leave early.",
            "We thought them to be poor.",
            "I’m going to be operated on.",
            "She wouldn’t like him to help her.",
            "I want the money to be paid in instalments.",
          ]}
        />
      </Group>
      <p>
        <em>Удачи!</em>
      </p>
    </>
  );
}
