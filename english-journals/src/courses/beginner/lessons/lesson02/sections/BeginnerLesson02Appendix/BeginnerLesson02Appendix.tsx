import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson02Appendix() {
  return (
    <>
      <h2>ПРИЛОЖЕНИЕ К УРОКУ 2</h2>
      <Group>
        <p>
          2.1. <em>Это есть</em> по-английски <strong>it is</strong>. Сокращенная форма -{" "}
          <strong>it’s</strong>. <strong>It</strong> употребляется на месте существительных,
          обозначающих неодушевленные предметы (что?): понятия, животных.
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "It's an office.", ru: "Это (есть) офис." },
            { en: "Is the work bad?", ru: "Это (есть) плохая работа?" },
            { en: "No, it is good.", ru: "Нет, она (есть) хорошая." },
          ]}
        />
      </Group>
      <Group>
        <p>
          2.2. <strong>There is</strong> — по-русски <em>находится, имеется</em> — при произношении
          и на письме часто сокращается до <strong>there’s</strong>.
        </p>
        <p>There is a boy. = There’s a boy.</p>
      </Group>
      <Group>
        <p>
          2.3. <strong>He is</strong> и <strong>she is</strong> также имеют сокращенную форму:{" "}
          <strong>he's, she's</strong>.
        </p>
        <p>
          He is not in the house. = He’s not in the house.
          <br />
          She is a good woman. = She’s a good woman.
        </p>
      </Group>
      <Group>
        <p>2.4. Некоторые глаголы употребляются в постоянном сочетании с различными предлогами:</p>
        <VocabList
          items={[
            { en: "to wait for", ru: "ждать" },
            { en: "to speak to", ru: "говорить с..." },
            { en: "to work at/in", ru: "работать в..." },
            { en: "to like to", ru: "любить (что-то делать)" },
          ]}
        />
        <p>Например:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "He waits for Mary.", ru: "Он ждёт Марию." },
            { en: "We speak to John.", ru: "Мы разговариваем с Джоном." },
            { en: "I work at the factory.", ru: "Я работаю на фабрике." },
            { en: "She likes to work.", ru: "Она любит работать." },
          ]}
        />
      </Group>
      <Group>
        <p>
          2.5. Слова <strong>also</strong> и <strong>often</strong> всегда стоят перед смысловым
          глаголом, но после глагола <strong>to be</strong>:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "She often goes to church.", ru: "Она часто ходит в церковь." },
            { en: "She also knows the hotel.", ru: "Она также знает эту гостиницу." },
            { en: "He is also at school.", ru: "Он тоже в школе" },
          ]}
        />
      </Group>
      <Group>
        <p>2.6. Существительные часто образуются от глаголов:</p>
        <VocabList
          items={[
            {
              en: "to drive — a driver",
              ru: "водить (машину), управлять (автомобилем) — водитель",
            },
            { en: "to speak — a speech", ru: "разговаривать — речь" },
            { en: "to work — a work", ru: "работать — работа" },
            { en: "to walk — a walk", ru: "гулять — прогулка" },
            { en: "to enter — an entrance", ru: "входить — вход" },
          ]}
        />
      </Group>
      <Group>
        <p>
          2.7. Обстоятельство времени в английском языке обычно ставится в начале или в конце
          предложения:
        </p>
        <p>
          In the morning she goes to Kiev. She goes to Kiev in the morning.
          <br />I often go by bus in the evening. In the evening I often go by bus.
        </p>
      </Group>
      <Group>
        <p>
          2.8. В каждом английском предложении обязательно должен присутствовать глагол-сказуемое,
          роль которого (при отсутствии такового в русском предложении) выполняет глагол-связка{" "}
          <strong>to be</strong> <em>быть, есть, находиться, являться</em>:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "I am a driver. (1 л. ед. ч.)", ru: "Я (есть) водитель." },
            {
              en: "She is also in the street. (3 л. ед. ч.)",
              ru: "Она также (есть) на улице.",
            },
            {
              en: "You (we, they) are not at school. (для ост. лиц)",
              ru: "Вы (мы, они) не (есть) в школе.",
            },
          ]}
        />
      </Group>
    </>
  );
}
