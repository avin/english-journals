import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function IntermediateLesson23Part1() {
  return (
    <>
      <h2>УРОК 23. ЧАСТЬ ПЕРВАЯ</h2>
      <p>Первое упражнение нового урока посвятим повторению слов географической тематики.</p>
      <ExerciseSection title="A.">
        <Group>
          <p>Дополните предложения следующими словами:</p>
          <p>
            1. earth　2. continents　3. land　4. valley　5. mountain　6. region　7. source　8.
            canal　9. lakes　10. ocean　11. sea　12. harbour
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "В Финляндии (есть) много озер.",
                en: "There are many {{lakes}} in Finland.",
              },
              {
                ru: "Земля отражает больше света, чем вода.",
                en: "{{Land}} reflects more light than water.",
              },
              {
                ru: "(Эта) долина была сформирована рекой.",
                en: "The {{valley}} has been formed by a river.",
              },
              {
                ru: "Исток этой реки находится за сотни миль отсюда.",
                en: "The {{source}} of this river is hundreds of miles away.",
              },
              {
                ru: "Какой из пяти континентов самый большой?",
                en: "Which is the largest of the five {{continents}}?",
              },
              {
                ru: "Атлантический океан влияет на наш климат.",
                en: "Our climate is affected by the Atlantic {{Ocean}}",
              },
              {
                ru: "В этом регионе находится много скотоводческих ферм.",
                en: "There is much cattle farming in this {{region}}",
              },
              {
                ru: "Балтика - это море, которое находится севернее Польши.",
                en: "The Baltic is a {{sea}} north of Poland.",
              },
              {
                ru: "Земля не является полностью твердой.",
                en: "The {{Earth}} is not wholly solid.",
              },
              {
                ru: "Порт - обычное место для кораблей.",
                en: "A {{harbour}} is a natural place for ships.",
              },
              { ru: "Когда вырыли этот канал?", en: "When was this {{canal}} dug?" },
              {
                ru: "Какая гора самая высокая в твоей стране?",
                en: "What is the highest {{mountain}} in your country?",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>Заполните пропуски в английских предложениях нужными словами:</p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Это главная причина, из-за которой он этого не сделал.",
                en: "That’s the {{main}} reason why he hasn’t done it.",
              },
              { ru: "Он бросил плавание.", en: "He has {{given up}} swimming." },
              { ru: "Это большая страна.", en: "It is a {{vast}} country." },
              {
                ru: "Он ненавидит, когда приходится спешить.",
                en: "He {{hates}} having to hurry.",
              },
              {
                ru: "В гористом районе они могут легче спрятаться.",
                en: "In a {{mountainous}} country they can hide more easily.",
              },
              {
                ru: "Он продолжал говорить так, как будто меня не слышал.",
                en: "He {{went on}} talking as if he hadn’t heard me.",
              },
              {
                ru: "Океан здесь имеет глубину семь миль.",
                en: "The ocean is seven miles {{deep}} here.",
              },
              { ru: "Ты уже окончил осмотр?", en: "Have you {{finished}} watching?" },
              {
                ru: "Река здесь такая мелкая, что можно перейти на другую сторону.",
                en: "The river is so {{shallow}} here that you can walk to the other side.",
              },
              {
                ru: "Они продолжали жатву до поздней ночи.",
                en: "They {{continued}} harvesting into the night.",
              },
              {
                ru: "Наша страна равнинная (досл.: очень плоская).",
                en: "Ours is a very {{flat}} country.",
              },
              {
                ru: "Я предпочитаю идти туда пешком.",
                en: "I {{prefer}} going there on foot.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          В грамматическом упражнении повторим употребление отглагольных существительных (герундия).
          Переведите на английский язык:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Ему нравится смотреть на корабли, которые возвращаются в порт.",
              en: "{{He enjoys watching the ships returning to the harbour.}}",
            },
            {
              ru: "Я не против навести справки для тебя.",
              en: "{{I don’t mind making those inquiries for you.}}",
            },
            {
              ru: "Мы предпочитаем ездить туда зимой.",
              en: "{{We prefer going there in winter.}}",
            },
            {
              ru: "Она не могла удержаться от улыбки, когда увидела, как я выгляжу.",
              en: "{{She couldn’t help smiling when she saw how I looked.}}",
            },
            {
              ru: "Он закончил писать те письма?",
              en: "{{Has he finished writing those letters?}}",
            },
            { ru: "Нет смысла их спрашивать.", en: "{{It’s no use asking them.}}" },
            {
              ru: "Он ненавидит, когда его прерывают.",
              en: "{{He hates being interrupted.}}",
            },
            {
              ru: "Животные были заняты поиском пищи.",
              en: "{{The animals were busy looking for food.}}",
            },
            {
              ru: "Рабочие продолжали забастовку в течение пяти недель.",
              en: "{{The labourers went on striking for five weeks.}}",
            },
            {
              ru: "Ты не против того, чтобы снять туфли, перед тем как войти?",
              en: "{{Do you mind taking off your shoes before entering?}}",
            },
            {
              ru: "Я не знаю, стоит ли это еще ремонтировать.",
              en: "{{I don’t know if it is still worth repairing.}}",
            },
            {
              ru: "Врач говорит, что лучше будет, если я брошу курить.",
              en: "{{The doctor says it’s better for me to give up smoking.}}",
            },
            {
              ru: "Это похоже на второй медовый месяц.",
              en: "{{This is like a second honeymoon.}}",
            },
            {
              ru: "Они продолжали езду до полуночи.",
              en: "{{They continued driving until midnight.}}",
            },
            {
              ru: "Нехорошо забирать землю у крестьян.",
              en: "{{It’s no good taking the land away from the farmers.}}",
            },
            {
              ru: "Я вижу, что перестал идти дождь.",
              en: "{{I see it has stopped raining.}}",
            },
            {
              ru: "Трудно сказать, как долго она еще будет жить.",
              en: "{{There’s no saying how much longer she will live.}}",
            },
            {
              ru: "Ты не возражаешь, если я закурю в этой комнате?",
              en: "{{Do you mind my smoking in this room?}}",
            },
            {
              ru: "Стоит ли употреблять эти снотворные таблетки?",
              en: "{{Is it any use taking these sleeping pills?}}",
            },
            {
              ru: "Ему нравится слушать свою любимую музыку после напряженного дня.",
              en: "{{He likes listening to his favourite music after a busy day.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Новые слова этих двух уроков прежде всего касаются почтовой тематики, переписки и
          телефонных разговоров. Прочтите громко вслух английские слова, особое внимание обращая на
          правильное произношение:
        </p>
        <VocabList
          items={[
            { en: "postcard", ru: "открытка" },
            { en: "telegram", ru: "телеграмма (традиционная телеграфная связь)" },
            { en: "envelope", ru: "конверт" },
            { en: "addressee", ru: "адресат" },
            { en: "sender", ru: "отправитель" },
            { en: "counter clerk", ru: "почтовый служащий" },
            { en: "postage", ru: "почтовая оплата" },
            { en: "post", ru: "почта (как учреждение, институт)" },
            { en: "mail-service", ru: "почтовые услуги" },
            { en: "pillar box", ru: "почтовый ящик (в форме столба)" },
            { en: "letter box", ru: "почтовый ящик" },
            { en: "collection", ru: "выемка (писем) из почтового ящика" },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите их еще раз в другом порядке:</p>
        <VocabList
          items={[
            { en: "pillar box", ru: "почтовый ящик (в форме столба)" },
            { en: "envelope", ru: "конверт" },
            { en: "mail-service", ru: "почтовые услуги" },
            { en: "postcard", ru: "открытка" },
            { en: "letter box", ru: "почтовый ящик" },
            { en: "telegram", ru: "телеграмма (традиционная телеграфная связь)" },
            { en: "counter clerk", ru: "почтовый служащий" },
            { en: "post", ru: "почта (как учреждение, институт)" },
            { en: "postage", ru: "почтовая оплата" },
            { en: "collection", ru: "выемка (писем) из почтового ящика" },
            { en: "sender", ru: "отправитель" },
            { en: "addressee", ru: "адресат" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Используем новые слова в предложениях. Читайте внимательно, обращая внимание на перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "There used to be a fast mail-service between those cities.",
              ru: "Когда-то было быстрое почтовое сообщение между теми городами.",
            },
            {
              en: "The counter clerk didn’t know.",
              ru: "(Этот) почтовый служащий не знал.",
            },
            {
              en: "The post is rather reliable.",
              ru: "На почту вполне можно положиться.",
            },
            { en: "Who is the sender?", ru: "Кто отправитель?" },
            {
              en: "The next collection is at five.",
              ru: "Следующая выемка писем будет в пять часов.",
            },
            { en: "I want to send a telegram.", ru: "Я хочу послать телеграмму." },
            {
              en: "She was looking for a pillar box.",
              ru: "Она искала почтовый ящик.",
            },
            {
              en: "How much is the postage on a letter to England?",
              ru: "Сколько стоит отправить письмо в Англию? (досл.: Какая почтовая оплата за письмо в Англию?)",
            },
            {
              en: "I will send you a postcard when I get there.",
              ru: "Я вышлю тебе открытку, когда туда доеду.",
            },
            {
              en: "Put the letter in an envelope.",
              ru: "Положи (это) письмо в конверт.",
            },
            {
              en: "The addressee is somebody in London.",
              ru: "Адресатом является кто-то в Лондоне.",
            },
            {
              en: "The letter-box hadn’t been emptied for a week.",
              ru: "(Этот) почтовый ящик не разбирали целую неделю.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>А теперь вставьте новые слова в английские предложения:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Это было в сегодняшней утренней почте.",
              en: "It was in the {{post}} this morning.",
            },
            {
              ru: "Письма вынимаются три раза в день.",
              en: "There are three {{collections}} a day.",
            },
            {
              ru: "Та почтовая услуга была отменена.",
              en: "That {{mail-service}} has been stopped.",
            },
            {
              ru: "Как раз за углом находится почтовый ящик.",
              en: "There’s a {{pillar box}} just round the corner.",
            },
            {
              ru: "Этот почтовый служащий - мой двоюродный брат.",
              en: "The {{counter clerk}} is a cousin of mine.",
            },
            {
              ru: "Мало времени - пошли телеграмму.",
              en: "There is little time: send a {{telegram}}.",
            },
            {
              ru: "Почтовая оплата - это деньги, которые Вы платите за марки.",
              en: "The {{postage}} is the money you pay for stamps.",
            },
            {
              ru: "Смотри, что я нашел в моем почтовом ящике!",
              en: "Look what I have found in my {{letter-box}}!",
            },
            {
              ru: "Это будет возвращено отправителю.",
              en: "It will be returned to the {{sender}}.",
            },
            {
              ru: "В (этом) конверте было письмо и немного денег.",
              en: "The {{envelope}} contained a letter and some money.",
            },
            {
              ru: "Сможешь ли ты прочесть фамилию адресата?",
              en: "Can you read the name of the {{addressee}}?",
            },
            {
              ru: "(Эта) открытка была доставлена на следующий день.",
              en: "The {{postcard}} was delivered the next day.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Выучите группу новых слов. Прочтите вслух, обращая внимание на перевод:</p>
        <VocabList
          items={[
            { en: "registered", ru: "заказной, зарегистрированный" },
            { en: "to post", ru: "выслать (почтой)" },
            { en: "by airmail", ru: "авиапочтой" },
            { en: "to mail", ru: "выслать (почтой)" },
            { en: "by return", ru: "обратной почтой" },
            { en: "to stick", ru: "приклеить" },
            { en: "unstamped", ru: "без марки" },
            { en: "to enclose", ru: "приобщать (к письму), вкладывать, прилагать" },
            { en: "sticky", ru: "клеящий, клейкий" },
            { en: "to dictate", ru: "диктовать" },
            { en: "dexterous", ru: "удобный, ловкий, способный" },
            { en: "to register", ru: "отправлять заказным (письмом или посылкой), регистрировать" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Понаблюдайте за употреблением новых слов в предложении. Читайте громко вслух, обращая
          внимание на перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "They got what they wanted in a very dexterous way.",
              ru: "Они ловко получили то, что хотели. (досл.: Очень удобным способом.)",
            },
            {
              en: "He is dictating a letter to his secretary.",
              ru: "Он диктует письмо своей секретарше.",
            },
            {
              en: "There is a registered letter for you.",
              ru: "Для тебя есть заказное письмо.",
            },
            {
              en: "Stick a stamp on that envelope, please.",
              ru: "Приклейте, пожалуйста, марку на тот конверт.",
            },
            {
              en: "I will mail it on my way to the office.",
              ru: "Я вышлю это по дороге в офис.",
            },
            {
              en: "He stepped on something sticky.",
              ru: "Он наступил на что-то клейкое.",
            },
            {
              en: "She will have it registered.",
              ru: "Она вышлет это заказным письмом.",
            },
            {
              en: "The form can be returned in an unstamped envelope.",
              ru: "(Этот) формуляр может быть возвращён в конверте без марки.",
            },
            {
              en: "It has to be posted before six.",
              ru: "Это должно быть выслано до шести.",
            },
            {
              en: "I have enclosed the tickets you ask for.",
              ru: "Я приложил билеты, о которых ты просишь.",
            },
            {
              en: "Ask them to reply by return.",
              ru: "Попроси их прислать ответ обратной почтой.",
            },
            { en: "It’s much faster by airmail.", ru: "Авиапочта намного быстрее." },
          ]}
        />
      </Group>
      <Group>
        <p>Дополните английские предложения новыми словами:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Не трогай ничего своими липкими пальцами.",
              en: "Don’t touch anything with those {{sticky}} fingers of yours.",
            },
            {
              ru: "Я почти закончил диктовать письма.",
              en: "I have almost finished {{dictating}} letters.",
            },
            {
              ru: "Если это содержит что-нибудь дорогое, ты должен выслать это заказным письмом.",
              en: "If it contains anything valuable you should have it {{registered}}.",
            },
            {
              ru: "Пожалуйста, пришлите ответ обратной почтой.",
              en: "Please reply {{by return}}.",
            },
            {
              ru: "Для экономии времени вышли это авиапочтой.",
              en: "Send it {{by airmail}} to save time.",
            },
            {
              ru: "Мы вышлем Вам бумаги почтой.",
              en: "We will {{mail}} the papers to you.",
            },
            { ru: "Эта марка не приклеится.", en: "This stamp will not {{stick}}." },
            {
              ru: "Ловкими движениями пальцев он сделал так, что спички исчезли.",
              en: "With a {{dexterous}} movement of his fingers he made the matches disappear.",
            },
            {
              ru: "Они будут высланы заказной почтой.",
              en: "They will be sent by {{registered}} mail.",
            },
            {
              ru: "Он выслал (эти) письма лично.",
              en: "He has {{posted}} the letters himself.",
            },
            {
              ru: "Было ли что-нибудь приложено?",
              en: "Has anything been {{enclosed}}?",
            },
            {
              ru: "Можешь выслать это в конверте без марки.",
              en: "You can send it in an {{unstamped}} envelope.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <i>
            После некоторых глаголов в английском языке всегда употребляется <b>герундий</b>. К этой
            категории глаголов относятся и следующие:
          </i>
        </p>
        <VocabList
          items={[
            {
              en: "to keep (on)",
              ru: "втянуться в какую-то работу, не переставать что-то делать, продолжать что-то",
            },
            { en: "to quit", ru: "бросить, закончить, перестать" },
            { en: "to deny", ru: "отрицать, отказаться" },
            { en: "to avoid", ru: "избегать" },
            { en: "to suggest", ru: "предлагать, подсказывать" },
            { en: "to put off", ru: "откладывать, переназначать (например, свидание)" },
            { en: "to burst out", ru: "взорваться (например, смехом)" },
            { en: "to resent", ru: "негодовать, возмущаться, обижаться" },
            { en: "to postpone", ru: "откладывать, медлить, мешкать" },
            {
              en: "to fancy",
              ru: "в восклицательных оборотах: Можете себе представить! Невозможно, чтобы...! Что-то невероятное!",
            },
          ]}
        />

        <p>Прочтите предложения:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "His son **suggested** __registering__ the letters.",
              ru: "Его сын предложил отправить эти письма заказными.",
            },
            {
              en: "**Fancy** __making__ such a bad mistake!",
              ru: "Что-то невероятное! Сделать такую серьёзную ошибку!",
            },
            {
              en: "He **resents** __having__ to fill in all those forms.",
              ru: "Он возмущается тем, что приходится заполнять все те формуляры.",
            },
            {
              en: "You have to **avoid** __catching__ a cold.",
              ru: "Вам нужно избегать простуды.",
            },
            {
              en: "They **kept on** __giving__ the same answers.",
              ru: "Они продолжали давать те же самые ответы.",
            },
            {
              en: "I have **postponed** __seeing__ him as long as possible.",
              ru: "Я откладывал встречу с ним настолько, насколько это было возможно.",
            },
            {
              en: "She **burst out** __laughing__ when I told her about the incident.",
              ru: "Она взорвалась смехом, когда я рассказал об инциденте.",
            },
            {
              en: "The man **denied** __committing__ the theft.",
              ru: "(Этот) мужчина отрицал совершение кражи.",
            },
            {
              en: "Don’t **put off** __repairing__ the watch.",
              ru: "Не откладывай ремонт (этих) часов.",
            },
            {
              en: "He has **quit** __reviewing__ novels.",
              ru: "Он перестал писать рецензии на романы.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите на английский, используя изученные правила:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Не откладывай письмо (досл.: написание) к ней.",
              en: "{{Don’t postpone writing to her.}}",
            },
            {
              ru: "Девочка взорвалась плачем, когда услышала эту новость.",
              en: "{{The girl burst out crying when she heard the news.}}",
            },
            {
              ru: "Ее парень предложил сходить в кино.",
              en: "{{Her boyfriend suggested going to the cinema.}}",
            },
            {
              ru: "Мой друг отрицал кражу тех инструментов.",
              en: "{{My friend denied stealing those tools.}}",
            },
            {
              ru: "Они продолжали разговаривать часами.",
              en: "{{They kept on talking for hours.}}",
            },
            {
              ru: "Мы не можем дольше откладывать уплату.",
              en: "{{We can’t put off paying any longer.}}",
            },
            {
              ru: "Пожалуйста, избегайте прогулок по траве.",
              en: "{{Please avoid walking on the grass.}}",
            },
            {
              ru: "Я перестану работать в конце этого года.",
              en: "{{I will quit working at the end of this year.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          После некоторых английских глаголов можно употреблять <b>инфинитив</b> с частицей{" "}
          <b>to</b> или <b>герундий</b> без существенной разницы в значении. Другие глаголы требуют
          определённой формы.
        </p>

        <p>Рассмотрите следующие примеры:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He doesn’t **intend** __to disinherit/disinheriting__ his children.",
              ru: "Он не собирается оставить своих детей без наследства.",
            },
            {
              en: "I have omitted __to close__ the door.",
              ru: "Я забыл закрыть дверь.",
            },
            {
              en: "She **proposed** __sending__ a telegram.",
              ru: "Она предложила послать телеграмму.",
            },
            {
              en: "They had **neglected** __to cut/cutting__ the grass regularly.",
              ru: "Они пренебрегли регулярной стрижкой травы.",
            },
            {
              en: "In the afternoon it **started** __to snow/snowing__.",
              ru: "После полудня начал идти снег.",
            },
            {
              en: "We have **ceased** __to ask/asking__ them.",
              ru: "Мы перестали их просить.",
            },
            {
              en: "They **began** __to complain/complaining__ after a few days without heating.",
              ru: "Они начали жаловаться после нескольких дней без отопления.",
            },
            {
              en: "You **continue** __to spend/spending__ too much.",
              ru: "Ты продолжаешь тратить слишком много.",
            },
            {
              en: "I can no longer **delay** __sending__ that telegram.",
              ru: "Я не могу уже дольше задерживать отправку той телеграммы.",
            },
            {
              en: "He **attempted** __to get in__ through the window.",
              ru: "Он пытался войти через окно.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Перед Вами выражения, часто употребляемые в разговорной речи. Прочтите их внимательно
          вслух:
        </p>
        <VocabList
          items={[
            { en: "It’s all the same to me.", ru: "Мне все равно." },
            { en: "I won’t be a minute.", ru: "Сейчас вернусь." },
            { en: "Is that so?", ru: "В самом деле?" },
            { en: "For some reason or other.", ru: "По какой-то (неизвестной) причине." },
            { en: "This way, please.", ru: "Сюда, пожалуйста." },
            { en: "There’s no need for you to worry.", ru: "Вам не стоит беспокоиться." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Последнее упражнение этой части урока обобщает все новые правила. Переведите предложения
          на английский язык.
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Он начал двигаться к двери.",
              en: "{{He began to move/moving towards the door.}}",
            },
            {
              ru: "Она перестала встречаться (видеться) с ним.",
              en: "{{She has quit seeing him.}}",
            },
            {
              ru: "Дети начали петь, когда вошел их учитель.",
              en: "{{The children started to sing/singing when their teacher entered.}}",
            },
            {
              ru: "Нам следует избегать нанесения обиды другим людям.",
              en: "{{We should avoid hurting other people.}}",
            },
            {
              ru: "Я предлагаю выслать им это заявление.",
              en: "{{I suggest mailing the statement to them.}}",
            },
            {
              ru: "Он отрицал, что сказал это кому-нибудь.",
              en: "{{He denied having told it to anybody.}}",
            },
            {
              ru: "Вы собираетесь это продиктовать?",
              en: "{{Do you intend to dictate/dictating it?}}",
            },
            {
              ru: "Они продолжают посылать это по ошибочному адресу.",
              en: "{{They continue to send/sending it to the wrong address.}}",
            },
            {
              ru: "Мы отложили обед до тех пор, пока не закончили.",
              en: "{{We put off having dinner until we had finished.}}",
            },
            {
              ru: "Ты пренебрежительно отнёсся к ежедневному приёму таблеток.",
              en: "{{You have neglected to take/taking your pills every day.}}",
            },
            {
              ru: "Он обижен тем, что ему платят меньше, чем другим.",
              en: "{{He resents being paid less than the others.}}",
            },
            {
              ru: "Они будут пытаться разрушить взлетные полосы.",
              en: "{{They will attempt to destroy the runways.}}",
            },
            {
              ru: "Он забыл дать нам свой адрес.",
              en: "{{He has omitted to give us his address.}}",
            },
            {
              ru: "Невероятно, чтобы ты не помнил его имени!",
              en: "{{Fancy not remembering his name!}}",
            },
            {
              ru: "Можем ли мы еще откладывать контакт с ними?",
              en: "{{Can we delay contacting them any longer?}}",
            },
          ]}
        />
      </Group>
    </>
  );
}
