import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";
import { MultipleChoice } from "@/components/common/MultipleChoice/MultipleChoice";
export function AdvancedLesson15Homework() {
  return (
    <>
      <h2>ДОМАШНЯЯ РАБОТА УРОКА 15</h2>
      <h3>A.</h3>
      <Group>
        <p>
          <em>Переведите предложения на русский язык:</em>
        </p>
        <ol>
          <li>I believe you'll be interested to know what she dared to say.</li>
          <li>I looked at it closely, but I was unable to see anything.</li>
          <li>He will shortly leave our country.</li>
          <li>Doctor Brown is unable to tell us when the disease came on.</li>
          <li>I've been investigating the case for two years or so.</li>
          <li>I've gone down with a cold twice within the last six months.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "Думаю, тебе будет интересно узнать, что она осмелилась сказать.",
            "Я внимательно посмотрел на это, но ничего не смог увидеть.",
            "Он вскоре покинет нашу страну.",
            "Доктор Браун не может сказать нам, когда началась болезнь.",
            "Я расследую это дело около двух лет.",
            "За последние шесть месяцев я дважды простудился.",
          ]}
        />
      </Group>
      <h3>B.</h3>
      <Group>
        <p>
          <em>Переведите предложения на английский язык:</em>
        </p>
        <ol>
          <li>Его шутки раздражающие.</li>
          <li>Я чувствую себя уставшим,и мне нужен отпуск.</li>
          <li>Мы недовольны результатами наших спортсменов.</li>
          <li>Ты никогда не подхватил бы эту инфекцию, если бы оделся тепло.</li>
          <li>Твое поведение отвратительно.</li>
          <li>Представление было очень забавным.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "His jokes are irritating.",
            "I feel tired and I need a holiday.",
            "We are dissatisfied with our athletes’ results.",
            "You would never have caught this infection if you had dressed warmly.",
            "Your behaviour is disgusting.",
            "The performance was very amusing.",
          ]}
        />
      </Group>
      <h3>C.</h3>
      <Group>
        <p>
          <em>Дополните каждое предложение подходящим словом:</em>
        </p>
        <MultipleChoice
          items={[
            { prompt: "I am __________ in love with her.", options: ["a. deeply", "b. deep"] },
            { prompt: "You can speak __________ here.", options: ["a. freely", "b. free"] },
            { prompt: "The runway is too __________.", options: ["a. short", "b. shortly"] },
            { prompt: "I am __________.", options: ["a. cold", "b. coldly"] },
            { prompt: "The leaflet is __________.", options: ["a. free", "b. freely"] },
          ]}
        />
        <HomeworkAnswers items={["a. deeply", "a. freely", "a. short", "a. cold", "a. free"]} />
      </Group>
      <p>
        <em>Удачи!</em>
      </p>
    </>
  );
}
