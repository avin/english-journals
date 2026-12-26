import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";
export function IntermediateLesson30Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 30</h2>
      <Group>
        <p>
          <em>A. Переведите на русский язык:</em>
        </p>
        <ol>
          <li>There was water as far as the eye could see.</li>
          <li>Measures were taken against the approaching hurricane.</li>
          <li>You had left all the things on.</li>
          <li>This is the least accessible of all the places suggested.</li>
          <li>We saw them coming down the platform.</li>
          <li>He was very candid about these private matters.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "Вода была всюду, насколько хватало глаз.",
            "Были приняты меры против приближающегося урагана.",
            "Ты оставил всё включённым.",
            "Это наименее доступное из всех предложенных мест.",
            "Мы видели, как они шли по платформе.",
            "Он был очень откровенен в этих личных делах.",
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>B. Переведите на английский язык:</em>
        </p>
        <ol>
          <li>Знаешь ли ты, что находится в этой коробке?</li>
          <li>Она вбежала в горящий дом.</li>
          <li>Подожди здесь, пока я вернусь.</li>
          <li>Я сообщу тебе результат до десяти часов.</li>
          <li>Они сражались с необычайным мужеством.</li>
          <li>Он хочет сейчас же увидеть какие-нибудь ощутимые результаты.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "Do you know what is in this box?",
            "She ran into the burning house.",
            "Wait here until I come back.",
            "I’ll let you know the result before ten o’clock.",
            "They fought with extraordinary courage.",
            "He wants to see some tangible results immediately.",
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>C. Исправьте ошибку в каждом предложении:</em>
        </p>
        <ol>
          <li>We shall continue til Sunday.</li>
          <li>She was found dead into the bedroom.</li>
          <li>Are you again the death penalty?</li>
          <li>We enjoyed the splendid of it all.</li>
          <li>Are they edable?</li>
        </ol>
        <HomeworkAnswers
          items={[
            "We shall continue till Sunday.",
            "She was found dead in the bedroom.",
            "Are you against the death penalty?",
            "We enjoyed the splendour of it all.",
            "Are they edible?",
          ]}
        />
      </Group>
      <p>
        <em>Успехов!</em>
      </p>
    </>
  );
}
