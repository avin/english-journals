import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson04Appendix() {
  return (
    <>
      <h2>ПРИЛОЖЕНИЕ К УРОКУ 4</h2>
      <Group>
        <p>
          4.1. При обозначении времени <strong>o’clock</strong> означает <em>час</em>:
        </p>
        <VocabList items={[{ en: "six o’clock", ru: "шесть часов" }]} />

        <p>В разговорной речи это слово часто опускается в предложении:</p>
        <p>
          We are there at six o’clock. <em>или</em> We are there at six.
        </p>
      </Group>
      <Group>
        <p>
          4.2. Вот некоторые выражения с <strong>hour</strong> и <strong>o’clock</strong>:
        </p>
        <VocabList
          items={[
            { en: "half an hour", ru: "полчаса" },
            { en: "in half an hour", ru: "через полчаса" },
            { en: "at two o’clock", ru: "в два часа" },
            { en: "for an hour", ru: "в течение часа, за час" },
          ]}
        />
      </Group>
      <Group>
        <p>
          4.3. Английские числительные от <strong>1</strong> до <strong>10</strong>:
        </p>
        <p>1 one; 2 two; 3 three; 4 four; 5 five; 6 six; 7 seven; 8 eight; 9 nine; 10 ten</p>
      </Group>
      <Group>
        <p>
          4.4. Предлог <strong>into</strong> <em>в, в середину</em> ставится в предложении
          непосредственно за глаголом, характеризующим действие, на которое указывает слово{" "}
          <strong>into</strong>:
        </p>
        <VocabList
          items={[
            { en: "to go into", ru: "входить в..." },
            { en: "to walk into", ru: "входить (пешком) в..." },
          ]}
        />
      </Group>
      <Group>
        <p>
          4.5. В английском языке есть четыре указательных местоимения для определения лиц, о
          которых идет речь:
        </p>
        <table>
          <thead>
            <tr>
              <th />
              <th>БЛИЗКО</th>
              <th>ДАЛЕКО</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Ед. ч.</td>
              <td>
                <strong>this</strong> — <em>эта, этот, это</em>
              </td>
              <td>
                <strong>that</strong> — <em>та, тот, то</em>
              </td>
            </tr>
            <tr>
              <td>Мн. ч.</td>
              <td>
                <strong>these</strong> — <em>эти</em>
              </td>
              <td>
                <strong>those</strong> — <em>те</em>
              </td>
            </tr>
          </tbody>
        </table>
      </Group>
      <Group>
        <p>
          4.6. Слово <strong>house</strong> означает <em>дом</em> (здание); <strong>home</strong>{" "}
          означает <em>дом, дома</em> (<strong>at home</strong>), то есть <em>у себя</em>.
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "I live in this **house**.", ru: "Я живу в этом доме." },
            { en: "She’s **at home**.", ru: "Она дома (*у себя*)." },
          ]}
        />
      </Group>
      <Group>
        <p>
          4.7. Предлог <strong>at</strong> означает обычно <em>в</em>, например:{" "}
          <strong>at school</strong> <em>в школе</em>. В определенных выражениях оно может
          приобретать другое значение:
        </p>
        <VocabList
          items={[
            { en: "at work", ru: "на работе" },
            { en: "at six o’clock", ru: "в шесть часов" },
            { en: "to look at", ru: "смотреть на..." },
            { en: "one at a time", ru: "по одному за раз" },
            { en: "at first", ru: "сначала, в первую очередь" },
          ]}
        />
      </Group>
      <Group>
        <p>
          4.8. <strong>To take</strong> означает <em>брать</em>. В некоторых выражениях этот глагол
          может приобретать другое значение:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "It **takes** an hour.", ru: "Это занимает час." },
            { en: "He **takes** a bus.", ru: "Он садится в автобус." },
            {
              en: "He **takes** you for a driver.",
              ru: "Он принимает (ошибочно) Вас за шофера.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          4.9. При образовании будущего времени (<strong>Future Indefinite Tense</strong>) в
          английском языке употребляется глагол <strong>shall (will)</strong>, который имеет краткую
          форму <strong>’ll</strong>:
        </p>
        <TransExercise
          direction="en-ru"
          items={[{ en: "**I shall (will)** go. = **I’ll** go.", ru: "Я пойду." }]}
        />
      </Group>
    </>
  );
}
