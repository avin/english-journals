import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function AdvancedLesson03Part1() {
  return (
    <>
      <p>Новый урок начнем с краткого повторения знакомых слов и грамматических правил:</p>
      <Group>
        <p>
          <strong>A.</strong> Дополните английские предложения недостающими словами или
          словосочетаниями:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Мы должны платить арендную плату за два месяца вперед.",
              en: "We have to pay the rent two months {{in advance}}.",
            },
            {
              ru: "Нет сомнения, что в каждом доме со временем будет компьютер.",
              en: "There is no doubt that every home will have a computer {{in due course}}.",
            },
            {
              ru: "Я прослежу, чтобы он сегодня вернулся домой.",
              en: "I'll {{see to it}} that he gets home today.",
            },
            {
              ru: "Мы как раз собирались выйти, когда начался дождь.",
              en: "We {{were about to}} leave when it started raining.",
            },
            {
              ru: "По возвращении домой я застал свою жену спящей.",
              en: "{{On my return home}} I found my wife asleep.",
            },
            {
              ru: "Я сделаю покупки по дороге домой.",
              en: "I'll do the shopping {{on my way home}}.",
            },
            {
              ru: "Этот поезд соединяется с автобусным сообщением в Нортхэмптоне.",
              en: "This train {{connects with}} a bus service in Northampton.",
            },
            {
              ru: "Я не могу бросить ту привычку.",
              en: "I can't {{break}} that habit.",
            },
            {
              ru: "Можно ли использовать дорожные чеки в той стране?",
              en: "Can you use {{traveller's cheques}} in that country?",
            },
            {
              ru: "Справочное бюро закрыто. Что мы будем сейчас делать?",
              en: "The {{inquiry office}} is closed. What shall we do now?",
            },
            {
              ru: "Я умираю с голоду. Пойдем в кафе.",
              en: "I'm starving. Let's go to the {{café}}.",
            },
            {
              ru: "Как насчет более короткого пути в Лондон?",
              en: "What about taking a shorter {{route}} to London?",
            },
            {
              ru: "Могли бы Вы купить газету в киоске?",
              en: "Could you buy a newspaper at the {{bookstall}}?",
            },
            {
              ru: "Если мы пропустим пересадку, нам придется остаться на ночь в Москве.",
              en: "If we miss the {{connection}} we'll have to stay overnight in Moscow.",
            },
            {
              ru: "Почему ты настаиваешь на том, чтобы путешествовать вторым классом?",
              en: "Why do you insist on travelling {{second class}}?",
            },
            {
              ru: "(Этот) Пассажирский поезд только что ушел.",
              en: "The {{slow train}} has just left.",
            },
          ]}
        />
      </Group>

      <Group>
        <p>
          <strong>B.</strong> В этом упражнении мы повторим использование местоимений{" "}
          <strong>it</strong>, <strong>its</strong> и <strong>their</strong>. Переведите предложения
          на английский язык:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Забастовка продолжалась больше года, прежде чем она была улажена.",
              en: "The strike went on for over a year before {{it was settled}}.",
            },
            {
              ru: "Может быть, он передумал, но я в этом сомневаюсь.",
              en: "Maybe he has changed his mind but I doubt {{it}}.",
            },
            {
              ru: "Мне нравится это платье. Оно выглядит так прекрасно.",
              en: "I like this dress. {{It looks so nice.}}",
            },
            {
              ru: "Нам лучше заняться этим поскорее.",
              en: "We'd better get down to {{it}} soon.",
            },
            {
              ru: "Если тебе нравятся эти часы, можешь оставить их себе.",
              en: "If you like this watch, you can keep {{it}}.",
            },
            {
              ru: "Вчера я купил новый автомобиль. Он был очень дорогой.",
              en: "I bought a new car yesterday. {{It was very expensive.}}",
            },
            {
              ru: "Помнишь ли ты старого кота? Он умер на прошлой неделе.",
              en: "Do you remember the old cat? {{It died last week.}}",
            },
            {
              ru: "Тот ребенок ищет своих родителей.",
              en: "That child is looking for {{their}} parents.",
            },
            {
              ru: "В моей комнате мышь. Как мне от нее избавиться?",
              en: "There's a mouse in my room. How can I get rid of {{it}}?",
            },
            {
              ru: "Этот ребенок находится здесь уже час. Никто не знает, где его мать.",
              en: "This child has been here for an hour. Nobody knows where {{their mother}} is.",
            },
            {
              ru: "Я никогда не слушаю такую музыку, потому что она мне не нравится.",
              en: "I never listen to this kind of music because I don't like {{it}}.",
            },
            {
              ru: "Где эта деревня? Она должна быть где-то здесь.",
              en: "Where is the village? {{It must be somewhere here.}}",
            },
          ]}
        />
      </Group>

      <Group>
        <p>
          В обоих уроках Вы встретитесь с диалогами, темой которых является отпуск и отдых.
          Познакомимся с группой новых слов и выражений, которые помогут Вам понять первый диалог.
          Читайте вслух:
        </p>
        <VocabList
          items={[
            { en: "to be afraid of heights", ru: "бояться высоты" },
            { en: "to collect", ru: "собирать, получать" },
            { en: "leaflet", ru: "листовка, тонкая брошюра" },
            { en: "off-season", ru: "в межсезонье, несезонный" },
            { en: "to presume", ru: "предполагать" },
            { en: "height of the season", ru: "середина/пик сезона" },
            { en: "to miss", ru: "упускать (например, случай)" },
            { en: "to walk out on somebody", ru: "бросить кого-либо, порвать с кем-либо" },
            { en: "to make ends meet", ru: "свести концы с концами" },
            {
              en: "to come to terms with something",
              ru: "согласиться с чем-либо, принять что-либо",
            },
            { en: "to exaggerate", ru: "преувеличивать" },
            { en: "civil engineer", ru: "инженер-строитель" },
            { en: "scrooge", ru: "скупец, жадина" },
            { en: "to be short of money", ru: "испытывать недостаток денег" },
            { en: "final", ru: "окончательный" },
            { en: "moreover", ru: "кроме того, более того" },
          ]}
        />
      </Group>

      <Group>
        <p>Прочтите громко вслух предложения с новыми словами и проследите за их переводом:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**I've been afraid of heights** since my early childhood, and I don't know how to overcome it.",
              ru: "*Я боюсь высоты* с раннего детства, и я не знаю, как это преодолеть.",
            },
            {
              en: "When did you **collect** those **leaflets**?",
              ru: "Когда ты *получил* эти *листовки*?",
            },
            {
              en: "This is an **off-season** ticket, so it's cheaper.",
              ru: "Это *несезонный* билет, поэтому он дешевле.",
            },
            {
              en: "**I presume** they're going to launch the campaign tomorrow.",
              ru: "*Я предполагаю*, что они собираются начать кампанию завтра.",
            },
            {
              en: "This is the **height of the season**, so you may have trouble getting a vacant room in a hotel.",
              ru: "Это *пик сезона*, поэтому у тебя могут быть проблемы с получением свободной комнаты в гостинице.",
            },
            {
              en: "You are an idiot because you've **missed** such a splendid opportunity.",
              ru: "Ты идиот: ты *упустил* такую великолепную возможность.",
            },
            {
              en: "**I'll walk out on** you if you don't buy me that ring.",
              ru: "*Я порву с тобой*, если ты не купишь мне то кольцо.",
            },
            {
              en: "Even though I work so hard, I can hardly **make ends meet**.",
              ru: "Несмотря на то, что я так много работаю, я едва *свожу концы с концами*.",
            },
            {
              en: "I don't want **to come to terms with it**.",
              ru: "Я не хочу с этим *соглашаться*.",
            },
            {
              en: "As a **civil engineer** you shouldn't complain about your salary.",
              ru: "Как *инженер-строитель*, ты не должен жаловаться на свою зарплату.",
            },
            {
              en: "What a **scrooge** you are!",
              ru: "Какой же ты *скупец*!",
            },
            {
              en: "Why are you lying about being **short of money**?",
              ru: "Почему ты лжешь о том, что у тебя *не хватает денег*?",
            },
            {
              en: "Is his decision **final**?",
              ru: "Его решение *окончательное*?",
            },
            {
              en: "The product is good, and **moreover**, its price is reasonable.",
              ru: "Продукт хороший, и, *более того*, его цена разумна.",
            },
            {
              en: "Don't **exaggerate** the difficulties! We will handle them.",
              ru: "Не *преувеличивай* трудностей! Мы справимся с ними.",
            },
          ]}
        />
      </Group>

      <Group>
        <p>
          Вы, наверное, без труда поймете следующий диалог. Джон и Анна планируют летний отпуск.
          Прочтите внимательно их разговор:
        </p>
        <div>
          <p>
            <strong>John and Ann are talking about their summer holidays.</strong>
          </p>
          <p>
            <strong>A:</strong> John, I'd like to go to some really interesting place this summer.
          </p>
          <p>
            <strong>J:</strong> Aren't we going to the Lake District, as usual?
          </p>
          <p>
            <strong>A:</strong> You know well I hate climbing. Moreover, I'm afraid of heights.
          </p>
          <p>
            <strong>J:</strong> Have you got any better ideas?
          </p>
          <p>
            <strong>A:</strong> Why don't we go abroad? I haven't been to the seaside for ages. I
            was at the travel agency today, where I collected a few leaflets. Here's an interesting
            one: &quot;Holidays in a four-star hotel in Nice, with the sun, the sea, in an ideal
            climate. Reduced price.&quot; If you're not too busy, could you have a look at it now?
          </p>
          <p>
            <strong>J:</strong> I can have a look at the leaflet, but I don't think we can afford to
            go abroad this year.
          </p>
          <p>
            <strong>A:</strong> If we saved a little harder, we could just manage, couldn't we?
          </p>
          <p>
            <strong>J:</strong> Well, I think we could.
          </p>
          <p>
            <strong>A:</strong> That's lovely, John. I'll phone the agency immediately and have them
            book the hotel for the first two weeks in July.
          </p>
          <p>
            <strong>J:</strong> Just a minute. I'm afraid we didn't look at the leaflet very
            carefully: &quot;special reduced off-season price&quot;. I presume the hotel will cost
            much more at the height of the season.
          </p>
          <p>
            <strong>A:</strong> Oh, John, you can spoil everything. We can't miss the opportunity.
            We've never been to France. If we don't go there this year, I'll walk out on you.
          </p>
          <p>
            <strong>J:</strong> You know well that recently we've been finding it difficult to make
            ends meet. I hate to say it, but we can only afford to spend our holidays in England.
            You must come to terms with it.
          </p>
          <p>
            <strong>A:</strong> Don't exaggerate. I said: &quot;If we saved a little harder...&quot;
            and you said: &quot;... we could&quot;. Moreover, I don't complain about my salary. As a
            civil engineer you earn quite a lot, too. But you're a scrooge. Last summer we didn't go
            anywhere because you claimed we were short of money. I am not going to the Lake
            District. And that's final.
          </p>
        </div>
        <p>
          <em>*The Lake District — гористая местность в Англии, богатая озерами.</em>
        </p>
      </Group>

      <Group>
        <p>
          Дополните английские предложения недостающими словами. Так Вы проверите, хорошо ли Вы
          усвоили новые слова:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Ты хорошо знаешь, что я ненавижу альпинизм. Более того, я боюсь высоты.",
              en: "You know well I hate climbing. {{Moreover}}, I'm {{afraid of heights}}.",
            },
            {
              ru: "Я сегодня была в туристическом агентстве, где я получила несколько листовок.",
              en: "I was at a travel agency today, where I {{collected}} a few {{leaflets}}.",
            },
            {
              ru: 'Я боюсь, что мы не очень внимательно просмотрели эту листовку: "специальные сниженные цены в межсезонье."',
              en: "I'm afraid we didn't look at the leaflet very carefully: \"special reduced {{off-season prices}}.\"",
            },
            {
              ru: "Я предполагаю, что гостиница будет стоить значительно дороже в пик сезона.",
              en: "I {{presume}} the hotel will cost much more at the {{height of the season}}.",
            },
            {
              ru: "Мы не можем упустить эту возможность.",
              en: "We can't {{miss}} the opportunity.",
            },
            {
              ru: "Мы никогда не были во Франции. Если мы не поедем туда в этом году, я брошу тебя.",
              en: "We've never been to France. If we don't go there this year, I'll {{walk out on you}}.",
            },
            {
              ru: "Ты хорошо знаешь, что в последнее время нам было трудно сводить концы с концами.",
              en: "You know well that recently we've been finding it difficult to {{make ends meet}}.",
            },
            {
              ru: "Ты должна с этим согласиться.",
              en: "You must {{come to terms with it}}.",
            },
            { ru: "Не преувеличивай.", en: "Don't {{exaggerate}}." },
            {
              ru: "Как инженер-строитель, ты тоже неплохо зарабатываешь.",
              en: "As a {{civil engineer}} you earn quite a lot, too.",
            },
            { ru: "Но ты скупец.", en: "But you're a {{scrooge}}." },
            {
              ru: "Прошлым летом мы никуда не поехали, так как ты утверждал, что нам не хватало денег.",
              en: "Last summer we didn't go anywhere because you claimed we {{were short of money}}.",
            },
            {
              ru: "Я не собираюсь в Лэйк Дистрикт. Это окончательно!",
              en: "I am not going to the Lake District. That's {{final}}!",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите на английский язык выражения:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "бояться высоты", en: "{{to be afraid of heights}}" },
            { ru: "четырехзвездочная гостиница", en: "{{a four-star hotel}}" },
            { ru: "забронировать гостиницу", en: "{{to book the hotel}}" },
            { ru: "несезонная цена", en: "{{off-season price}}" },
            { ru: "пик сезона", en: "{{the height of the season}}" },
            { ru: "упустить возможность", en: "{{to miss the opportunity}}" },
            { ru: "бросить кого-то", en: "{{to walk out on somebody}}" },
            { ru: "свести концы с концами", en: "{{to make ends meet}}" },
            { ru: "согласиться с чем-то", en: "{{to come to terms with something}}" },
            { ru: "не иметь денег", en: "{{to be short of money}}" },
          ]}
        />
      </Group>

      <Group>
        <p>
          В этой части урока мы введем три новых наречия <strong>actually</strong>,{" "}
          <strong>eventually</strong> и <strong>hardly</strong>. Их употребление часто приводит к
          ошибкам. Проанализируем наиболее характерные.
        </p>
        <p>
          <strong>Actually</strong> в английском языке означает фактически, в действительности, в
          самом деле.
        </p>
        <p>
          <strong>Ошибки в использовании actually</strong>
        </p>
        <p>
          We need to export more than we do actually. <s>actually</s>
        </p>
        <div>
          <p>
            <em>
              Вместо <strong>actually</strong> в этом предложении следует использовать{" "}
              <strong>at present</strong> или <strong>currently</strong>, если речь идет о «в
              настоящее время», «сейчас».
            </em>
          </p>
        </div>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "We need to export more than we do **at present/currently**.",
              ru: "Мы должны экспортировать больше, чем мы это делаем *сейчас*.",
            },
          ]}
        />
        <p>
          <strong>Правильное использование actually:</strong>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "People think we've got lots of money, but **actually** we're very poor.",
              ru: "Люди думают, что у нас много денег, но *на самом деле* мы бедны.",
            },
            {
              en: "Hello, Roland. How are you? **Actually**, my name's Robert.",
              ru: "Привет, Роланд. Как поживаешь? *Вообще-то*, меня зовут Роберт.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>Eventually</strong> означает в конечном счете, в конце концов.
        </p>
        <p>
          <strong>Неправильное использование eventually:</strong>
        </p>
        <p>
          Could you eventually lend me 10 dollars, please? <s>eventually</s>
        </p>
        <div>
          <p>
            <em>
              В этом предложении вместо <strong>eventually</strong> следует использовать наречие{" "}
              <strong>possibly</strong>, которое переводится как возможно, вероятно.
            </em>
          </p>
        </div>
        <p>
          <strong>Правильное использование eventually:</strong>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The car didn't want to start, but **eventually** I managed to get it going.",
              ru: "Автомобиль не заводился, но *в конце концов* мне удалось завести его.",
            },
            {
              en: "After many attempts **eventually** she managed to pass the driving test.",
              ru: "После многих попыток ей, *в конце концов*, удалось сдать экзамен по вождению.",
            },
          ]}
        />
      </Group>

      <Group>
        <p>
          Теперь переведите на английский язык предложения, употребляя новые слова и выражения этой
          части урока:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Мне с трудом верится, что они не могут свести концы с концами.",
              en: "{{I (can) hardly believe they can't make ends meet.}}",
            },
            {
              ru: "Когда я мог бы получить фотографии?",
              en: "{{When could I collect the pictures?}}",
            },
            {
              ru: "Сколько лет тому назад она его бросила?",
              en: "{{How many years ago did she walk out on him?}}",
            },
            {
              ru: "Мне не нравится путешествовать в пик сезона.",
              en: "{{I don't like travelling at the height of the season.}}",
            },
            {
              ru: "Я не полезу на то дерево, так как боюсь высоты.",
              en: "{{I won't climb up that tree because I'm afraid of heights.}}",
            },
            {
              ru: "Тебе снова не хватает денег! В этот раз я не одолжу тебе ни гроша.",
              en: "{{You're short of money again! This time I won't lend you a penny.}}",
            },
            {
              ru: "Мы можем сейчас позволить себе купить новый дом.",
              en: "{{We can now afford to buy a new house.}}",
            },
            {
              ru: "Ты забронировал номер в той гостинице?",
              en: "{{Did you book a room in that hotel?}}",
            },
            {
              ru: "Это несезонная цена, поэтому Вы заплатите меньше.",
              en: "{{This is an off-season price, so you'll pay less.}}",
            },
            {
              ru: "Как инженеру-строителю, тебе следовало бы зарабатывать, по крайней мере, в два раза больше меня.",
              en: "{{As a civil engineer you should earn at least twice as much as I do.}}",
            },
          ]}
        />
      </Group>
    </>
  );
}
