import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function BeginnerLesson23Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 23</h2>
      <Group>
        <p>
          <strong>A.</strong> <em>Переведите на русский язык:</em>
        </p>
        <ol>
          <li>The ships continued using the harbour.</li>
          <li>It's no good repairing it today.</li>
          <li>What a beautiful capital this is!</li>
          <li>We have spoken to many inhabitants today.</li>
          <li>Have you got a hammer for me?</li>
          <li>We will wait till they have given the information.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "Корабли продолжали пользоваться гаванью.",
            "Бесполезно чинить это сегодня.",
            "Какая это красивая столица!",
            "Мы сегодня говорили со многими жителями.",
            "У тебя есть для меня молоток?",
            "Мы подождём, пока они не дадут эту информацию.",
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>B.</strong> <em>Переведите на английский язык:</em>
        </p>
        <ol>
          <li>Я предпочитаю подождать, пока он напишет.</li>
          <li>Какие у тебя красивые очки!</li>
          <li>Она хотела этим сказать, что перестала рисовать.</li>
          <li>Многие люди предпочитали этот универмаг на этой неделе.</li>
          <li>Какие обширные окрестности!</li>
          <li>Не возражаешь, если мы пересечем эту долину пешком?</li>
        </ol>
        <HomeworkAnswers
          items={[
            "I prefer to wait until he has written.",
            "What beautiful glasses you have!",
            "She meant that she had stopped painting.",
            "Many people have preferred this department store this week.",
            "What extensive outskirts!",
            "Do you mind if we cross this valley on foot?",
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>C.</strong> <em>Исправьте ошибки в каждом из предложений:</em>
        </p>
        <ol>
          <li>I'll do it when I have finished to eat.</li>
          <li>What an impressive mountains!</li>
          <li>I will bring them as soon as I will buy them.</li>
          <li>He has saw many slums today.</li>
          <li>Is it dangerous to cross the throughfare?</li>
        </ol>
        <HomeworkAnswers
          items={[
            "I’ll do it when I have finished eating.",
            "What impressive mountains!",
            "I will bring them as soon as I have bought them.",
            "He has seen many slums today.",
            "Is it dangerous to cross the thoroughfare?",
          ]}
        />
      </Group>
      <p>
        <em>Удачи!</em>
      </p>
    </>
  );
}
