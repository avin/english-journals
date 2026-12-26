import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";
export function AdvancedLesson02Homework() {
  return (
    <>
      <h2>ДОМАШНЯЯ РАБОТА УРОКА 2</h2>
      <h3>A.</h3>
      <Group>
        <p>Переведите на русский язык:</p>
        <ol>
          <li>I don&apos;t envisage making any journey to France this month.</li>
          <li>I regret to inform you that you&apos;re no longer a student.</li>
          <li>My clothes need washing.</li>
          <li>
            When I was in England two years ago, I used to attend this professor&apos;s lectures.
          </li>
          <li>I prefer watching TV to walking.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "Я не предполагаю совершать какую-либо поездку во Францию в этом месяце.",
            "С сожалением сообщаю Вам, что Вы больше не студент.",
            "Мою одежду нужно постирать.",
            "Когда я был в Англии два года назад, я посещал лекции этого профессора.",
            "Я предпочитаю смотреть телевизор, а не гулять.",
          ]}
        />
      </Group>
      <h3>B.</h3>
      <Group>
        <p>Переведите на английский язык:</p>
        <ol>
          <li>Я никогда не привыкну к работе на этом месте.</li>
          <li>Я боюсь подумать о том, что случится, когда я его встречу.</li>
          <li>Почему ты отрицаешь, что получаешь от нее письма?</li>
          <li>Ты не мог бы перестать разговаривать, так как я ничего не слышу?</li>
          <li>
            Вероятно, сегодня будет идти дождь. (используйте слово <strong>likely</strong>)
          </li>
          <li>Извините, что я Вас прерываю, но я хочу сказать Вам что-то очень важное.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "I will never get used to working in this place.",
            "I dread to think what will happen when I meet him.",
            "Why do you deny getting letters from her?",
            "Could you stop talking, as I can’t hear anything?",
            "It is likely to rain today.",
            "I’m sorry to interrupt you, but I want to tell you something very important.",
          ]}
        />
      </Group>
      <h3>C.</h3>
      <Group>
        <p>Исправьте ошибки в каждом предложении:</p>
        <ol>
          <li>Please, remember to talking to him.</li>
          <li>He used playing the piano when he was a child.</li>
          <li>My socks need to mend.</li>
          <li>Would you like to playing bridge?</li>
          <li>I&apos;m just starting write a letter to him.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "Please, remember to talk to him.",
            "He used to play the piano when he was a child.",
            "My socks need mending.",
            "Would you like to play bridge?",
            "I’m just starting to write a letter to him.",
          ]}
        />
      </Group>
    </>
  );
}
