import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function BeginnerLesson12Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 12</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>
            <em>Переведите на русский язык:</em>
          </p>
          <ol>
            <li>Have you made this fireplace?</li>
            <li>She has shown her picture.</li>
            <li>There were a lot of carpets on the floor.</li>
            <li>Have you taken it to the office?</li>
            <li>Put the flowers next to the ashtray.</li>
            <li>They have bought the stamps.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Ты сделал этот камин?",
              "Она показала свою картину.",
              "На полу было много ковров.",
              "Ты отнёс это в офис?",
              "Поставь цветы рядом с пепельницей.",
              "Они купили эти марки.",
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
            <li>
              Мы сели там, под лампой. <em>(прост. прош. вр.)</em>
            </li>
            <li>
              Солнце светило мне в глаза. <em>(прост. прош. вр.)</em>
            </li>
            <li>
              Она положила книги в кухне. <em>(наст. заверш. вр.)</em>
            </li>
            <li>Они должны заплатить до мая.</li>
            <li>Он приехал из Парижа.</li>
            <li>Мы должны подождать наш автобус.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "We sat down there, under the lamp.",
              "The sun shone in my eyes.",
              "She has put the books in the kitchen.",
              "They have to pay before May.",
              "He has come from Paris.",
              "We have to wait for our bus.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C.">
        <Group>
          <p>
            <em>Исправьте ошибку в каждом из следующих предложений:</em>
          </p>
          <ol>
            <li>He bringed it to me.</li>
            <li>Has he cutted his hand?</li>
            <li>Have they came by bus?</li>
            <li>This is a high ceeling.</li>
            <li>The sun shines yesterday.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "He brought it to me.",
              "Has he cut his hand?",
              "Have they come by bus?",
              "This is a high ceiling.",
              "The sun shone yesterday.",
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
