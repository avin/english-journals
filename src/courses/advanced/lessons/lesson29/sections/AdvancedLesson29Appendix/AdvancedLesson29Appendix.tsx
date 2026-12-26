import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
export function AdvancedLesson29Appendix() {
  return (
    <>
      <h2>ПРИЛОЖЕНИЕ К УРОКУ 29</h2>
      <Group>
        <p>29.1. Грамматические различия между American English (AE) и British English (BE):</p>
        <p>
          1. В AE время Simple Past в некоторых ситуациях используется чаще, чем время Present
          Perfect:
        </p>
        <table>
          <thead>
            <tr>
              <th>BE</th>
              <th>AE</th>
              <th />
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                He <strong>has</strong> just <strong>broken</strong> his hand.
              </td>
              <td>
                He just <strong>broke</strong> his hand.
              </td>
              <td>Он только что сломал себе руку.</td>
            </tr>
          </tbody>
        </table>
        <p>
          2. В AE часто используют to have с do/does там, где в BE обычно говорят to have got.
          Конструкция have got употребляется и в AE:
        </p>
        <table>
          <thead>
            <tr>
              <th>BE</th>
              <th>AE</th>
              <th />
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                I <strong>haven't got</strong> a car.
              </td>
              <td>
                I <strong>don't have</strong> a car.
              </td>
              <td>У меня нет автомобиля.</td>
            </tr>
          </tbody>
        </table>

        <p>
          Конструкция со словом do (does) замещает в BE to have got, если мы имеем дело с
          повторяющимся действием:
        </p>
        <TransExercise
          direction="en-ru"
          items={[{ en: "Do you often have a headache?", ru: "У тебя часто болит голова?" }]}
        />

        <p>
          В неформальном разговоре в начале вопроса можно опустить have you. Это встречается в обоих
          вариантах:
        </p>
        <TransExercise
          direction="en-ru"
          items={[{ en: "Got a cigarette?", ru: "У тебя есть сигарета?" }]}
        />

        <p>3. В разговорном AE вместо really иногда используют real:</p>
        <table>
          <thead>
            <tr>
              <th>BE</th>
              <th>AE</th>
              <th />
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                He looked <strong>really</strong> good.
              </td>
              <td>
                He looked <strong>real</strong> good.
              </td>
              <td>Он выглядел действительно хорошо.</td>
            </tr>
          </tbody>
        </table>
        <p>
          4. В AE после некоторых глаголов чаще используют subjunctive без should; в BE возможны обе
          конструкции:
        </p>
        <table>
          <thead>
            <tr>
              <th>BE</th>
              <th>AE</th>
              <th />
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                He insisted that we <strong>should go</strong>.
              </td>
              <td>
                He insisted that we <strong>go</strong>.
              </td>
              <td>Он настаивал, чтобы мы пошли.</td>
            </tr>
          </tbody>
        </table>
        <p>5. Формы некоторых глаголов отличаются в BE и AE:</p>
        <p>а) форма причастия прошедшего времени get часто имеет вид gotten в AE:</p>
        <table>
          <thead>
            <tr>
              <th>BE</th>
              <th>AE</th>
              <th />
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                I've never <strong>got</strong> the letter.
              </td>
              <td>
                I've never <strong>gotten</strong> the letter.
              </td>
              <td>Я никогда не получал (это) письмо.</td>
            </tr>
          </tbody>
        </table>
        <p>
          б) глагол to dive может иметь разные формы в BE и AE; to quit обычно имеет одинаковые
          формы:
        </p>
        <p>
          BE и AE: quit - quit - quit (форма quitted встречается редко).
          <br />
          BE: dive — dived — dived. В AE в прошедшем времени встречается также dove.
        </p>
        <p>
          в) глаголы to burn, to dream, to learn, to smell, to spell, to spill, to spoil являются
          правильными в AE и BE; формы на -t также употребляются, особенно в BE:
        </p>
        <table>
          <thead>
            <tr>
              <th>BE</th>
              <th />
              <th />
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>burn</td>
              <td>burned / burnt</td>
              <td>burned / burnt</td>
            </tr>
            <tr>
              <td>dream</td>
              <td>dreamed / dreamt</td>
              <td>dreamed / dreamt</td>
            </tr>
            <tr>
              <td>lean</td>
              <td>leaned / leant</td>
              <td>leaned / leant</td>
            </tr>
            <tr>
              <td>learn</td>
              <td>learned / learnt</td>
              <td>learned / learnt</td>
            </tr>
            <tr>
              <td>smell</td>
              <td>smelled / smelt</td>
              <td>smelled / smelt</td>
            </tr>
            <tr>
              <td>spell</td>
              <td>spelled / spelt</td>
              <td>spelled / spelt</td>
            </tr>
            <tr>
              <td>spill</td>
              <td>spilled / spilt</td>
              <td>spilled / spilt</td>
            </tr>
            <tr>
              <td>spoil</td>
              <td>spoiled / spoilt</td>
              <td>spoiled / spoilt</td>
            </tr>
          </tbody>
        </table>
        <p>
          6. В разговорном английском like может заменять as или as if. Это встречается и в AE, и в
          BE:
        </p>
        <table>
          <thead>
            <tr>
              <th>BE</th>
              <th>AE</th>
              <th />
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                Nobody can swim <strong>as</strong> I can.
              </td>
              <td>
                Nobody can swim <strong>like</strong> I can.
              </td>
              <td>Никто не умеет плавать так, как я.</td>
            </tr>
          </tbody>
        </table>
      </Group>
      <Group>
        <p>29.2. Лексические различия между BE и AE, например:</p>
        <table>
          <thead>
            <tr>
              <th>BE</th>
              <th>AE</th>
              <th />
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>autumn</td>
              <td>fall</td>
              <td>осень</td>
            </tr>
            <tr>
              <td>biscuit</td>
              <td>cookie</td>
              <td>печенье, пирожное</td>
            </tr>
            <tr>
              <td>city centre</td>
              <td>downtown</td>
              <td>центр (города)</td>
            </tr>
            <tr>
              <td>chemist's</td>
              <td>drug store</td>
              <td>аптека</td>
            </tr>
            <tr>
              <td>cooker</td>
              <td>stove</td>
              <td>кухонная плита</td>
            </tr>
            <tr>
              <td>dustbin</td>
              <td>garbage can, trash can</td>
              <td>мусорная корзина</td>
            </tr>
            <tr>
              <td>film</td>
              <td>movie</td>
              <td>кинофильм</td>
            </tr>
            <tr>
              <td>flat</td>
              <td>apartment</td>
              <td>квартира</td>
            </tr>
            <tr>
              <td>ground floor</td>
              <td>first floor</td>
              <td>первый этаж</td>
            </tr>
            <tr>
              <td>lift</td>
              <td>elevator</td>
              <td>лифт</td>
            </tr>
            <tr>
              <td>nappy</td>
              <td>diaper</td>
              <td>подгузник</td>
            </tr>
            <tr>
              <td>pavement</td>
              <td>sidewalk</td>
              <td>тротуар</td>
            </tr>
            <tr>
              <td>petrol</td>
              <td>gas, gasoline</td>
              <td>бензин</td>
            </tr>
            <tr>
              <td>pram</td>
              <td>baby carriage, buggy</td>
              <td>коляска (глубокая) для ребенка</td>
            </tr>
            <tr>
              <td>return ticket</td>
              <td>round-trip ticket</td>
              <td>билет в обе стороны</td>
            </tr>
            <tr>
              <td>rubbish</td>
              <td>trash, garbage</td>
              <td>мусор</td>
            </tr>
            <tr>
              <td>single ticket</td>
              <td>one-way ticket</td>
              <td>билет в одну сторону</td>
            </tr>
            <tr>
              <td>trousers</td>
              <td>pants</td>
              <td>брюки</td>
            </tr>
            <tr>
              <td>sweets</td>
              <td>candy</td>
              <td>сладости</td>
            </tr>
            <tr>
              <td>taxi</td>
              <td>cab</td>
              <td>такси</td>
            </tr>
            <tr>
              <td>tin</td>
              <td>can</td>
              <td>консервная банка</td>
            </tr>
            <tr>
              <td>underground</td>
              <td>subway</td>
              <td>метро</td>
            </tr>
            <tr>
              <td>to check</td>
              <td>to check out</td>
              <td>проверить</td>
            </tr>
            <tr>
              <td>to meet somebody</td>
              <td>to meet with somebody</td>
              <td>встречать кого-то</td>
            </tr>
            <tr>
              <td>to stay at home</td>
              <td>to stay home</td>
              <td>оставаться дома</td>
            </tr>
            <tr>
              <td>on Monday</td>
              <td>(on) Monday</td>
              <td>в понедельник</td>
            </tr>
            <tr>
              <td>from Monday to Friday</td>
              <td>Monday through Friday</td>
              <td>с понедельника до пятницы</td>
            </tr>
          </tbody>
        </table>
      </Group>
    </>
  );
}
