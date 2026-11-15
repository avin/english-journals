import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";

export function BeginnerLesson22Appendix() {
  return (
    <>
      <h2>ПРИЛОЖЕНИЕ К УРОКУ 22</h2>
      <Group>
        <p>
          <strong>22.1. Герундий (Gerund)</strong> - это неличная форма глагола, имеющая признаки
          глагола и существительного. Обычно образуется от основы глагола с помощью окончания{" "}
          <strong>-ing.</strong>
        </p>
        <p>Примеры:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "He likes **reading**.", ru: "Он любит *чтение (или: читать).*" },
            { en: "**Reading** is **knowing**.", ru: "*Чтение* - значит *знание.*" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>22.2.</strong> Герундий употребляется:
        </p>
        <p>а) после определённых глаголов:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "It has stopped **raining**.",
              ru: "Дождь прекратился *(досл.: прекратило дождить).*",
            },
          ]}
        />
        <p>б) после предлогов:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "You can learn it by **doing it**.",
              ru: "Ты можешь научиться, делая *(досл.: деланием)* это.",
            },
          ]}
        />
        <p>с) в некоторых выражениях:</p>
        <TransExercise
          direction="en-ru"
          items={[{ en: "It's no use **waiting**.", ru: "Не стоит *ждать.*" }]}
        />
      </Group>
      <Group>
        <p>
          <strong>22.3.</strong> Герундий в основном выполняет в предложении те же функции, что и
          имя существительное, и является:
        </p>
        <TransExercise
          direction="en-en2"
          items={[
            { en: "а) подлежащим:", en2: "**Walking** in the woods is nice." },
            { en: "б) прямым дополнением:", en2: "I like **reading**." },
            {
              en: "с) именной частью составного сказуемого:",
              en2: "Reading is **knowing**.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>22.4.</strong> Глагольные признаки герундия. Как и глагол, герундий может
          употребляться:
        </p>
        <TransExercise
          direction="en-en2"
          items={[
            { en: "а) с наречием:", en2: "He likes **driving** __fast__." },
            {
              en: "б) с обстоятельством:",
              en2: "She likes **reading** __in the evening__.",
            },
            { en: "с) с прямым дополнением:", en2: "**Spending** __money__ is easy." },
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>22.5.</strong> Некоторые неисчисляемые существительные в данных значениях употребляются в{" "}
          <em>единственном числе.</em> Например:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Much **progress** was made.",
              ru: "Был достигнут (досл.: сделан) большой *прогресс.*",
            },
            { en: "This **furniture** is old.", ru: "Эта *мебель* старая." },
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>22.6.</strong> Употребление <em>множественного числа</em> имён существительных:
        </p>
        <p>а) у исчисляемых существительных после числительного больше единицы:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "We waited for one and a half **hours**.",
              ru: "Мы ждали полтора часа.",
            },
          ]}
        />
        <p>б) при назывании нескольких предметов:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Many people lost their **lives**.",
              ru: "Много людей погибло (досл.: лишилось своих жизней).",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>22.7.</strong> Новые неправильные глаголы:
        </p>
        <p>
          to lend — lent — lent — давать в долг (кому-то)
          <br />
          to withdraw — withdrew — withdrawn — изымать, снимать со счёта
        </p>
      </Group>
    </>
  );
}
