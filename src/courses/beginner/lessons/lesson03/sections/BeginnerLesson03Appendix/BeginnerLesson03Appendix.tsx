import { EnLine } from "@/components/common/EnLine/EnLine";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson03Appendix() {
  return (
    <>
      <h2>ПРИЛОЖЕНИЕ К УРОКУ 3</h2>
      <h3>А. ГРАММАТИЧЕСКИЕ ПРАВИЛА</h3>
      <Group>
        <p>
          3.1. Английский предлог <strong>for</strong> в различных оборотах имеет разные значения:
        </p>
        <VocabList
          items={[
            { en: "to wait for", ru: "ждать (кого-либо, чего-либо)" },
            { en: "for a day", ru: "целый день; на один день" },
            { en: "to look for", ru: "искать" },
            { en: "to go for a walk", ru: "идти на прогулку" },
            { en: "to ask for...", ru: "просить о..." },
            { en: "for Anna", ru: "для Анны" },
          ]}
        />
        <p>
          Наиболее частые значения <strong>for</strong> - <em>для, с, на</em>.
        </p>
      </Group>
      <Group>
        <p>
          3.2. <strong>Some</strong> - <em>несколько, некоторые, немного</em>.
        </p>
        <p>
          Это неопределенное местоимение может выполнять роль определения существительного или
          употребляться самостоятельно в роли подлежащего, если определяемое слово опускается:
        </p>
        <VocabList
          items={[
            { en: "some girls", ru: "несколько девушек" },
            { en: "some cars", ru: "несколько машин" },
          ]}
        />
        <TransExercise
          direction="en-ru"
          items={[
            { en: "**Some** (cars) are white.", ru: "Некоторые (машины) белые." },
            {
              en: "**Some** (girls) are drivers.",
              ru: "Некоторые (девушки) являются водителями.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          3.3. Глагол <strong>to be</strong> <em>быть</em> в разговорной речи часто употребляется в
          сокращенной форме:
        </p>
        <p>
          1. I am (I’m) — я есть; we are (we’re) — мы есть
          <br />
          2. you are (you’re) — ты есть; you are (you’re) — Вы есть
          <br />
          3. he is (he’s), she is (she’s), it is (it’s) — он, она, оно есть; they are (they’re) —
          они есть
        </p>
      </Group>
      <Group>
        <p>
          3.4. Слово <strong>through</strong> имеет значения:
        </p>
        <p>
          1) <em>через, по, сквозь</em>: <strong>through</strong> the window
        </p>
        <p>
          2) <em>насквозь, от начала до конца, совершенно, основательно</em>:{" "}
          <strong>through</strong> and <strong>through</strong>
        </p>
        <p>В сочетании с существительными это слово уточняет их значение:</p>
        <VocabList
          items={[
            { en: "through train", ru: "прямой поезд" },
            { en: "through traffic", ru: "сквозное движение (транзит)" },
          ]}
        />
      </Group>
      <Group>
        <p>
          3.5. Общие вопросы в Present Simple с большинством смысловых глаголов начинаются со
          вспомогательного глагола <strong>do (does)</strong>. Смысловой глагол в таком случае не
          изменяется (употребляется без частицы <strong>to</strong> и без окончания 3 лица{" "}
          <strong>-s</strong>):
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "**Do** you **think**?", ru: "Ты думаешь?" },
            { en: "**Does** he **go**?", ru: "Он идет?" },
            { en: "**Do** we **wait**?", ru: "Мы ждем?" },
            { en: "**Does** she **have** to?", ru: "Она должна?" },
          ]}
        />
        <p>
          (<em>а не так</em>: Does he goes?)
          <br />(<em>а не так</em>: Does she has to?)
        </p>
        <p>
          Если в повествовательном предложении сказуемое выражено глаголом <strong>to be</strong> в
          каком-либо лице, то в вопросительном предложении вспомогательный глагол{" "}
          <strong>do</strong> или <strong>does</strong> не нужен. Для образования вопроса глагол{" "}
          <strong>to be</strong> в той форме, в которой он употребляется в предложении, ставится на
          первое место.
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "**Are** you there?", ru: "Ты там?" },
            { en: "**Is** he a driver?", ru: "Он шофер?" },
          ]}
        />
      </Group>
      <Group>
        <p>
          3.6. Часто сокращаются отрицательные формы глагола <strong>to be</strong> (
          <strong>are not</strong> и <strong>is not</strong>) и вспомогательного глагола{" "}
          <strong>to do</strong> (<strong>do not</strong> и <strong>does not</strong>):
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "They **aren’t** there.", ru: "Их там нет." },
            { en: "He **isn’t** at school.", ru: "Он не в школе." },
            { en: "She **doesn’t** have a car.", ru: "У нее нет машины." },
            { en: "**Don’t** they know?", ru: "(Разве) Они не знают?" },
            { en: "**Doesn’t** he wait?", ru: "(Разве) Он не ждет?" },
          ]}
        />
      </Group>
      <Group>
        <p>3.7. Прилагательные в английском языке не изменяются по родам и числам:</p>
        <p>
          a <strong>good</strong> mother; a <strong>nice</strong> boy
          <br />a <strong>nice</strong> car; four <strong>nice</strong> cars
        </p>
      </Group>
      <Group>
        <p>
          3.8. Слово <strong>time</strong> означает <em>время</em>, но может иметь и другие
          значения, употребляясь в устойчивых выражениях:
        </p>
        <VocabList
          items={[
            { en: "It’s time to go.", ru: "Время идти." },
            { en: "to be in time", ru: "быть вовремя" },
            { en: "five times", ru: "пять раз" },
            { en: "to have a good time", ru: "приятно провести время" },
          ]}
        />
      </Group>
      <Group>
        <p>
          3.9. Местоимение 1 лица ед. ч. <strong>I</strong> <em>я</em> всегда пишется с большой
          буквы, независимо от места в предложении:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "I like to think.", ru: "Мне нравится думать." },
            { en: "Do I visit you?", ru: "Я тебя посещаю?" },
          ]}
        />
      </Group>
      <Group>
        <p>3.10. Запомните порядок слов английского предложения:</p>
        <table>
          <thead>
            <tr>
              <th>когда (где?)</th>
              <th>кто? что?</th>
              <th>что делает?</th>
              <th>где?</th>
              <th>когда?</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>In the morning</td>
              <td>she</td>
              <td>goes</td>
              <td>to the shop.</td>
              <td />
            </tr>
            <tr>
              <td />
              <td>I</td>
              <td>talk to Alex.</td>
              <td />
              <td />
            </tr>
            <tr>
              <td />
              <td>We</td>
              <td>want to live</td>
              <td>in Kharkiv.</td>
              <td />
            </tr>
            <tr>
              <td>In the town</td>
              <td>they</td>
              <td>go</td>
              <td>to school.</td>
              <td />
            </tr>
            <tr>
              <td />
              <td>She</td>
              <td>is</td>
              <td>there</td>
              <td>in the evening.</td>
            </tr>
            <tr>
              <td>обстоятельство (места или времени)</td>
              <td>подлежащее</td>
              <td>сказуемое</td>
              <td>обстоятельство места</td>
              <td>обстоятельство времени</td>
            </tr>
          </tbody>
        </table>
      </Group>
      <Group>
        <p>
          3.11. Слова <strong>often</strong> и <strong>also</strong> обычно стоят в предложении
          перед глаголом. Исключение составляют предложения с глаголом <strong>to be</strong>, в
          которых слова <strong>often</strong> и <strong>also</strong> стоят сразу за глаголом{" "}
          <strong>to be</strong>:
        </p>
        <p>
          We <strong>often</strong> visit the church. He is <strong>often</strong> at the station.
          <br />
          They <strong>also</strong> go to Kharkiv. You are <strong>also</strong> behind the table.
        </p>
      </Group>
      <Group>
        <p>
          3.12. <strong>There</strong> означает <em>там</em>, если не является составной частью
          конструкций <strong>there is, there are</strong>, которые переводятся как{" "}
          <em>имеется, находится</em> или просто опускаются при переводе. В примерах с конструкцией{" "}
          <strong>there is, there are</strong> перевод можно начать с обстоятельства места.
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "The car is **there**.", ru: "Машина находится *там*." },
            {
              en: "**There is** a car in the street.",
              ru: "На улице (*находится*) машина.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          3.13. 1) Обратите внимание на употребление неопределённого артикля <strong>a</strong> в
          следующих примерах:
        </p>
        <p>
          <em>Сравните:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Is there **a** town in Ghana?",
              ru: "Есть ли в Гане (какой-нибудь, хоть один) город?",
            },
            {
              en: "He goes to **town**.",
              ru: "Он едет в город (в город, например в центр своего города).",
            },
          ]}
        />
        <p>2) Иногда артикль даже меняет смысл предложения:</p>
        <p>
          <em>Сравните:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I visit a church.",
              ru: "Я посещаю (какую-то, мне незнакомую) церковь.",
            },
            {
              en: "I go to **church**.",
              ru: "Я хожу в церковь (на богослужение).",
            },
          ]}
        />
      </Group>
      <h3>В. ПРОИЗНОШЕНИЕ</h3>
      <Group>
        <p>
          3.14. Новый символ фонетической записи, который мы встретили в этом уроке -{" "}
          <span data-transcription>[θ]</span>. Это глухой вариант произношения сочетания{" "}
          <strong>th</strong>. Примеры глухого произношения сочетания <strong>th</strong> в словах:
        </p>
        <p>
          <EnLine text={"to think — [tə θɪŋk] — думать"} />
          <br />
          <EnLine text={"through — [θruː] — через, сквозь"} />
        </p>
      </Group>
    </>
  );
}
