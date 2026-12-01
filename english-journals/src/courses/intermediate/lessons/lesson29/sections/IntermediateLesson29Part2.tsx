import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function IntermediateLesson29Part2() {
  return (
    <>
      <h2>УРОК 29. ЧАСТЬ ВТОРАЯ</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>
            Дополните английские предложения одним из следующих слов: 1. holidays　2. trip　3.
            number　4. display　5. second-hand　6. delay　7. occasion　8. birthday　9.
            opportunity　10. patience　11. absence　12. presence
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Я не узнал ее тогда (*досл.:* в том случае).",
                en: "I didn’t recognize her on that {{occasion}}.",
              },
              {
                ru: "Он не сделал бы такого в присутствии своих родителей.",
                en: "He wouldn’t do such a thing in his parents’ {{presence}}.",
              },
              {
                ru: "Отпуск закончился слишком быстро.",
                en: "The {{holidays}} were over all too soon.",
              },
              {
                ru: "Она никогда не имела возможности встретиться с ним.",
                en: "She has never had an {{opportunity}} to meet him.",
              },
              {
                ru: "Не можешь ли ты проявить немного больше терпения?",
                en: "Can’t you show a bit more {{patience}}?",
              },
              {
                ru: "Есть ли (какой-то) риск при покупке подержанного автомобиля?",
                en: "Is there a risk in buying a {{second-hand}} car?",
              },
              {
                ru: "Он не может быть привлечен к ответственности за вещи, которые случились в его отсутствие.",
                en: "He cannot be held responsible for the things that happened during his {{absence}}.",
              },
              {
                ru: "День рождения моей мамы в июне.",
                en: "My mother’s {{birthday}} is in June.",
              },
              {
                ru: "В витрине магазина была привлекательная выставка.",
                en: "There was an attractive {{display}} in the shop window.",
              },
              {
                ru: "Задержка сделала их нетерпеливыми.",
                en: "The {{delay}} made them impatient.",
              },
              {
                ru: "Несколько моих друзей были уволены.",
                en: "A {{number}} of my friends have been fired.",
              },
              {
                ru: "Не присоединишься ли ты к нам в нашем следующем путешествии?",
                en: "Won’t you join us on our next {{trip}}?",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>Дополните английские предложения недостающими словами:</p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Он разговаривал с нами по-дружески.",
                en: "He spoke to us in a {{friendly}} manner.",
              },
              {
                ru: "Чей номер ты собираешься набирать?",
                en: "Whose number are you going to {{dial}}?",
              },
              {
                ru: "Время от времени он ездит на рыбалку.",
                en: "He goes fishing {{occasionally}}.",
              },
              {
                ru: "Профсоюз посоветовал нам не бастовать.",
                en: "The trade union has advised us not to {{strike}}.",
              },
              {
                ru: "Позднее, чем я думал: мои часы отстают.",
                en: "It’s later than I thought: my watch {{is slow}}.",
              },
              {
                ru: "Мы начнем ровно в три часа дня.",
                en: "We will start at 3 p.m. {{sharp}}.",
              },
              {
                ru: "Я боюсь, что это невозможно исправить.",
                en: "I’m afraid it cannot be {{mended}}.",
              },
              { ru: "Цифровые часы точные.", en: "{{Digital}} watches are accurate." },
              { ru: "Ее голос звучал устало.", en: "Her voice {{sounded}} tired." },
              {
                ru: "Осталось немного времени: твои часы спешат.",
                en: "There is some time left: your clock {{is fast}}.",
              },
              { ru: "Назначена ли уже дата?", en: "Has a date been {{fixed}} yet?" },
              {
                ru: "Звонит телефон. Ты ответишь?",
                en: "The telephone is {{ringing}}. Will you answer it?",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          Переведите предложения на английский язык, используя знания, полученные в нашем курсе:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Некоторое время они стояли, глядя на картины.",
              en: "{{For some time they stood looking at the paintings.}}",
            },
            {
              ru: "Мы узнали его как человека, которого видели раньше.",
              en: "{{We recognized him as the man we had seen earlier.}}",
            },
            {
              ru: "Они ходят в кино раз в неделю.",
              en: "{{They go to the cinema once a week.}}",
            },
            {
              ru: "Луна движется вокруг Земли.",
              en: "{{The Moon moves round the Earth.}}",
            },
            { ru: "Они владеют большим количеством земли.", en: "{{They possess lots of land.}}" },
            {
              ru: "Мы сидели и курили до очень позднего вечера.",
              en: "{{We sat smoking until very late in the evening.}}",
            },
            {
              ru: "Мы решили немедленно провести обследование нашего ребенка.",
              en: "{{We decided to have our child examined immediately.}}",
            },
            {
              ru: "Она читает, по крайней мере, одну книгу в неделю.",
              en: "{{She reads at least one book a week.}}",
            },
            {
              ru: "Киты в основном живут в холодных водах.",
              en: "{{Whales mostly live in cold waters.}}",
            },
            {
              ru: "Мы знаем, что в этом есть некоторая опасность.",
              en: "{{We know that there is some danger in it.}}",
            },
            {
              ru: "Не пойдешь ли ты со мной за покупками?",
              en: "{{Won’t you come shopping with me?}}",
            },
            {
              ru: "Ваш автомобиль остановился прежде, чем я понял, что мы (были) уже на месте.",
              en: "{{Your car stopped before I realized we were there already.}}",
            },
            {
              ru: "Он курит 20 сигарет в день.",
              en: "{{He smokes twenty cigarettes a day.}}",
            },
            {
              ru: "Знаешь ли ты, что содержит эта коробка?",
              en: "{{Do you know what this box contains?}}",
            },
            {
              ru: "Он долго лежал, размышляя, в своей постели.",
              en: "{{He lay on his bed thinking for a long time.}}",
            },
            {
              ru: "Они прибыли с опозданием на десять минут.",
              en: "{{They arrived ten minutes late.}}",
            },
            {
              ru: "Его родители живут в Испании.",
              en: "{{His parents live in Spain.}}",
            },
            {
              ru: "Он смотрит телевизор после обеда.",
              en: "{{He watches television after dinner.}}",
            },
            {
              ru: "Я отлично понимаю, о чем Вы говорите.",
              en: "{{I understand perfectly what you are talking about.}}",
            },
            { ru: "Они пошли искать помощь.", en: "{{They went looking for help.}}" },
            {
              ru: "Ты напоминаешь кого-то, с кем я работал очень давно.",
              en: "{{You resemble somebody I worked with a long time ago.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите вслух новые слова:</p>
        <VocabList
          items={[
            { en: "reporter", ru: "репортер" },
            { en: "circulation", ru: "тираж, обращение" },
            { en: "politics", ru: "политика" },
            { en: "editor-in-chief", ru: "главный редактор" },
            {
              en: "advertiser",
              ru: "человек или фирма, которые помещают рекламные объявления; рекламодатель",
            },
            { en: "advertisement", ru: "объявление, реклама" },
            { en: "topic", ru: "тема" },
            { en: "cartoon", ru: "комикс, карикатура, мультфильм" },
            { en: "editorial", ru: "редакционная (передовая) статья, передовица" },
            { en: "letters to the editor", ru: "письма в редакцию" },
            { en: "politician", ru: "политик" },
            { en: "distortion", ru: "искажение, извращение (фактов)" },
          ]}
        />
      </Group>
      <Group>
        <p>Повторите еще раз в другом порядке:</p>
        <VocabList
          items={[
            { en: "cartoon", ru: "комикс, карикатура, мультфильм" },
            { en: "politics", ru: "политика" },
            { en: "distortion", ru: "искажение, извращение (фактов)" },
            { en: "circulation", ru: "тираж, обращение" },
            { en: "advertisement", ru: "объявление, реклама" },
            { en: "editorial", ru: "редакционная (передовая) статья, передовица" },
            { en: "reporter", ru: "репортер" },
            {
              en: "advertiser",
              ru: "человек или фирма, которые помещают рекламные объявления; рекламодатель",
            },
            { en: "editor-in-chief", ru: "главный редактор" },
            { en: "politician", ru: "политик" },
            { en: "topic", ru: "тема" },
            { en: "letters to the editor", ru: "письма в редакцию" },
          ]}
        />
      </Group>

      <Group>
        <p>
          Используем новые слова в предложениях. Читайте их громко и обращайте внимание на перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "That’s a **distortion** of the truth.",
              ru: "Это искажение правды.",
            },
            {
              en: "Do you take an interest in **politics**?",
              ru: "Интересуетесь ли Вы политикой?",
            },
            {
              en: "He’s one of their best **reporters**.",
              ru: "Он один из их лучших репортеров.",
            },
            {
              en: "The **circulation** of this paper is constantly growing.",
              ru: "Тираж этой газеты постоянно растет.",
            },
            {
              en: "I never read the **advertisements**.",
              ru: "Я никогда не читаю рекламных объявлений.",
            },
            {
              en: "He wants to become **editor-in-chief** in due course.",
              ru: "Он хочет стать главным редактором в положенное время.",
            },
            {
              en: "This is a much talked about **topic**.",
              ru: "Это тема, о которой много говорят.",
            },
            {
              en: "The **editorial** reflects the editor’s opinion.",
              ru: "Передовица отражает мнение редактора.",
            },
            {
              en: "The **advertisers** bring in a lot of money.",
              ru: "Рекламодатели приносят много денег.",
            },
            {
              en: "Are the **cartoons** read by children only?",
              ru: "Комиксы читаются только детьми?",
            },
            {
              en: "In the **letters to the editor** the readers give their opinions.",
              ru: "В письмах в редакцию читатели выражают свои мнения.",
            },
            {
              en: "**Politicians** never say everything they know.",
              ru: "Политики никогда не говорят всего, что знают.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Дополните английские предложения недостающими словами:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Что мы можем сделать, чтобы увеличить тираж нашей газеты?",
              en: "What can we do to increase the {{circulation}} of our newspaper?",
            },
            {
              ru: "В объявлении он предложил для продажи свою мебель.",
              en: "In an {{advertisement}} he offered his furniture for sale.",
            },
            {
              ru: "Большинство людей согласны, что политика - грязное дело.",
              en: "Most people agree that {{politics}} is a dirty business.",
            },
            {
              ru: "Публикуется ли каждое письмо в редакцию?",
              en: "Is every {{letter to the editor}} published?",
            },
            {
              ru: "Это искажение фактов.",
              en: "This is a {{distortion}} of the facts.",
            },
            {
              ru: "Главный редактор является руководителем редакционного коллектива.",
              en: "The {{editor-in-chief}} is the head of the editorial team.",
            },

            {
              ru: "Какие темы интересуют вас больше всего?",
              en: "What {{topics}} are the most interesting to you?",
            },
            {
              ru: "Чтобы улучшить наше финансовое положение, мы постоянно ищем больше рекламодателей.",
              en: "To improve our financial situation we are constantly looking for more {{advertisers}}.",
            },
            {
              ru: "Мой маленький сын очень любит мультфильмы.",
              en: "My little son is very fond of {{cartoons}}.",
            },
            {
              ru: "Репортер сделает все, чтобы первым добыть информацию.",
              en: "A {{reporter}} will do anything to be first with a piece of information.",
            },
            {
              ru: "Политики часто пытаются избежать интервью.",
              en: "{{Politicians}} often try to avoid being interviewed.",
            },
            {
              ru: "Всегда ли Вы согласны с редакционной статьей?",
              en: "Do you always agree with the {{editorial}}?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Изучите очередную порцию новых слов. Читайте их вслух, обращая внимание на перевод:</p>
        <VocabList
          items={[
            { en: "sensational", ru: "сенсационный" },
            { en: "to distort", ru: "искажать, извращать (факты)" },
            { en: "to confirm", ru: "подтвердить" },
            { en: "political", ru: "политический" },
            {
              en: "to contribute to",
              ru: "сотрудничать (с печатным изданием), содействовать, вносить вклад",
            },
            { en: "ridiculous", ru: "глупый, смешной, идиотский" },
            { en: "to insert", ru: "поместить (объявление)" },
            { en: "eventful", ru: "бурный, богатый событиями" },
            { en: "to advertise", ru: "рекламировать, дать объявление" },
            { en: "eventually", ru: "в конце концов" },
            { en: "to ridicule", ru: "высмеивать, поднять на смех" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Используем новые слова в предложениях. Читайте их вслух и обращайте внимание на перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "That news is hardly **sensational**.",
              ru: "Та новость не такая уж сенсационная.",
            },
            {
              en: "It has not been **confirmed**.",
              ru: "Это не было подтверждено.",
            },
            {
              en: "The **political** situation is changing rapidly.",
              ru: "Политическая ситуация быстро меняется.",
            },
            {
              en: "His face was **distorted** with anger.",
              ru: "Его лицо было искажено злостью.",
            },
            {
              en: "She **eventually** divorced him.",
              ru: "В конце концов она развелась с ним.",
            },
            {
              en: "We decided **to insert** an advertisement in the paper.",
              ru: "Мы решили поместить объявление в газете.",
            },
            {
              en: "He is leading an **eventful** life.",
              ru: "Он ведет бурную жизнь.",
            },
            {
              en: "His attempts to get more power are **ridiculed** by the papers.",
              ru: "Его попытки получить больше власти высмеиваются прессой.",
            },
            {
              en: "He **contributes to** several evening papers.",
              ru: "Он сотрудничает с несколькими вечерними газетами.",
            },
            {
              en: "That’s a **ridiculous** thing to expect from me.",
              ru: "Это смешно - ожидать от меня такого.",
            },
            {
              en: "They **advertise** a lot in the local newspaper.",
              ru: "Они дают много объявлений в местной газете.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Дополните английские предложения недостающими словами:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Она подтвердила, что вскоре собирается выйти замуж.",
              en: "She {{confirmed}} that she was going to get married soon.",
            },
            {
              ru: "Бурная жизнь не оставляет тебе много времени для беспокойства.",
              en: "An {{eventful}} life doesn’t leave you much time to worry.",
            },
            {
              ru: "Если ты поместишь объявление, то можешь вскоре найти покупателя на это.",
              en: "If you {{insert}} an advertisement you may soon find a buyer for it.",
            },
            {
              ru: "Его характер во многом способствовал его успеху.",
              en: "His character has {{contributed}} greatly to his success.",
            },
            {
              ru: "Смешно просить так много денег за старый дом.",
              en: "It’s {{ridiculous}} to ask for so much money for an old house.",
            },
            {
              ru: "Рекламой в газетах Вы привлекаете внимание (*досл.:* достигаете) миллионов людей.",
              en: "By {{advertising}} in the newspapers you reach millions of people.",
            },
            {
              ru: "Его политическая карьера завершилась.",
              en: "His {{political}} career has come to an end.",
            },
            {
              ru: "Зачем тебе высмеивать людей, которые не хотят нарушать закон?",
              en: "Why should you {{ridicule}} people who will not disobey the law?",
            },
            {
              ru: "В конце концов, он решил поискать другую работу.",
              en: "He {{eventually}} decided to look for another job.",
            },
            {
              ru: "Он пробовал изменить (*досл.:* исказить) голос, чтобы его не узнали.",
              en: "He tried to {{distort}} his voice in order not to be recognized.",
            },
            {
              ru: "Факт, что наша команда выиграла матч, был поистине сенсационным.",
              en: "The fact that our team won the match was nothing less than {{sensational}}.",
            },
          ]}
        />
      </Group>
      <p>Вернемся к употреблению предлогов:</p>
      <Group>
        <p>
          <em>
            Предлоги <strong>except</strong> и <strong>besides</strong>:
          </em>
        </p>
        <VocabList
          items={[
            { en: "except", ru: "за исключением, кроме" },
            { en: "besides", ru: "кроме, кроме того" },
          ]}
        />
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "All of them joined us **except** John.",
              ru: "Все, *кроме* Джона, присоединились к нам.",
            },
            {
              en: "**Besides** friends of mine there were lots of people I didn’t know.",
              ru: "*Кроме* моих друзей, было множество людей, которых я не знал.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Предлоги <strong>between</strong> и <strong>among</strong>:
          </em>
        </p>
        <p>
          <strong>between</strong> — между{" "}
          <em>(как правило, относится к двум предметам или людям)</em>
          <br />
          <strong>among</strong> — среди, между{" "}
          <em>(как правило, относится к большему, чем два, количеству предметов или людей)</em>,
          посреди
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Our car was parked **between** two very expensive ones.",
              ru: "Наша машина была припаркована между двумя очень дорогими автомобилями.",
            },
            {
              en: "I couldn’t find her **among** all those people.",
              ru: "Я не мог ее найти среди всех тех людей.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Предлоги <strong>as</strong> и <strong>like</strong>:
          </em>
        </p>
        <VocabList
          items={[
            { en: "as", ru: "как" },
            { en: "like", ru: "как, подобно как" },
          ]}
        />
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**As** a carpenter, I know what I’m talking about.",
              ru: "Как столяр я знаю, что говорю.",
            },
            {
              en: "He walked **like** a drunken man.",
              ru: "Он шел как пьяный.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Примените полученные знания в упражнении. Переведите предложения на английский язык:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Среди этих книг есть какая-нибудь, которую ты хотел бы иметь?",
              en: "{{Is there any book among these that you would like to have?}}",
            },
            {
              ru: "Кроме моей работы, я должен сделать много других вещей.",
              en: "{{Besides my work I have lots of other things to do.}}",
            },
            {
              ru: "Он работал там как учитель.",
              en: "{{He worked there as a teacher.}}",
            },
            {
              ru: "Для этой фотографии я хочу, чтобы ты стал между своими родителями.",
              en: "{{For this photograph I want you to stand between your parents.}}",
            },
            {
              ru: "Ты поступаешь как испорченный ребенок.",
              en: "{{You act like a spoilt child.}}",
            },
            {
              ru: "Это нравилось всем, за исключением Джона.",
              en: "{{They all liked it except John.}}",
            },
            {
              ru: "У него есть некоторый опыт работы водителем автобуса.",
              en: "{{He has some experience as a bus driver.}}",
            },
            {
              ru: "Между этими городами интенсивное (*досл.:* много) движение.",
              en: "{{There is a lot of traffic between the two towns.}}",
            },
            {
              ru: "Кроме наших родственников, мы также пригласили наших друзей и соседей.",
              en: "{{Besides our relatives we invited our friends and neighbours too.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Представляем еще одну группу прилагательных и образованных от них существительных с
          суффиксами <strong>-th</strong> или <strong>-tude</strong>:
        </p>
        <VocabList
          items={[
            { en: "wide — width", ru: "широкий; ширина" },
            { en: "warm — warmth", ru: "теплый; тепло, теплота" },
            { en: "strong — strength", ru: "сильный; сила" },
            { en: "deep — depth", ru: "глубокий; глубина" },
            { en: "true — truth", ru: "правдивый; правда" },
            { en: "healthy — health", ru: "здоровый; здоровье" },
            { en: "grateful — gratitude", ru: "благодарный; благодарность" },
            { en: "solitary — solitude", ru: "одинокий; одиночество" },
            { en: "solicitous — solicitude", ru: "заботливый; забота (книжные слова)" },
          ]}
        />
      </Group>
      <Group>
        <p>Дополните английские предложения недостающими словами:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Ты мог бы проявить хотя бы немного благодарности за то, что я для тебя сделал.",
              en: "You could show at least some {{gratitude}} for what I have done for you.",
            },
            {
              ru: "Являются ли медведи зверями-одиночками?",
              en: "Are bears {{solitary}} animals?",
            },
            {
              ru: "Он ощутил тепло солнца на своей коже.",
              en: "He felt the {{warmth}} of the sun on his skin.",
            },
            {
              ru: "Несколько заботливых людей хотели мне помочь.",
              en: "A number of {{solicitous}} people wanted to help me.",
            },
            {
              ru: "После четырех часов плавания у него не было больше сил (*досл.:* в его теле не осталось много сил).",
              en: "After four hours of swimming there wasn’t much {{strength}} left in his body.",
            },
            {
              ru: "Перед нами лежала широкая долина.",
              en: "A {{wide}} valley lay before us.",
            },
            {
              ru: "На какой глубине найден затонувший корабль?",
              en: "At what {{depth}} has the wrecked ship been found?",
            },
            {
              ru: "В той стране очень здоровый климат.",
              en: "That country has a very {{healthy}} climate.",
            },
            {
              ru: "Ты больше не можешь скрывать правду от нас.",
              en: "You can no longer hide the {{truth}} from us.",
            },
            {
              ru: "Какой длины должна быть такая полка?",
              en: "How {{long}} would such a shelf have to be?",
            },
            {
              ru: "Всю свою жизнь он жил в уединении в горах (*досл.:* в одиночестве гор).",
              en: "All his life he had lived in the {{solitude}} of the mountains.",
            },
            {
              ru: "Она была очень благодарна за помощь, которую ей предложили.",
              en: "She was very {{grateful}} for the help that was offered to her.",
            },
            {
              ru: "Океан здесь глубже, чем в любом другом месте.",
              en: "The ocean is {{deeper}} here than in any other place.",
            },
            {
              ru: "Длину этой линии можно легко увеличить.",
              en: "The {{length}} of this line can be easily increased.",
            },
            {
              ru: "Ширина этой дороги уже недостаточна для сегодняшнего интенсивного движения.",
              en: "The {{width}} of this road is no longer sufficient for today’s heavy traffic.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          В следующем упражнении повторим правила, изученные в этом уроке. Переведите на английский
          язык:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Он хотел бы остаться здесь ещё на год.",
              en: "{{He would like to stay here for another year.}}",
            },
            {
              ru: "Она думала, что кто-то прятался под ее кроватью.",
              en: "{{She thought that somebody was hiding under her bed.}}",
            },
            {
              ru: "В этом месяце имели место частые встречи.",
              en: "{{There have been frequent meetings this month.}}",
            },
            {
              ru: "У известных людей мало уединения.",
              en: "{{Famous people enjoy little privacy.}}",
            },
            {
              ru: "Лампа над столом не дает достаточно света.",
              en: "{{The lamp over the table doesn’t give enough light.}}",
            },
            {
              ru: "Улицы были пусты во время трансляции матча.",
              en: "{{The streets were empty during the broadcast of the match.}}",
            },
            {
              ru: "Ты не имеешь представления о срочности этого дела.",
              en: "{{You have no idea of the urgency of this matter.}}",
            },
            {
              ru: "Те лицемерные люди притворяются лучше, чем они есть.",
              en: "{{Those hypocritical people pretend to be better than they are.}}",
            },
            {
              ru: "Нет большой разницы между (этими) двумя картинами.",
              en: "{{There is not much difference between the two pictures.}}",
            },
            {
              ru: "С ними обращались, как с обычными преступниками.",
              en: "{{They were treated like ordinary criminals.}}",
            },
            {
              ru: "Не является ли их забота несколько преувеличенной?",
              en: "{{Isn’t their solicitude a little bit exaggerated?}}",
            },
            {
              ru: "Его здоровье не такое, как было когда-то.",
              en: "{{His health is not what it used to be.}}",
            },
            {
              ru: "Помимо всего прочего (*досл.:* среди других вещей) я интересуюсь литературой.",
              en: "{{Among other things I’m interested in literature.}}",
            },
            {
              ru: "Кто знает глубину чувств другого человека?",
              en: "{{Who knows the depth of another person’s emotions?}}",
            },
            {
              ru: "Завтра ожидаются сильные ветры.",
              en: "{{Strong winds are expected tomorrow.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Громко вслух прочтите слова с одинаковыми звуками, работая над их произношением:</p>
        <div>
          <p>
            text - exercise - sentence - edit - letter
            <br />
            advertiser - brackets - paragraph - ambiguous - actually
            <br />
            fit - syllable - ridicule - dictionary - this
            <br />
            insert - confirm - hurt - bird - third
          </p>
        </div>
      </Group>
    </>
  );
}
