import { EnLine } from "@/components/common/EnLine/EnLine";
import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function AdvancedLesson02Part1() {
  return (
    <>
      <p>Урок начнем с повторения слов и грамматики.</p>
      <Group>
        <p>
          <strong>A.</strong> Дополните английские предложения недостающими словами:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Эти ремни безопасности надежны.",
              en: "These {{seat-belts}} are reliable.",
            },
            {
              ru: "Сколько пассажиров может перевезти этот рейсовый самолет?",
              en: "How many passengers can this {{airliner}} carry?",
            },
            {
              ru: "Горит кабина пилота.",
              en: "The {{cockpit}} is on fire.",
            },
            {
              ru: "Самолет не может взлететь, так как его правое крыло повреждено.",
              en: "The plane cannot take off because its right {{wing}} is damaged.",
            },
            {
              ru: "Самолет заходит на посадку.",
              en: "The plane is making a {{landing}}.",
            },
            {
              ru: "На прошлой неделе был угнан еще один самолет.",
              en: "Last week another plane was {{hijacked}}.",
            },
            {
              ru: "Самолет разбился через несколько секунд после старта.",
              en: "The plane {{crashed}} within a few seconds of taking off.",
            },
            {
              ru: "Я надеюсь, что найду кого-нибудь для присмотра за детьми.",
              en: "I hope I'll find someone to {{look after}} my children.",
            },
            {
              ru: "Не садись в этот поезд.",
              en: "Don't {{board}} this train.",
            },
            {
              ru: "Мы должны были произвести вынужденную посадку.",
              en: "We had to make a {{forced landing}}.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>B.</strong> В очередном упражнении повторим употребление определенного артикля
          the. Не забывайте, что существуют выражения, в которых определенный артикль не
          используется. Дополните предложения недостающими словами:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Чем раньше я приму решение, тем лучше.",
              en: "The sooner I make the decision {{the better}}.",
            },
            {
              ru: "Ты мне надоела со своими извинениями.",
              en: "I've {{lost all patience}} with you and your excuses.",
            },
            {
              ru: "Наша армия обратила врага в бегство.",
              en: "The enemy was {{put to flight}} by our army.",
            },
            {
              ru: "Поступить на армейскую службу (досл.: в армию) — это не лучшая мысль.",
              en: "Joining the army isn't a good idea.",
            },
            {
              ru: "Вы много работаете за счет своего здоровья.",
              en: "You work hard {{at the expense of}} your health.",
            },
            {
              ru: "Он знает этот предмет от начала до конца.",
              en: "He knows the subject from {{beginning to end}}.",
            },
            {
              ru: "Я знаю, что на карту поставлено много денег.",
              en: "I know that a lot of money is {{at stake}}.",
            },
            {
              ru: "Сейчас модно посылать детей в дорогие частные школы.",
              en: "Now {{it's the fashion}} to send children away to expensive private schools.",
            },
            {
              ru: "Лекция будет прочитана в присутствии королевы.",
              en: "The lecture will be given {{in the presence of}} the Queen.",
            },
            {
              ru: "По случаю восемнадцатилетия родители купят ему автомобиль.",
              en: "{{On the occasion of his eighteenth birthday his parents will buy him a car.}}",
            },
          ]}
        />
      </Group>

      <Group>
        <p>Теперь изучим новые слова. Читайте громко и выразительно:</p>
        <VocabList
          items={[
            { en: "personal details", ru: "личные данные" },
            { en: "marital status", ru: "семейное положение" },
            { en: "to award", ru: "присуждать, награждать" },
            { en: "major", ru: "главный, важнейший" },
            { en: "contribution", ru: "вклад" },
            { en: "development", ru: "развитие" },
            { en: "to supervise", ru: "заведовать, надзирать, руководить" },
            { en: "to raise", ru: "собирать (деньги)" },
            { en: "to maintain", ru: "поддерживать, утверждать" },
            { en: "relations", ru: "отношения, контакты" },
          ]}
        />
      </Group>
      <Group>
        <p>Приведем примеры их употребления в предложениях:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "We don't know his **personal details**.",
              ru: "Мы не знаем его *личных данных*.",
            },
            {
              en: "His **marital status** still remains unknown.",
              ru: "Его *семейное положение* остается неизвестным.",
            },
            {
              en: "That actor is likely **to be awarded** an Oscar.",
              ru: "Этот актер, вероятно, *будет награжден* Оскаром.",
            },
            {
              en: "The house needs **major** repairs.",
              ru: "Этот дом нуждается в *капитальном* ремонте.",
            },
            {
              en: "He made an important **contribution** to the success of the team.",
              ru: "Он внес значительный *вклад* в успех команды.",
            },
            {
              en: "Your contribution to the **development** of the school is unquestionable.",
              ru: "Твой вклад в *развитие* школы несомненен.",
            },
            {
              en: "Is he the right man **to supervise** such a big undertaking?",
              ru: "Он подходящий человек, чтобы *руководить* таким большим предприятием?",
            },
            {
              en: "We're **raising** money for the needy.",
              ru: "Мы *собираем* деньги для нуждающихся.",
            },
            {
              en: "They **maintain** that the Earth is flat.",
              ru: "Они *утверждают*, что Земля плоская.",
            },
            {
              en: "The **relations** between these two nations are very good.",
              ru: "*Отношения* между этими двумя народами очень хорошие.",
            },
          ]}
        />
      </Group>

      <Group>
        <p>А вот очередные новые слова. Читайте их вслух и познакомьтесь с их переводом:</p>
        <VocabList
          items={[
            { en: "to be in charge of", ru: "руководить (кем-то, чем-то), стоять во главе" },
            { en: "additional", ru: "дополнительный, еще один" },
            { en: "fluent", ru: "гладкий, плавный, беглый (о речи)" },
            { en: "working knowledge", ru: "основные знания, основы" },
            { en: "parachuting", ru: "парашютный спорт" },
            { en: "hang-gliding", ru: "планеризм" },
            { en: "currently", ru: "в настоящее время" },
            { en: "to conduct", ru: "проводить" },
            { en: "research", ru: "исследования (научные)" },
            { en: "related to", ru: "связанный с" },
            { en: "dissertation", ru: "диссертация" },
          ]}
        />
      </Group>
      <Group>
        <p>Приведем примеры их использования в предложениях:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Who's **in charge of** the project?",
              ru: "Кто *руководит* этим проектом?",
            },
            {
              en: "This is an **additional** reason why we refuse to cooperate with them.",
              ru: "Это *еще одна* причина, по которой мы отказываемся сотрудничать с ними.",
            },
            {
              en: "He speaks **fluent** French and Italian.",
              ru: "Он *бегло* говорит по-французски и по-итальянски.",
            },
            {
              en: "I'm **fluent** in English and have a **working knowledge** of German.",
              ru: "Я *бегло* говорю по-английски и владею *основами* немецкого.",
            },
            {
              en: "We're not interested in **parachuting**.",
              ru: "Мы не интересуемся *парашютным спортом*.",
            },
            {
              en: "**Hang-gliding** is exciting.",
              ru: "*Планеризм* — захватывающий спорт.",
            },
            {
              en: "**Currently** we don't want to make any changes.",
              ru: "*Сейчас* мы не хотим ничего менять.",
            },
            {
              en: "The institute has no money **to conduct** new **research**.",
              ru: "Институт не имеет денег, чтобы *проводить* новые *исследования*.",
            },
            {
              en: "When do you start your **research**?",
              ru: "Когда ты начинаешь свои *исследования*?",
            },
            {
              en: "It took me five years to write my **dissertation**.",
              ru: "*Написание диссертации* заняло у меня пять лет.",
            },
            {
              en: "Do you have questions **related to** this matter?",
              ru: "У Вас есть вопросы *по этому делу*?",
            },
          ]}
        />
      </Group>

      <Group>
        <p>
          Новые слова и выражения используем в тексте <strong>биографии</strong>. Прочтите его
          внимательно:
        </p>
        <div>
          <p>
            <strong>Curriculum Vitae</strong>
          </p>
          <p>
            <strong>John Brown</strong>
          </p>
          <p>
            <strong>Personal details</strong>
          </p>
          <p>
            <strong>Name:</strong> John Brown
          </p>
          <p>
            <strong>Date of birth:</strong> 20 March 1967
          </p>
          <p>
            <strong>Address:</strong> 20 Princess Street
            <br />
            Northampton BH1 1DW
          </p>
          <p>
            <strong>Marital status:</strong> Married
          </p>
          <p>
            <strong>Telephone:</strong> (052) 62743892
          </p>
          <p>
            <strong>Education:</strong>
            <br />
            1986-1991: Cambridge University; awarded a master&apos;s degree in Social Science — July
            1991.
          </p>
          <p>
            <strong>Experience:</strong>
            <br />
            Worked in a school for handicapped children of all ages (Paris). Made major
            contributions to the organization and development of the school. Supervised the raising
            of money for children in need. Maintained close relations with other schools of this
            type.
            <br />
            1993-present: Voluntary social worker at local schools in Northampton. In charge of
            informal groups involved in voluntary social work.
          </p>
          <p>
            <strong>Additional:</strong>
            <br />
            <EnLine
              text={
                "{{Travelled}} in France. {{Fluent}} in {{French}}, with working knowledge of Italian."
              }
            />
            <br />
            Interested in parachuting and hang-gliding.
          </p>
          <p>
            <strong>Special qualifications:</strong>
            <br />
            Currently conducting research related to my dissertation.
          </p>
        </div>
        <p>Переведем этот текст на русский язык:</p>
        <div>
          <p>
            <strong>Краткая биография</strong>
          </p>
          <p>
            <strong>Джон Браун</strong>
          </p>
          <p>
            <strong>Личные данные</strong>
          </p>
          <p>
            <strong>Дата рождения:</strong> 20 марта 1967
          </p>
          <p>
            <strong>Адрес:</strong> Принцесс Стрит, 20
            <br />
            Нортхэмптон BH1 1DW
          </p>
          <p>
            <strong>Семейное положение:</strong> женат
          </p>
          <p>
            <strong>Телефон:</strong> (052) 62743892
          </p>
          <p>
            <strong>Образование 1986-1991:</strong> Кембриджский Университет, степень магистра в
            области общественных наук — июль 1991.
          </p>
          <p>
            <strong>Опыт работы:</strong> Работал в школе для неполноценных детей разных возрастов
            (Париж). Сделал большой вклад в организацию и развитие школы. Руководил сбором денег для
            нуждающихся детей. Поддерживал тесные связи с другими школами такого типа.
          </p>
          <p>
            <strong>1993 — по настоящее время:</strong> Работник социальной службы местных школ
            Нортхэмптона. Руковожу неформальными группами, участвующими в общественной работе.
          </p>
          <p>
            <strong>Дополнительная информация:</strong> Путешествовал по Франции. Бегло говорю
            по-французски, читаю по-итальянски. Увлекаюсь парашютным спортом и планеризмом.
          </p>
          <p>
            <strong>Особые навыки:</strong> В настоящее время выполняю исследования, связанные со
            своей диссертацией.
          </p>
        </div>
      </Group>
      <Group>
        <p>Теперь самостоятельно дополните английские предложения недостающими новыми словами:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Обращаясь за этой работой, ты должен представить как можно больше своих личных данных.",
              en: "When applying for this job you must give as many {{personal details}} as possible.",
            },
            {
              ru: "Что мы знаем о его семейном положении?",
              en: "What do we know about his {{marital status}}?",
            },
            {
              ru: "Какой университет присвоил тебе эту степень?",
              en: "Which university {{awarded}} you the degree?",
            },
            {
              ru: "Это один из главных городов этой страны.",
              en: "This is one of the {{major}} cities in this country.",
            },
            {
              ru: "Какой вклад ты хотел бы внести?",
              en: "What {{contribution}} would you like to make?",
            },
            {
              ru: "Мой прогресс в языке сейчас очень медленный.",
              en: "My language {{development}} is very slow now.",
            },
            {
              ru: "Мы не должны позволить ей руководить этой работой.",
              en: "We shouldn't let her {{supervise}} this work.",
            },
            {
              ru: "Я не думаю, что вы соберете достаточное количество денег для того, чтобы решить все проблемы, с которыми сейчас столкнулась школа.",
              en: "I don't think you'll {{raise}} enough money to solve all problems the school is facing now.",
            },
            {
              ru: "Полиции не удалось поддержать порядок во время матча.",
              en: "The police failed to {{maintain}} order during the match.",
            },
            {
              ru: "Мы не имеем другого выхода, кроме как установить дружественные отношения с этой страной.",
              en: "We have no choice but to establish friendly {{relations}} with this country.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Дополните английские предложения новыми словами второй группы:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Кто здесь руководитель?", en: "Who is {{in charge}} here?" },
            {
              ru: "Нам не нужны дополнительные доказательства, чтобы обвинить его в совершении преступления.",
              en: "We don't need any {{additional}} evidence to accuse him of committing the crime.",
            },
            {
              ru: "Я бегло говорю по-английски, но по-прежнему делаю ошибки.",
              en: "I speak {{fluent}} English, but I still make errors.",
            },
            {
              ru: "Знание основ испанского языка позволяет мне общаться в повседневных ситуациях.",
              en: "My {{working knowledge}} of Spanish allows me to communicate in everyday situations.",
            },
            {
              ru: "Я с детства интересуюсь парашютным спортом.",
              en: "I've been interested in {{parachuting}} since childhood.",
            },
            {
              ru: "Это правда, что ты хочешь заняться планеризмом?",
              en: "Is it true that you want to take up {{hang-gliding}}?",
            },
            {
              ru: "В настоящее время мы хотим получить как можно большую прибыль.",
              en: "{{Currently}} we want to make as much profit as possible.",
            },
            {
              ru: "Правительство сейчас проводит кампанию по телевидению против курения.",
              en: "The government is now {{conducting}} an anti-smoking campaign on television.",
            },
            {
              ru: "Эти исследования очень дорогие.",
              en: "This {{research}} is very expensive.",
            },
            {
              ru: "Жаль, что ты не хочешь писать диссертацию.",
              en: "It's a pity you don't want to write a {{dissertation}}.",
            },
          ]}
        />
      </Group>
      <p>
        Повторим вкратце глаголы и выражения, которые могут сочетаться с инфинитивом и герундием.
        Представим две группы глаголов и выражений:
      </p>
      <ExerciseSection title="ГРУППА I">
        <Group>
          <div>
            <p>
              <em>
                Значение выражения связано с использованием соответствующей формы — инфинитива или
                герундия.
              </em>
            </p>
          </div>
          <p>Вот важнейшие глаголы этого типа вместе с примерами предложений:</p>
          <p>
            <strong>Used to</strong>
          </p>
          <TransExercise
            direction="en-ru"
            items={[
              {
                en: "I **used to** __live here.__",
                ru: "Я когда-то здесь *жил*.",
              },
              {
                en: "I am **used** (accustomed) to __living here.__",
                ru: "Я привык *жить* здесь.",
              },
              {
                en: "I'll never get **used to** getting up so early in the morning.",
                ru: "Я никогда не привыкну вставать так рано утром.",
              },
            ]}
          />
          <p>
            Словосочетание <strong>to be/get used to</strong> можно заменить выражением{" "}
            <strong>to be/get accustomed to</strong>.
          </p>
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          <strong>Regret</strong>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I **regret** __to tell__ you.",
              ru: "С сожалением я *говорю* тебе.",
            },
            {
              en: "I **regret** __telling__ you.",
              ru: "Я жалею, что *сказал* тебе.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>Forget</strong>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He **forgot** __to bring__ the book.",
              ru: "Он забыл *принести* книгу.",
            },
            {
              en: "He **forgot** __bringing__ the book with him.",
              ru: "Он забыл, что *принес* книгу.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>Remember</strong>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Did you **remember** __to lock__ the door?",
              ru: "Помнишь ли ты о том, чтобы *закрыть* дверь на ключ?",
            },
            {
              en: "I **remember** __locking__ the door.",
              ru: "Я помню, что *закрыл* дверь на ключ.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>Stop</strong>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He **stopped** __to listen__ to me.",
              ru: "Он остановился, чтобы меня *послушать*.",
            },
            {
              en: "He **stopped** __listening__ to me.",
              ru: "Он перестал меня *слушать*.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>Help</strong>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I couldn't **help** __(to) drive__ the car.",
              ru: "Я не мог помочь *вести* этот автомобиль.",
            },
            {
              en: "I couldn't **help** __driving__ the car.",
              ru: "Я не мог удержаться, чтобы *не сесть* за руль (этого) автомобиля.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>Go on</strong>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He **went on** __to describe__ the picture.",
              ru: "Он перешел к *описанию* картины.",
            },
            {
              en: "He **went on** __describing__ the picture.",
              ru: "Он продолжал *описание* картины.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>Try</strong>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Try** __to talk__ to him. It's not easy.",
              ru: "*Попробуй* *поговорить* с ним. Это нелегко.",
            },
            {
              en: "**Try** __talking__ to him. It will be a great experience.",
              ru: "*Попробуй* *поговорить* с ним. Это будет великолепный опыт.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>Need</strong>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I **need** __to talk__ to you.",
              ru: "Мне нужно с тобой *поговорить*.",
            },
            {
              en: "My car **needs** __repairing__.",
              ru: "Мой автомобиль *нуждается* в ремонте.",
            },
          ]}
        />
      </Group>

      <Group>
        <p>
          Похоже ведут себя глаголы <strong>want</strong> и <strong>deserve</strong>, например:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He **wants** __to be__ our leader.",
              ru: "Он хочет *быть* нашим лидером.",
            },
            {
              en: "My pen **wants** __filling__.",
              ru: "Моя ручка *нуждается в заправке*.",
            },
            {
              en: "He **deserves** __to work__ here.",
              ru: "Он заслуживает того, *чтобы работать* здесь.",
            },
            {
              en: "The argument **deserves** __discussing__.",
              ru: "Аргумент заслуживает *обсуждения*.",
            },
          ]}
        />
        <p>
          <strong>Внимание!</strong> Причастие настоящего времени в этом случае может быть заменено
          конструкцией <strong>to be + </strong>
          <em>причастие прошедшего времени</em>.
        </p>
        <p>
          My car needs <strong>repairing</strong>. = My car needs <strong>to be repaired</strong>.
        </p>
        <p>Эти формы взаимозаменяемы.</p>
      </Group>
      <Group>
        <p>
          <strong>To be sorry</strong>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**I'm sorry** to __interrupt__ you.",
              ru: "Извините, что я прерываю Вас. *(извините, но я должен это сделать)*",
            },
            {
              en: "**I'm sorry** for __interrupting__ you.",
              ru: "Извините, что прервал Вас. *(я переживаю, сожалею по этому поводу)*",
            },
          ]}
        />
      </Group>
      <Group>
        <div>
          <p>
            <em>
              Глаголы <strong>to dread, to hate, to like, to love, to prefer</strong> употребляются
              для описания конкретного случая, и в этом контексте они употребляются с инфинитивом.
            </em>
          </p>
          <p>
            <em>
              Если же они обозначают действие вообще или действие, происходящее в данный момент,
              после них используется герундий.
            </em>
          </p>
        </div>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I **dread** __to think__ what has happened to him.",
              ru: "Я боюсь подумать о том, что с ним случилось. *(= конкретное действие)*",
            },
            {
              en: "I **dread** __going__ to the dentist.",
              ru: "Я боюсь ходить к дантисту. *(действие вообще)*",
            },
          ]}
        />
      </Group>
      <ExerciseSection title="ГРУППА II">
        <Group>
          <div>
            <p>
              <em>
                После некоторых глаголов может использоваться и инфинитив, и герундий, при этом
                выражение не меняет своего значения. К этим глаголам относятся:{" "}
                <strong>to begin, to start, to continue.</strong>
              </em>
            </p>
          </div>
          <p>
            <strong>I begin</strong> <em>to work</em> at eight o&apos;clock. ={" "}
            <strong>I begin</strong> <em>working</em> at eight o&apos;clock.
          </p>
          <div>
            <p>
              <em>
                Герундий не может использоваться с этими глаголами, если они сами употреблены в
                форме длительного времени.
              </em>
            </p>
          </div>
          <p>
            He&apos;s beginning <s>working</s>. <em>(неправильное предложение)</em>
          </p>
          <p>
            He&apos;s beginning to work. <em>(правильное предложение)</em>
          </p>
          <div>
            <p>
              <em>
                В таких случаях после этих глаголов следует использовать <strong>инфинитив</strong>.
              </em>
            </p>
          </div>
        </Group>
      </ExerciseSection>

      <Group>
        <p>
          Дополните предложения недостающими словами, используя герундий и инфинитив соответствующих
          глаголов:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Я сожалею, что был с ним так невежлив.",
              en: "{{I regret being so impolite to him.}}",
            },
            {
              ru: "Я никогда не привыкну работать в субботу.",
              en: "{{I'll never get used (get accustomed) to working on Saturday.}}",
            },
            {
              ru: "Не забудь повести Петю к врачу.",
              en: "{{Don't forget to take Peter to the doctor.}}",
            },
            {
              ru: "Пожалуйста, продолжай читать; этот рассказ такой захватывающий.",
              en: "{{Please, go on reading; the story is so exciting.}}",
            },
            {
              ru: "Мои туфли следует почистить.",
              en: "{{My shoes need polishing.}}",
            },
            {
              ru: "Я посещал уроки французского, когда учился в начальной школе.",
              en: "{{I used to take French lessons when I was at primary school.}}",
            },
            {
              ru: "Я никогда не перестану о ней думать.",
              en: "{{I'll never stop thinking about her.}}",
            },
            {
              ru: "Я не могу помочь Вам в сборе денег для нуждающихся.",
              en: "{{I can't help you (to) raise money for the needy.}}",
            },
            {
              ru: "Когда ты закончишь делать домашнюю работу, займись уборкой (досл.: перейди к уборке) квартиры.",
              en: "{{When you've finished doing your homework, go on to clean up the flat.}}",
            },
            {
              ru: "Я боюсь подумать о том, как он поведет себя, когда мы ему скажем о том, что его жена погибла в автокатастрофе.",
              en: "{{I dread to think how he'll behave when we tell him that his wife was killed in a car accident.}}",
            },
            {
              ru: "Мне жаль, что я доставил Вам так много хлопот.",
              en: "{{I'm sorry for causing you so much trouble.}}",
            },
            {
              ru: "Даже в субботу я предпочитаю работать, а не оставаться дома.",
              en: "{{Even on Saturday I prefer working to staying at home.}}",
            },
            {
              ru: "Начинает идти снег. Я не могу в это поверить.",
              en: "{{It's beginning to snow. I can't believe it.}}",
            },
            {
              ru: "Я люблю с ней танцевать.",
              en: "{{I love dancing with her.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          А теперь упражнения на произношение. Обратите внимание на сокращенную форму слова{" "}
          <strong>will</strong>:
        </p>
        <p>I&apos;ll; you&apos;ll; he&apos;ll; she&apos;ll; it&apos;ll; we&apos;ll; they&apos;ll</p>
        <p>
          Отрицательная форма <strong>will + not</strong> сокращается до <strong>won&apos;t</strong>
          . При произнесении <strong>won&apos;t</strong> следует отличать от <strong>want</strong>.
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "**I won't go.**", ru: "Я не пойду." },
            { en: "**I want to go.**", ru: "Я хочу пойти." },
          ]}
        />
        <p>
          Поупражняйтесь в использовании сокращенных форм <strong>&apos;ll</strong> и{" "}
          <strong>won&apos;t</strong> в следующих предложениях:
        </p>
        <ul>
          <li>I&apos;ll never do that.</li>
          <li>Who&apos;ll help me?</li>
          <li>She&apos;ll prepare dinner.</li>
          <li>
            She <strong>won&apos;t</strong> buy it.
          </li>
          <li>What&apos;ll happen to them?</li>
          <li>
            We <strong>won&apos;t</strong> go there.
          </li>
          <li>They&apos;ll tell us.</li>
          <li>You&apos;ll drive a car.</li>
        </ul>
      </Group>
    </>
  );
}
