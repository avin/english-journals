import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";

export function BeginnerLesson09Appendix() {
  return (
    <>
      <h2>ПРИЛОЖЕНИЕ К УРОКУ 9</h2>
      <Group>
        <p>
          9.1. Определенный артикль <strong>the</strong> обычно не употребляется перед названиями
          приёмов пищи, когда речь идёт о них в общем смысле.
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I like to smoke after **dinner**.",
              ru: "Мне нравится *курить* после обеда.",
            },
            { en: "Have you had **breakfast**?", ru: "Ты *позавтракал*?" },
          ]}
        />
      </Group>
      <Group>
        <p>9.2. Названия времен года могут употребляться без артикля или с the:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "Do you like **winter**?", ru: "Тебе нравится *зима*?" },
            { en: "I walk a lot in **summer**.", ru: "Я много гуляю *летом*." },
          ]}
        />
      </Group>
      <Group>
        <p>
          9.3. В выражениях <strong>in prison</strong> и <strong>in hospital</strong> артикль обычно{" "}
          опускается, когда речь идёт о заключённом или пациенте. Для самого здания употребляется{" "}
          <strong>the</strong>. В выражении <strong>go to the market</strong> (идти на рынок)
          артикль обычно сохраняется.
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He went to **prison** for five years.",
              ru: "Он попал в *тюрьму* на пять лет.",
            },
            { en: "They have gone to **the market**.", ru: "Они ушли на *рынок*." },
          ]}
        />
      </Group>
      <Group>
        <p>9.4. Некоторые существительные образуют множественное число не по общим правилам:</p>
        <p>
          1. foot - feet
          <br />
          tooth - teeth
          <br />
          mouse - mice
        </p>
        <p>
          2. wife - wives
          <br />
          life - lives
          <br />
          leaf - leaves
          <br />
          loaf - loaves
        </p>
        <p>
          3. man - men
          <br />
          woman - women
          <br />
          fireman - firemen
        </p>
        <p>
          4. potato - potatoes
          <br />
          tomato - tomatoes
        </p>
        <p>
          5. child - children
          <br />
          ox - oxen
        </p>
        <p>
          6. deer - deer
          <br />
          sheep - sheep
        </p>
      </Group>
      <Group>
        <p>
          9.5. Правильные глаголы (<em>напр.</em>, <strong>to park, to stay</strong>) имеют три
          основные формы:
        </p>
        <p>
          to park - parked - parked
          <br />
          to stay - stayed - stayed
        </p>
      </Group>
      <Group>
        <p>9.6. Три основные формы неправильных глаголов:</p>
        <p>
          to see - saw - seen
          <br />
          to go - went - gone
          <br />
          to drive - drove - driven
          <br />
          to get - got - got
          <br />
          to know - knew - known
          <br />
          to speak - spoke - spoken
          <br />
          to put - put - put
          <br />
          to have - had - had
        </p>
      </Group>
      <Group>
        <p>
          9.7. Союз <strong>that</strong> в сложных английских предложениях часто пропускается:
          <br />
          We see <strong>that</strong> he has gone. = We see he has gone.
        </p>
      </Group>
      <Group>
        <p>
          9.8. <strong>Too</strong> в значении <em>тоже, также</em> ставится обычно в конце
          предложения:
          <br />
          We read these books <strong>too</strong>.
        </p>
      </Group>
    </>
  );
}
