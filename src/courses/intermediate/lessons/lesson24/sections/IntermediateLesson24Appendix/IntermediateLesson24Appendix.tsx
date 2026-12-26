import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";

export function IntermediateLesson24Appendix() {
  return (
    <>
      <h2>ПРИЛОЖЕНИЕ К УРОКУ 24</h2>
      <Group>
        <p>
          24.1. После глаголов <strong>to forget, to regret, to remember</strong> инфинитив с
          частицей to обычно указывает на действие в момент речи или после него, а герундий — на
          предшествующее действие:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Don’t **forget** __to close__ the door.",
              ru: "Не забудь закрыть дверь.",
            },
            {
              en: "He will never **forget** __driving__ the car.",
              ru: "Он никогда не забудет, как вел этот автомобиль.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          24.2. Когда речь идёт о невыполненном действии, после <strong>to forget</strong>
          употребляется инфинитив:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He **forgot** __to shave__ before leaving.",
              ru: "Он забыл побриться перед выходом.",
            },
            {
              en: "She **has forgotten** __to change__ the money.",
              ru: "Она забыла поменять деньги.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          24.3. Чтобы выразить то, что кто-то забыл нечто, случившееся перед определенным моментом в
          прошлом, можно употребить <strong>придаточное</strong> предложение:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The secretary **forgot** __that__ the letter had already been dictated.",
              ru: "Секретарша забыла, что это письмо уже диктовалось.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          24.4. <strong>Герундий</strong> с пассивным значением употребляется:
        </p>

        <p>
          1) после глагола <strong>to bear</strong> в вопросительных и отрицательных предложениях,
          например:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "This work can’t **bear** __comparing__ with his previous compositions.",
              ru: "Эта работа не выдерживает сравнения с его предыдущими сочинениями.",
            },
          ]}
        />

        <p>
          2) после слов <strong>worth, beyond</strong> а также <strong>past</strong>. В последнем
          примере первая форма звучит книжно, вторая обычная:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "It is **worth** __reading__.",
              ru: "Это стоит прочесть.",
            },
            {
              en: "Those criminals are **beyond** __saving__.",
              ru: "Тех преступников уже невозможно спасти.",
            },
            {
              en: "The patient is **past** __operating on__. / The patient can no longer be operated on.",
              ru: "(Этого) пациента уже нельзя оперировать.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          24.5. <strong>Простое настоящее время</strong> можно применять для выражения будущего:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "It **takes place** on the sixth.",
              ru: "Это состоится шестого числа.",
            },
            {
              en: "Wait till they **get** there.",
              ru: "Подождите, пока они туда попадут.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          24.6. <strong>Простое настоящее</strong> время также употребляется при описании событий,
          которые произошли в прошлом:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "In 1939 the Second World War **begins**.",
              ru: "В 1939 году начинается Вторая Мировая война.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>24.7. Выражения, которые пригодятся в разговоре:</p>
        <TransExercise
          direction="en-ru"
          excludeFromPractice
          items={[
            { en: "That’s really too bad.", ru: "Действительно, жаль." },
            { en: "Let me have a shot at it.", ru: "Позволь мне попытаться." },
          ]}
        />
      </Group>
    </>
  );
}
