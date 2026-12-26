import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";
import { MultipleChoice } from "@/components/common/MultipleChoice/MultipleChoice";
export function AdvancedLesson13Homework() {
  return (
    <>
      <h2>ДОМАШНЯЯ РАБОТА К УРОКУ 13</h2>
      <h3>A.</h3>
      <Group>
        <p>Переведите на русский язык:</p>
        <ol>
          <li>He works in the construction industry.</li>
          <li>She's late again; it's time she was spoken to.</li>
          <li>What is the company's policy on employing disabled people?</li>
          <li>The pilot was talked down in the storm and made a perfect landing.</li>
          <li>I've told you repeatedly not to do that.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "Он работает в строительной отрасли.",
            "Она снова опоздала; пора с ней поговорить.",
            "Какова политика компании в отношении приёма на работу людей с инвалидностью?",
            "Пилоту помогли посадить самолёт в шторм указаниями по радио, и он совершил идеальную посадку.",
            "Я неоднократно говорил тебе не делать этого.",
          ]}
        />
      </Group>
      <h3>B.</h3>
      <Group>
        <p>
          Переведите предложения на английский язык. Там, где это возможно, используйте слова и
          выражения, с которыми Вы познакомились в последних уроках:
        </p>
        <ol>
          <li>Мы должны уговорить его изменить эту опасную тактику.</li>
          <li>Он протестовал против неконтролируемой вырубки лесов.</li>
          <li>Ты попадёшь в тюрьму, если не изменишь свои политические взгляды.</li>
          <li>А вот и он! Легок на помине!</li>
          <li>Она не говорит ни слова по-русски.</li>
          <li>Проблемы гибели лесов и эрозии почвы взаимосвязаны.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "We must talk him into changing these dangerous tactics.",
            "He protested against the uncontrolled felling of forests.",
            "You’ll go to prison if you don’t change your political views.",
            "Here he is! Talk of the devil!",
            "She doesn’t speak a word of Russian.",
            "The problems of forest destruction and soil erosion are interrelated.",
          ]}
        />
      </Group>
      <h3>C.</h3>
      <Group>
        <p>Дополните предложения подходящим словом:</p>
        <MultipleChoice
          items={[
            { prompt: "He is a famous ________", options: ["a. politic", "b. politician"] },
            {
              prompt: "It would not be ________ to get involved in their problems.",
              options: ["a. political", "b. politic"],
            },
            { prompt: "Honesty is the best ________", options: ["a. policy", "b. politics"] },
            {
              prompt: "He intends to go in for ________",
              options: ["a. politics", "b. politician"],
            },
            { prompt: "He is a ________ prisoner.", options: ["a. politic", "b. political"] },
          ]}
        />
        <HomeworkAnswers
          items={["b. politician", "b. politic", "a. policy", "a. politics", "b. political"]}
        />
      </Group>
      <p>
        <em>Удачи!</em>
      </p>
    </>
  );
}
