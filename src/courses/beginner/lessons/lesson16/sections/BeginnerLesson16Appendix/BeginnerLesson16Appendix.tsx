import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson16Appendix() {
  return (
    <>
      <h2>ПРИЛОЖЕНИЕ К УРОКУ 16</h2>
      <Group>
        <p>16.1. Три случая употребления настоящего завершённого времени:</p>
        <p>
          1. Действие началось в прошлом, но длится до настоящего момента. В предложениях этого типа
          часто указывается продолжительность или начало действия. На это указывают
          обстоятельства времени и предлоги (<strong>for, since</strong> и т.д.)
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "We have lived here for ten years.",
              ru: "Мы живём здесь десять лет.",
            },
            {
              en: "She has worked there since April.",
              ru: "Она там работает с апреля.",
            },
          ]}
        />
        <p>
          2. Действие уже произошло, однако временной отрезок еще не завершился. При этом, как
          правило, имеет место обстоятельство времени типа:{" "}
          <em>сегодня, на этой неделе, в этом году</em>. Например:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "She has finished school this year.",
              ru: "В этом году она закончила школу.",
            },
            { en: "It has rained today.", ru: "Сегодня прошел дождь." },
          ]}
        />
        <p>
          3. Действие произошло в прошлом, но его последствия сказываются в настоящем. В таких
          случаях конкретный завершённый момент в прошлом обычно не указывается. Например:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I have parked the car in the square.",
              ru: "Я припарковал машину на площади. (подразумевается: Она там ещё стоит.)",
            },
            {
              en: "The flowers have fallen.",
              ru: "Цветы упали. (домысливается: Они сейчас разбросаны.)",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          16.2. Форма дополнения вопросительного местоимения <strong>who</strong> - это{" "}
          <strong>whom</strong>, например:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "Whom did you see?", ru: "Кого ты видел?" },
            { en: "Whom did you ask?", ru: "Кого ты спросил?" },
            { en: "Whom did you give it to?", ru: "Кому ты отдал?" },
          ]}
        />
        <p>
          <strong>Whom</strong> употребляется преимущественно в формальной речи и на письме.
          В обычной речи чаще используется <strong>who</strong> с предлогом в конце предложения;
          в формальной речи предлог может стоять перед <strong>whom</strong>.
        </p>
      </Group>
      <Group>
        <p>
          16.3. Нужно помнить формы степеней сравнения тех прилагательных, которые образуют их не по
          правилам.
        </p>
        <p>
          little — less — the least
          <br />
          мало — меньше — меньше всего
          <br />
          bad — worse — the worst
          <br />
          плохой — хуже — наихудший
        </p>
      </Group>
      <Group>
        <p>
          16.4. Слова <strong>few</strong> и <strong>little</strong> употребляются со значением{" "}
          <em>мало</em>. <strong>Few</strong> употребляется перед исчисляемыми существительными, а{" "}
          <strong>little</strong> - перед неисчисляемыми. Например:
        </p>
        <VocabList
          items={[
            { en: "few children", ru: "мало детей (мн. число)" },
            { en: "little milk", ru: "мало молока (ед. число)" },
          ]}
        />
      </Group>
      <Group>
        <p>16.5. Запомните образование основных форм неправильных глаголов:</p>
        <table>
          <tbody>
            <tr>
              <td>to wear - иметь на себе, быть одетым, носить</td>
              <td>wore</td>
              <td>worn</td>
            </tr>
          </tbody>
        </table>
      </Group>
      <Group>
        <p>Правильные глаголы с нетипичными окончаниями:</p>
        <table>
          <tbody>
            <tr>
              <td>to fit - подходить, соответствовать</td>
              <td>fitted</td>
              <td>fitted</td>
            </tr>
            <tr>
              <td>to zip up - застёгивать на молнию</td>
              <td>zipped up</td>
              <td>zipped up</td>
            </tr>
            <tr>
              <td>to try on - примерять</td>
              <td>tried on</td>
              <td>tried on</td>
            </tr>
            <tr>
              <td>to knit - вязать</td>
              <td>knitted</td>
              <td>knitted</td>
            </tr>
            <tr>
              <td>to change - переодеваться</td>
              <td>changed</td>
              <td>changed</td>
            </tr>
          </tbody>
        </table>
      </Group>
    </>
  );
}
