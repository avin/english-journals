import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson06Appendix() {
  return (
    <>
      <h2>ПРИЛОЖЕНИЕ К УРОКУ 6</h2>
      <Group>
        <p>
          6.1. <strong>To be</strong> в настоящем завершенном времени имеет форму{" "}
          <strong>have been</strong> или <strong>has been</strong> (с he, she, it):
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "I **have been** to Paris.", ru: "Я бывал в Париже." },
            {
              en: "**Have** you **been** to this hotel?",
              ru: "Ты был в этой гостинице?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          6.2. <strong>Much</strong> по-русски <em>много</em>. Употребляется с неисчисляемыми
          существительными (не подлежащими счету).
        </p>
        <p>
          <strong>Many</strong> по-русски <em>много</em>. Употребляется с исчисляемыми
          существительными (их можно сосчитать).
        </p>
        <p>Примеры:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Is there much traffic in London?",
              ru: "В Лондоне интенсивное уличное движение?",
            },
            {
              en: "I don’t have much time.",
              ru: "У меня не много времени. (досл.: У меня нет много времени.)",
            },
            { en: "I have many books.", ru: "У меня много книг." },
            { en: "It will take many days.", ru: "Это займет много дней." },
          ]}
        />
      </Group>
      <Group>
        <p>
          6.3. Множественное число существительных, оканчивающихся на{" "}
          <strong>-s, -z, -ch, -sh</strong>, образуется прибавлением окончания <strong>-es</strong>,
          которое произносится как <span data-transcription>[ɪz]</span>. В словах{" "}
          <strong>office</strong> и <strong>house</strong> на конце уже есть <strong>-e</strong>,
          поэтому добавляется только <strong>-s</strong>.
        </p>
        <p>
          bus - buses; office - offices
          <br />
          church - churches; house - houses
          <br />
          fish - fish (также fishes, когда говорят о разных видах)
        </p>
      </Group>
      <Group>
        <p>
          6.4. Окончание <strong>-es</strong> вместо <strong>-s</strong> появится и у глаголов при
          образовании 3-го лица ед. числа, когда они оканчиваются на шипящую или свистящую
          согласную:
        </p>
        <p>I teach - he teaches</p>
      </Group>
      <Group>
        <p>
          6.5. Изменение глагола <strong>to be</strong> в простом прошедшем времени:
        </p>
        <VocabList
          items={[
            { en: "I was", ru: "я был" },
            { en: "you were", ru: "ты был" },
            { en: "he was", ru: "он был" },
            { en: "we were", ru: "мы были" },
            { en: "you were", ru: "вы были" },
            { en: "they were", ru: "они были" },
          ]}
        />
      </Group>
      <Group>
        <p>
          6.6. Простое будущее время образуется с помощью вспомогательного глагола{" "}
          <strong>will</strong> для всех лиц. С <strong>I</strong> и <strong>we</strong> также
          используется более формальное <strong>shall</strong>:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "I **will** sleep.", ru: "Я буду спать." },
            { en: "You **will** sleep.", ru: "Ты будешь спать." },
            { en: "He / She / It **will** sleep.", ru: "Он / Она / Оно будет спать." },
            { en: "We **will** sleep.", ru: "Мы будем спать." },
            { en: "You **will** sleep.", ru: "Вы будете спать." },
            { en: "They **will** sleep.", ru: "Они будут спать." },
          ]}
        />
      </Group>
      <Group>
        <p>
          6.7. Для описания предполагаемого действия часто используется <strong>would</strong>,
          соответствующий русской частице <em>бы</em>. <strong>Should</strong> обычно выражает совет
          или необходимость и переводится как <em>следовало бы</em>.
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "You **should** like your work.",
              ru: "Твоя работа **должна** тебе нравиться.",
            },
            { en: "They **would** go to town.", ru: "Они **пошли бы** в город." },
          ]}
        />
      </Group>
      <Group>
        <p>
          6.8. Между <strong>shall, will, should</strong> и <strong>would</strong> и следующим за
          ними глаголом не ставится частица <strong>to</strong>:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "I **will go** home.", ru: "Я пойду домой." },
            { en: "We **should be** there.", ru: "Нам следовало бы быть там." },
          ]}
        />
      </Group>
      <Group>
        <p>
          6.9. Личные местоимения и образованные от них притяжательные местоимения представим в виде
          таблицы:
        </p>
        <table>
          <thead>
            <tr>
              <th>личные</th>
              <th />
              <th>притяжательные</th>
              <th />
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>I</td>
              <td>я</td>
              <td>my</td>
              <td>мой</td>
            </tr>
            <tr>
              <td>you</td>
              <td>ты</td>
              <td>your</td>
              <td>твой</td>
            </tr>
            <tr>
              <td>he</td>
              <td>он</td>
              <td>his</td>
              <td>его</td>
            </tr>
            <tr>
              <td>she</td>
              <td>она</td>
              <td>her</td>
              <td>её</td>
            </tr>
            <tr>
              <td>it</td>
              <td>оно</td>
              <td>its</td>
              <td>его, её</td>
            </tr>
            <tr>
              <td>we</td>
              <td>мы</td>
              <td>our</td>
              <td>наш</td>
            </tr>
            <tr>
              <td>you</td>
              <td>вы</td>
              <td>your</td>
              <td>ваш</td>
            </tr>
            <tr>
              <td>they</td>
              <td>они</td>
              <td>their</td>
              <td>их</td>
            </tr>
          </tbody>
        </table>
      </Group>
    </>
  );
}
