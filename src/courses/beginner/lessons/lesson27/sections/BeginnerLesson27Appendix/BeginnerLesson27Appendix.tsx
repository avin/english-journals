import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";

export function BeginnerLesson27Appendix() {
  return (
    <>
      <h2>ПРИЛОЖЕНИЕ К УРОКУ 27</h2>
      <h3>ПРОШЕДШЕЕ ЗАВЕРШЁННОЕ ВРЕМЯ (PAST PERFECT TENSE)</h3>
      <Group>
        <p>
          <strong>27.1. Образование:</strong> <strong>to have</strong> в прош. вр. + форма причастия
          прошедшего времени смыслового глагола
        </p>
        <p>
          Многие случаи употребления прошедшего завершённого времени подобны случаям употребления
          настоящего завершённого времени.
        </p>
      </Group>
      <Group>
        <p>
          <strong>27.2.</strong> Прошедшее завершённое время может выражать действие, которое
          началось в прошлом и не закончилось к последующему моменту в прошлом, например:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "We **had worked** for an hour when it got too dark.",
              ru: "К тому времени, когда стемнело, мы работали уже час.",
            },
            {
              en: "Last month he **had lived** here for ten years.",
              ru: "В прошлом месяце исполнилось 10 лет, как он здесь живет.",
            },
            {
              en: "I **had known** him for six years when he died.",
              ru: "Когда он умер, я знал его уже шесть лет.",
            },
          ]}
        />
        <p>
          Как и в настоящем завершённом времени, в прошедшем завершённом в переводе на русский язык
          часто используются слова <em>уже, ещё.</em>
        </p>
      </Group>
      <Group>
        <p>
          <strong>27.3.</strong> Прошедшее завершённое время может служить для описания действия,
          которое произошло раньше другого действия в прошлом, например:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "When I looked out of the window I saw that it **had snowed**.",
              ru: "Когда я выглянул из окна, я увидел, что выпал снег.",
            },
            {
              en: "When he returned the children **had peeled** the potatoes.",
              ru: "Когда он вернулся, дети уже почистили картофель.",
            },
            {
              en: "They told me they **had not seen** the film yet.",
              ru: "Они сказали мне, что еще не видели этот фильм.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>27.4.</strong> Прошедшее завершённое время может описывать событие, которое
          произошло прежде, чем окончился определённый отрезок времени в прошлом, например:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Many of our friends **had died** that year.",
              ru: "Много наших друзей умерло в том году.",
            },
            {
              en: "Three accidents **had happened** that day.",
              ru: "В тот день случилось три происшествия.",
            },
            {
              en: "We **had harvested** all our barley that week.",
              ru: "Мы убрали весь ячмень на той неделе.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>27.5.</strong> В придаточном предложении времени или условия прошедшее завершённое
          время может выражать действие, которое закончится до определённого, более позднего,
          момента в прошлом (<em>будущее в прошедшем</em>). Примеры:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "She told us she would write as soon as she **had reached** her destination.",
              ru: "Она нам сказала, что напишет, как только прибудет на место назначения.",
            },
            {
              en: "He said he would help when he **had repaired** his car.",
              ru: "Он сказал, что поможет, когда отремонтирует свою машину.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>27.6.</strong> Образование косвенной речи подчинено в английском языке правилу
          согласования времён, например:
        </p>
        <TransExercise
          direction="en-en2"
          items={[
            { en: "прямая речь", en2: "косвенная речь" },
            {
              en: "She told us, “I cannot come.”",
              en2: "She told us she **could** not come.",
            },
            {
              en: "You said, “He has not committed that crime.”",
              en2: "You said he **had** not **committed** that crime.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>27.7.</strong> Косвенный вопрос имеет форму утвердительного предложения, например:
        </p>
        <TransExercise
          direction="en-en2"
          items={[
            { en: "прямая речь", en2: "косвенная речь" },
            {
              en: "He asked me, “Do you want something to drink?”",
              en2: "He asked me if I wanted something to drink.",
            },
            {
              en: "We wonder, “Are you going with us?”",
              en2: "We want to know if you are going with us.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>27.8.</strong> Правильные глаголы с нетипичными окончаниями:
        </p>
        <p>
          to commit (a crime) — совершать (преступление) — committed — committed
          <br />
          to rob — грабить, обворовывать — robbed — robbed
          <br />
          to prosecute — привлекать в судебном порядке — prosecuted — prosecuted
          <br />
          to sentence — приговаривать — sentenced — sentenced
          <br />
          to accuse — обвинять — accused — accused
          <br />
          to release — освобождать — released — released
        </p>
      </Group>
    </>
  );
}
