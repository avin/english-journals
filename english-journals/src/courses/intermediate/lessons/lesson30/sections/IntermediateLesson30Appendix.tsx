import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
export function IntermediateLesson30Appendix() {
  return (
    <>
      <h2>ПРИЛОЖЕНИЕ К УРОКУ 30</h2>
      <Group>
        <p>
          30.1. Предлоги <strong>till</strong> и <strong>as far as</strong>:
        </p>

        <p>
          till — пока, до <em>(некоторого момента времени)</em>
          <br />
          as far as — до <em>(некоторого места)</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "We waited **till** sunset.",
              ru: "Мы ждали *до* захода солнца.",
            },
            {
              en: "He travelled with us **as far as** Kiev.",
              ru: "Он ехал с нами *до* Киева.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          30.2. Предлоги <strong>in</strong> и <strong>into</strong>:
        </p>

        <p>
          in — в, на <em>(относится к местоположению, отвечает на вопрос где?)</em>
          <br />
          into — в <em>(внутри чего-то)</em>, в{" "}
          <em>(относится к направлению, отвечает на вопрос куда?)</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He stayed **in** the hotel all afternoon.",
              ru: "Он находился *в* гостинице всю вторую половину дня.",
            },
            {
              en: "He ran **into** the street.",
              ru: "Он выбежал *на* улицу.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          30.3. Предлоги <strong>against, towards, by</strong>:
        </p>

        <p>
          against — против, вопреки; по отношению к, в связи; в ожидании
          <br />
          towards — под, к, в направлении <em>(относится к направлению или времени)</em>
          <br />
          by — до <em>(какого-то момента времени)</em>, к <em>(какому-то моменту времени)</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "They were **against** it.",
              ru: "Они были *против* этого.",
            },
            {
              en: "We grew more and more excited **against** his coming.",
              ru: "Мы становились все более и более возбужденными *в ожидании* его прихода.",
            },
            {
              en: "She came walking **towards** me.",
              ru: "Она (подо)шла ко мне.",
            },
            {
              en: "The rain started **towards** evening.",
              ru: "*К* вечеру начался дождь.",
            },
            {
              en: "I shall be ready **by** Thursday.",
              ru: "*К* четвергу я буду готов.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>30.4. Прилагательные и соответствующие им существительные:</p>
        <p>
          horrible — horror
          <br />
          squalid — squalor
          <br />
          candid — candour
          <br />
          vigorous — vigour
        </p>
      </Group>
      <Group>
        <p>30.5. Предлоги, образующие в сочетании с глаголами устойчивые выражения:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I saw her **across** the street.",
              ru: "Я увидел ее на другой стороне улицы.",
            },
            {
              en: "Try **to throw** the rope **across**.",
              ru: "Попробуй перебросить веревку.",
            },
            {
              en: "Sunlight **fell through** the window.",
              ru: "Через окно падал солнечный свет.",
            },
            {
              en: "Did they **let** you **through**?",
              ru: "Они пропустили тебя?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          30.6. Прилагательные с суффиксом <strong>-ible</strong>:
        </p>
        <p>
          plausible
          <br />
          accessible
          <br />
          tangible
          <br />
          legible
          <br />
          susceptible
          <br />
          feasible
        </p>
      </Group>
    </>
  );
}
