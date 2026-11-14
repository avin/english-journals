import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson22Part1() {
  return (
    <>
      <h2>УРОК 22. ЧАСТЬ ПЕРВАЯ</h2>
      <Group>
        <p>
          Выучите группу существительных банковской тематики. Внимательно читайте английские слова,
          тщательно отрабатывая их произношение:
        </p>
        <VocabList
          items={[
            { en: "account", ru: "счёт, банковский счёт" },
            { en: "cheque", ru: "чек" },
            { en: "instalment", ru: "очередной платёж" },
            { en: "loan", ru: "заём" },
            { en: "rate of interest", ru: "ставка процента" },
            { en: "coin", ru: "монета" },
            { en: "form", ru: "формуляр" },
            { en: "balance", ru: "сальдо, баланс" },
            { en: "withdrawal", ru: "снятие денег со счета" },
            { en: "deposit", ru: "вклад, депозит" },
            { en: "information", ru: "информация" },
          ]}
        />
      </Group>
      <Group>
        <p>Повторите слова ещё раз в другой последовательности:</p>
        <VocabList
          items={[
            { en: "withdrawal", ru: "снятие денег со счета" },
            { en: "coin", ru: "монета" },
            { en: "loan", ru: "заём" },
            { en: "account", ru: "счёт, банковский счёт" },
            { en: "deposit", ru: "вклад, депозит" },
            { en: "instalment", ru: "очередной платёж" },
            { en: "rate of interest", ru: "ставка процента" },
            { en: "information", ru: "информация" },
            { en: "cheque", ru: "чек" },
            { en: "form", ru: "формуляр" },
            { en: "balance", ru: "сальдо, баланс" },
          ]}
        />
      </Group>
      <Group>
        <p>Понаблюдайте за употреблением новых слов в предложениях. Не забывайте о произношении:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I have **an account** in this reliable bank.",
              ru: "У меня счёт в этом надёжном банке.",
            },
            {
              en: "Do you want money or **a cheque**?",
              ru: "Вы хотите деньги или чек?",
            },
            {
              en: "You can pay in **instalments**.",
              ru: "Вы можете заплатить в рассрочку.",
            },
            { en: "Can I get **a loan** here?", ru: "Я могу получить здесь заём?" },
            {
              en: "The **rate of interest** is high.",
              ru: "Ставка процента очень высока.",
            },
            { en: "Do you take **coins**?", ru: "Вы принимаете монеты?" },
            { en: "You need these **forms**.", ru: "Вам нужны эти формуляры." },
            { en: "This is useful **information**.", ru: "Это полезная информация." },
            {
              en: "Is my **balance** high enough?",
              ru: "Моё сальдо достаточно высоко?",
            },
            { en: "He made a **withdrawal**.", ru: "Он снял деньги со счета." },
            {
              en: "She makes weekly **deposits**.",
              ru: "Она делает вклады еженедельно.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Заполните пропуски в английских предложениях новыми словами. Затем прочтите предложения
          вслух:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Ставка процента повышается.",
              en: "The {{rate of interest}} is rising.",
            },
            { ru: "Для чего этот формуляр?", en: "What is this {{form}} for?" },
            {
              ru: "Сегодня я сниму деньги.",
              en: "I will make a {{withdrawal}} today.",
            },
            {
              ru: "Как давно Вы имеете счёт в банке?",
              en: "How long have you had an {{account}}?",
            },
            { ru: "Я дала ему чек.", en: "I gave him a {{cheque}}." },
            { ru: "Это мой первый вклад.", en: "This is my first {{deposit}}." },
            { ru: "Каково моё сальдо?", en: "What is my {{balance}}?" },
            { ru: "Нам нужно больше информации.", en: "We need more {{information}}." },
            { ru: "Этот заём нужен нам сегодня.", en: "We need this {{loan}} today." },
            { ru: "Это последний платёж.", en: "This is the last {{instalment}}." },
            {
              ru: "Он хочет обменять эти монеты.",
              en: "He wants to change these {{coins}}.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Проверьте, усвоили ли Вы новые слова. Переведите с русского на английский:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "очередной платёж", en: "{{instalment}}" },
            { ru: "монета", en: "{{coin}}" },
            { ru: "сальдо", en: "{{balance}}" },
            { ru: "снятие денег со счета", en: "{{withdrawal}}" },
            { ru: "формуляр", en: "{{form}}" },
            { ru: "вклад, депозит", en: "{{deposit}}" },
            { ru: "ставка процента", en: "{{rate of interest}}" },
            { ru: "счёт, банковский счёт", en: "{{account}}" },
            { ru: "чек", en: "{{cheque}}" },
            { ru: "информация", en: "{{information}}" },
            { ru: "заём", en: "{{loan}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            В английском языке есть много существительных, которые употребляются только в
            единственном числе и согласуются с глаголом также в форме единственного числа. В русском
            языке большая часть из них употребляется как в единственном, так и во множественном
            числе.
          </em>
        </p>
        <p>Познакомьтесь с этими существительными и их переводом на русский язык:</p>
        <VocabList
          items={[
            { en: "business", ru: "дело, бизнес" },
            { en: "furniture", ru: "мебель, обстановка" },
            { en: "progress", ru: "прогресс" },
            { en: "strength", ru: "сила, силы" },
            { en: "revenue", ru: "доход, доходы" },
            { en: "merchandise", ru: "товар, товары" },
            { en: "property", ru: "собственность" },
          ]}
        />
        <p>и уже известные Вам слова:</p>
        <VocabList
          items={[
            { en: "information", ru: "информация" },
            { en: "money", ru: "деньги" },
          ]}
        />
      </Group>
      <Group>
        <p>Проследите за употреблением этих существительных в предложениях:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Business** is good this year.",
              ru: "В этом году дела идут хорошо.",
            },
            { en: "The **furniture** was cheap.", ru: "Мебель была дешёвой." },
            {
              en: "Little **progress** was made.",
              ru: "Был сделан небольшой прогресс.",
            },
            { en: "Her **strength** was exhausted.", ru: "Её силы были исчерпаны." },
            { en: "The **revenue** is high enough.", ru: "Доход достаточно высокий." },
            { en: "This **merchandise** is ready.", ru: "Эти товары готовы." },
            {
              en: "They lost all their **property**.",
              ru: "Они потеряли всю свою собственность.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Вставьте изученные существительные в предложения. Работайте над произношением. Читайте
          английские предложения вслух:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Эта мебель новая?", en: "Is this {{furniture}} new?" },
            { ru: "Доходы выросли.", en: "The {{revenue}} has risen." },
            { ru: "У него много собственности?", en: "Has he got much {{property}}?" },
            {
              ru: "У него достаточно сил для этой работы?",
              en: "Has he enough {{strength}} for this work?",
            },
            {
              ru: "Мы имеем с ним много дел.",
              en: "We do much {{business}} with him.",
            },
            {
              ru: "Был достигнут большой прогресс?",
              en: "Has there been much {{progress}}?",
            },
            {
              ru: "Они купили товары со скидкой.",
              en: "They bought the {{merchandise}} at a discount.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь перейдём к группе новых глаголов. Запомните их три основные формы:</p>
        <p>
          <em>а) правильные:</em>
        </p>
        <VocabList
          items={[
            { en: "to cash — cashed — cashed", ru: "реализовать (чек)" },
            { en: "to borrow — borrowed — borrowed", ru: "одалживать (у кого-то)" },
            { en: "to fill in — filled in — filled in", ru: "заполнять" },
            { en: "to deposit — deposited — deposited", ru: "вкладывать, депонировать" },
            { en: "to call — called — called", ru: "называть, звать" },
            { en: "to learn — learned — learned", ru: "учиться" },
          ]}
        />
        <p>
          <em>б) неправильные:</em>
        </p>
        <VocabList
          items={[
            { en: "to withdraw — withdrew — withdrawn", ru: "изымать (из обращения)" },
            { en: "to lend — lent — lent", ru: "давать взаймы (кому-то)" },
          ]}
        />
      </Group>
      <Group>
        <p>Ознакомьтесь с их употреблением на примерах:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "She **cashed** the cheque.", ru: "Она реализовала чек." },
            { en: "He has **lent** us the money.", ru: "Он дал нам денег взаймы." },
            {
              en: "We **borrowed** less last year.",
              ru: "В прошлом году мы взяли в долг меньше.",
            },
            { en: "Have you **filled in** the form?", ru: "Вы заполнили формуляр?" },
            { en: "What did you **learn** yesterday?", ru: "Чему ты вчера научился?" },
            {
              en: "They **withdrew** all their money.",
              ru: "Они изъяли все свои деньги.",
            },
            { en: "How much have you **deposited**?", ru: "Сколько ты внёс?" },
            { en: "We **called** the cat John.", ru: "Мы назвали кота Джоном." },
            { en: "I have **cashed** it already.", ru: "Я это уже реализовал." },
            {
              en: "They **lent** us hardly anything.",
              ru: "Они почти ничего не дали нам взаймы.",
            },
            {
              en: "We have **borrowed** his tools.",
              ru: "Мы взяли взаймы его инструменты.",
            },
            { en: "I'm **learning** English.", ru: "Я учу английский." },
            {
              en: "They **filled** in many forms.",
              ru: "Они заполнили много формуляров.",
            },
            {
              en: "We have **withdrawn** nothing.",
              ru: "Мы ничего не сняли со счета.",
            },
            { en: "Did he **deposit** anything?", ru: "Он что-нибудь внёс?" },
            {
              en: "What have they **called** their child?",
              ru: "Как они назвали своего ребёнка?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Самостоятельно поработайте с новыми глаголами: выберите соответствующую форму для каждого
          английского предложения.
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Вы много хотите внести?", en: "Do you want to {{deposit}} much?" },
            { ru: "Ты это ещё не заполнила.", en: "You haven't {{filled}} it in yet." },
            {
              ru: "Мы получили от него в долг много денег.",
              en: "We have {{borrowed}} a lot of money from him.",
            },
            { ru: "Он охотно дал нам в долг.", en: "He gladly {{lent}} it to us." },
            { ru: "Ты научился летать?", en: "Have you {{learned}} to fly?" },
            { ru: "Что он тебе кричал?", en: "What did he {{call}} to you?" },
            {
              ru: "Используй этот формуляр для снятия денег со счёта.",
              en: "Use this form to {{withdraw}} money, please.",
            },
            {
              ru: "Ты уже реализовал этот чек?",
              en: "Have you {{cashed}} this cheque already?",
            },
            {
              ru: "Мы положили (внесли) деньги в банк.",
              en: "We have {{deposited}} money with the bank.",
            },
            {
              ru: "Он заполнил это вчера вечером.",
              en: "He {{filled}} it in last night.",
            },
            {
              ru: "Они взяли это в долг под высокий процент.",
              en: "They {{borrowed}} it at a high rate of interest.",
            },
            { ru: "Почему ты дал им в долг?", en: "Why have you {{lent}} it to them?" },
            {
              ru: "Позови меня, когда я буду тебе нужен.",
              en: "{{Call}} me when you need me.",
            },
            {
              ru: "Я сняла это со своего счёта.",
              en: "I have {{withdrawn}} it from my account.",
            },
            {
              ru: "Он ещё не научился петь.",
              en: "He hasn't {{learned}} to sing yet.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Назовите все три формы следующих глаголов:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            {
              ru: "изъять, снять",
              en: "{{to withdraw}} — {{withdrew}} — {{withdrawn}}",
            },
            { ru: "называть, звать", en: "{{to call}} — {{called}} — {{called}}" },
            { ru: "реализовать", en: "{{to cash}} — {{cashed}} — {{cashed}}" },
            { ru: "заполнять", en: "{{to fill in}} — {{filled in}} — {{filled in}}" },
            { ru: "учиться", en: "{{to learn}} — {{learned}} — {{learned}}" },
            {
              ru: "вкладывать, депонировать",
              en: "{{to deposit}} — {{deposited}} — {{deposited}}",
            },
            { ru: "давать в долг (кому-то)", en: "{{to lend}} — {{lent}} — {{lent}}" },
            {
              ru: "брать в долг (у кого-то), одалживать",
              en: "{{to borrow}} — {{borrowed}} — {{borrowed}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Вернёмся опять к форме глагола с окончанием <strong>-ing</strong>, который может
            выполнять функции существительного. Эта форма в английском именуется{" "}
            <strong>Gerund</strong>, по-русски <strong>герундий.</strong>
          </em>
        </p>
        <p>
          <em>
            Более подробную характеристику этой неличной формы глагола мы дадим позже, а сейчас
            несколько примеров её употребления и перевод на русский:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Smoking** is bad for you.",
              ru: "*Курение* вредно (досл.: плохо) для Вас.",
            },
            { en: "Is **flying** dangerous?", ru: "*Полёт* опасен?" },
            { en: "It has stopped **snowing**.", ru: "*Снег* перестал падать." },
            {
              en: "We saw them busy **repairing** the car.",
              ru: "Мы видели, что они были заняты *ремонтом* машины.",
            },
            {
              en: "Before **leaving** he wrote a short letter.",
              ru: "Перед *уходом* он написал краткое письмо.",
            },
            {
              en: "You can learn something by **doing** it.",
              ru: "Можно научиться чему-то, *делая (досл.: деланием)* это.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            <strong>Герундий</strong> - это неличная форма глагола, которая сочетает в себе свойства
            глагола и существительного. Герундий образуется от любого английского глагола путем
            прибавления к инфинитиву окончания <strong>-ing</strong> (совпадает с формой причастия
            настоящего времени). По значению герундий приближается к русскому отглагольному
            существительному. Рассмотрим признаки существительного у герундия.
          </em>
        </p>
        <p>
          <em>Как и существительное, герундий выполняет в предложении роль:</em>
        </p>
        <p>
          <em>1) подлежащего:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Walking** in the woods is nice.",
              ru: "*Прогулка* по лесу приятна. *Гуляние* по лесу приятно. (досл.)",
            },
            {
              en: "**Eating** too much is not good for you.",
              ru: "*Слишком много еды* нехорошо для Вас. *Переедание* нехорошо для Вас. (досл.)",
            },
          ]}
        />
        <p>
          <em>2) прямого дополнения:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "I like **reading**.", ru: "Я люблю *чтение.*" },
            { en: "She doesn't like **waiting**.", ru: "Она не любит *ожидания.*" },
          ]}
        />
        <p>
          <em>3) части составного именного сказуемого:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Reading is **knowing**.",
              ru: "1. Читать - значит *знать.* 2. Чтение - значит *знание.*",
            },
          ]}
        />
        <p>
          <em>В следующем уроке мы рассмотрим глагольные признаки герундия.</em>
        </p>
      </Group>
      <Group>
        <p>А теперь перейдём к новым словам. Читайте вслух, запоминая их русское значение:</p>
        <VocabList
          items={[
            { en: "prepared", ru: "готовый, приготовленный" },
            { en: "safe", ru: "безопасный" },
            { en: "present", ru: "присутствующий, теперешний, настоящий" },
            { en: "sure", ru: "уверенный (в записи произношения [ʃ] читается всегда мягко)" },
            { en: "previous", ru: "предыдущий" },
            { en: "risky", ru: "рискованный, опасный" },
          ]}
        />
      </Group>
      <Group>
        <p>Проанализируйте примеры их употребления в предложениях:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "We are **prepared** to pay cash.",
              ru: "Мы готовы заплатить наличными.",
            },
            {
              en: "Is it **safe** to deposit money with that bank?",
              ru: "Безопасно вкладывать деньги в тот банк?",
            },
            {
              en: "What is the **present** rate of interest?",
              ru: "Какие ставки процента в данный момент?",
            },
            {
              en: "Are you **sure** that your balance is high enough?",
              ru: "Вы уверены, что Ваше сальдо достаточно высокое?",
            },
            {
              en: "When was your **previous** withdrawal?",
              ru: "Когда Вы снимали деньги со счета в прошлый раз?",
            },
            {
              en: "Lending money to them is **risky**.",
              ru: "Давать им в долг деньги рискованно.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Заполните пропуски в английских предложениях новыми словами. Продолжайте работу над
          произношением:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Вы уверены, что у Вас здесь есть счёт?",
              en: "Are you {{sure}} you have an account here?",
            },
            {
              ru: "Мой предыдущий взнос был совсем небольшим.",
              en: "My {{previous}} deposit was quite small.",
            },
            {
              ru: "Ты готов принять чек?",
              en: "Are you {{prepared}} to take a cheque?",
            },
            { ru: "Этот заём очень рискованный.", en: "This loan is very {{risky}}." },
            {
              ru: "Чеки безопаснее, чем банкноты.",
              en: "Cheques are {{safer}} than bills.",
            },
            {
              ru: "Сальдо сейчас (досл.: настоящее сальдо) очень низкое.",
              en: "The {{present}} balance is very low.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Для лучшего усвоения выполните обратный перевод с русского на английский:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "уверенный", en: "{{sure}}" },
            { ru: "готовый, приготовленный", en: "{{prepared}}" },
            { ru: "рискованный", en: "{{risky}}" },
            { ru: "присутствующий, настоящий, теперешний", en: "{{present}}" },
            { ru: "безопасный", en: "{{safe}}" },
            { ru: "предыдущий", en: "{{previous}}" },
          ]}
        />
      </Group>
      <Group>
        <p>Переходим к теме множественного числа существительных.</p>
        <p>
          <em>
            Если перед существительным стоит числительное, обозначающее число больше единицы, то
            существительное употребляется во множественном числе, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "We waited for __one__ and __a half__ **__hours__**.",
              ru: "Мы ждали *полтора часа.*",
            },
            {
              en: "They have lived here for __three__ **__years__**.",
              ru: "Они живут здесь *три года.*",
            },
            { en: "He is __ten__ **years** old.", ru: "Ему *десять лет.*" },
          ]}
        />
        <p>
          <em>
            Если речь идёт о нескольких предметах, существительное употребляется во множественном
            числе, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "In that accident they lost their **lives**.",
              ru: "В том происшествии они погибли (досл.: лишились своих *жизней*).",
            },
            {
              en: "We all drove our own **cars**.",
              ru: "Мы все ехали на своих собственных *машинах.*",
            },
            {
              en: "We all bought our own **tickets**.",
              ru: "Мы все купили свои собственные *билеты.*",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Рассмотрим глагольные признаки <strong>герундия.</strong>
          </em>
        </p>
        <p>
          <em>
            1. Герундий, как и все формы глагола, определяется наречием (а не прилагательным):
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He likes **driving fast**.",
              ru: "Он любит водить (досл.: вождение) *быстро.* (водить как? быстро)",
            },
            {
              en: "You can help by **listening quietly**.",
              ru: "Ты можешь помочь, если будешь слушать тихо (досл.: *слушанием тихо*). (слушать как? тихо)",
            },
          ]}
        />
        <p>
          <em>2. Ему в предложении может сопутствовать обстоятельство:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "She likes reading **in the evening**.",
              ru: "Ей нравится читать (досл.: чтение) *вечером.*",
            },
            {
              en: "He likes smoking **after dinner**.",
              ru: "Ему нравится курить (досл.: курение) *после обеда.*",
            },
          ]}
        />
        <p>
          <em>3. Герундий требует после себя такого же дополнения, как и глагол:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I like **driving** __a fast car__.",
              ru: "Мне нравится водить *быстрый автомобиль.*",
            },
            {
              en: "She likes **reading** __a good book__.",
              ru: "Ей нравится читать *хорошую книгу.*",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>Формы герундия употребляются также:</em>
        </p>
        <p>
          <em>
            1) после предлогов, имеющих обстоятельственное значение: <strong>after</strong> после;{" "}
            <strong>on (upon)</strong> после, по; <strong>before</strong> до, перед;{" "}
            <strong>by</strong> со значением путем, при помощи; <strong>without</strong> без, не;{" "}
            <strong>for</strong> для, за; <strong>in</strong> в; <strong>instead of</strong> вместо:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "__After__ **writing** a letter he left.",
              ru: "После написания письма он вышел.",
            },
            {
              en: "He spoke __without__ **looking** at me.",
              ru: "Он разговаривал, *не глядя* на меня.",
            },
          ]}
        />
        <p>
          <em>2) после некоторых глаголов:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "They __stopped__ **working** after a few hours.",
              ru: "Они *прекратили* работу через несколько часов.",
            },
            { en: "Do you __like__ **swimming**?", ru: "Тебе *нравится* плаванье?" },
          ]}
        />
        <p>
          <em>3) в некоторых конструкциях:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**It is no use talking** to him.",
              ru: "*Нет смысла* разговаривать с ним.",
            },
            {
              en: "The book **is worth reading**.",
              ru: "Книга *стоит того*, чтобы ее читали (досл.: чтения).",
            },
          ]}
        />
        <p>
          В следующих уроках курса мы подробно остановимся на всех случаях употребления герундия.
        </p>
      </Group>
      <Group>
        <p>
          Последнее упражнение этой части урока является повторением всего материала. Переведите с
          русского на английский:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Мы получили деньги после заполнения формуляров.",
              en: "{{After filling in the forms we got the money.}}",
            },
            {
              ru: "Эта информация достоверна.",
              en: "{{This information is reliable.}}",
            },
            {
              ru: "Я видел, что он был занят уборкой квартиры (досл.: комнаты).",
              en: "{{I saw him busy cleaning the room.}}",
            },
            { ru: "Ты позовёшь моего брата?", en: "{{Will you call my brother?}}" },
            {
              ru: "Вы можете за это заплатить в рассрочку.",
              en: "{{You can pay for it in instalments.}}",
            },
            {
              ru: "Мне нравится иметь с ним дело.",
              en: "{{I like doing business with him.}}",
            },
            {
              ru: "Мы все пользовались своими собственными велосипедами.",
              en: "{{We all used our own bicycles.}}",
            },
            {
              ru: "Ты уверен, что одолжить им деньги рискованно?",
              en: "{{Are you sure that lending them money is risky?}}",
            },
            { ru: "Легко сделать вклад.", en: "{{Making a deposit is easy.}}" },
            {
              ru: "Ты знаешь настоящий процент?",
              en: "{{Do you know the present rate of interest?}}",
            },
            {
              ru: "Ты можешь сделать это путем продажи своей собственности.",
              en: "{{You can do it by selling your property.}}",
            },
            { ru: "Я не люблю брать в долг.", en: "{{I don't like borrowing.}}" },
            {
              ru: "Сколько людей умерло (досл.: лишилось своих жизней)?",
              en: "{{How many people lost their lives?}}",
            },
            {
              ru: "У меня здесь счёт уже 10 лет.",
              en: "{{I have had an account here for ten years now.}}",
            },
            {
              ru: "Он реализовал этот чек полтора месяца назад.",
              en: "{{He cashed the cheque one and a half months ago.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>В заключение ещё одно упражнение на произношение одинаковых звуков. Читаем построчно:</p>
        <p>
          cash - bank - balance - stamp - lamp
          <br />
          lend - cheque - left - twelve - engine
          <br />
          trouble - struggle - cut - but - sun
          <br />
          disease - previous - scene - seen - been
        </p>
      </Group>
    </>
  );
}
