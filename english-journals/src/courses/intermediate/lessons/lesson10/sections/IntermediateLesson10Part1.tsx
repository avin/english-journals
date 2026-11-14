import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function IntermediateLesson10Part1() {
  return (
    <>
      <h2>УРОК 10. ЧАСТЬ ПЕРВАЯ</h2>
      <ExerciseSection title="А.">
        <Group>
          <p>Дополните эти предложения одним из данных слов:</p>
          <p>
            1. nurse　2. football　3. match　4. magazine　5. spring　6. autumn　7. typist　8.
            newspaper　9. tools　10. baker　11. milk　12. sugar
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Футбол — одно из моих увлечений.",
                en: "{{Football}} is one of my favourite subjects.",
              },
              {
                ru: "Осень приходит после лета.",
                en: "{{Autumn}} comes after summer.",
              },
              {
                ru: "Все кошки любят пить молоко.",
                en: "All cats like drinking {{milk}}.",
              },
              {
                ru: "Он подписался на журнал об автомобилях.",
                en: "He has subscribed to a {{magazine}} about cars.",
              },
              {
                ru: "Мне нужны хорошие инструменты, чтобы сделать эту работу качественно (досл.: хорошо).",
                en: "I need good {{tools}} to do this job well.",
              },
              {
                ru: "(Этот) Матч смотрели миллионы людей.",
                en: "The {{match}} was watched by millions of people.",
              },
              {
                ru: "Весной дни снова становятся длиннее.",
                en: "In {{spring}} the days get longer again.",
              },
              {
                ru: "Ты хочешь сахар в чай?",
                en: "Do you want any {{sugar}} in your tea?",
              },
              {
                ru: "Она бы хотела быть медсестрой в этой больнице.",
                en: "She would like to be a {{nurse}} in this hospital.",
              },
              {
                ru: "Сколько машинисток работает в этом офисе?",
                en: "How many {{typists}} are employed at this office?",
              },
              {
                ru: "Газета сегодня утром пришла поздно.",
                en: "The {{newspaper}} was late this morning.",
              },
              {
                ru: "Булочник начинает работу очень рано.",
                en: "A {{baker}} starts work very early.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="В.">
        <Group>
          <p>Вставьте пропущенные слова:</p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Я бы хотел прийти, *но* не могу.",
                en: "I would like to come {{but}} I can’t.",
              },
              {
                ru: "Ты уже им *написал*?",
                en: "Have you {{written}} to them yet?",
              },
              {
                ru: "Это длилось *до* половины седьмого.",
                en: "It lasted {{till}} half past six.",
              },
              {
                ru: "Он *прочитал* это во вчерашней газете.",
                en: "He {{read}} it in yesterday’s paper.",
              },
              {
                ru: "*С* кем ты туда ходил?",
                en: "{{With}} whom did you go there?",
              },
              {
                ru: "Он никогда её *не понимал*.",
                en: "He has never {{understood}} her.",
              },
              {
                ru: "Кто были (те) *другие* посетители?",
                en: "Who were the {{other}} visitors?",
              },
              {
                ru: "Я *отдал* ей это позже.",
                en: "I {{gave}} it to her later.",
              },
              {
                ru: "Мы будем *готовы* через минуту.",
                en: "We’ll be {{ready}} in a minute.",
              },
              {
                ru: "Ты когда-нибудь раньше *летал*?",
                en: "Have you ever {{flown}} before?",
              },
              {
                ru: "(Эта) Комната была *полна* детьми.",
                en: "The room was {{full}} of children.",
              },
              {
                ru: "Я об этом *не подумал*.",
                en: "I haven’t {{thought}} of it.",
              },
              {
                ru: "Почему они это *сделали*?",
                en: "Why have they {{done}} this?",
              },
              {
                ru: "Она *была* здесь минуту назад.",
                en: "She {{was}} there a moment ago.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          Следующее упражнение содержит материал пунктов «Грамматического справочника», указанных на
          полях. В каждое из предложений вставьте подходящее относительное местоимение (союзное
          слово), заключая его в скобки, если его можно опустить:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Ты знаешь женщину, *которая* идет туда?",
              en: "Do you know the woman {{who/that}} is walking over there?",
            },
            {
              ru: "Велосипед, *который* он вчера купил, украден.",
              en: "The bicycle {{(which/that)}} he bought yesterday has been stolen.",
            },
            {
              ru: "Люди, *которые* слишком быстро водят машину, опасны для других (людей).",
              en: "People {{who/that}} drive too fast are dangerous to others.",
            },
            {
              ru: "Человек, *который* обвинил Вас, сам это сделал.",
              en: "The man {{who/that}} accused you had done it himself.",
            },
            {
              ru: "Лучшее, *что* ты можешь сделать, - это остаться дома.",
              en: "The best thing {{(that)}} you can do is to stay at home.",
            },
            {
              ru: "Человек, дом *которого* сгорел, - мой дядя.",
              en: "The man {{whose}} house was burnt down is my uncle.",
            },
            {
              ru: "Мальчик, *которому* ты это отдал, не вернул его.",
              en: "The boy {{(whom/that)}} you gave it to has not returned it.",
            },
            {
              ru: "*То, что* они говорят, не может быть правдой.",
              en: "{{What}} they say cannot be true.",
            },
            {
              ru: "*Тот, кто* встаёт слишком поздно, пропустит завтрак.",
              en: "{{Who}} gets up too late will miss breakfast.",
            },
            {
              ru: "Ничто из того, *что* он ищет, не является очень важным.",
              en: "Nothing {{(that)}} he is looking for is very important.",
            },
            {
              ru: "Это было единственное, о *чем* я мог подумать.",
              en: "It was the only thing {{(that)}} I could think of.",
            },
            {
              ru: "*Кто* бы это ни говорил, не знает всех фактов.",
              en: "{{Whoever}} says so doesn’t know all the facts.",
            },
            {
              ru: "Я мало *что* могу сделать.",
              en: "There is little {{(that)}} I can do.",
            },
            {
              ru: "Всё, *что* ты видишь, - его.",
              en: "All {{(that)}} you see is his.",
            },
            {
              ru: "*Всё, что* бы ты ни сказал, будет сделано.",
              en: "{{Whatever}} you say will be done.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите новые слова вслух и запомните их перевод:</p>
        <VocabList
          items={[
            { en: "article", ru: "предмет, вещь" },
            { en: "stationer’s", ru: "магазин канцтоваров" },
            { en: "shopping-centre", ru: "торговый центр" },
            { en: "chemist", ru: "аптекарь" },
            { en: "bookseller", ru: "продавец книг" },
            { en: "supply", ru: "поставки, запас" },
            { en: "stock", ru: "запас" },
            { en: "writing-materials", ru: "канцтовары" },
            { en: "quality", ru: "качество" },
            { en: "medicine", ru: "лекарство" },
            { en: "advice", ru: "совет" },
            { en: "competition", ru: "конкуренция" },
          ]}
        />
      </Group>
      <Group>
        <p>А теперь те же слова, но в другом порядке:</p>
        <VocabList
          items={[
            { en: "advice", ru: "совет" },
            { en: "bookseller", ru: "продавец книг" },
            { en: "article", ru: "предмет, вещь" },
            { en: "quality", ru: "качество" },
            { en: "medicine", ru: "лекарство" },
            { en: "competition", ru: "конкуренция" },
            { en: "stationer’s", ru: "магазин канцтоваров" },
            { en: "supply", ru: "поставки, запас" },
            { en: "chemist", ru: "аптекарь" },
            { en: "writing-materials", ru: "канцтовары" },
            { en: "stock", ru: "запас" },
            { en: "shopping-centre", ru: "торговый центр" },
          ]}
        />
      </Group>
      <Group>
        <p>
          В следующих упражнениях употреблены новые слова. Прочтите эти предложения вслух, обращая
          внимание на перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Competition** keeps prices low.",
              ru: "Конкуренция удерживает цены низкими.",
            },
            {
              en: "Go to the **stationer’s** for some pens.",
              ru: "Сходи за ручками в магазин канцтоваров.",
            },
            {
              en: "We live near the **shopping-centre**.",
              ru: "Мы живем возле (этого) торгового центра.",
            },
            {
              en: "They are of the highest **quality**.",
              ru: "Они высшего качества.",
            },
            {
              en: "He has to take **medicines** daily.",
              ru: "Он должен принимать лекарства ежедневно.",
            },
            {
              en: "Let me give you a piece of **advice**.",
              ru: "Разрешите мне дать вам один совет.",
            },
            {
              en: "All our **stock** was done in three days!",
              ru: "Весь наш запас разошелся за три дня!",
            },
            {
              en: "He has been **a bookseller** all his life.",
              ru: "Всю жизнь он был продавцом книг.",
            },
            {
              en: "These **articles** are sold at a discount.",
              ru: "Эти вещи продаются со скидкой.",
            },
            {
              en: "**Writing-materials** are getting more and more expensive.",
              ru: "Канцтовары становятся всё более дорогими.",
            },
            {
              en: "What does a **chemist** sell besides medicines?",
              ru: "Что продаёт аптекарь, кроме лекарств?",
            },
            {
              en: "I have a large **supply** of writing-paper at home.",
              ru: "Дома у меня большой запас писчей бумаги.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>А теперь употребите одно из новых слов в следующих предложениях:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "На ту вещь почти нет спроса.",
              en: "There is hardly any demand for that {{article}}.",
            },
            {
              ru: "От наших запасов мало что осталось.",
              en: "There is little left of our {{stock}}.",
            },
            {
              ru: "Продавец книг сказал, что эту книгу стоит купить.",
              en: "The {{bookseller}} said that the book was worth buying.",
            },
            {
              ru: "Мы поблагодарили их за их совет.",
              en: "We thanked them for their {{advice}}.",
            },
            {
              ru: "Цены зависят от спроса и предложения.",
              en: "Prices depend on {{supply}} and demand.",
            },
            {
              ru: "В той аптеке не было запаса лекарства, которое я хотел.",
              en: "That {{chemist’s}} didn’t stock the medicine I wanted.",
            },
            {
              ru: "В том торговом центре вы найдете более тридцати магазинов.",
              en: "You’ll find more than thirty shops in that {{shopping-centre}}.",
            },
            {
              ru: "(Это) Качество, как всегда, высокое.",
              en: "The {{quality}} is as high as ever.",
            },
            {
              ru: "Принимайте лекарства только по совету вашего врача.",
              en: "Take {{medicines}} only on the advice of your doctor.",
            },
            {
              ru: "Тот магазин канцтоваров также продаёт марки?",
              en: "Does that {{stationer’s}} also sell stamps?",
            },
            {
              ru: "Среди (этих) владельцев магазинов острая конкуренция.",
              en: "{{Competition}} among the shopkeepers is keen.",
            },
            {
              ru: "В том офисе используют только лучшие канцелярские товары.",
              en: "At that office they use only the best {{writing-materials}}.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите новые слова вслух, обращая внимание на перевод:</p>
        <VocabList
          items={[
            { en: "reasonable", ru: "разумный" },
            { en: "to prescribe", ru: "выписывать (лекарство), прописывать" },
            { en: "considerable", ru: "значительный" },
            { en: "to display", ru: "демонстрировать" },
            { en: "valuable", ru: "ценный" },
            { en: "to supply", ru: "поставлять, снабжать" },
            { en: "to be in debt", ru: "быть в долгу" },
            { en: "to compete", ru: "конкурировать" },
            { en: "rather", ru: "довольно" },
            { en: "to advise", ru: "советовать" },
            { en: "sold out", ru: "продан" },
            { en: "to go shopping", ru: "ходить за покупками, ходить по магазинам" },
          ]}
        />
      </Group>
      <Group>
        <p>
          В следующих предложениях употреблены новые слова. Прочтите эти предложения вслух и
          обратите внимание на перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "There is **considerable** demand for it.",
              ru: "На это (есть) большой спрос.",
            },
            {
              en: "Let’s **go shopping** this afternoon.",
              ru: "Давай пойдём за покупками сегодня днем.",
            },
            {
              en: "These prices are quite **reasonable**.",
              ru: "Эти цены вполне умеренны.",
            },
            {
              en: "What medicine has the doctor **prescribed**?",
              ru: "Какое лекарство прописал доктор?",
            },
            {
              en: "This bag is **rather** heavy.",
              ru: "Эта сумка довольно тяжёлая.",
            },
            {
              en: "We can **supply** those articles again.",
              ru: "Мы снова можем поставлять те товары.",
            },
            {
              en: "I am afraid they are **sold out** at the moment.",
              ru: "Боюсь, что сейчас они уже проданы.",
            },
            {
              en: "I have been too long **in debt**.",
              ru: "Я слишком давно в долгах.",
            },
            {
              en: "We cannot **compete** with the big department stores.",
              ru: "Мы не можем конкурировать с большими универмагами.",
            },
            {
              en: "Don’t you think that is a **valuable** piece of advice?",
              ru: "Ты не думаешь, что это полезный совет?",
            },
            {
              en: "The articles are **displayed** in the shop-window.",
              ru: "Эти вещи демонстрируются в (этой) витрине.",
            },
            {
              en: "We **advised** the customer not to buy the most expensive radio.",
              ru: "Мы посоветовали клиенту не покупать самое дорогое радио.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Дополните английские предложения недостающими словами.</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Хорошо, что у нашего предприятия больше нет долга.",
              en: "It is good that our business is no longer {{in debt}}.",
            },
            {
              ru: "Пожалуйста, уйди, если не можешь быть рассудительным.",
              en: "Please go away if you can’t be {{reasonable}}.",
            },
            {
              ru: "Мы можем поставить вам товары, если они всё ещё нужны Вам.",
              en: "We can {{supply}} the goods if you still want them.",
            },
            {
              ru: "Неужели мы не проявили достаточно терпения?",
              en: "Haven’t we {{displayed}} enough patience?",
            },
            {
              ru: "Билеты были проданы в течение недели.",
              en: "The tickets have been {{sold out}} for a week.",
            },
            {
              ru: "Мы больше не можем конкурировать с ними.",
              en: "We can no longer {{compete}} with them.",
            },
            {
              ru: "Этот работник очень ценен для нас.",
              en: "This employee is very {{valuable}} to us.",
            },
            {
              ru: "Бизнес в этом году идет довольно хорошо.",
              en: "Business has been {{rather}} good this year.",
            },
            { ru: "Что он советовал?", en: "What did he {{advise}}?" },
            {
              ru: "Пожалуйста, пропишите более сильное лекарство, доктор.",
              en: "Please {{prescribe}} a stronger medicine, doctor.",
            },
            {
              ru: "Тогда мы ходили за покупками дважды в неделю.",
              en: "We {{went}} shopping twice a week in those days.",
            },
            {
              ru: "Дождь нанес значительный ущерб урожаю.",
              en: "The rain had caused {{considerable}} damage to the crops.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Наречие <strong>so</strong> так может употребляться в различных грамматических
            конструкциях.
          </em>
        </p>
        <p>
          <em>
            1. В начале предложения, в котором подтверждается информация предыдущего предложения.
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Jack is a nice man. **So** he is.",
              ru: "Джек-приятный человек. Такой он и есть.",
            },
            {
              en: "She can drive well. **So** she can.",
              ru: "Она может хорошо водить машину. Это (так) она может.",
            },
            {
              en: "He drives too fast. **So** he does.",
              ru: "Он водит слишком быстро. Так он и водит.",
            },
          ]}
        />
        <p>
          <em>2. В начале предложения, связанного с предыдущим, например:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Ann is a kind girl. **So are** you.",
              ru: "Анна - добрая девочка. И ты тоже.",
            },
            {
              en: "He will leave for Sweden soon. **So will** Henry.",
              ru: "Он скоро уедет в Швецию. И Генри тоже.",
            },
            {
              en: "Jack gets up early. **So does** his wife.",
              ru: "Джек рано встаёт. И его жена тоже.",
            },
          ]}
        />
        <p>
          <em>
            В предложениях данного типа имеет место обратный (как в вопросительном предложении)
            порядок слов, то есть подлежащее стоит после сказуемого. So в этом случае стоит под
            ударением.
          </em>
        </p>
        <p>
          <em>3. В предложениях такого типа:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The sky is not yet cloudy, but it will **become so**.",
              ru: "Небо ещё не облачное, но оно таким станет.",
            },
            {
              en: "He is in a hurry; at least he seems **to be so**.",
              ru: "Он спешит; по крайней мере, так кажется.",
            },
            {
              en: "Prices are high and will **remain so** for a long time.",
              ru: "Цены высокие и останутся такими долгое время.",
            },
          ]}
        />
        <p>
          <em>4. После глаголов:</em>{" "}
          <strong>
            to believe　to say　to hope　to expect　to do　to suppose　to be afraid　to think
          </strong>
        </p>
        <VocabList
          items={[
            { en: "to hope", ru: "надеяться" },
            { en: "to suppose", ru: "предполагать" },
          ]}
        />
        <p>
          <em>Например:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Will they come? -**I think so**.",
              ru: "Они придут? -Я думаю, да.",
            },
            {
              en: "I don’t know if it is easy, but **I hope so**.",
              ru: "Я не знаю, легко ли это будет (сделать), но надеюсь на это.",
            },
            {
              en: "We asked him to help us, and **he did so**.",
              ru: "Мы попросили его помочь, и он так и сделал.",
            },
            {
              en: "Is it going to be cold? - **I am afraid so**.",
              ru: "Будет холодно? - Боюсь, что да.",
            },
            {
              en: "I know because **he said so**.",
              ru: "Я знаю, так как он мне сказал это.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Союзы <strong>either ... or</strong> <em>или ... или</em> и{" "}
          <strong>neither ... nor</strong> <em>ни ... ни</em> относятся к наиболее употребительным
          сочинительным союзам, соединяющим однородные члены:
        </p>
        <p>
          1) <strong>either ... or</strong> <em>или ... или</em> (употребляется в утвердительных
          предложениях);
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Either** you pay **or** you leave.",
              ru: "Или плати, или уходи.",
            },
            {
              en: "You must choose **either** this **or** that.",
              ru: "Ты должен выбрать или то, или это.",
            },
            {
              en: "**Either** my sister **or** myself will go.",
              ru: "Пойду или я, или моя сестра.",
            },
          ]}
        />
        <p>
          б) в значении <em>тоже не</em> (при выражении согласия с отрицательным высказыванием);
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He didn’t catch the train, and they didn’t **either**.",
              ru: "Он не успел на поезд, и они тоже.",
            },
            {
              en: "I have no books and no radio **either**.",
              ru: "У меня нет книг, и радио тоже нет.",
            },
          ]}
        />
        <p>
          2) <strong>neither ... nor</strong> <em>ни ... ни</em> (отрицательный союз);
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Neither** you **nor** he will be invited.",
              ru: "Не пригласят ни тебя, ни его.",
            },
            {
              en: "They **neither** saw **nor** heard the planes.",
              ru: "Они и не видели, и не слышали этих самолётов.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Вот английские названия наиболее известных праздников:</p>
        <VocabList
          items={[
            { en: "New Year’s Day", ru: "Новый Год" },
            { en: "Twelfth Night", ru: "канун Крещения" },
            { en: "Good Friday", ru: "Благая (Страстная) Пятница" },
            { en: "Easter", ru: "Пасха" },
            { en: "Easter Sunday", ru: "Пасхальное Воскресенье" },
            { en: "Easter Monday", ru: "Пасхальный Понедельник" },
            { en: "Ascension Day", ru: "Вознесение" },
            { en: "Whitsun", ru: "Троица" },
            { en: "Whitsunday", ru: "Первый день Троицы (воскресенье)" },
            { en: "Whitmonday", ru: "Второй день Троицы (понедельник)" },
            { en: "All Saint’s Day", ru: "Праздник всех Святых" },
            { en: "Christmas", ru: "Рождество" },
            { en: "Christmas Eve", ru: "канун Рождества" },
            { en: "Christmas Day", ru: "Рождество (первый день)" },
            { en: "Boxing Day", ru: "День подарков (второй день Рождества)" },
            { en: "New Year’s Eve", ru: "канун Нового Года" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Иногда, чтобы показать, что мы восприняли то, что нам только что сказали, мы
          переспрашиваем об услышанном. В английском языке можно сделать таким образом: если в
          предложении был вспомогательный глагол или глагол <strong>to be</strong>, то он
          повторяется в вопросе.
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I lived there long ago. **Did you**?",
              ru: "Я жил там когда-то давно. Правда?",
            },
            {
              en: "He has written a letter to her. **Has he**?",
              ru: "Он написал ей письмо. Да?",
            },
            {
              en: "They can’t finish it in time. **Can’t they**?",
              ru: "Они не могут закончить это вовремя. Не могут?",
            },
            {
              en: "It is possible to do it in one day. **Is it**?",
              ru: "Это можно сделать за один день. Можно?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            В английском языке часто употребляются так называемые разделительные вопросы, которым в
            русском языке соответствуют вопросительные обороты:{" "}
            <strong>Не правда ли? Да неужели? Не так ли? Правда? Ведь так?</strong>
          </em>
        </p>
        <p>
          <em>
            Если первая основная часть (повествовательное предложение) утвердительная, то вторая
            (краткий общий вопрос: вспомогат. глагол в нужной форме и личное местоимение в имен.
            падеже) обязательно отрицательная, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "She **is** a teacher, **isn’t she**?",
              ru: "Она учительница, не так ли?",
            },
          ]}
        />
        <p>
          <em>
            Если же в первой части предложения отрицается что-либо, то во второй части употребляется
            утвердительная форма, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He **doesn’t** like milk, **does he**?",
              ru: "Он не любит молоко, правда?",
            },
          ]}
        />
        <p>А вот еще несколько примеров разделительных вопросов:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "You can repair it, **can’t you**?",
              ru: "Ты можешь это починить, не так ли?",
            },
            {
              en: "It is delicious, **isn’t it**?",
              ru: "Это вкусно, не правда ли?",
            },
            {
              en: "They haven’t arrived yet, **have they**?",
              ru: "Они еще не приехали, ведь так?",
            },
            {
              en: "You talked to him, **didn’t you**?",
              ru: "Ты разговаривал с ним, разве не так?",
            },
            {
              en: "She will help us, **won’t she**?",
              ru: "Она нам поможет, не правда ли?",
            },
          ]}
        />
        <p>
          <em>
            Иногда и предложение, и вопрос могут быть оба утвердительными или отрицательными. В
            таком случае мы выражаем различные чувства, например: сомнение, сарказм, недоверие,
            раздражение и т.д. А интонация такого вопроса всегда нисходящая:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "You couldn’t find it, **couldn’t you**?",
              ru: "Ты не смог найти это, не правда ли?",
            },
            {
              en: "You think you have worked hard, **do you**?",
              ru: "Ты думаешь, ты хорошо поработал, не так ли?",
            },
            {
              en: "You were late, **were you**?",
              ru: "Вы опоздали, да?",
            },
            {
              en: "They will pay tomorrow, **will they**?",
              ru: "Они заплатят завтра, ведь так?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Упражнение на этой странице содержит материал первой части данного урока. Переведите
          данные предложения на английский:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Эти туфли хорошо починили. Так оно и было.",
              en: "{{These shoes have been mended well. So they have.}}",
            },
            {
              ru: "Тот сантехник часто берет слишком много денег. Так он и делает.",
              en: "{{That plumber often charges too much. So he does.}}",
            },
            {
              ru: "Их бизнес процветающий. Он действительно такой.",
              en: "{{Their business is thriving. So it is.}}",
            },
            {
              ru: "Вы хороший торговец, и он тоже.",
              en: "{{You are a good tradesman, and so is he.}}",
            },
            {
              ru: "Им недоплачивают, и нам тоже.",
              en: "{{They are underpaid, and so are we.}}",
            },
            {
              ru: "Он даёт работу многим женщинам, и другие работодатели тоже.",
              en: "{{He employs many women, and so do the other employers.}}",
            },
            {
              ru: "Теперь стол стал сухим, и я надеюсь, ты его в таком виде и сохранишь.",
              en: "{{The table is dry now, and I hope you will keep it so.}}",
            },
            {
              ru: "Они скоро вернутся? Я думаю, да.",
              en: "{{Will they return soon? I suppose so.}}",
            },
            {
              ru: "Она потеряет работу? Боюсь, что да.",
              en: "{{Will she lose her job? I’m afraid so.}}",
            },
            {
              ru: "Ты или работай лучше, или тебя уволят.",
              en: "{{Either you work harder or you’ll be discharged.}}",
            },
            {
              ru: "У него тоже нет постоянной работы.",
              en: "{{He hasn’t got a regular job either.}}",
            },
            {
              ru: "Ни почтальоны, ни докеры не получат повышения.",
              en: "{{Neither the postmen nor the dockers will get a raise.}}",
            },
            {
              ru: "Я без работы со Дня Всех Святых.",
              en: "{{I have been unemployed since All Saints’ Day.}}",
            },
            {
              ru: "Соглашение было достигнуто до Рождества.",
              en: "{{An agreement was reached before Christmas.}}",
            },
            {
              ru: "Замораживание заработной платы прошло, не так ли?",
              en: "{{The wage-freeze is over, is it?}}",
            },
            {
              ru: "Твоя работа только временная, не так ли?",
              en: "{{Your job is only a temporary one, isn’t it?}}",
            },
            {
              ru: "Это и чинить не стоит, не так ли?",
              en: "{{It isn’t worth mending, is it?}}",
            },
            {
              ru: "Итак, ты это потерял по дороге сюда, ведь так?",
              en: "{{So you lost it on your way here, did you?}}",
            },
            {
              ru: "Ты не помнишь, не так ли?",
              en: "{{You can’t remember, can’t you?}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите вслух эти цепочки слов, работая над произношением повторяющихся звуков:</p>
        <p>
          chemist - centre - debt - ten - medicines
          <br />
          thriving - advice - retire - prescribe - five
          <br />
          compete - freeze - obsolete - leak - thief
          <br />
          stationer - display - painter - tradesman
        </p>
      </Group>
    </>
  );
}
