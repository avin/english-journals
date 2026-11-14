import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";

export function BeginnerLesson10Appendix() {
  return (
    <>
      <h2>ПРИЛОЖЕНИЕ К УРОКУ 10</h2>
      <Group>
        <p>
          10.1. Согласование времён в английском языке предусматривает согласование временных форм
          глаголов главного и придаточного предложений в составе сложного, например:
        </p>
        <p>
          I <strong>know</strong> you <strong>are</strong> there.　 I <strong>knew</strong> you{" "}
          <strong>were</strong> there.
          <br />
          He <strong>thinks</strong> he <strong>knows</strong> us.　 He <strong>thought</strong> he{" "}
          <strong>knew</strong> us.
        </p>
      </Group>
      <Group>
        <p>
          10.2. Простое прошедшее время показывает, что действие и период времени, в котором оно
          происходило (произошло), завершились. На это часто указывают обстоятельства времени:{" "}
          <strong>yesterday, a minute ago, last year</strong> и др.
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I **saw** a good match **yesterday**.",
              ru: "*Вчера я видел* хороший матч.",
            },
            {
              en: "We **went** to England **last summer**.",
              ru: "*Прошлым летом* мы *ездили* в Англию.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          10.3. Настоящее завершенное время описывает действие, которое началось в прошлом, но
          последствия которого сказываются в данный момент, а также законченное действие в
          незавершившийся период времени, на что указывают такие обстоятельства времени, как{" "}
          <strong>today, this year</strong> и др.
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I **have** also **seen** this match.",
              ru: "Я тоже *видел* этот матч.",
            },
            { en: "We **have done** it today.", ru: "Мы *сделали* это сегодня." },
          ]}
        />
      </Group>
      <Group>
        <p>
          10.4. Личное местоимение <strong>it</strong> может заменить в предложениях названия
          предметов и животных, например:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I see **the cat**. **It** is white.",
              ru: "Я вижу *кошку. Она* белая.",
            },
            {
              en: "This is our **garden**. **It** is large.",
              ru: "Это наш *сад. Он* большой.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>10.5. Запомните употребление выделенных выражений:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Give me the newspaper, **please**.",
              ru: "Дай мне газету, *пожалуйста*.",
            },
            { en: "**Here you are.**", ru: "*Вот, пожалуйста.*" },
          ]}
        />
      </Group>
      <Group>
        <p>
          10.6. Два английских аналога выражения{" "}
          <em>
            <strong>разного рода</strong>
          </em>
          :
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "They have **all kinds of** animals.",
              ru: "У них есть *разные* животные.",
            },
            { en: "There are **all sorts of** people.", ru: "Люди бывают *разные*." },
          ]}
        />
      </Group>
      <Group>
        <p>
          10.7. Английский оборот, соответствующий русским выражениям:{" "}
          <em>
            <strong>Как дела?</strong>
          </em>{" "}
          или{" "}
          <em>
            <strong>Что слышно?</strong>
          </em>
          :
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "**How is** your sister?", ru: "*Как дела* у твоей сестры?" },
            { en: "**How are** your parents?", ru: "*Как дела* у твоих родителей?" },
          ]}
        />
      </Group>
      <Group>
        <p>
          10.8.{" "}
          <em>
            <strong>Смотреть</strong>
          </em>{" "}
          и{" "}
          <em>
            <strong>наблюдать</strong>
          </em>
          :
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "**Look at** the Moon.", ru: "*Посмотри* на луну." },
            { en: "Why do you **watch** her?", ru: "Почему ты *наблюдаешь* за ней?" },
          ]}
        />
      </Group>
      <Group>
        <p>10.9. Названия месяцев в английском пишутся с заглавной буквы:</p>
        <p>March, February.</p>
      </Group>
      <Group>
        <p>10.10. Неправильные глаголы:</p>
        <p>
          to be　to give　to fly
          <br />
          to do　to understand　to write
          <br />
          to think　to read
        </p>
      </Group>
    </>
  );
}
