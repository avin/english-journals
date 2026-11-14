import { EnLine } from "@/components/common/EnLine/EnLine";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson01Part1() {
  return (
    <>
      <h2>УРОК 1. ЧАСТЬ ПЕРВАЯ</h2>
      <p>
        Как можно внимательнее читайте все, напечатанное красным шрифтом. Для звуков, которые не
        имеют аналогов в русском языке, мы будем использовать специальные знаки. Все звуки будем
        записывать в квадратных скобках. Такая запись называется транскрипцией.
      </p>
      <Group>
        <p>
          <strong>shopping street</strong> — <em>торговая улица</em> (улица, на которой расположены
          магазины)
        </p>
        <VocabList items={[{ en: "shopping", ru: "покупки" }]} />

        <p>
          <EnLine text={"Знак [ˈ] перед слогом обозначает ударение, например: [ˈʃɒpɪŋ]."} />
        </p>

        <p>
          <EnLine text={"Буквосочетание ng в конце слова обозначает носовой звук [ŋ]: [ˈʃɒpɪŋ]."} />
        </p>
        <VocabList items={[{ en: "shop", ru: "магазин" }]} />

        <p>
          <EnLine text={"В слове shop sh произносится как мягкое [ʃ]: [ʃɒp]."} />
        </p>
        <VocabList items={[{ en: "street", ru: "улица" }]} />

        <p>
          <EnLine
            text={
              "Английский звук [r] отличается от русского: кончик языка не вибрирует и не касается нёба: [striːt]."
            }
          />
        </p>
      </Group>
      <Group>
        <p>
          <strong>railway station</strong> — <em>железнодорожная станция</em>
        </p>
        <VocabList items={[{ en: "railway", ru: "железная дорога" }]} />

        <p>
          <EnLine
            text={
              "Английская буква w передает звук [w]: [ˈreɪlweɪ]. Округлите губы и быстро перейдите к следующему гласному."
            }
          />
        </p>
        <VocabList
          items={[
            { en: "train", ru: "поезд" },
            { en: "station", ru: "станция" },
          ]}
        />

        <p>
          <EnLine
            text={"В безударном слоге слова station произносится краткий звук [ə]: [ˈsteɪʃən]."}
          />
        </p>
      </Group>
      <Group>
        <p>
          <strong>church tower</strong> — <em>церковная башня</em>
        </p>
        <VocabList items={[{ en: "church", ru: "церковь" }]} />

        <p>
          ch - <span data-transcription>[tʃ]</span> произносится очень мягко.
        </p>
        <VocabList items={[{ en: "tower", ru: "башня" }]} />

        <p>
          <EnLine
            text={
              "Ударение падает на первый слог: [ˈtaʊə]. Последний гласный в слове — безударный звук [ə]: [ˈtaʊə]."
            }
          />
        </p>
        <p>
          <EnLine
            text={"В британском произношении r на конце этого слова не произносится: [ˈtaʊə]."}
          />
        </p>
      </Group>
      <Group>
        <p>
          <strong>street door</strong> — <em>парадная дверь</em>
        </p>
        <VocabList
          items={[
            { en: "door", ru: "дверь" },
            { en: "house", ru: "дом" },
          ]}
        />

        <p>
          В слове door <span data-transcription>[ɔː]</span> — долгий звук; знак [ː] обозначает
          долготу: <span data-transcription>[dɔː]</span>. В британском произношении конечная r не
          произносится. Звук <span data-transcription>[h]</span> в слове house произносится почти
          без голоса, как простой выдох.
        </p>
      </Group>
      <Group>
        <p>Отработайте произношение этих слов в соответствии с транскрипцией, вслух и четко.</p>
        <VocabList
          items={[
            { en: "shopping", ru: "покупки" },
            { en: "shop", ru: "магазин" },
            { en: "street", ru: "улица" },
            { en: "railway", ru: "железная дорога" },
            { en: "train", ru: "поезд" },
            { en: "station", ru: "станция" },
            { en: "church", ru: "церковь" },
            { en: "tower", ru: "башня" },
            { en: "house", ru: "дом" },
            { en: "door", ru: "дверь" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <EnLine
            text={"[striːt] — английский звук [r] произносится без вибрации кончика языка;"}
          />
        </p>
        <p>
          <EnLine text={"[ː] — знак долготы звука;"} />
        </p>
        <p>
          <EnLine
            text={
              "[ˈsteɪʃən] — знак [ˈ] перед слогом обозначает ударение; [ə] — безударный гласный звук."
            }
          />
        </p>
      </Group>
      <Group>
        <p>Отчетливо вслух и четко произнесите следующие слова:</p>
        <p>
          <strong>church tower; railway station; shopping street; street door.</strong>
        </p>
      </Group>
      <Group>
        <p>А теперь еще раз повторите все наши новые слова:</p>
        <VocabList
          items={[
            { en: "shopping", ru: "покупки" },
            { en: "shop", ru: "магазин" },
            { en: "street", ru: "улица" },
            { en: "railway", ru: "железная дорога" },
            { en: "train", ru: "поезд" },
            { en: "station", ru: "станция" },
            { en: "church", ru: "церковь" },
            { en: "tower", ru: "башня" },
            { en: "house", ru: "дом" },
            { en: "door", ru: "дверь" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>Будьте особенно внимательны при изучении данного грамматического правила.</strong>
        </p>
        <p>
          <em>
            В английском языке существительные часто обозначаются специальными словами, которые
            называются артиклями. Таких артиклей два: <strong>a</strong> и <strong>the</strong>. A -
            артикль неопределённый, обозначающий примерно то же, что один из, какой-то, некий. The -
            артикль определённый, употребляющийся со значением этот, эта, та; тот, о котором идёт
            речь.
          </em>
        </p>
        <p>
          <em>
            Артикль a употребляется только с исчисляемыми существительными (теми, которые можно
            сосчитать) в единственном числе для обозначения предметов, о которых говорится в первый
            раз. Например: <strong>a shop, a house.</strong>
          </em>
        </p>
        <p>
          <em>
            В транскрипции артикль the будет представлен как <span data-transcription>[ðə]</span>.
            Звука <span data-transcription>[ð]</span> нет в русском языке. Наиболее близок он к
            звуку <span data-transcription>[z]</span>. Чтобы произнести этот звук, надо поместить
            язык между нижними и верхними зубами и, не прикусывая его, произнести звук{" "}
            <span data-transcription>[z]</span>. Возникающий при этом звук соответствует th. Это
            звонкий звук. При произнесении звонких звуков голосовые связки вздрагивают.
          </em>
        </p>
        <p>Артикль — Тип</p>
        <p>
          a — <EnLine text={"[ə]"} /> — краткий звук — <strong>неопределённый</strong>
        </p>
        <p>
          the — <EnLine text={"[ðə]"} /> — язык между зубами — <strong>определённый</strong>
        </p>
      </Group>
      <Group>
        <p>Повторите английские слова с артиклями:</p>
        <p>
          a shop — the shop; a street — the street; a train — the train; a station — the station; a
          church — the church; a tower — the tower; a house — the house; a door — the door.
        </p>
      </Group>
      <Group>
        <p>А теперь в другой последовательности:</p>
        <p>
          the door; a house; the station; a tower; the train; the shop; a street; a church; a
          station; the church; a train; a shop; the house; the street; the tower; a door.
        </p>
      </Group>
      <Group>
        <p>
          <em>
            Употребление артикля довольно сложно, так как аналога ему в русском языке нет. Это
            явление мы будем рассматривать более подробно в следующих уроках, а пока, для облегчения
            перевода, к существительным в русских предложениях в скобках мы будем добавлять
            указательные местоимения: это (то), эти (те) и т.д., которые в некоторой степени
            соответствуют определенному артиклю the. Например: the shop — (этот) магазин.
          </em>
        </p>
        <p>
          Повторим выученные слова с их значением по-русски. Произносите английские слова громко и
          выразительно.
        </p>
        <VocabList
          items={[
            { en: "the house", ru: "(этот) дом" },
            { en: "a station", ru: "станция" },
            { en: "a door", ru: "дверь" },
            { en: "the tower", ru: "(эта) башня" },
            { en: "the shop", ru: "(этот) магазин" },
            { en: "a train", ru: "поезд" },
            { en: "a church", ru: "церковь" },
            { en: "the street", ru: "(эта) улица" },
            { en: "a house", ru: "дом" },
            { en: "the train", ru: "(этот) поезд" },
            { en: "a shop", ru: "магазин" },
            { en: "the station", ru: "(эта) станция" },
            { en: "a tower", ru: "башня" },
            { en: "the church", ru: "(эта) церковь" },
            { en: "a door", ru: "дверь" },
            { en: "a street", ru: "улица" },
          ]}
        />
      </Group>
      <Group>
        <p>Мы столько раз повторяли эти слова, что Вы, наверное, уже знаете их наизусть:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "дверь", en: "{{a door}}" },
            { ru: "станция", en: "{{a station}}" },
            { ru: "дом", en: "{{a house}}" },
            { ru: "башня", en: "{{a tower}}" },
            { ru: "магазин", en: "{{a shop}}" },
            { ru: "церковь", en: "{{a church}}" },
            { ru: "улица", en: "{{a street}}" },
            { ru: "поезд", en: "{{a train}}" },
            { ru: "(эта) церковная башня", en: "{{the church tower}}" },
            { ru: "(эта) торговая улица", en: "{{the shopping street}}" },
            { ru: "(эта) дверь", en: "{{the door}}" },
            { ru: "(эта) станция", en: "{{the station}}" },
            { ru: "(этот) дом", en: "{{the house}}" },
            { ru: "(эта) башня", en: "{{the tower}}" },
            { ru: "(этот) магазин", en: "{{the shop}}" },
            { ru: "(эта) церковь", en: "{{the church}}" },
            { ru: "(эта) улица", en: "{{the street}}" },
            { ru: "(этот) поезд", en: "{{the train}}" },
            { ru: "(эта) входная дверь", en: "{{the street door}}" },
            { ru: "(эта) железнодорожная станция", en: "{{the railway station}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь выучим несколько глаголов. С их помощью мы сможем составлять простые предложения.
        </p>
        <p>
          <em>
            Глагол - это слово, которое выражает действие или состояние, например: видеть, посещать,
            открывать, входить.
          </em>
        </p>
        <p>
          <em>
            Если глагол отвечает на вопрос что делать? что сделать?, он употребляется в
            неопределенной форме (инфинитиве). В этой форме глаголу обычно предшествует частица to:{" "}
            <strong>to see</strong> видеть, <strong>to open</strong> открывать. В предложении
            глагол-сказуемое употребляется без частицы to. Например: We visit a tower. — Мы посещаем
            башню.
          </em>
        </p>
      </Group>
      <Group>
        <p>
          Просим повторить вслух перечисленные ниже английские глаголы. Обратите внимание! Они
          даются в инфинитиве:
        </p>
        <VocabList
          items={[
            { en: "to see", ru: "видеть" },
            { en: "to visit", ru: "посещать, навещать" },
            { en: "to open", ru: "открывать" },
            { en: "to enter", ru: "входить" },
          ]}
        />
      </Group>
      <Group>
        <p>А теперь в другой последовательности:</p>
        <VocabList
          items={[
            { en: "to visit", ru: "посещать, навещать" },
            { en: "to open", ru: "открывать" },
            { en: "to see", ru: "видеть" },
            { en: "to enter", ru: "входить" },
          ]}
        />
      </Group>
      <Group>
        <p>
          В следующем упражнении образуем словосочетания "инфинитив глагола + существительное".
          Прочитайте их вслух, обращая внимание на перевод:
        </p>
        <TransExercise
          direction="en-ru"
          excludeFromPractice
          items={[
            { en: "**to see** the train", ru: "видеть (этот) поезд" },
            { en: "**to visit** the station", ru: "посещать (эту) станцию" },
            { en: "**to enter** the house", ru: "войти в (этот) дом" },
            { en: "**to open** the door", ru: "открыть (эту) дверь" },
            { en: "**to enter** a shop", ru: "войти в магазин" },
            { en: "**to see** the street", ru: "видеть (эту) улицу" },
            { en: "**to open** the door", ru: "открыть (эту) дверь" },
            { en: "**to visit** a tower", ru: "посетить башню" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Вы уже запомнили эти глаголы и другие слова? Произнесите их вслух по-английски. Тщательно
          работайте над произношением:
        </p>
        <TransExercise
          direction="en-ru"
          excludeFromPractice
          items={[
            { en: "to enter a church", ru: "войти в церковь" },
            { en: "to open a door", ru: "открыть дверь" },
            { en: "to see the tower", ru: "увидеть (эту) башню" },
            { en: "to visit the shop", ru: "посещать (этот) магазин" },
            { en: "to enter the station", ru: "войти в (эту) станцию" },
            { en: "to see a house", ru: "увидеть дом" },
            { en: "to see the street", ru: "видеть (эту) улицу" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Глаголы в роли сказуемого употребляются в предложении с существительными или личными
          местоимениями, выполняющими роль подлежащего. Познакомьтесь с личными местоимениями и
          запомните их. Это поможет Вам правильно выбрать личную форму глагола:
        </p>
        <table>
          <thead>
            <tr>
              <th>Лицо</th>
              <th>единственное число</th>
              <th />
              <th>множественное число</th>
              <th />
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1.</td>
              <td>I — я</td>
              <td>open</td>
              <td>we — мы</td>
              <td>open</td>
            </tr>
            <tr>
              <td>2.</td>
              <td>you — ты</td>
              <td>open</td>
              <td>you — вы</td>
              <td>open</td>
            </tr>
            <tr>
              <td>3.</td>
              <td>he — он; she — она; it — оно (о неодушевленных предметах)</td>
              <td>opens</td>
              <td>they — они</td>
              <td>open</td>
            </tr>
          </tbody>
        </table>
        <p>
          <em>
            Заметьте, местоимение 1 лица <strong>I</strong> всегда пишется с большой буквы и к
            глаголу в форме 3 л. ед. ч. добавляется окончание -s.
          </em>
        </p>
      </Group>
      <Group>
        <p>Составим несколько простых предложений. Обратите внимание на английское произношение:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "**I enter** the church.", ru: "*Я вхожу* в (эту) церковь." },
            { en: "**They visit** the tower.", ru: "*Они посещают* (эту) башню." },
            { en: "**We see** the train.", ru: "*Мы видим* (этот) поезд." },
            { en: "**You open** the door.", ru: "*Ты открываешь* (эту) дверь." },
          ]}
        />
      </Group>
      <Group>
        <p>Прочитайте, работая над произношением:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "я вижу", en: "{{I see}}" },
            { ru: "ты открываешь", en: "{{you open}}" },
            { ru: "мы входим", en: "{{we enter}}" },
            { ru: "они посещают", en: "{{they visit}}" },
            { ru: "мы посещаем", en: "{{we visit}}" },
            { ru: "они входят", en: "{{they enter}}" },
            { ru: "я открываю", en: "{{I open}}" },
            { ru: "ты видишь", en: "{{you see}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Проверьте свои знания. Переведите устно на английский язык следующие предложения, а затем
          с помощью красного фильтра убедитесь, правильно ли Вы это сделали:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Мы видим (эту) башню.", en: "{{We see the tower.}}" },
            { ru: "Я вхожу в магазин.", en: "{{I enter a shop.}}" },
            { ru: "Ты видишь (эту) станцию.", en: "{{You see the station.}}" },
            { ru: "Они посещают церковь.", en: "{{They visit a church.}}" },
            { ru: "Я открываю (эту) дверь.", en: "{{I open the door.}}" },
            { ru: "Ты посещаешь (этот) дом.", en: "{{You visit the house.}}" },
            { ru: "Они видят (эту) улицу.", en: "{{They see the street.}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Союз и - по-английски <strong>and</strong>.
          </em>
        </p>
        <p>Продолжаем составлять предложения:</p>
        <p>
          Мы входим на (эту) железнодорожную станцию, и я вижу (этот) поезд.
          <br />
          We enter the railway station and I see the train.
        </p>
        <p>
          Ты открываешь (эту) дверь, и я вхожу в (этот) дом.
          <br />
          You open the door and I enter the house.
        </p>
      </Group>
    </>
  );
}
