import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function IntermediateLesson03Part1() {
  return (
    <>
      <h2>УРОК 3. ЧАСТЬ ПЕРВАЯ</h2>
      <ExerciseSection title="А.">
        <Group>
          <p>Употребите в каждом из предложений одно из данных слов:</p>
          <p>
            1. country　2. town　3. table　4. clock　5. day
            <br />
            6. time　7. afternoon　8. mother　9. girl
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              { ru: "Книги на столе.", en: "The books are on the {{table}}." },
              {
                ru: "Что ты делаешь сегодня после обеда?",
                en: "What are you doing this {{afternoon}}?",
              },
              {
                ru: "Он вернется через пять дней.",
                en: "He will return in five {{days}}.",
              },
              { ru: "Который час?", en: "What {{time}} is it?" },
              {
                ru: "В этой стране погода часто плохая.",
                en: "The weather is often bad in this {{country}}.",
              },
              { ru: "Дейтон большой город?", en: "Is Dayton a large {{town}}?" },
              {
                ru: "Моя сестра - высокая девушка.",
                en: "My sister is a tall {{girl}}.",
              },
              { ru: "Те часы отстают.", en: "That {{clock}} is slow." },
              {
                ru: "Моя мать снова вышла замуж.",
                en: "My {{mother}} has married again.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="Б.">
        <Group>
          <p>Заполните пропуски в английских предложениях:</p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Это первый день недели.",
                en: "This is the {{first}} day of the week.",
              },
              { ru: "Ты купил это для меня?", en: "Have you bought it {{for}} me?" },
              {
                ru: "Мы тебя прождали весь день.",
                en: "We have {{waited}} for you all day.",
              },
              { ru: "Спроси его, как его зовут.", en: "{{Ask}} him what his name is." },
              {
                ru: "Вот для тебя несколько писем.",
                en: "Here are {{some}} letters for you.",
              },
              { ru: "Это хорошая картина.", en: "That’s a {{nice}} picture." },
              { ru: "Вы здесь долго живете?", en: "Have you {{lived}} here long?" },
              {
                ru: "Те самолеты очень большие.",
                en: "Those planes are very {{big}}.",
              },
              { ru: "Что ты об этом думаешь?", en: "What do you {{think}} of it?" },
              { ru: "Я должен искать комнату.", en: "I have to {{look}} for a room." },
              { ru: "Ты чего-нибудь хочешь?", en: "Is there anything you {{want}}?" },
              { ru: "Мальчики опаздывают.", en: "The boys {{are}} late." },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          Упражнение на этой странице связано с разделом «Грамматического справочника», пункты
          которого отмечены на полях.
        </p>
        <p>Переведите следующие предложения на английский язык.</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Я их не видел несколько недель.",
              en: "{{I haven’t seen them for weeks.}}",
            },
            {
              ru: "В прошлом месяце умерла ее собака.",
              en: "{{Her dog died last month.}}",
            },
            {
              ru: "У нее другая работа. (Она получила другую работу).",
              en: "{{She has got another job.}}",
            },
            { ru: "Наша машина очень старая.", en: "{{Our car is very old.}}" },
            { ru: "Пожалуйста, дай это мне.", en: "{{Please give it to me.}}" },
            { ru: "Их дом будет продан.", en: "{{Their house will be sold.}}" },
            { ru: "Тебе еще не нужно уходить.", en: "{{You don’t have to go yet.}}" },
            {
              ru: "Не звони нам, мы тебе позвоним.",
              en: "{{Don’t call us; we’ll call you.}}",
            },
            { ru: "Что у тебя для меня есть?", en: "{{What have you got for me?}}" },
            { ru: "Ты видел его отца?", en: "{{Have you seen his father?}}" },
            { ru: "Мы ей не сказали.", en: "{{We haven’t told her.}}" },
            { ru: "Это неправда.", en: "{{It is not true.}}" },
            {
              ru: "Мы выращиваем это растение из-за его листьев.",
              en: "{{We grow this plant for its leaves.}}",
            },
            {
              ru: "В будущем году я навещу свою сестру.",
              en: "{{I’ll visit my sister next year.}}",
            },
            { ru: "Это твой новый стол?", en: "{{Is this your new table?}}" },
            { ru: "Они ее уволили.", en: "{{They have fired her.}}" },
            { ru: "Он тебя ищет.", en: "{{He is looking for you.}}" },
            {
              ru: "Ты можешь припарковать свою машину там.",
              en: "{{You can park your car there.}}",
            },
            { ru: "Ты тоже это видел?", en: "{{Did you see it too?}}" },
            { ru: "Ее отец - пекарь.", en: "{{Her father is a baker.}}" },
            { ru: "Он еще не знает.", en: "{{He doesn’t know yet.}}" },
            {
              ru: "Мы выбрали вас как лучший экипаж.",
              en: "{{We have chosen you as the best crew.}}",
            },
            { ru: "Мы без этого не уйдем.", en: "{{We shall not leave without it.}}" },
            { ru: "Как мы можем ему помочь?", en: "{{How can we help him?}}" },
            {
              ru: "Разве они не могут это для нас сделать?",
              en: "{{Can’t they do it for us?}}",
            },
            {
              ru: "Мы выполнили (эту) работу без них.",
              en: "{{We did the job without them.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочитайте вслух новые слова и обратите внимание на их перевод:</p>
        <VocabList
          items={[
            { en: "platform", ru: "платформа" },
            { en: "traveller’s cheques", ru: "дорожные чеки" },
            { en: "single journey", ru: "дорога в один конец" },
            { en: "second class", ru: "второй класс" },
            { en: "fare", ru: "плата за проезд" },
            { en: "inquiries", ru: "справочное бюро, справки" },
            { en: "inquiry office", ru: "справочное бюро" },
            { en: "route", ru: "дорога, маршрут" },
            { en: "bookstall", ru: "книжный ларёк" },
            { en: "refreshment-room", ru: "комната отдыха, буфет" },
            { en: "slow train", ru: "медленный (пассажирский) поезд" },
          ]}
        />
      </Group>
      <Group>
        <p>А теперь повторите в другом порядке:</p>
        <VocabList
          items={[
            { en: "bookstall", ru: "книжный ларёк" },
            { en: "fare", ru: "плата за проезд" },
            { en: "traveller’s cheques", ru: "дорожные чеки" },
            { en: "slow train", ru: "медленный (пассажирский) поезд" },
            { en: "platform", ru: "платформа" },
            { en: "inquiry office", ru: "справочное бюро" },
            { en: "single journey", ru: "дорога в один конец" },
            { en: "refreshment-room", ru: "комната отдыха, буфет" },
            { en: "second class", ru: "второй класс" },
            { en: "route", ru: "маршрут" },
            { en: "inquiries", ru: "справочное бюро, справки" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Понаблюдайте за употреблением новых слов в предложениях. Прочтите эти предложения вслух и
          обратите внимание на их перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "A **slow train** makes many stops.",
              ru: "Пассажирский поезд делает много остановок.",
            },
            {
              en: "Is there a **bookstall** here?",
              ru: "Здесь есть книжный ларек?",
            },
            {
              en: "I always travel **second class**.",
              ru: "Я всегда путешествую вторым классом.",
            },
            {
              en: "From what **platform** will the train leave?",
              ru: "С какой платформы отправится поезд?",
            },
            {
              en: "We shall take a different **route** now.",
              ru: "Теперь мы пойдем другим маршрутом.",
            },
            {
              en: "What is the **fare** to Kiev?",
              ru: "Сколько стоит проезд до Киева?",
            },
            {
              en: "Let’s go and ask at the **inquiry** office.",
              ru: "Давайте пойдем и спросим в справочном бюро.",
            },
            {
              en: "A **single journey** isn’t expensive.",
              ru: "Дорога в один конец недорогая.",
            },
            {
              en: "She will make **inquiries**.",
              ru: "Она наведет справки.",
            },
            {
              en: "Let’s go to the **refreshment-room**.",
              ru: "Идем в комнату отдыха.",
            },
            {
              en: "It is safer to use **traveller’s cheques**.",
              ru: "Безопаснее использовать дорожные чеки.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь вставьте одно из новых слов в каждое из данных предложений:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Этот маршрут намного длиннее.",
              en: "This {{route}} is a lot longer.",
            },
            {
              ru: "Он не смог заплатить за проезд.",
              en: "He could not pay the {{fare}}.",
            },
            {
              ru: "Иди и купи газету в том книжном киоске.",
              en: "Go and get a newspaper at that {{bookstall}}.",
            },
            {
              ru: "В то время поезда туда не ходили.",
              en: "There was no railway {{connection}} at that time.",
            },
            {
              ru: "В (этой) комнате отдыха слишком много людей.",
              en: "It is too crowded in the {{refreshment-room}}.",
            },
            {
              ru: "Путешествовать вторым классом дешевле.",
              en: "Travelling {{second}} class is cheaper.",
            },
            {
              ru: "Он купил билет в один конец.",
              en: "He bought a ticket for a {{single journey}}.",
            },
            {
              ru: "Я потерял свои дорожные чеки.",
              en: "I have lost my {{traveller’s}} cheques.",
            },
            {
              ru: "(Это) Справочное бюро закрыто.",
              en: "The {{inquiry}} office is closed.",
            },
            {
              ru: "Есть пассажирский поезд в половине шестого.",
              en: "There is a {{slow}} train at half past five.",
            },
            { ru: "Я наведу справки.", en: "I will make {{inquiries}}." },
          ]}
        />
      </Group>
      <Group>
        <p>Прочитайте вслух новые слова и их перевод:</p>
        <VocabList
          items={[
            { en: "on my return", ru: "по возвращении" },
            { en: "to go abroad", ru: "ехать за границу" },
            { en: "on my way home", ru: "по (моей) дороге домой" },
            { en: "to stay with", ru: "оставаться с..., жить у..." },
            { en: "in advance", ru: "заранее, заблаговременно" },
            { en: "to pack", ru: "собираться, паковать вещи" },
            { en: "in due time", ru: "в положенное время" },
            { en: "to break", ru: "нарушить, расстроить, прервать, поломать" },
            { en: "to connect with", ru: "соединять с ..." },
            { en: "to see to", ru: "позаботиться, проследить" },
            { en: "to be about to", ru: "собираться что-то сделать (в ближайшее время)" },
            { en: "fluent", ru: "беглый, быстрый" },
          ]}
        />
      </Group>
      <Group>
        <p>А теперь прочтите их в другой последовательности:</p>
        <VocabList
          items={[
            { en: "to connect with", ru: "соединять с ..." },
            { en: "in advance", ru: "заранее, заблаговременно" },
            { en: "on my return", ru: "по возвращении" },
            { en: "to pack", ru: "собираться, паковать вещи" },
            { en: "to see to", ru: "позаботиться, проследить" },
            { en: "fluent", ru: "беглый, быстрый" },
            { en: "on my way home", ru: "по (моей) дороге домой" },
            { en: "to stay with", ru: "оставаться с..., жить у..." },
            { en: "to break", ru: "нарушить, расстроить, прервать, поломать" },
            { en: "in due time", ru: "в положенное время" },
            { en: "to go abroad", ru: "ехать за границу" },
            { en: "to be about to", ru: "собираться что-то сделать (в ближайшее время)" },
          ]}
        />
      </Group>
      <Group>
        <p>
          В следующих предложениях употреблены новые слова. Прочитайте эти предложения вслух и
          обратите внимание на их перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He will **see to** the luggage.",
              ru: "Он позаботится об (этом) багаже.",
            },
            {
              en: "We’ll buy the tickets **in advance**.",
              ru: "Мы купим (эти) билеты заранее.",
            },
            {
              en: "They **are going abroad**.",
              ru: "Они едут за границу.",
            },
            {
              en: "I need time **to pack**.",
              ru: "Мне нужно время, чтобы собрать вещи.",
            },
            {
              en: "The train **is about to** leave.",
              ru: "Поезд уже почти отходит (собирается отправляться).",
            },
            {
              en: "Does it **connect with** a fast train?",
              ru: "Его расписание позволяет успеть на скорый поезд?",
            },
            {
              en: "She is **fluent** in English.",
              ru: "Она бегло говорит по-английски.",
            },
            {
              en: "Can we **break** our journey?",
              ru: "Мы можем прервать нашу поездку?",
            },
            {
              en: "**On my return** I heard the news.",
              ru: "По возвращении я услышал (эту) новость.",
            },
            {
              en: "They **stayed with** friends.",
              ru: "Они жили у друзей.",
            },
            {
              en: "I was in an accident **on my way home**.",
              ru: "По дороге домой я попал в аварию.",
            },
            {
              en: "The train arrived **in due time**.",
              ru: "Поезд прибыл в положенное (по расписанию) время.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь вставьте одно из новых слов в каждое из данных предложений:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "По возвращении ее встретили на железнодорожной станции.",
              en: "{{On her return}} she was met at the railway station.",
            },
            {
              ru: "Мы дадим им знать заранее, что приезжаем.",
              en: "We shall let them know {{in advance}} that we are coming.",
            },
            {
              ru: "Один раз ты можешь прервать свою поездку.",
              en: "You can {{break}} your journey once.",
            },
            {
              ru: "Этот поезд позволяет успеть на последний автобус.",
              en: "This train {{connects with}} the last bus.",
            },
            {
              ru: "Она уже почти собралась идти в офис.",
              en: "She {{is about to}} go to the office.",
            },
            {
              ru: "Ты свободно говоришь по-французски?",
              en: "Do you speak French {{fluently}}?",
            },
            {
              ru: "Я попрошу его позаботиться о билетах.",
              en: "I shall ask him {{to see}} to the tickets.",
            },
            {
              ru: "Им приходится собирать вещи в спешке.",
              en: "They have to {{pack}} in a hurry.",
            },
            {
              ru: "Ты можешь остаться со мной, если хочешь.",
              en: "You can {{stay with}} me if you like.",
            },
            {
              ru: "Мы можем это сделать по дороге домой.",
              en: "We can do that on {{our way home}}.",
            },
            {
              ru: "Письмо пришло к нам вовремя.",
              en: "The letter reached us {{in due time}}.",
            },
            {
              ru: "Он уехал за границу неделю назад.",
              en: "He went {{abroad}} a week ago.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Некоторые английские глаголы не требуют употребления после них дополнения, выраженного
            местоимением.
          </em>
        </p>
        <p>Проследите это на примерах:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Вы можете быть уверены, что я *понимаю*.",
              ru: "You can be sure that I **understand**.",
            },
            {
              en: "Вы достаточно *постарались*?",
              ru: "Have you **tried** enough?",
            },
            {
              en: "Я не могу *сказать* тебе сейчас.",
              ru: "I cannot **tell** you now.",
            },
            {
              en: "Разрешите *посмотреть*.",
              ru: "Let me **see**.",
            },
            {
              en: "Он *помнит* очень хорошо.",
              ru: "He **remembers** very well.",
            },
            {
              en: "Она пойдет домой, если Вы не *возражаете*.",
              ru: "She will go home if you don’t **mind**.",
            },
            {
              en: "Ты думаешь, он *знает*?",
              ru: "Do you think he **knows**?",
            },
            {
              en: "Если вы хотите это, Вам придется *спросить* их.",
              ru: "If you want it, you will have to **ask** them.",
            },
            {
              en: "Я знаю, что это должно быть сделано, но я всегда *забываю*.",
              ru: "I know it has to be done but I always **forget**.",
            },
            {
              en: "*Понимаю*; мы ничего не можем сделать.",
              ru: "I **see**; there is nothing we can do.",
            },
            {
              en: "Очевидно, что Вы можете *обойтись* без этого.",
              ru: "It is clear that you can **do without** it.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>А теперь переведите на английский язык следующие предложения:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Если тебе нравится эта книга, можешь оставить ее себе.",
              en: "{{If you like this book, you can keep it.}}",
            },
            {
              ru: "Моя мама рассказала мне вчера.",
              en: "{{My mother told me yesterday.}}",
            },
            { ru: "Я бы хотел это использовать.", en: "{{I would like to use it.}}" },
            {
              ru: "Ты можешь это сделать, если постараешься.",
              en: "{{You can do it if you try.}}",
            },
            {
              ru: "Всё в порядке, мы не возражаем (мы не против).",
              en: "{{It is all right, we don’t mind.}}",
            },
            {
              ru: "Пожалуйста, верните это до пятницы.",
              en: "{{Please return it before Friday.}}",
            },
            { ru: "Ты действительно понимаешь?", en: "{{Do you really understand?}}" },
            {
              ru: "Она должна это сделать, но она часто забывает.",
              en: "{{She has to do it but she often forgets.}}",
            },
            { ru: "Когда он дал это тебе?", en: "{{When did he give it to you?}}" },
            {
              ru: "У них есть инструменты, но они могут без них обойтись.",
              en: "{{They have tools but they can do without them.}}",
            },
            { ru: "Разве ты не видишь?", en: "{{Can’t you see?}}" },
            {
              ru: "Тебе придется самого себя спросить.",
              en: "{{You will have to ask yourself.}}",
            },
            {
              ru: "Я думаю, они еще не могут об этом знать.",
              en: "{{I think they cannot know yet.}}",
            },
            {
              ru: "Если нужно, я тебе покажу.",
              en: "{{If necessary I shall show you.}}",
            },
            { ru: "Ты помнишь?", en: "{{Do you remember?}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Местоимения <strong>it</strong> - <strong>он, она, оно</strong> и <strong>its</strong> -{" "}
            <strong>его, её</strong> употребляются для обозначения предметов, животных или, иногда,
            детей. Существительные, которые могут быть заменены этими местоимениями, - это
            существительные среднего рода. По отношению к животным эти местоимения используются,
            когда пол животного неизвестен или не имеет большого значения.
          </em>
        </p>
        <p>Рассмотрите это на примерах:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He bought that **lamp** yesterday. **It** is a good one.",
              ru: "Он купил ту *лампу* вчера. *Она* хорошая.",
            },
            {
              en: "Whose **bicycle** is that? **It** is mine.",
              ru: "Чей это *велосипед*? Он мой.",
            },
            {
              en: "I know the village and **its** people.",
              ru: "Я знаю (эту) деревню и *ее* жителей.",
            },
            {
              en: "Look at that **child**! **It** is trying to walk.",
              ru: "Посмотри на этого *ребенка*! *Он* пытается ходить.",
            },
            {
              en: "There is a **mouse** in my room. **It** is very small.",
              ru: "У меня в комнате живет *мышь*. *Она* очень маленькая.",
            },
            {
              en: "Turn that **music** off, please. I don’t like **it**.",
              ru: "Выключи эту *музыку*, пожалуйста. *Она* мне не нравится.",
            },
            {
              en: "This **floor** has to be cleaned. **It** is very dirty.",
              ru: "Этот *пол* должен быть вымыт. *Он* очень грязный.",
            },
            {
              en: "That **child** is looking for **its** mother.",
              ru: "Тот *ребенок* ищет *свою* мать.",
            },
            {
              en: "Do you see that **cat**? **It** plays in my garden every day.",
              ru: "Ты видишь этого кота? Он играет в моем саду каждый день.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Познакомьтесь с новыми существительными - названиями животных.</p>
        <VocabList
          items={[
            { en: "donkey", ru: "осёл" },
            { en: "goat", ru: "козёл" },
            { en: "pig", ru: "поросенок, свинья" },
            { en: "rabbit", ru: "кролик" },
            { en: "squirrel", ru: "белка" },
            { en: "wolf", ru: "волк" },
            { en: "frog", ru: "лягушка" },
            { en: "duck", ru: "утка" },
            { en: "rat", ru: "крыса" },
            { en: "fox", ru: "лиса" },
            { en: "wasp", ru: "оса" },
            { en: "spider", ru: "паук" },
          ]}
        />
      </Group>
    </>
  );
}
