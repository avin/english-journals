import { EnLine } from "@/components/common/EnLine/EnLine";
import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function AdvancedLesson29Part2() {
  return (
    <>
      <h2>УРОК 29. ЧАСТЬ ВТОРАЯ</h2>
      <p>Очередную часть урока начнем с повторения слов.</p>
      <ExerciseSection title="A.">
        <Group>
          <p>Дополните английские предложения подходящими словами или словосочетаниями:</p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Тираж этой газеты упал в этом году.",
                en: "The {{circulation}} of the paper has decreased this year.",
              },
              {
                ru: "Я пишу Вам в связи с Вашим объявлением.",
                en: "I am writing to you in connection with your {{advertisement.}}",
              },
              {
                ru: "Я не хочу заниматься политикой.",
                en: "I don't want to go into {{politics.}}",
              },
              {
                ru: "На этой неделе было много писем в редакцию.",
                en: "This week there have been many {{letters to the editor.}}",
              },
              {
                ru: "Их обвиняют в искажении фактов.",
                en: "They're charged with a {{distortion}} of facts.",
              },
              {
                ru: "Его назначили главным редактором.",
                en: "He was appointed {{editor-in-chief.}}",
              },
              {
                ru: "Какие темы вы хотите обсудить?",
                en: "What {{topics}} do you want to discuss?",
              },
              {
                ru: "Дети не должны постоянно смотреть мультфильмы.",
                en: "Children shouldn't constantly watch {{cartoons.}}",
              },
              {
                ru: "Как репортер он уже освещал много мировых событий.",
                en: "As a {{reporter}} he has already covered many world events.",
              },
              {
                ru: "Эта редакционная статья слишком длинная.",
                en: "This {{editorial}} is too long.",
              },
              {
                ru: "Он известен как политик, а не как ученый.",
                en: "He is known as a {{politician}} not as a scholar.",
              },
              {
                ru: "Сколько у вас рекламодателей в неделю?",
                en: "How many {{advertisers}} per week have you got?",
              },
              {
                ru: "Ты должен это подтвердить у шефа.",
                en: "You must {{confirm}} it with the boss.",
              },
              {
                ru: "У него была жизнь, богатая событиями.",
                en: "He had an {{eventful}} life.",
              },
              {
                ru: "Что способствовало Вашему успеху?",
                en: "What has {{contributed}} to your success?",
              },
              {
                ru: "Я хотел бы поместить объявление в этой газете.",
                en: "I'd like to {{insert}} an advertisement in this paper.",
              },
              {
                ru: "Я не знаю его политических взглядов.",
                en: "I don't know his {{political}} views.",
              },
              {
                ru: "Она, в конце концов, решила выйти за него замуж.",
                en: "She {{eventually}} decided to marry him.",
              },
              {
                ru: "Смешно покупать такой старый автомобиль.",
                en: "It's {{ridiculous}} to buy such an old car.",
              },
              {
                ru: "Почему ты по-прежнему высмеиваешь этих людей?",
                en: "Why do you keep {{ridiculing}} these people?",
              },
              { ru: "Его голос был искажен.", en: "His voice was {{distorted.}}" },
              {
                ru: "Вы должны рекламировать свои товары.",
                en: "You must {{advertise}} your goods.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>
            Повторим использование предлогов и союзов: except - besides, between - among и as -
            like. Переведите на английский язык:
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Все согласились на это предложение, кроме него.",
                en: "{{Everybody agreed to the proposal except him.}}",
              },
              {
                ru: "Прекрати вести себя как избалованный ребенок.",
                en: "{{Stop acting like a spoilt child.}}",
              },
              {
                ru: "Кто стоит между двумя мужчинами?",
                en: "{{Who is standing between the two men?}}",
              },
              {
                ru: "Кроме деревьев, они посадили розы.",
                en: "{{Besides the trees they have planted some roses.}}",
              },
              {
                ru: "Среди них было много хулиганов.",
                en: "{{There were many hooligans among them.}}",
              },
              {
                ru: "Как судья я не могу дать своего согласия.",
                en: "{{As a judge I can't give my consent.}}",
              },
              { ru: "Он говорит как мой брат.", en: "{{He speaks like my brother.}}" },
              {
                ru: "Я буду работать переводчиком.",
                en: "{{I'll be working as a translator.}}",
              },
              { ru: "Он плакал, как ребенок.", en: "{{He cried like a child.}}" },
              {
                ru: "В прошлом месяце все служащие получили повышение, кроме нее.",
                en: "{{Last month all the employees were given a rise except her.}}",
              },
              {
                ru: "Я не заметил его среди всех тех людей.",
                en: "{{I didn't spot him among all those people.}}",
              },
              {
                ru: "Словарь находился между теми двумя книгами.",
                en: "{{The dictionary was between those two books.}}",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          Познакомьтесь со словами, которые связаны с диалогом этой части урока. Прочтите их
          несколько раз:
        </p>
        <VocabList
          items={[
            { en: "to drill", ru: "сверлить (дрелью)" },
            { en: "pantry", ru: "кладовая (для провизии)" },
            { en: "to fix", ru: "устанавливать, закреплять" },
            {
              en: "hobbyhorse",
              ru: "любимая тема, которую часто обсуждают (книжное; обычно favourite topic)",
            },
            { en: "odd jobs", ru: "мелкий ремонт" },
            { en: "home-made", ru: "кустарный, домашнего изготовления" },
            { en: "to shake off", ru: "стряхнуть, стряхивать, избавиться" },
            { en: "to spill", ru: "разлить" },
            { en: "stain", ru: "пятно" },
            { en: "stain remover", ru: "пятновыводитель" },
            { en: "out of the question", ru: "исключено" },
            { en: "jumper", ru: "свитер" },
            { en: "overalls", ru: "комбинезон" },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите внимательно предложения с новыми словами:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Our neighbour **has been drilling** for over two hours.",
              ru: "Наш сосед *сверлит* дрелью уже больше двух часов.",
            },
            {
              en: "Their **pantry** can store a lot of food.",
              ru: "Их *кладовая* может вместить много продуктов.",
            },
            {
              en: "I have no idea how **to fix** the shelf.",
              ru: "Я не имею понятия, как можно *закрепить* эту полку.",
            },
            {
              en: "Gardening is his **hobbyhorse**; he talks about it all the time. / Gardening is his **favourite topic**.",
              ru: "Садоводство - его *любимая тема*: он все время о нем говорит.",
            },
            {
              en: "I hate doing **odd jobs**.",
              ru: "Я ненавижу делать *мелкий ремонт*.",
            },
            {
              en: "I love **home-made** wine.",
              ru: "Я люблю *домашнее* вино.",
            },
            {
              en: "There is a lot of snow on your shoulders. **Shake it off**.",
              ru: "На твоих плечах много снега. *Стряхни* его.",
            },
            {
              en: "**He's spilt** coffee on his trousers.",
              ru: "Он *разлил* кофе себе на брюки.",
            },
            {
              en: "How can I remove this **stain**?",
              ru: "Как я могу удалить это *пятно*?",
            },
            {
              en: "This **stain remover** is no good.",
              ru: "Этот *пятновыводитель* не годится.",
            },
            {
              en: "Your trip to the mountains this week is **out of the question**.",
              ru: "Твое путешествие в горы на этой неделе *исключено*.",
            },
            {
              en: "This **jumper** is too large for me.",
              ru: "Этот *свитер* мне слишком велик.",
            },
            {
              en: "I must have the **overalls** washed.",
              ru: "Я должен отдать (эти) *комбинезоны* в стирку.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Приступим к упражнению, в котором надо дополнить английские предложения недостающими
          словами:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Всякий раз, когда я занимаюсь мелким ремонтом, я получаю травмы.",
              en: "Whenever I do {{odd jobs}}, I always hurt myself.",
            },
            {
              ru: "Я постирала скатерть два раза, но пятна не сошли.",
              en: "I have washed the tablecloth twice but the {{stains}} haven't come off.",
            },
            {
              ru: "Если ты хочешь делать мелкий ремонт, надень комбинезон.",
              en: "If you want to do odd jobs, put on the {{overalls.}}",
            },
            {
              ru: "Просверли отверстие в этой стене.",
              en: "{{Drill}} a hole in this wall.",
            },
            {
              ru: "Ее домашний джем очень вкусный.",
              en: "Her {{home-made}} jam is delicious.",
            },
            {
              ru: "Сколько времени займет у тебя то, чтобы закрепить полки?",
              en: "How long will it take you to {{fix}} the shelves?",
            },
            {
              ru: "Этот свитер сел, после того как я его постирала.",
              en: "The {{jumper}} shrank after I washed it.",
            },
            {
              ru: "Я рекомендую этот пятновыводитель.",
              en: "I recommend this {{stain remover.}}",
            },
            {
              ru: "Политика — его любимая тема; он постоянно о ней говорит.",
              en: "Politics is his {{favourite topic}}; he talks about it constantly.",
            },
            { ru: "Жаль, что у нас нет кладовой.", en: "I wish we had a {{pantry.}}" },
            {
              ru: "Это исключено. Я не соглашаюсь на это.",
              en: "It's {{out of the question.}} I don't agree to that.",
            },
            {
              ru: "Ты должен быть более аккуратным, иначе ты разольешь кофе.",
              en: "You must be more careful or else you'll {{spill}} the coffee.",
            },
            {
              ru: "Яблоки струсили с дерева.",
              en: "The apples have been {{shaken off}} the tree.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          В очередном диалоге Джек и Мэри разговаривают о полках, которые Джек устанавливает в
          кладовой. Прочтите его внимательно:
        </p>
        <div>
          <h3>Jack and Mary are talking about the shelves Jack is fixing in the pantry.</h3>
          <p>
            <strong>M:</strong> Why are you drilling in the pantry again? Are you still fixing the
            shelves? Is it your favourite hobby or what?
          </p>
          <p>
            <strong>J:</strong> You know I'm good at odd jobs. And I don't like leaving things
            unfinished or unrepaired.
          </p>
          <p>
            <strong>M:</strong> Oh, Jack. You could stop for a while and come upstairs to join me
            and Ann for a cup of coffee.
          </p>
          <p>
            <strong>J:</strong> Darling, it needs to be finished or else we won't be able to store
            things.
          </p>
          <p>
            <strong>M:</strong> But we haven't got anything to put on the shelves. All we have are
            five or six bottles of home-made wine your father brought us the other day.
          </p>
          <p>
            <strong>J:</strong> I'm fixing the shelves in case we need them.
          </p>
          <p>
            <strong>M:</strong> Jack! You did so much drilling that Ann's coffee shook right off the
            table and spilt on her jumper.
          </p>
          <p>
            <strong>J:</strong> I'm terribly sorry. But there's nothing to worry about. I have this
            fantastic stain remover. I'll handle it.
          </p>
          <p>
            <strong>M:</strong> It's out of the question. It was a new jumper. You must buy her a
            new one. And now take off your overalls and come upstairs this instant.
          </p>
          <p>
            <strong>J:</strong> Whatever you say, darling.
          </p>
        </div>
      </Group>
      <Group>
        <p>Переведите некоторые предложения диалога на русский язык:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Why are you drilling in the pantry again?",
              ru: "{{Почему ты сверлишь в кладовой снова?}}",
            },
            {
              en: "Are you still fixing the shelves?",
              ru: "{{Ты по-прежнему устанавливаешь полки?}}",
            },
            {
              en: "Is it your favourite hobby or what?",
              ru: "{{Это твое (любимое) хобби или что?}}",
            },
            {
              en: "All we have are five or six bottles of home-made wine your father brought us the other day.",
              ru: "{{Все, что у нас есть, - это пять или шесть бутылок домашнего вина, которое твой папа принес нам несколько дней тому назад.}}",
            },
            {
              en: "You did so much drilling that Ann's coffee shook right off the table and spilt on her jumper.",
              ru: "{{Ты так сильно сверлил, что кофе Анны съехало со стола и пролилось на ее свитер.}}",
            },
            {
              en: "I have this fantastic stain remover.",
              ru: "{{У меня есть этот чудесный (фантастический) пятновыводитель.}}",
            },
            { en: "It's out of the question.", ru: "{{Это исключено.}}" },
            {
              en: "And now take off your overalls and come upstairs this instant.",
              ru: "{{А теперь снимай свой комбинезон и иди наверх сейчас же.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Если это необходимо, прочтите диалог еще раз, чтобы безошибочно ответить на вопросы:</p>
        <TransExercise
          direction="en-en2"
          items={[
            {
              en: "Why is Jack drilling in the pantry again?",
              en2: "{{Because he is fixing the shelves.}}",
            },
            { en: "What is Jack good at?", en2: "{{He is good at odd jobs.}}" },
            {
              en: "What doesn't Jack like?",
              en2: "{{He doesn't like leaving things unfinished or unrepaired. }}",
            },
            {
              en: "What sort of wine did Jack's father bring them the other day?",
              en2: "{{He brought home-made wine.}}",
            },
            {
              en: "What happened to Ann's coffee?",
              en2: "{{Ann's coffee shook off the table and spilt on her jumper.}}",
            },
            {
              en: "What does Jack want to use to remove the stain?",
              en2: "{{He wants to use a fantastic stain remover.}}",
            },
            {
              en: "What does Mary want him to do?",
              en2: "{{She wants him to buy Ann a new jumper.}}",
            },
            {
              en: "What is he supposed to do now?",
              en2: "{{He is supposed to take off his overalls and come upstairs this instant.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь самостоятельно переведите следующие слова и словосочетания на английский язык:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "устанавливать полки", en: "{{to fix the shelves}}" },
            { ru: "хорошо выполнять мелкий ремонт", en: "{{to be good at odd jobs}}" },
            {
              ru: "оставлять что-нибудь незаконченным или неисправным",
              en: "{{to leave things unfinished or unrepaired}}",
            },
            { ru: "остановиться на минутку", en: "{{to stop for a while}}" },
            { ru: "прийти наверх", en: "{{to come upstairs}}" },
            { ru: "домашнее вино", en: "{{home-made wine}}" },
            { ru: "разлить кофе", en: "{{to spill coffee}}" },
            {
              ru: "чудесный (фантастический) пятновыводитель",
              en: "{{fantastic stain remover}}",
            },
            { ru: "в этот момент", en: "{{this instant}}" },
            {
              ru: "Это твое любимое хобби или что?",
              en: "{{Is it your favourite hobby or what?}}",
            },
            { ru: "Не о чем беспокоиться.", en: "{{There's nothing to worry about.}}" },
            { ru: "Я займусь этим. (Я улажу это.)", en: "{{I'll handle it.}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Вернемся снова к различиям между британским и американским вариантами английского языка. В
          таблице приведены характерные варианты для BE и AE. Многие из них встречаются по обе
          стороны Атлантики:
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
              <td>anywhere</td>
              <td>anyplace</td>
              <td>где-либо</td>
            </tr>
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
              <td>boot</td>
              <td>trunk</td>
              <td>багажник</td>
            </tr>
            <tr>
              <td>braces</td>
              <td>suspenders</td>
              <td>лямки, подтяжки</td>
            </tr>
            <tr>
              <td>caravan</td>
              <td>trailer</td>
              <td>прицеп (кемпинговый)</td>
            </tr>
            <tr>
              <td>caretaker</td>
              <td>janitor</td>
              <td>сторож</td>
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
              <td>the cinema</td>
              <td>the movies</td>
              <td>кино</td>
            </tr>
            <tr>
              <td>cooker</td>
              <td>stove</td>
              <td>кухонная плита</td>
            </tr>
            <tr>
              <td>crossroads</td>
              <td>intersection</td>
              <td>перекресток</td>
            </tr>
            <tr>
              <td>dustbin</td>
              <td>garbage can, trash can</td>
              <td>мусорная корзина</td>
            </tr>
            <tr>
              <td>refuse collector</td>
              <td>garbage collector</td>
              <td>сборщик мусора</td>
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
              <td>lorry</td>
              <td>truck</td>
              <td>грузовик</td>
            </tr>
            <tr>
              <td>maize</td>
              <td>corn</td>
              <td>кукуруза</td>
            </tr>
            <tr>
              <td>maths</td>
              <td>math</td>
              <td>математика</td>
            </tr>
            <tr>
              <td>motorway</td>
              <td>freeway</td>
              <td>автострада</td>
            </tr>
            <tr>
              <td>nappy</td>
              <td>diaper</td>
              <td>подгузник</td>
            </tr>
            <tr>
              <td>off-licence</td>
              <td>liquor store</td>
              <td>магазин спиртных напитков</td>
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
              <td>post</td>
              <td>mail</td>
              <td>почта (письма)</td>
            </tr>
            <tr>
              <td>postman; postal worker</td>
              <td>mailman; mail carrier</td>
              <td>почтальон</td>
            </tr>
            <tr>
              <td>pram</td>
              <td>baby carriage, buggy</td>
              <td>коляска (глубокая) для ребенка</td>
            </tr>
            <tr>
              <td>pub</td>
              <td>bar</td>
              <td>бар</td>
            </tr>
            <tr>
              <td>public toilet</td>
              <td>restroom</td>
              <td>туалет (общественный)</td>
            </tr>
            <tr>
              <td>puncture</td>
              <td>flat, flat tire</td>
              <td>прокол шины</td>
            </tr>
            <tr>
              <td>return ticket</td>
              <td>round-trip ticket</td>
              <td>билет в обе стороны</td>
            </tr>
            <tr>
              <td>rise</td>
              <td>raise</td>
              <td>повышение (оплаты)</td>
            </tr>
            <tr>
              <td>rubber</td>
              <td>eraser</td>
              <td>резинка (для стирания)</td>
            </tr>
            <tr>
              <td>rubbish</td>
              <td>trash, garbage</td>
              <td>мусор</td>
            </tr>
            <tr>
              <td>shop</td>
              <td>store</td>
              <td>магазин</td>
            </tr>
            <tr>
              <td>single ticket</td>
              <td>one-way ticket</td>
              <td>билет в одну сторону</td>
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
              <td>torch</td>
              <td>flashlight</td>
              <td>фонарик</td>
            </tr>
            <tr>
              <td>trousers</td>
              <td>pants</td>
              <td>брюки</td>
            </tr>
            <tr>
              <td>underground</td>
              <td>subway</td>
              <td>метро</td>
            </tr>
            <tr>
              <td>windscreen</td>
              <td>windshield</td>
              <td>переднее стекло в автомобиле</td>
            </tr>
            <tr>
              <td>zip</td>
              <td>zipper</td>
              <td>застежка-молния</td>
            </tr>
            <tr>
              <td>to check</td>
              <td>to check out</td>
              <td>проверять</td>
            </tr>
            <tr>
              <td>to fill in a form</td>
              <td>to fill in/fill out a form</td>
              <td>заполнить форму</td>
            </tr>
            <tr>
              <td>to meet somebody</td>
              <td>to meet with somebody</td>
              <td>встретиться с кем-то</td>
            </tr>
            <tr>
              <td>to protest against something</td>
              <td>to protest something</td>
              <td>протестовать против чего-то</td>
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
      <Group>
        <p>
          Переведите предложения на английский язык, используя слова и словосочетания американского
          варианта языка:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Против чего они протестуют?", en: "{{What are they protesting?}}" },
            {
              ru: "Когда ты встречался с ним последний раз?",
              en: "{{When did you last meet with him?}}",
            },
            {
              ru: "Он останется здесь с понедельника по пятницу.",
              en: "{{He'll stay here Monday through Friday.}}",
            },
            {
              ru: "Как много времени займет у тебя заполнение формы?",
              en: "{{How long will it take you to fill out/fill in the form?}}",
            },
            {
              ru: "Я выезжаю в Москву в понедельник.",
              en: "{{I am leaving for Moscow Monday.}}",
            },
            { ru: "Я не видел его нигде.", en: "{{I haven't seen him anyplace.}}" },
            {
              ru: "У него есть большая квартира в центре.",
              en: "{{He has a large apartment downtown.}}",
            },
            {
              ru: "Сколько стоит эта банка пива?",
              en: "{{How much is this can of beer?}}",
            },
            {
              ru: "Не покупай эти подгузники для своего ребенка.",
              en: "{{Don't buy those diapers for your child.}}",
            },
            { ru: "Этот лифт не работает.", en: "{{The elevator is out of order.}}" },
            {
              ru: "Мог бы ты одолжить мне свою резинку (для стирания)?",
              en: "{{Could you lend me your eraser, please?}}",
            },
            { ru: "Он живет на первом этаже.", en: "{{He lives on the first floor.}}" },
            {
              ru: "Аптека находится как раз за углом.",
              en: "{{The drug store is just around the corner.}}",
            },
            {
              ru: "Сколько бензина потребляет твой автомобиль на сто километров?",
              en: "{{How much gas does your car use per hundred kilometers?}}",
            },
            {
              ru: "Сторож не видел вора.",
              en: "{{The janitor didn't see the thief.}}",
            },
            { ru: "Я должен забрать мою почту.", en: "{{I must collect my mail.}}" },
            {
              ru: "Поблизости есть много магазинов по продаже спиртных напитков.",
              en: "{{There are many liquor stores nearby.}}",
            },
            { ru: "Не сходи с тротуара.", en: "{{Don't step off the sidewalk.}}" },
            {
              ru: "Мне не понравился (этот) фильм.",
              en: "{{I didn't enjoy the movie.}}",
            },
            {
              ru: "В Лос-Анджелесе вы можете встретить много кинозвезд.",
              en: "{{In Los Angeles you can meet many movie stars.}}",
            },
            {
              ru: "Прошел почти месяц с тех пор, как я был в кино последний раз.",
              en: "{{It's been nearly a month since I last went to the movies.}}",
            },
            {
              ru: "Его грязные брюки должны быть постираны.",
              en: "{{His dirty pants must be washed.}}",
            },
            {
              ru: "В этом месяце ты не должен ждать никакого повышения.",
              en: "{{You shouldn't expect a raise this month.}}",
            },
            {
              ru: "Знаешь ли ты, где туалет в ресторане?",
              en: "{{Do you know where the restroom is in the restaurant?}}",
            },
            { ru: "Я никогда не езжу в метро.", en: "{{I never travel by subway.}}" },
            {
              ru: "Сколько стоит билет в оба конца?",
              en: "{{How much is a round-trip ticket?}}",
            },
            {
              ru: "Как вы избавляетесь от мусора?",
              en: "{{How do you dispose of the trash/garbage?}}",
            },
            {
              ru: "Всякий раз, когда я в магазине, я не могу удержаться от покупки.",
              en: "{{Whenever I am in the store I can't resist buying something.}}",
            },
            {
              ru: "Он мне нравится, когда носит подтяжки.",
              en: "{{I like him when he wears suspenders.}}",
            },
            {
              ru: "В багажнике его автомобиля были найдены какие-то взрывчатые вещества.",
              en: "{{Some explosives were found in the trunk of his car.}}",
            },
            {
              ru: "Этот мусорный бак нужно опустошить.",
              en: "{{This garbage can must be emptied.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          В последнем упражнении этой части повторим некоторые слова, с которыми мы познакомились в
          этом уроке. Переведите предложения:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Сколько стоит этот пятновыводитель?",
              en: "{{How much is this stain remover?}}",
            },
            {
              ru: "Я разговаривал тогда с будущим ученым.",
              en: "{{I talked to a would-be scholar then.}}",
            },
            {
              ru: "Наша новая коляска сломалась.",
              en: "{{Our new pram has broken.}}",
            },
            { ru: "Прекрати сверлить дрелью!", en: "{{Stop drilling!}}" },
            {
              ru: "В кладовой мало места для этих банок.",
              en: "{{In the pantry there is too little room for these jars.}}",
            },
            {
              ru: "Этот свитер связан из хорошей шерсти.",
              en: "{{The jumper is made of good wool.}}",
            },
            {
              ru: "Ему не удалось установить две маленькие полки.",
              en: "{{He failed to fix two small shelves.}}",
            },
            { ru: "Эти соски никуда не годятся.", en: "{{These teats are no good.}}" },
            {
              ru: "Он всегда хорошо выполнял мелкий ремонт.",
              en: "{{He has always been good at odd jobs.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Произнесите вслух примеры с ea и ee. Эти сочетания передают разные гласные, в том числе
          перед r, как в beer, bear и pearl.
        </p>
        <table>
          <thead>
            <tr>
              <th>
                <EnLine text={"[e]"} />
              </th>
              <th>
                <EnLine text={"[ɪə]"} />
              </th>
              <th>
                <EnLine text={"[eə]"} />
              </th>
              <th>
                <EnLine text={"[iː]"} />
              </th>
              <th>
                <EnLine text={"[eɪ]"} />
              </th>
              <th>
                <EnLine text={"[ɜː]"} />
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>bread</td>
              <td>beer</td>
              <td>bear</td>
              <td>bean</td>
              <td>great</td>
              <td>pearl</td>
            </tr>
            <tr>
              <td>breath</td>
              <td>dear</td>
              <td>pear</td>
              <td>knead</td>
              <td>steak</td>
              <td />
            </tr>
            <tr>
              <td>dead</td>
              <td>gear</td>
              <td>wear</td>
              <td>lead</td>
              <td />
              <td />
            </tr>
            <tr>
              <td>head</td>
              <td>near</td>
              <td>tear</td>
              <td>mean</td>
              <td />
              <td />
            </tr>
            <tr>
              <td>instead</td>
              <td>spear</td>
              <td />
              <td />
              <td />
              <td />
            </tr>
            <tr>
              <td>lead</td>
              <td>tear</td>
              <td />
              <td />
              <td />
              <td />
            </tr>
            <tr>
              <td>thread</td>
              <td />
              <td />
              <td />
              <td />
              <td />
            </tr>
          </tbody>
        </table>
        <p>
          <EnLine
            text={
              "Внимание: Слово lead [led] означает свинец, тогда как lead [liːd] - вести, руководить. Слово tear [tɪə] означает слеза, а tear [teə] - раздирать, разорвать."
            }
          />
        </p>

        <p>Поупражняемся с этими звуками в предложениях:</p>
        <div>
          <p>
            I <u>mean</u> it was a <u>great</u> <u>year</u>.<br />
            He found a <u>spear</u> and started to <u>scream</u> although nobody could <u>bear</u>{" "}
            it.
            <br />I found the <u>bread</u> <u>near</u> the <u>beer</u>.<br />
            Do they sell un<u>leaded</u> petrol?
            <br />
            There were <u>tears</u> in her eyes.
          </p>
        </div>
      </Group>
    </>
  );
}
