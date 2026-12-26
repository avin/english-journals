import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";
export function AdvancedLesson08Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 8</h2>
      <h3>A.</h3>
      <Group>
        <p>Переведите предложения на русский язык:</p>
        <ol>
          <li>Let me give you some fatherly advice.</li>
          <li>He took a lively interest in everything.</li>
          <li>She may have queued at the checkout for a long time.</li>
          <li>I feel worn out after two sleepless nights.</li>
          <li>I nearly missed my ship owing to a traffic hold-up.</li>
          <li>I&apos;ve bought a lot of stuff in that department store.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "Позволь мне дать тебе отеческий совет.",
            "Он ко всему проявлял живой интерес.",
            "Возможно, она долго стояла в очереди в кассу.",
            "Я чувствую себя измотанным после двух бессонных ночей.",
            "Я чуть не опоздал на свой корабль из-за дорожной пробки.",
            "Я купил много всякой всячины в том универмаге.",
          ]}
        />
      </Group>
      <h3>B.</h3>
      <Group>
        <p>Переведите предложения на английский язык:</p>
        <ol>
          <li>Какие перемены вероятны?</li>
          <li>Я подписываюсь на два еженедельника.</li>
          <li>
            Мы провели прекрасный день на пляже. <em>(следует использовать heavenly)</em>
          </li>
          <li>Я тоже ненавижу ездить на автомобиле по городу.</li>
          <li>Моя жена часто болеет (болезненная).</li>
          <li>Каков твой ежемесячный доход?</li>
        </ol>
        <HomeworkAnswers
          items={[
            "What changes are likely?",
            "I subscribe to two weeklies.",
            "We had a heavenly day on the beach.",
            "I hate driving in the city too.",
            "My wife is sickly.",
            "What is your monthly income?",
          ]}
        />
      </Group>
      <h3>C.</h3>
      <Group>
        <p>Дополните английские предложения приведенными словами и словосочетаниями:</p>
        <p>a) lively b) presumably c) in a friendly manner d) daily e) cowardly</p>
        <ol>
          <li>We should treat them ... .</li>
          <li>Those products are delivered ... .</li>
          <li>After a ... discussion we reached an agreement.</li>
          <li>His ... behaviour did not surprise me.</li>
          <li>
            He has just returned from his business trip so ... he&apos;ll be too tired to join us
            tonight.
          </li>
        </ol>
        <HomeworkAnswers
          items={[
            "c) We should treat them in a friendly manner.",
            "d) Those products are delivered daily.",
            "a) After a lively discussion we reached an agreement.",
            "e) His cowardly behaviour did not surprise me.",
            "b) He has just returned from his business trip so presumably he’ll be too tired to join us tonight.",
          ]}
        />
      </Group>
      <p>
        <em>Удачи!</em>
      </p>
    </>
  );
}
