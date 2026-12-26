import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";
import { MultipleChoice } from "@/components/common/MultipleChoice/MultipleChoice";
export function AdvancedLesson14Homework() {
  return (
    <>
      <h2>ДОМАШНЯЯ РАБОТА УРОКА 14</h2>
      <h3>A.</h3>
      <Group>
        <p>Переведите предложения на русский язык:</p>
        <ol>
          <li>Will they have the wisdom to make the correct choice?</li>
          <li>My mother is at the point of death.</li>
          <li>It was quite a feat to ascend the mountain in winter.</li>
          <li>
            In the eyes of the law they are all innocent, so there is no reason to take legal action
            against them.
          </li>
          <li>
            A man by the name of White claims that it was he who attempted to kill the president.
          </li>
          <li>Our new lawyer is expected to arrive at our office within the next two hours.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "Хватит ли у них мудрости сделать правильный выбор?",
            "Моя мать при смерти.",
            "Подняться на гору зимой было настоящим подвигом.",
            "В глазах закона все они невиновны, поэтому нет причин подавать на них в суд.",
            "Человек по фамилии Уайт утверждает, что именно он пытался убить президента.",
            "Ожидается, что наш новый адвокат прибудет в наш офис в течение ближайших двух часов.",
          ]}
        />
      </Group>
      <h3>B.</h3>
      <Group>
        <p>Переведите предложения на английский язык:</p>
        <ol>
          <li>Эта дорога вскоре соединит Манчестер и Бирмингем.</li>
          <li>
            Едва эта страна получила независимость, как снова была завоевана иностранным
            завоевателем.
          </li>
          <li>С виду это выглядит хорошим предложением.</li>
          <li>Я был в этой стране в период последней гражданской войны. (=civil war)</li>
          <li>
            После большого количества попыток мне удалось обрести внутреннее спокойствие и
            безмятежность.
          </li>
          <li>
            Глядя на его молодой возраст (досл.: молодость), я думаю, что наказание не должно быть
            суровым.
          </li>
        </ol>
        <HomeworkAnswers
          items={[
            "This road will soon link Manchester and Birmingham.",
            "No sooner had the country gained independence than it was conquered again by a foreign invader.",
            "On the face of it, it looks like a good offer.",
            "I was in this country at the time of the last civil war.",
            "After many attempts I managed to find inner peace and serenity.",
            "In view of his youth, I think that the punishment should not be severe.",
          ]}
        />
      </Group>
      <h3>C.</h3>
      <Group>
        <p>Дополните каждое предложение подходящими словами:</p>
        <MultipleChoice
          items={[
            {
              prompt: "________ of great difficulties she didn't give up.",
              options: ["a. in the face", "b. on the face"],
            },
            { prompt: "The train usually leaves ________.", options: ["a. on time", "b. in time"] },
            {
              prompt: "________ of his new clothes I couldn't help laughing.",
              options: ["a. in the sight", "b. at the sight"],
            },
            {
              prompt: "Doctors claim that he is ________ of a nervous breakdown.",
              options: ["a. on the point", "b. at the point"],
            },
            {
              prompt: "He will arrive ________ the next three hours.",
              options: ["a. in", "b. within"],
            },
          ]}
        />
        <HomeworkAnswers
          items={[
            "a. in the face",
            "a. on time",
            "b. at the sight",
            "a. on the point",
            "b. within",
          ]}
        />
      </Group>
      <p>
        <em>Удачи!</em>
      </p>
    </>
  );
}
