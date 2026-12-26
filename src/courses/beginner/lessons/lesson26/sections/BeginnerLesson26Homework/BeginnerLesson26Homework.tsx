import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function BeginnerLesson26Homework() {
  return (
    <>
      <h2>ДОМАШНЯЯ РАБОТА 26</h2>
      <Group>
        <p>
          <strong>A.</strong> <em>Переведите на русский язык:</em>
        </p>
        <ol>
          <li>Can you repair your car yourself?</li>
          <li>Whatever you do, don't drive too fast.</li>
          <li>Suppose you got a raise!</li>
          <li>What are you going to do this afternoon?</li>
          <li>The least that you can do is write a letter.</li>
          <li>These ditches are very shallow.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "Ты можешь сам починить свою машину?",
            "Что бы ты ни делал, не езди слишком быстро.",
            "Представь, что ты получил прибавку к зарплате!",
            "Что ты собираешься делать сегодня днём?",
            "Самое меньшее, что ты можешь сделать, - это написать письмо.",
            "Эти канавы очень мелкие.",
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>B.</strong> <em>Переведите на английский язык:</em>
        </p>
        <ol>
          <li>Не её мать, а она сама умерла.</li>
          <li>Какой бы из этих стульев ты не купил, это будет дорогой (стул).</li>
          <li>Только бы денег было больше.</li>
          <li>Если ты не соберёшь быстро урожай, он испортится.</li>
          <li>Самое плохое, что может случиться, - это период жары.</li>
          <li>Ты знаешь что-либо более опасное, чем молния?</li>
        </ol>
        <HomeworkAnswers
          items={[
            "Not her mother, but she herself has died.",
            "Whichever of these chairs you buy, it will be an expensive one.",
            "If only there were more money!",
            "If you don’t harvest the crop quickly, it will go bad.",
            "The worst that can happen is a heat wave.",
            "Do you know anything more dangerous than lightning?",
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>C.</strong> <em>Исправьте ошибку в каждом предложении:</em>
        </p>
        <ol>
          <li>This is the cheapest lamp who I could find.</li>
          <li>We were shivvering in the cold.</li>
          <li>Have they stored the corn herselves?</li>
          <li>All who I need is a little time.</li>
          <li>If only I have more time!</li>
        </ol>
        <HomeworkAnswers
          items={[
            "This is the cheapest lamp that I could find.",
            "We were shivering in the cold.",
            "Have they stored the corn themselves?",
            "All that I need is a little time.",
            "If only I had more time!",
          ]}
        />
      </Group>
      <p>
        <em>Удачи!</em>
      </p>
    </>
  );
}
