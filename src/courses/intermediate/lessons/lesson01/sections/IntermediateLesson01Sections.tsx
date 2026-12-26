import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function IntermediateLesson01Part1() {
  return (
    <>
      <h2>УРОК 1. ЧАСТЬ ПЕРВАЯ</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>
            Вставьте в предложения подходящие по смыслу слова из предложенного списка. В этом
            упражнении, как и в большинстве следующих, ответы скрыты: нажмите на закрытый фрагмент,
            чтобы проверить себя.
          </p>

          <p>
            1. shop　2. railway station　3. tower　4. door　5. train
            <br />
            6. house　7. street　8. church tower　9. shopping street　10. front door
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Часы на церковной башне бьют шесть.",
                en: "The clock on the {{church tower}} is striking six.",
              },
              {
                ru: "Поезд покинул железнодорожную станцию.",
                en: "The train has left the {{railway station}}.",
              },
              {
                ru: "Что они продают в том магазине?",
                en: "What do they sell in that {{shop}}?",
              },
              {
                ru: "Мы живем в маленьком доме.",
                en: "We live in a small {{house}}.",
              },
              {
                ru: "Вы входите в дом через парадную дверь.",
                en: "You enter the house by the {{front door}}.",
              },
              {
                ru: "На этой улице интенсивное движение?",
                en: "Is there much traffic in this {{street}}?",
              },
              {
                ru: "На торговой улице много пешеходов.",
                en: "There are many pedestrians in the {{shopping street}}.",
              },
              {
                ru: "Я хочу успеть на пятичасовой поезд.",
                en: "I want to catch the five o’clock {{train}}.",
              },
              {
                ru: "Не оставляй дверь открытой.",
                en: "Don’t leave the {{door}} open.",
              },
              {
                ru: "Это самая высокая башня, которую я когда-либо видел.",
                en: "This is the tallest {{tower}} I have ever seen.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>Вставьте слова, пропущенные в английских предложениях:</p>

          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Я вхожу в комнату и сажусь.",
                en: "I {{enter}} the room and sit down.",
              },
              {
                ru: "Магазины открываются в девять часов.",
                en: "The shops {{open}} at nine.",
              },
              { ru: "Мы уедем вместе.", en: "{{We}} will leave together." },
              {
                ru: "Они думают, что это трудно.",
                en: "{{They}} think it is difficult.",
              },
              { ru: "Мы можем видеть (этот) офис.", en: "We can {{see}} the office." },
              { ru: "Они навестят нас.", en: "They will {{visit}} us." },
              { ru: "Вы можете взять это.", en: "{{You}} can take this." },
              { ru: "Я хочу апельсин.", en: "I want to have {{an}} orange." },
              {
                ru: "(Эта) Башня и (эта) церковь старые.",
                en: "The tower {{and}} the church are old.",
              },
              {
                ru: "Не думаю, что мы раньше встречались.",
                en: "{{I}} don’t think we have met before.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          Повторите сведения о неопределенном артикле (соответствующий параграф «Грамматического
          справочника» указан на полях) и вставьте <strong>a (an)</strong> в следующие предложения:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "В этом поселке есть железнодорожная станция?",
              en: "Does this village have {{a}} railway station?",
            },
            {
              ru: "Она собирается купить машину.",
              en: "She’s going to buy {{a}} car.",
            },
            { ru: "Ты хочешь яблоко?", en: "Would you like {{an}} apple?" },
            {
              ru: "Женщина попросила меня помочь.",
              en: "{{A}} woman asked me for help.",
            },
            {
              ru: "Скоро мы обнаружили открытую дверь.",
              en: "We soon found {{an}} open door.",
            },
            { ru: "Им необходим офис.", en: "They need {{an}} office." },
            {
              ru: "Это случилось майским вечером.",
              en: "It happened on {{an}} evening in May.",
            },
            {
              ru: "Они живут в (каком-то) доме на этой улице.",
              en: "They live in {{a}} house in this street.",
            },
            {
              ru: "Вы можете подождать полчаса?",
              en: "Can you wait for half {{an}} hour?",
            },
            {
              ru: "За углом есть магазин.",
              en: "There is {{a}} shop round the corner.",
            },
            {
              ru: "Она сидела у большого окна.",
              en: "She was sitting by {{a}} large window.",
            },
            { ru: "Был очень холодный день.", en: "It was {{a}} very cold day." },
            { ru: "Это полезный инструмент?", en: "Is this {{a}} useful tool?" },
            {
              ru: "Это улица с односторонним движением.",
              en: "This is {{a}} one-way street.",
            },
            { ru: "Её брат - рабочий.", en: "Her brother is {{a}} worker." },
            {
              ru: "Ты когда-нибудь видел такого некрасивого мужчину?",
              en: "Have you ever seen such {{an}} ugly man?",
            },
            { ru: "Я увидел мальчика в воде.", en: "I saw {{a}} boy in the water." },
            {
              ru: "Напротив школы была церковь.",
              en: "There was {{a}} church opposite the school.",
            },
            { ru: "Ты видишь вход?", en: "Do you see {{an}} entrance?" },
            { ru: "Он искал выход.", en: "He was looking for {{an}} exit." },
            {
              ru: "Тебе нравится работать на фабрике?",
              en: "Do you like working in {{a}} factory?",
            },
            {
              ru: "Все, что мы нашли, — это пустая бутылка.",
              en: "{{An}} empty bottle was all we found.",
            },
            {
              ru: "Ты хочешь сесть в кресло?",
              en: "Do you want to sit in {{an}} armchair?",
            },
            { ru: "Ну и тяжелый же это стол!", en: "What {{a}} heavy table this is!" },
            { ru: "В этом городе есть аэропорт?", en: "Does this town have {{an}} airport?" },
            {
              ru: "На ней был шерстяной свитер.",
              en: "She was wearing {{a}} woollen jersey.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          В этом уроке все новые слова и выражения будут посвящены теме «
          <strong>Поездки. Путешествия.</strong>» Поработайте над группой новых слов.
        </p>
        <VocabList
          items={[
            { en: "journey", ru: "поездка (поход)" },
            { en: "voyage", ru: "путешествие" },
            { en: "traveller", ru: "путешественник" },
            { en: "travel agency", ru: "бюро по туризму" },
            { en: "guide", ru: "гид, путеводитель" },
            { en: "trip", ru: "поход (поездка)" },
            { en: "ticket window", ru: "окошко билетной кассы" },
            { en: "return ticket", ru: "билет в оба конца" },
            { en: "season ticket", ru: "сезонный (постоянный) билет" },
            { en: "guard", ru: "проводник железной дороги, охранник" },
            { en: "waiting room", ru: "зал ожидания" },
            { en: "preparations", ru: "приготовления (сборы)" },
          ]}
        />
      </Group>
      <Group>
        <p>А теперь повторите в другом порядке:</p>
        <VocabList
          items={[
            { en: "waiting room", ru: "зал ожидания" },
            { en: "guide", ru: "гид, путеводитель" },
            { en: "voyage", ru: "путешествие" },
            { en: "guard", ru: "проводник железной дороги, охранник" },
            { en: "traveller", ru: "путешественник" },
            { en: "preparations", ru: "приготовления (сборы)" },
            { en: "trip", ru: "поход (поездка)" },
            { en: "journey", ru: "поездка (поход)" },
            { en: "travel agency", ru: "бюро по туризму" },
            { en: "season ticket", ru: "сезонный (постоянный) билет" },
            { en: "ticket window", ru: "окошко билетной кассы" },
            { en: "return ticket", ru: "билет в оба конца" },
          ]}
        />
      </Group>
      <Group>
        <p>
          В данных предложениях использованы новые слова. Прочтите предложения вслух и постарайтесь
          запомнить перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "We are going on a **trip** tomorrow.",
              ru: "Мы завтра отправляемся в поездку.",
            },
            {
              en: "The **voyage** took two weeks.",
              ru: "Путешествие заняло две недели.",
            },
            {
              en: "The **travellers** were tired.",
              ru: "Путешественники устали.",
            },
            {
              en: "Where is the nearest **travel agency**?",
              ru: "Где ближайшее бюро по туризму?",
            },
            { en: "Who is our **guide**?", ru: "Кто наш гид?" },
            {
              en: "He made a **trip** to the capital.",
              ru: "Он совершил поездку в столицу.",
            },
            {
              en: "Go to that **ticket window**.",
              ru: "Иди к тому окошку кассы.",
            },
            {
              en: "Two **return tickets**, please.",
              ru: "Два билета в оба конца, пожалуйста.",
            },
            {
              en: "I always buy a **season ticket**.",
              ru: "Я всегда покупаю постоянный билет.",
            },
            {
              en: "Do you know that **guard**?",
              ru: "Ты знаешь того проводника?",
            },
            {
              en: "The **waiting room** is crowded.",
              ru: "Зал ожидания переполнен.",
            },
            {
              en: "She has finished her **preparations**.",
              ru: "Она закончила свои сборы.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Заполните пропуски в английских предложениях новыми словами:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Путешествие через океан иногда опасно.",
              en: "A {{voyage}} across the ocean is sometimes dangerous.",
            },
            {
              ru: "Люди из бюро по туризму не могли мне помочь.",
              en: "The people at the {{travel agency}} couldn’t help me.",
            },
            {
              ru: "Нам очень понравилась поездка на пляж.",
              en: "We enjoyed the {{trip}} to the beach very much.",
            },
            {
              ru: "Покупка постоянного билета экономит деньги.",
              en: "Buying a {{season ticket}} saves money.",
            },
            {
              ru: "Я совершал эту поездку много раз.",
              en: "I have made this {{journey}} many times.",
            },
            {
              ru: "Путешественникам пришлось ждать в течение двух часов.",
              en: "The {{travellers}} had to wait for two hours.",
            },
            {
              ru: "Без путеводителя Вы можете сбиться с пути.",
              en: "Without a {{guide}} you may lose your way.",
            },
            {
              ru: "Было открыто лишь одно окошко кассы.",
              en: "Only one {{ticket window}} was open.",
            },
            {
              ru: "Проводник попросил их показать свои билеты.",
              en: "The {{guard}} asked them to show their tickets.",
            },
            {
              ru: "Здесь есть зал ожидания? Холодно.",
              en: "Is there a {{waiting room}} here? It’s cold.",
            },
            {
              ru: "Они заняты приготовлениями (досл.: делая приготовления).",
              en: "They are busy making {{preparations}}.",
            },
            {
              ru: "Если Вы собираетесь вернуться, Вы можете купить билет в оба конца.",
              en: "If you plan to return, you can buy a {{return ticket}}.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Продолжаем изучать новые слова. Тщательно работайте над их произношением, старайтесь
          запомнить перевод:
        </p>
        <VocabList
          items={[
            { en: "by air", ru: "самолетом" },
            { en: "to prepare", ru: "собираться" },
            { en: "by rail", ru: "поездом" },
            { en: "to clip", ru: "компостировать" },
            { en: "on business", ru: "по делу" },
            { en: "to lean", ru: "выглядывать, высовываться, опираться" },
            { en: "boring", ru: "скучный" },
            { en: "to leave for", ru: "уезжать в..." },
            { en: "instructive", ru: "поучительный" },
            { en: "to change", ru: "пересаживаться" },
            { en: "by sea", ru: "морем" },
            { en: "to check", ru: "проверять" },
          ]}
        />
      </Group>
      <Group>
        <p>А теперь повторите их в другом порядке:</p>
        <VocabList
          items={[
            { en: "to change", ru: "пересаживаться" },
            { en: "on business", ru: "по делу" },
            { en: "to lean", ru: "выглядывать, высовываться, опираться" },
            { en: "by air", ru: "самолетом" },
            { en: "to check", ru: "проверять" },
            { en: "boring", ru: "скучный" },
            { en: "to clip", ru: "компостировать" },
            { en: "by sea", ru: "морем" },
            { en: "to leave for", ru: "уезжать в ..." },
            { en: "by rail", ru: "поездом" },
            { en: "to prepare", ru: "собираться" },
            { en: "instructive", ru: "поучительный" },
          ]}
        />
      </Group>
      <Group>
        <p>
          В следующих предложениях использованы новые слова. Прочтите их, обращая внимание на
          перевод. Тщательно работайте над произношением:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "You have to be **prepared** for a long journey.",
              ru: "Ты должен быть готов к длительному путешествию.",
            },
            {
              en: "He thinks travelling **by sea** takes too long.",
              ru: "Он думает, что путешествие по морю занимает слишком много времени.",
            },
            {
              en: "The guard **checks** the tickets.",
              ru: "Проводник проверяет билеты.",
            },
            {
              en: "I travel a lot **on business**.",
              ru: "Я много езжу по делам.",
            },
            {
              en: "A journey is **instructive**.",
              ru: "Поездка поучительна.",
            },
            {
              en: "Has your ticket been **clipped**?",
              ru: "Ваш билет прокомпостировали?",
            },
            {
              en: "Don’t **lean** out of the window.",
              ru: "Не высовывайся из окна.",
            },
            {
              en: "Is travelling **by air** exciting?",
              ru: "Интересно путешествовать самолетом?",
            },
            {
              en: "Some people find it **boring**.",
              ru: "Некоторые люди находят это скучным.",
            },
            {
              en: "Do we have to **change** anywhere?",
              ru: "Нам нужно делать пересадку где-нибудь?",
            },
            {
              en: "They will travel **by rail**.",
              ru: "Они поедут поездом.",
            },
            {
              en: "She will **leave** for Kharkiv tomorrow.",
              ru: "Она завтра уедет в Харьков.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          А теперь вставьте одно из новых слов в предложения. Не забудьте проверить себя, открыв
          скрытый ответ.
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Твой багаж будет проверен, когда мы приедем.",
              en: "Your luggage will be {{checked}} when we arrive.",
            },
            {
              ru: "Я предпочитаю путешествовать морем.",
              en: "I prefer travelling {{by sea}}.",
            },
            {
              ru: "Он когда-нибудь забывает компостировать билеты?",
              en: "Does he ever forget to {{clip}} tickets?",
            },
            {
              ru: "По дороге нам пришлось дважды пересаживаться.",
              en: "On our way we had to {{change}} twice.",
            },
            {
              ru: "Путешествие самолетом — самый быстрый способ.",
              en: "Travelling {{by air}} is the fastest way.",
            },
            {
              ru: "Видеть другие страны - поучительно.",
              en: "Seeing other countries is {{instructive}}.",
            },
            {
              ru: "Разве не скучно оставаться дома всё время?",
              en: "Isn’t it {{boring}} to stay at home all the time?",
            },
            {
              ru: "Опасно высовываться из окна.",
              en: "It is dangerous to {{lean}} out of the window.",
            },
            {
              ru: "Люди, у которых есть машина, нечасто путешествуют поездом.",
              en: "People who have a car do not often travel {{by rail}}.",
            },
            {
              ru: "Они уезжают в Лондон через час.",
              en: "They are {{leaving for}} London in an hour.",
            },
            {
              ru: "Всё готово к их отъезду.",
              en: "Everything has been {{prepared}} for their departure.",
            },
            {
              ru: "Люди, путешествующие по делу, согласны, что время - деньги.",
              en: "People travelling {{on business}} agree that time is money.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Неопределенный артикль <strong>a(an)</strong> может употребляться после{" "}
            <strong>as</strong> и <strong>for</strong> перед исчисляемыми существительными в
            единственном числе:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "She works here __as__ a teacher.",
              ru: "Она работает здесь *учителем*.",
            },
            {
              en: "This room is used __as__ an office.",
              ru: "Эта комната используется *как офис*.",
            },
            {
              en: "My brother worked there __as__ a farmer.",
              ru: "Мой брат там работал *фермером*.",
            },
            {
              en: "We have to use this room __as__ a bedroom.",
              ru: "Нам приходится использовать эту комнату *как спальню*.",
            },
            {
              en: "What does the boy want __for__ a present?",
              ru: "Что мальчик хочет *в качестве подарка*?",
            },
            {
              en: "What does she do __for__ a living?",
              ru: "Что она делает? (Как она зарабатывает *на жизнь*?)",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Неопределенный артикль также может употребляться после <strong>with</strong> и{" "}
            <strong>without</strong> перед исчисляемыми существительными в единственном числе.
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "You can’t get in __without__ a ticket.",
              ru: "Вы не можете войти *без билета*.",
            },
            {
              en: "He went out __without__ a coat.",
              ru: "Он вышел *без пальто*.",
            },
            {
              en: "What do they call a plane __without__ an engine?",
              ru: "Как они называют самолет *без двигателя*?",
            },
            {
              en: "We live in a square __with__ a statue.",
              ru: "Мы живем на площади *со статуей*.",
            },
            {
              en: "He wants a room __with__ a fireplace.",
              ru: "Он хочет комнату *с камином*.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Неопределенный артикль также употребляется перед исчисляемыми существительными в
            единственном числе в восклицаниях, начинающихся с <strong>what</strong> или{" "}
            <strong>such.</strong>
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**What a** beautiful evening!",
              ru: "*Какой* прекрасный вечер!",
            },
            {
              en: "**What a** nice trip this is!",
              ru: "*Какая* это приятная поездка!",
            },
            {
              en: "**Such a** kind woman!",
              ru: "*Такая* добрая женщина!",
            },
            {
              en: "**Such a** good film!",
              ru: "*Такой* хороший фильм!",
            },
            {
              en: "**What a** hurry they are in!",
              ru: "*Как* они спешат!",
            },
            {
              en: "**What a** pity!",
              ru: "*Как* жаль!",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Вставьте слова, пропущенные в английских предложениях. Не забывайте об артикле:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Вы работали здесь *машинисткой*?",
              en: "Have you worked here {{as a typist}}?",
            },
            {
              ru: "Фабрика использовалась *в качестве больницы*.",
              en: "The factory was used {{as a hospital}}.",
            },
            {
              ru: "Давайте поедем в Англию *для разнообразия*.",
              en: "Let’s go to England {{for a change}}.",
            },
            {
              ru: "Они отправились *без путеводителя*.",
              en: "They left {{without a guide}}.",
            },
            {
              ru: "Нам помог *такой* хороший мужчина!",
              en: "{{Such a nice man}} helped us!",
            },
            {
              ru: "*Как жаль*, что они не могут прийти!",
              en: "{{What a pity}} they can’t come!",
            },
            {
              ru: "Есть ли что-нибудь, что ты хочешь (получить) *в качестве подарка*?",
              en: "Is there anything you want {{for a present}}?",
            },
            {
              ru: "*Какой сюрприз* увидеть вас!",
              en: "{{What a surprise}} to see you!",
            },
            {
              ru: "Я мало что могу сделать *без ножа*.",
              en: "I can do little {{without a knife}}.",
            },
            {
              ru: "Я хочу номер *с двуспальной кроватью*.",
              en: "I want a room {{with a double bed}}.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Познакомьтесь с названиями некоторых европейских стран:</p>
        <VocabList
          items={[
            { en: "Ireland", ru: "Ирландия" },
            { en: "Austria", ru: "Австрия" },
            { en: "Spain", ru: "Испания" },
            { en: "Germany", ru: "Германия" },
            { en: "Sweden", ru: "Швеция" },
            { en: "Finland", ru: "Финляндия" },
            { en: "Greece", ru: "Греция" },
            { en: "Italy", ru: "Италия" },
            { en: "Portugal", ru: "Португалия" },
            { en: "Belgium", ru: "Бельгия" },
            { en: "Denmark", ru: "Дания" },
            { en: "France", ru: "Франция" },
            { en: "Norway", ru: "Норвегия" },
            { en: "Switzerland", ru: "Швейцария" },
            { en: "The Netherlands", ru: "Нидерланды" },
            { en: "England", ru: "Англия" },
            { en: "Poland", ru: "Польша" },
          ]}
        />
      </Group>
    </>
  );
}
