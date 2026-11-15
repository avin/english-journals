import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";

export function BeginnerLesson18Appendix() {
  return (
    <>
      <h2>ПРИЛОЖЕНИЕ К УРОКУ 18</h2>
      <Group>
        <p>
          18.1. Многие наречия в английском языке имеют ту же форму, что и прилагательные с тем же
          значением, например:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "They walked fast.", ru: "Они быстро шли пешком." },
            { en: "I will leave early.", ru: "Я уйду рано." },
            { en: "He bought it cheap.", ru: "Он купил это дешево." },
            { en: "She works hard.", ru: "Она усердно работает." },
          ]}
        />
      </Group>
      <Group>
        <p>
          18.2. <strong>Somewhere</strong> обычно употребляется в утвердительных предложениях,{" "}
          <strong>anywhere</strong> - в вопросительных и отрицательных.{" "}
          <strong>Not anywhere</strong> часто заменяется <strong>nowhere</strong>.
        </p>
      </Group>
      <Group>
        <p>
          18.3. Примеры образования степеней сравнения наречий:
          <br />
          often — oftener (more often) — oftenest (most often)
          <br />
          часто — чаще — чаще всего
          <br />
          little — less — least
          <br />
          мало — меньше — меньше всего
          <br />
          early — earlier — earliest
          <br />
          рано — раньше — раньше всего
        </p>
      </Group>
      <Group>
        <p>
          18.4. Наречию <strong>well</strong> соответствует прилагательное <strong>good</strong>.
        </p>
      </Group>
      <Group>
        <p>
          18.5. В английском языке подлежащим в предложении страдательного залога может быть
          косвенное дополнение того же предложения, но в действительном залоге. Конструкция данного
          типа переводится на русский язык следующим образом:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "He was promised a room.", ru: "Ему была обещана комната." },
            {
              en: "We are offered a discount.",
              ru: "Нам предоставлена скидка. Или: Нам предоставляется скидка.",
            },
            {
              en: "They were asked difficult questions.",
              ru: "Им задали (были заданы) трудные вопросы.",
            },
            {
              en: "She was told bad news.",
              ru: "Ей сообщили (была сообщена) плохая новость.",
            },
            { en: "They were paid less.", ru: "Им уплатили (было уплачено) меньше." },
          ]}
        />
      </Group>
      <Group>
        <p>18.6. Запомните три формы следующих правильных глаголов:</p>
        <table>
          <tbody>
            <tr>
              <td>to apply — обращаться, востребовать</td>
              <td>applied</td>
              <td>applied</td>
            </tr>
            <tr>
              <td>to empty — опустошать</td>
              <td>emptied</td>
              <td>emptied</td>
            </tr>
            <tr>
              <td>to fire — увольнять с работы</td>
              <td>fired</td>
              <td>fired</td>
            </tr>
            <tr>
              <td>to mop — вытирать</td>
              <td>mopped</td>
              <td>mopped</td>
            </tr>
            <tr>
              <td>to negotiate — вести переговоры</td>
              <td>negotiated</td>
              <td>negotiated</td>
            </tr>
            <tr>
              <td>to permit — позволять</td>
              <td>permitted</td>
              <td>permitted</td>
            </tr>
            <tr>
              <td>to promise — обещать</td>
              <td>promised</td>
              <td>promised</td>
            </tr>
            <tr>
              <td>to raise — повышать, поднимать</td>
              <td>raised</td>
              <td>raised</td>
            </tr>
            <tr>
              <td>to reduce — уменьшать, сокращать</td>
              <td>reduced</td>
              <td>reduced</td>
            </tr>
            <tr>
              <td>to refuse — отказывать, отвергать</td>
              <td>refused</td>
              <td>refused</td>
            </tr>
            <tr>
              <td>to serve — обслуживать, служить</td>
              <td>served</td>
              <td>served</td>
            </tr>
            <tr>
              <td>to wrap (up) — паковать</td>
              <td>wrapped</td>
              <td>wrapped</td>
            </tr>
          </tbody>
        </table>
      </Group>
    </>
  );
}
