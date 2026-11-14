import { EnLine } from "@/components/common/EnLine/EnLine";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson01Part2() {
  return (
    <>
      <h2>УРОК 1. ЧАСТЬ ВТОРАЯ</h2>

      <Group>
        <p>Поработайте с новыми словами. Будьте особенно внимательны к произношению.</p>

        <VocabList items={[{ en: "entrance", ru: "вход" }]} />

        <p>
          В слове entrance буква a передает безударный звук <span data-transcription>[ə]</span>.
        </p>

        <VocabList items={[{ en: "car", ru: "машина, автомобиль" }]} />

        <p>
          <EnLine text={"В британском произношении конечная r не произносится: [kɑː]."} />
        </p>

        <VocabList items={[{ en: "bus", ru: "автобус" }]} />

        <p>
          <EnLine text={"В этом слове английская буква u произносится как [ʌ]: [bʌs]"} />
        </p>

        <VocabList items={[{ en: "woman", ru: "женщина" }]} />

        <p>
          <EnLine text={"Ударение на первом слоге: [ˈwʊmən]."} />
        </p>

        <VocabList items={[{ en: "sidewalk", ru: "тротуар" }]} />

        <p>
          <EnLine
            text={
              "Это слово американского происхождения. Буква l перед k не произносится. Ударение на первом слоге - [saɪd]; звук [ɔː] перед [k] удлиняется: [wɔːk], [ˈsaɪdwɔːk]."
            }
          />
        </p>

        <VocabList items={[{ en: "building", ru: "дом, здание" }]} />

        <p>
          <EnLine
            text={
              'Ударение на первом слоге: [ˈbɪldɪŋ]. Звук [g] в конце слова не произносим. Буквосочетание ng при этом произносится "в нос": [ˈbɪldɪŋ].'
            }
          />
        </p>

        <VocabList items={[{ en: "the apartment", ru: "квартира" }]} />

        <p>
          <EnLine
            text={"Это слово американского происхождения. Ударение на втором слоге: [əˈpɑːtmənt]."}
          />
        </p>

        <p>
          <EnLine
            text={
              "Если существительное начинается с гласной, например: [əˈpɑːtmənt], стоящий перед ним определенный артикль the произносится как [ðiː], а к неопределённому артиклю a добавляется n: an apartment > [ən əˈpɑːtmənt]."
            }
          />
        </p>

        <VocabList items={[{ en: "boy", ru: "мальчик" }]} />
      </Group>
      <Group>
        <p>
          Уясните правила произношения, а затем еще раз громко и выразительно прочтите наши новые
          слова с артиклями:
        </p>
        <VocabList
          items={[
            { en: "the entrance", ru: "(этот) вход" },
            { en: "the car", ru: "(эта) машина, автомобиль" },
            { en: "the bus", ru: "(этот) автобус" },
            { en: "the woman", ru: "(эта) женщина" },
            { en: "a sidewalk", ru: "тротуар" },
            { en: "a building", ru: "здание, дом" },
            { en: "an apartment", ru: "квартира" },
            { en: "a boy", ru: "мальчик" },
          ]}
        />
      </Group>
      <Group>
        <p>Употребление артиклей:</p>
        <p>
          Если существительное начинается с гласного звука, артикль <strong>a</strong> меняется на{" "}
          <strong>an</strong>, а артикль <strong>the</strong> произносится как{" "}
          <span data-transcription>[ðiː]</span>:
        </p>
        <p>
          <EnLine
            text={
              "a car — [ə kɑː]; the car — [ðə kɑː]; an apartment — [ən əˈpɑːtmənt]; the apartment — [ðiː əˈpɑːtmənt]"
            }
          />
        </p>
      </Group>
      <Group>
        <p>Повторите несколько раз произношение новых слов и запомните их русское значение:</p>
        <VocabList
          items={[
            { en: "entrance", ru: "вход" },
            { en: "car", ru: "машина" },
            { en: "bus", ru: "автобус" },
            { en: "woman", ru: "женщина" },
            { en: "sidewalk", ru: "тротуар" },
            { en: "building", ru: "здание" },
            { en: "apartment", ru: "квартира" },
            { en: "boy", ru: "мальчик" },
          ]}
        />
      </Group>
      <Group>
        <p>Несколько раз прочтите английские предложения, работая над произношением и переводом:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "I see a **car**.", ru: "Я вижу *машину*." },
            { en: "I open the **door**.", ru: "Я открываю (эту) *дверь*." },
            { en: "You enter the **building**.", ru: "Ты входишь в (это) *здание*." },
            { en: "We see the **boy**.", ru: "Мы видим (этого) *мальчика*." },
            { en: "They visit the **woman**.", ru: "Они навещают (эту) *женщину*." },
            {
              en: "You enter the **apartment**.",
              ru: "Ты входишь в (эту) *квартиру*.",
            },
            { en: "I see the **sidewalk**.", ru: "Я вижу (этот) *тротуар*." },
            { en: "I see the **entrance**.", ru: "Я вижу (этот) *вход*." },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь несколько новых глаголов. Читайте громко и выразительно:</p>
        <VocabList
          items={[
            { en: "to walk", ru: "идти пешком" },
            { en: "to go", ru: "идти, ходить" },
            { en: "to have", ru: "иметь" },
            { en: "to have no", ru: "не иметь (вообще)" },
            { en: "to look", ru: "смотреть" },
            { en: "to drive", ru: "водить (напр., автомобиль), ехать (на автомобиле)" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            С глаголами движения (to go, to walk, to drive, etc.) обычно употребляется предлог{" "}
            <strong>to</strong> — в значении <strong>в, на, по направлению к ...</strong>. Например:
          </em>
        </p>
        <VocabList
          items={[
            { en: "to go to the church", ru: "идти в (эту) церковь" },
            { en: "to walk to the station", ru: "идти пешком, ходить к (этой) станции" },
          ]}
        />
      </Group>
      <Group>
        <p>А вот еще несколько новых слов. Повторите вслух:</p>
        <VocabList
          items={[
            { en: "to have to", ru: "быть должным" },
            { en: "to walk to", ru: "идти пешком, ходить к ..., гулять" },
            { en: "to look at", ru: "смотреть на..." },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            To have to — быть должным (что-то сделать) употребляется, когда речь идет о
            необходимости совершения действия в силу определенных обстоятельств. Не путайте глаголы
            to have и to have to. Понаблюдайте за их употреблением в предложениях 1 и 2 уроков.
          </em>
        </p>
        <p>
          Произнесите вслух английские предложения с выученными словами, тщательно отрабатывая их
          произношение:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Я вожу машину.", en: "I **drive** a car." },
            { ru: "Мы идем в (этот) дом.", en: "We **go** to the house." },
            { ru: "У них нет квартиры.", en: "They **have no** apartment." },
            {
              ru: "Ты смотришь на (этот) тротуар.",
              en: "You **look at** the sidewalk.",
            },
            { ru: "У меня есть машина.", en: "I **have** a car." },
            { ru: "Мы смотрим на (эту) женщину.", en: "We **look at** the woman." },
            {
              ru: "Я должен пройти к (этому) выходу.",
              en: "I **have to** go to the entrance.",
            },
          ]}
        />
        <p>
          <em>
            Обратите внимание на то, что после to have to в значении быть должным смысловой глагол
            употребляется в неопределенной форме (инфинитиве). Об инфинитиве читайте на с. 7.
          </em>
        </p>
      </Group>
      <Group>
        <p>
          <em>
            Если в роли подлежащего употребляется местоимение 3 лица ед. числа he, she, it (он, она,
            оно) или существительное в единственном числе, например: Петр (он), женщина (она),
            яблоко (оно), то глагол принимает форму 3 лица ед. ч. и к нему добавляется окончание -s.
            Рассмотрите это на примерах из следующего упражнения.
          </em>
        </p>
        <p>Прочитайте предложения и проверьте свое произношение:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "**The woman drives** a car.", ru: "Женщина ведет машину." },
            {
              en: "**She looks** at the building.",
              ru: "Она смотрит на (это) здание.",
            },
            { en: "**He sees** the car.", ru: "Он видит (эту) машину." },
            {
              en: "**They** enter the building and go to an apartment",
              ru: "Они входят в это здание и идут в квартиру.",
            },
          ]}
        />
        <p>
          <strong>Но:</strong>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "**We look** at the car.", ru: "Мы смотрим на (эту) машину." },
            { en: "**You see** the door.", ru: "Вы видите (эту) дверь." },
            { en: "**They visit** a tower.", ru: "Они посещают башню." },
          ]}
        />
        <p>
          <em>
            <EnLine
              text={
                "Вы уже обратили внимание на то, что окончание -s 3 л. ед. ч. произносится после звонких согласных и гласных как [z]: he sees [siːz], а после глухих согласных, например: k, f, p, t, как [s]: looks [lʊks], в остальных случаях окончание -s произносится как [z]: [ɡəʊz]."
              }
            />
          </em>
        </p>
      </Group>
      <Group>
        <p>
          <em>
            К глаголу <strong>to go</strong> в 3 лице ед. ч. прибавляется окончание{" "}
            <strong>-es</strong>:
          </em>
        </p>
        <p>
          <EnLine text={"he (she) goes [hiː ɡəʊz] [ʃiː ɡəʊz]"} />
        </p>
      </Group>
      <Group>
        <p>
          <em>
            Иначе изменяется и глагол <strong>to have</strong>:
          </em>
        </p>
        <p>
          <EnLine text={"he (she) has [hiː hæz] [ʃiː hæz]"} />
        </p>
      </Group>
      <Group>
        <p>
          <strong>
            Запомните употребление формы 3 л. ед. ч. глаголов в предложениях. Это поможет Вам при
            выполнении домашнего задания:
          </strong>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The woman **goes** to a shop.",
              ru: "(Эта) женщина идет в магазин.",
            },
            { en: "The street **has** a sidewalk.", ru: "(Эта) улица имеет тротуар." },
            { en: "The bus **has** a door.", ru: "В (этом) автобусе есть дверь." },
            { en: "The church **has** a tower.", ru: "У (этой) церкви есть башня." },
            { en: "The shop **has** a door.", ru: "У (этого) магазина есть дверь." },
            { en: "I **go** to the bus station.", ru: "Я иду на (эту) автостанцию." },
            { en: "She **goes** to a church.", ru: "Она идет в церковь." },
            {
              en: "He **looks** at the apartment.",
              ru: "Он смотрит на (эту) квартиру.",
            },
            {
              en: "We **see** the boy and a woman.",
              ru: "Мы видим (этого) мальчика и женщину.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          В данном упражнении Вы тоже встретитесь с формами 3 л. ед. ч. глаголов. Запомните их
          употребление и обратите внимание на их правописание и произношение. Несколько раз прочтите
          следующие предложения. Они Вам уже знакомы:
        </p>
        <p>
          He <strong>goes</strong> to Kiev. He <strong>goes</strong> by train.
          <br />
          The train <strong>enters</strong> the station.
          <br />
          He <strong>looks</strong> at the{" "}
          <strong>
            <u>buildings</u>
          </strong>
          .<br />
          He <strong>has</strong> no car, so he <strong>has</strong> to walk.
          <br />
          He <strong>sees</strong> a church tower. The tower <strong>has</strong> a door.
          <br />
          He <strong>visits</strong> the tower and he <strong>looks</strong> at Kiev.
          <br />
          Then he <strong>goes</strong> to a shop.
        </p>
      </Group>
      <Group>
        <p>
          Ещё одна важная грамматическая тема этого урока — образование множественного числа
          существительных.
        </p>
        <p>
          <em>
            Обратите внимание на слово buildings в предыдущем упражнении (оно подчеркнуто одной
            чертой). Это форма множественного числа существительного building, которая образуется с
            помощью окончания -s. Так множественное число образуется в большинстве случаев,
            например:
          </em>
        </p>
        <p>street — streets, boy — boys, door — doors, window — windows, bicycle — bicycles.</p>
        <p>
          <em>Но из этого правила есть и исключения. О них Вы узнаете из следующих уроков.</em>
        </p>
        <p>
          <strong>Запомните эти формы, это поможет Вам при выполнении домашней работы.</strong>
        </p>
      </Group>
      <Group>
        <p>
          В этих предложениях Вы встретили несколько незнакомых слов. Чтобы их запомнить, повторите
          их несколько раз:
        </p>
        <VocabList
          items={[
            { en: "by", ru: "чем?" },
            { en: "to go (by train)", ru: "ехать (поездом)" },
            { en: "to go (by bus)", ru: "ехать (автобусом)" },
            { en: "to go (by car)", ru: "ехать (машиной)" },
            { en: "no", ru: "не один" },
            { en: "so", ru: "итак, поэтому" },
            { en: "then", ru: "позже, потом, затем" },
          ]}
        />
        <p>Если Вам встретились другие незнакомые слова, вернитесь к пройденному материалу.</p>
      </Group>
      <Group>
        <p>
          Теперь составим словарик всей новой лексики этого урока. Произносите английские слова
          вслух, тщательно работая над их произношением.
        </p>
        <VocabList
          items={[
            { en: "the tower", ru: "(та) башня" },
            { en: "he goes", ru: "он идет" },
            { en: "an apartment", ru: "квартира" },
            { en: "by bus", ru: "автобусом" },
            { en: "she sees", ru: "она видит" },
            { en: "the sidewalk", ru: "(этот) тротуар" },
            { en: "to look at", ru: "смотреть на ..." },
            { en: "a building", ru: "здание" },
            { en: "to drive a car", ru: "водить машину" },
            { en: "the shopping street", ru: "(эта) торговая улица" },
            { en: "no bus", ru: "ни одного автобуса" },
            { en: "I go then.", ru: "Я иду потом." },
            { en: "to look at the tower", ru: "смотреть на (эту) башню" },
            { en: "the woman looks at", ru: "(эта) женщина смотрит на ..." },
            { en: "to go", ru: "ходить, идти" },
            { en: "the church", ru: "(эта) церковь" },
            { en: "they look (at)", ru: "они смотрят" },
            { en: "I have to have.", ru: "Я должен иметь." },
            { en: "the cars", ru: "(эти) машины" },
            { en: "so", ru: "так, итак" },
            { en: "the church doors", ru: "(эти) двери церкви" },
            { en: "the boy", ru: "(этот) мальчик" },
            { en: "a bus station", ru: "автовокзал" },
            { en: "to visit the house", ru: "посетить (этот) дом" },
            { en: "a train and a bus", ru: "поезд и автобус" },
            { en: "the shops", ru: "(эти) магазины" },
            { en: "to open the door", ru: "открывать (эту) дверь" },
            { en: "we see", ru: "мы видим" },
            { en: "a railway station", ru: "железнодорожная станция" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Прочитайте вслух слова, в которых повторяется один и тот же звук, и поработайте над
          произношением:
        </p>
        <p>
          w<u>e</u> — s<u>ee</u> — str<u>ee</u>t — sh<u>e</u>
          <br />
          th<u>e</u>n — <u>e</u>nter — <u>e</u>ntrance
          <br />
          tr<u>ai</u>n — st<u>a</u>tion — th<u>ey</u>
          <br />c<u>ar</u> — ap<u>ar</u>tment
          <br />s<u>o</u> — n<u>o</u> — g<u>o</u>
          <br />b<u>y</u> — s<u>i</u>dewalk — dr<u>i</u>ver.
        </p>
      </Group>
    </>
  );
}
