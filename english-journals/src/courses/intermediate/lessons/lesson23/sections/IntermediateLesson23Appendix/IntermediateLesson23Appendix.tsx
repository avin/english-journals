import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";

export function IntermediateLesson23Appendix() {
  return (
    <>
      <h2>ПРИЛОЖЕНИЕ К УРОКУ 23</h2>
      <Group>
        <p>
          23.1. Глаголы, после которых следует употреблять <b>герундий</b>:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "They **avoided** __stepping__ on the grass.",
              ru: "Они избегали (того, чтобы) наступать на траву.",
            },
            {
              en: "They **kept on** __giving__ the same answers.",
              ru: "Они по-прежнему давали те же самые ответы.",
            },
            {
              en: "Don’t **put off** __repairing__ the watch.",
              ru: "Не откладывай с ремонтом (этих) часов.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          23.2. Глаголы, после которых можно употребить и инфинитив без частицы <b>to</b>, и
          герундий (без особой разницы в значении):
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I have **omitted** __to close/closing__ the door.",
              ru: "Я забыл закрыть дверь.",
            },
            {
              en: "You can no longer **delay** __to send/sending__ the message.",
              ru: "Ты уже не можешь дольше откладывать с отправкой этого сообщения.",
            },
            {
              en: "In the afternoon it **started** __to snow/snowing__.",
              ru: "Во второй половине дня начал идти снег.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          23.3. Глаголы, после которых инфинитив с частицей <b>to</b> относится к конкретной
          ситуации, а отглагольное существительное выражает общее утверждение:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I **would like** __to go__ now.",
              ru: "Я хотел бы уже идти.",
            },
            {
              en: "I **like** __reading__.",
              ru: "Я люблю читать.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          23.4. После глаголов <b>to need</b> и <b>to want</b> употребление отглагольного
          существительного придает предложению <b>страдательное</b> значение:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The cupboard **wants** __cleaning__.",
              ru: "(Этот) шкаф нуждается в чистке.",
            },
            {
              en: "The grass **needs** __cutting__.",
              ru: "Трава нуждается в стрижке.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          23.5. Глагол <b>to try</b> в значении «<i>пытаться, пробовать</i>» сочетается с
          инфинитивом с частицей <b>to</b>:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "We **tried** __to reach__ the other side of the street.",
              ru: "Мы пробовали перейти на другую сторону улицы.",
            },
          ]}
        />

        <p>
          <b>To try</b> в значении «<i>проводить эксперимент</i>» употребляется с отглагольным
          существительным:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He **tried** __translating__ books for a while, but he didn’t really like it.",
              ru: "Он некоторое время пытался переводить книги, но на самом деле ему это не нравилось.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          23.6. Несколько фраз, которые употребляются в <b>повседневной</b> речи:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "I forgot all about it.", ru: "Я совершенно об этом забыл." },
            { en: "This way, please.", ru: "Сюда, пожалуйста." },
          ]}
        />
      </Group>
    </>
  );
}
