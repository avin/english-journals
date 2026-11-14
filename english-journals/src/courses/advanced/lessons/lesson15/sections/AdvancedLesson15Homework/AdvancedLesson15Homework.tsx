import { Group } from "@/components/common/Group/Group";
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
      </Group>
      <p>
        <em>Удачи!</em>
      </p>
    </>
  );
}
