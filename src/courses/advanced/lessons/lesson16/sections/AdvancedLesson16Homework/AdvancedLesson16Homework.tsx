import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";
export function AdvancedLesson16Homework() {
  return (
    <>
      <h2>ДОМАШНЯЯ РАБОТА УРОКА 16</h2>
      <h3>A.</h3>
      <Group>
        <p>
          <em>Переведите предложения на русский язык:</em>
        </p>
        <ol>
          <li>We haven't had this merchandise in stock since last year.</li>
          <li>I wonder what the matter was with him yesterday.</li>
          <li>He said it calmly and firmly in a matter-of-fact voice.</li>
          <li>I've rubbed in this ointment several times, but the rash hasn't disappeared yet.</li>
          <li>
            Yesterday I had a car accident. To make matters worse, I had an argument with my wife
            because I came home later than usual.
          </li>
          <li>How did you dare to tell him that nothing was the matter with us?</li>
        </ol>
        <HomeworkAnswers
          items={[
            "У нас не было этого товара на складе с прошлого года.",
            "Интересно, что с ним вчера было.",
            "Он сказал это спокойно и твёрдо, будничным голосом.",
            "Я несколько раз втирал эту мазь, но сыпь ещё не исчезла.",
            "Вчера я попал в аварию. В довершение всего я поссорился с женой, потому что пришёл домой позже обычного.",
            "Как ты посмел сказать ему, что с нами всё в порядке?",
          ]}
        />
      </Group>
      <h3>B.</h3>
      <Group>
        <p>
          <em>Переведите предложения на английский язык:</em>
        </p>
        <ol>
          <li>Эту работу следует закончить быстро.</li>
          <li>
            Несмотря на то, что ты о нем думаешь, никогда не говори ему, что ты о нем плохого
            мнения.
          </li>
          <li>Эти события имеют для меня большое значение.</li>
          <li>Я видел много красных пятен на его теле.</li>
          <li>
            Для меня это был вопрос жизни и смерти, поэтому я должен был согласиться с его
            предложением.
          </li>
          <li>Несмотря на то, что ты хорошо плаваешь, ты никогда меня не победишь.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "This work should be finished quickly.",
            "No matter what you think of him, never tell him that you have a low opinion of him.",
            "These events matter a great deal to me.",
            "I saw a lot of red spots on his body.",
            "It was a matter of life and death for me, so I had to accept his offer.",
            "No matter how well you swim, you will never beat me.",
          ]}
        />
      </Group>
      <h3>C.</h3>
      <Group>
        <p>
          <em>Впишите в предложения недостающие слова:</em>
        </p>
        <ol>
          <li>It's only a matter of __________ before they catch the thief.</li>
          <li>I hope __________ is the matter with your hand.</li>
          <li>No __________ how hard I try, I always lose.</li>
          <li>That's the __________ of the matter.</li>
          <li>It doesn't matter __________ me.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "It’s only a matter of time before they catch the thief.",
            "I hope nothing is the matter with your hand.",
            "No matter how hard I try, I always lose.",
            "That’s the end of the matter.",
            "It doesn’t matter to me.",
          ]}
        />
      </Group>
      <p>
        <em>Удачи!</em>
      </p>
    </>
  );
}
