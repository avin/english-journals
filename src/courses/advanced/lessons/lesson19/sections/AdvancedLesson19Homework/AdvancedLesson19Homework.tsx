import { Group } from "@/components/common/Group/Group";
import { MultipleChoice } from "@/components/common/MultipleChoice/MultipleChoice";
export function AdvancedLesson19Homework() {
  return (
    <>
      <h2>ДОМАШНЯЯ РАБОТА УРОКА 19</h2>
      <h3>A.</h3>
      <Group>
        <p>
          <em>Переведите предложения на русский язык:</em>
        </p>
        <ol>
          <li>I know beyond question that my salary will go up by half if I accept his offer.</li>
          <li>Whenever he tries to play the melody by ear, he plays it out of tune.</li>
          <li>
            How he managed to get so many people and so much equipment at his disposal is beyond me.
          </li>
          <li>In this country the air temperature is rarely below freezing point.</li>
          <li>
            I could tell at a glance that he was distracted and didn't pay attention to my words.
          </li>
          <li>Beyond all doubt he will soon be at the head of the party.</li>
        </ol>
      </Group>
      <h3>B.</h3>
      <Group>
        <p>
          <em>Переведите предложения на английский язык:</em>
        </p>
        <ol>
          <li>Это невероятно, что ему удалось захватить врасплох целое стадо диких зверей.</li>
          <li>Его замечания перестают быть забавными, он по природе своей очень злой.</li>
          <li>
            Я был сверх всякой меры обрадован тем, что увидел мою сестру, несмотря на то, что
            встретил ее случайно.
          </li>
          <li>Я не могу понять, почему она не заплатила чеком.</li>
          <li>
            Наш сосед, вероятно, подаст на нас вскоре в суд, так как наши собаки вызвали переполох в
            его саду.
          </li>
          <li>Он кричал, хоть никто и не причинил ему боль.</li>
        </ol>
      </Group>
      <h3>C.</h3>
      <Group>
        <p>
          <em>Дайте правильный ответ:</em>
        </p>
        <MultipleChoice
          items={[
            {
              prompt: "I saw him by _______ yesterday.",
              options: ["a. chance", "b. question", "c. profession"],
            },
            { prompt: "He paid by _______.", options: ["a. cash", "b. cheque", "c. pennies"] },
            {
              prompt: "He sells apples by _______.",
              options: ["a. weight", "b. dozen", "c. belief"],
            },
            {
              prompt: "I always feel _______ ease with strangers.",
              options: ["a. at", "b. below", "c. by"],
            },
            {
              prompt: "It is _______ dispute that he is the best candidate.",
              options: ["a. below", "b. beyond", "c. by"],
            },
          ]}
        />
      </Group>
      <p>
        <em>Удачи!</em>
      </p>
    </>
  );
}
