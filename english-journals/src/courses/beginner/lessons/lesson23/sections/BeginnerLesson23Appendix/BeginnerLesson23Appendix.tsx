import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";

export function BeginnerLesson23Appendix() {
  return (
    <>
      <h2>ПРИЛОЖЕНИЕ К УРОКУ 23</h2>
      <Group>
        <p>
          <strong>23.1.</strong> Герундий употребляется после следующих глаголов:
        </p>
        <p>
          to hate — to prefer
          <br />
          to go on — to continue
          <br />
          to finish — to give up
        </p>
        <p>Например:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "They hate **mopping** the floor.",
              ru: "Они ненавидят *уборку* пола.",
            },
            {
              en: "Have you finished **writing**?",
              ru: "Вы закончили *писать (написание)?*",
            },
            { en: "He has given up **smoking**.", ru: "Он бросил курить." },
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>23.2.</strong> Выражение <strong>I have got</strong> часто употребляется вместо{" "}
          <strong>I have</strong> в значении <em>я получил (и сейчас имею).</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I have a car. = **I have got** a car.",
              ru: "У меня *есть* машина.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>23.3.</strong> Герундий употребляется также после следующих выражений:
        </p>
        <p>
          Do you mind... — I don't mind...
          <br />I can't help... — There is no...
          <br />
          This is like... — It's no good...
        </p>
        <p>Например:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Do you mind **waiting** there?",
              ru: "Ты не против *подождать* там?",
            },
            {
              en: "I don't mind **telling** you.",
              ru: "Я не против *рассказать* тебе.",
            },
            { en: "It's no good **trying**.", ru: "Не стоит *пытаться.*" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>23.4.</strong> Местоимение <strong>what</strong> употребляется перед
          существительными в восклицательных предложениях, выражающих сильные чувства.
          Неопределённый артикль <strong>a (an)</strong> употребляется в них только перед
          существительными в единственном числе, например:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "**What a** nice man!", ru: "*Какой* приятный человек!" },
            { en: "**What a** beautiful bird!", ru: "*Какая* красивая птичка!" },
          ]}
        />
        <p>
          <em>но:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**What** slippery roads!",
              ru: "*Какие (мн. число)* скользкие дороги!",
            },
            {
              en: "**What** oppressive heat!",
              ru: "*Какая (неисчисляемое)* удручающая жара!",
            },
            {
              en: "**What** expensive scissors!",
              ru: "*Какие (мн. число)* дорогие ножницы!",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>23.5.</strong> Два случая употребления настоящего завершённого времени.{" "}
          <strong>Present Perfect Tense</strong> употребляется:
        </p>
        <p>
          а) когда речь идёт о действии, которое происходило в ещё не закончившийся период времени,
          например:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I **have done** much work __today__.",
              ru: "Я *сегодня* много потрудился.",
            },
            {
              en: "Strange things **have happened** __this year__.",
              ru: "В этом году *произошли* удивительные вещи.",
            },
          ]}
        />
        <p>
          б) когда действие завершится к определенному моменту в будущем и об этом сообщается в
          придаточном предложении времени или условия (вводятся союзами{" "}
          <strong>if, when, till, as soon as</strong> и др.):
        </p>
        <p>
          I <u>shall</u> listen to you when <strong>I have finished</strong> this letter. -... когда{" "}
          <em>прочту...</em>
          <br />
          She <u>will</u> write to you <u>as soon as</u> she <strong>has reached</strong> her
          destination. -...как только <em>доберется</em> ...
          <br />
          Wait <u>till</u> <strong>I have read</strong> this. -...пока <em>прочитаю...</em>
        </p>
      </Group>
      <Group>
        <p>
          <strong>23.6.</strong> Неправильные глаголы в своих основных формах:
        </p>
        <p>
          to break — broke — broken — ломать, разбивать
          <br />
          to cost — cost — cost — стоить
          <br />
          to draw — drew — drawn — рисовать, чертить, привлекать
          <br />
          to lie — lay — lain — лежать
          <br />
          to steal — stole — stolen — красть
          <br />
          to mean — meant — meant — значить, иметь в виду
          <br />
          to swim — swam — swum — плыть
          <br />
          to throw — threw — thrown — бросать
          <br />
          to forbid — forbade — forbidden — запрещать
          <br />
          to feed — fed — fed — кормить
        </p>
      </Group>
      <Group>
        <p>
          <strong>23.7.</strong> Правильные глаголы:
        </p>
        <p>
          to hate — hated — hated — ненавидеть
          <br />
          to continue — continued — continued — продолжать
        </p>
      </Group>
    </>
  );
}
