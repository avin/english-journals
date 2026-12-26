import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";

export function BeginnerLesson14Appendix() {
  return (
    <>
      <h2>ПРИЛОЖЕНИЕ К УРОКУ 14</h2>
      <Group>
        <p>
          14.1. Слово <strong>own</strong> в предложении может употребляться в двух конструкциях:
        </p>
        <p>
          а) если перед существительным стоит притяжательное местоимение, то <strong>own</strong>{" "}
          ставится между этим местоимением и существительным, например:
        </p>
        <p>
          This is our <strong>own</strong> house.
          <br />
          He drives his <strong>own</strong> car.
        </p>
        <p>
          б) если перед существительным стоит неопределённый артикль, то <strong>own</strong>{" "}
          ставится после существительного в сочетании с притяжательным местоимением и предлогом{" "}
          <strong>of</strong>:
        </p>
        <p>
          She has <strong>a room of her own</strong>.<br />
          We have <strong>an office of our own</strong>.
        </p>
      </Group>
      <Group>
        <p>
          14.2. Прошедшее длительное время (<strong>Past Continuous Tense</strong>) образуется
          следующим образом:
        </p>
        <p>
          <strong>to be</strong> в прост. прош. вр.: <strong>was, were</strong> + основной глагол с
          окончанием <strong>-ing</strong>
        </p>
        <p>
          Употребляется для описания длительного действия или состояния, происходившего в
          определенный момент в прошлом (<strong>last week, last month</strong> и т. д.)
          <br />
          Например:
        </p>
        <p>
          We <strong>were working</strong> when he entered.
          <br />I <strong>was reading</strong> last night.
        </p>
        <p>
          В предложениях с <strong>Past Continuous</strong> часто указывается момент совершения
          действия.
        </p>
      </Group>
      <Group>
        <p>
          14.3. Слово <strong>уже</strong> переводится в вопросе как:
        </p>
        <p>
          <strong>already</strong> — если необходимо выразить удивление по поводу быстроты
          осуществления действия;
          <br />
          <strong>yet</strong> — если речь идет об обычном вопросе, когда действие уже совершилось,
          например:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Have you had your breakfast already?",
              ru: "(Неужели) У Вас уже был завтрак?",
            },
            { en: "Have you had your breakfast yet?", ru: "У Вас уже был завтрак?" },
          ]}
        />
        <p>
          Отрицательный ответ на этот вопрос может содержать слово <strong>yet</strong>:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "We have not yet had breakfast. / We have not had our breakfast yet.",
              ru: "У нас ещё не было завтрака.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          14.4. В стандартном английском для обычного отрицания не объединяют два отрицательных
          слова:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "There was nobody in the room.", ru: "В комнате никого не было." },
            { en: "I have nothing to eat.", ru: "У меня нет ничего поесть." },
          ]}
        />
        <p>(одно отрицание) — (двойное отрицание)</p>
      </Group>
    </>
  );
}
