import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";
export function IntermediateLesson29Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 29</h2>
      <Group>
        <p>
          <em>A. Переведите на русский язык:</em>
        </p>
        <ol>
          <li>Today’s temperature will not rise above zero.</li>
          <li>As an airline pilot you have to accept enormous responsibility.</li>
          <li>Those people are far too decent to do such a thing.</li>
          <li>Among the apples I had bought there was a rotten one.</li>
          <li>Curtains of sufficient length will have to be bought.</li>
          <li>The warmth of his smile caused everybody to like him instantly.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "Сегодняшняя температура не поднимется выше нуля.",
            "Как пилот авиалинии, ты должен брать на себя огромную ответственность.",
            "Те люди слишком порядочные, чтобы сделать такое.",
            "Среди яблок, которые я купил, было одно гнилое.",
            "Нужно будет купить шторы достаточной длины.",
            "Теплота его улыбки сразу располагала к нему всех.",
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>B. Переведите на английский язык:</em>
        </p>
        <ol>
          <li>Отец поделил деньги между двумя детьми.</li>
          <li>Ты когда-нибудь видел такое упрямство у маленького ребенка?</li>
          <li>Я собираюсь попросить номер телефона, не указанный в справочнике.</li>
          <li>Во время войны (этот) город несколько раз подвергся бомбардировке.</li>
          <li>Он любит вести уединенный образ жизни.</li>
          <li>Я не знаю, как проявить свою благодарность.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "The father divided the money between the two children.",
            "Have you ever seen such stubbornness in a small child?",
            "I am going to ask for an ex-directory number.",
            "The town was bombed several times during the war.",
            "He likes to lead a secluded life.",
            "I don’t know how to show my gratitude.",
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>C. Исправьте ошибку в каждом предложении:</em>
        </p>
        <ol>
          <li>He has lived here during four years.</li>
          <li>The distance among your house and mine is 2 miles.</li>
          <li>I don’t have much stronght left.</li>
          <li>He worked there like a secretary.</li>
          <li>My privasy is very important to me.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "He has lived here for four years.",
            "The distance between your house and mine is 2 miles.",
            "I don’t have much strength left.",
            "He worked there as a secretary.",
            "My privacy is very important to me.",
          ]}
        />
      </Group>
      <p>
        <em>Успехов!</em>
      </p>
    </>
  );
}
