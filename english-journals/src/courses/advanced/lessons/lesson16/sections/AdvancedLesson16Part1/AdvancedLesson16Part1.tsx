import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function AdvancedLesson16Part1() {
  return (
    <>
      <h2>УРОК 16. ЧАСТЬ ПЕРВАЯ</h2>
      <Group>
        <p>
          <strong>A.</strong> Дополните английские предложения недостающими словами или выражениями:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Эти фрагменты из Библии часто читаются.",
              en: "These {{biblical}} fragments are often read.",
            },
            {
              ru: "Он не мог сопротивляться моему предложению.",
              en: "He couldn't {{resist}} my suggestion.",
            },
            {
              ru: "Я не сомневаюсь в том, что Бог милосерден.",
              en: "I don't doubt that God is {{merciful}}.",
            },
            {
              ru: "Священник вскоре благословит нас.",
              en: "The priest will soon {{bless}} us.",
            },
            {
              ru: "Сколько времени заняло у Бога создание мира?",
              en: "How long did it take God to {{create}} the world?",
            },
            {
              ru: "Кто дал вам команду остановить атаку?",
              en: "Who {{commanded}} you to stop the attack?",
            },
            {
              ru: "Его крестили только вчера.",
              en: "Not until yesterday was he {{baptized}}.",
            },
            {
              ru: "Мы должны использовать его творческие идеи.",
              en: "We must take advantage of his {{creative}} ideas.",
            },
            {
              ru: "Это поучительная история, которую Вы должны помнить.",
              en: "This is an {{edifying}} story which you should remember.",
            },
            { ru: "Зло распространяется.", en: "{{Evil}} spreads." },
            {
              ru: "Их предложение нельзя было отвергнуть.",
              en: "Their offer was {{irresistible}}.",
            },
            {
              ru: "Я часто соблазняюсь тем, чтобы есть сладости.",
              en: "I'm often {{tempted}} to eat sweets.",
            },
            {
              ru: "Как часто ты читаешь Библию?",
              en: "How often do you read the {{Bible}}?",
            },
            {
              ru: "Знаешь ли ты наизусть Десять заповедей?",
              en: "Do you know the {{Ten Commandments}} by heart?",
            },
            {
              ru: "Когда состоится его крещение?",
              en: "When will his {{baptism}} take place?",
            },
            {
              ru: "Я не всегда посещаю в воскресенье святую мессу.",
              en: "I don't always attend {{Holy Mass}} on Sundays.",
            },
            {
              ru: "Папа (Римский) должен посетить нашу страну в следующем году.",
              en: "The {{Pope}} is to visit our country next year.",
            },
            { ru: "Дьявол - враг человека.", en: "The {{Devil}} is the enemy of humanity." },
            { ru: "Нам нужно твое благословение.", en: "We need your {{blessing}}." },
            {
              ru: "Какое Евангелие ты сейчас читаешь?",
              en: "Which {{Gospel}} are you reading now?",
            },
            {
              ru: "Я больше не в состоянии противостоять этому искушению.",
              en: "I'm no longer able to resist this {{temptation}}.",
            },
            {
              ru: "Я не знаю, заслуживаем ли мы такой награды.",
              en: "I don't know whether we deserve such a {{reward}}.",
            },
            {
              ru: "Согласно библейскому рассказу, создание мира длилось семь дней.",
              en: "According to the biblical account, the {{creation}} of the world took seven days.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>B.</strong> Повторите употребление глаголов <strong>shall</strong> и{" "}
          <strong>should</strong>. Переведите предложения на английский язык:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Я сделаю это на протяжении следующих трех недель.",
              en: "{{I will do it within the next three weeks.}}",
            },
            {
              ru: "Должен ли я сегодня после полудня помочь тебе с домашней работой?",
              en: "{{Shall I help you with your homework this afternoon?}}",
            },
            { ru: "Должен ли я закрыть глаза?", en: "{{Shall I close my eyes?}}" },
            { ru: "Мы должны ему позвонить?", en: "{{Shall we phone him?}}" },
            {
              ru: "Они должны написать ему письмо?",
              en: "{{Should they write a letter to him?}}",
            },
            {
              ru: "Я позвонил бы ему, если бы я знал о его присутствии.",
              en: "{{I would phone him if I knew about his presence.}}",
            },
            {
              ru: "Мы не должны выезжать в течение следующего часа.",
              en: "{{We shouldn't leave within the next hour.}}",
            },
            {
              ru: "Тебе следовало бы знать, как разговаривать с этим человеком, если ты работаешь на него.",
              en: "{{You should know how to talk to that man if you work for him.}}",
            },
            {
              ru: "Этот товар должен быть хорошим, если уже его купили так много людей.",
              en: "{{The merchandise should be good if so many people have bought it so far.}}",
            },
            {
              ru: "Если он, случайно, позвонит тебе, скажи ему, что я здесь.",
              en: "{{If he should phone you, tell him I am here.}}",
            },
            {
              ru: "Если бы это произошло, лучше было бы, чтобы ты оставался здесь.",
              en: "{{If that should happen, you'd better stay here.}}",
            },
            {
              ru: "Почему я должен противостоять его идеям?",
              en: "{{Why should I oppose his ideas?}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Познакомьтесь с новыми словами, которые употребляются в последнем диалоге этой тетради:
        </p>
        <VocabList
          items={[
            { en: "straightaway", ru: "прямо, быстро, сразу, немедленно" },
            { en: "to rub in", ru: "втирать" },
            { en: "ointment", ru: "мазь" },
            { en: "to clear up", ru: "выяснить, разрешить, объяснить, прояснить" },
            { en: "herb", ru: "трава, травяной" },
            { en: "flavour", ru: "вкус, привкус, запах" },
            { en: "camomile", ru: "ромашка, ромашковый" },
            { en: "come out in", ru: "покрываться (сыпью), высыпать (о сыпи)" },
            { en: "spot", ru: "пятно" },
            { en: "multitude", ru: "множество" },
            { en: "lotion", ru: "лосьон" },
            { en: "in stock", ru: "на складе" },
            { en: "to break out", ru: "покрываться (сыпью)" },
          ]}
        />
      </Group>
      <Group>
        <p>Познакомьтесь с предложениями, в которых встречаются новые слова:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Why did you go to work **straightaway**?",
              ru: "Почему ты пошёл на работу *сразу*?",
            },
            {
              en: "How many times a day do you **rub it in**?",
              ru: "Сколько раз в течение дня ты это *втираешь*?",
            },
            {
              en: "You must put this **ointment** on your wound.",
              ru: "Ты должен приложить эту *мазь* к ране.",
            },
            {
              en: "Let me **clear up** this misunderstanding.",
              ru: "Позволь мне *объяснить* это недоразумение.",
            },
            {
              en: "When did you **come out in** this rash?",
              ru: "Когда у тебя *высыпала* эта сыпь?",
            },
            {
              en: "There are a lot of damp **spots** on the wall.",
              ru: "На стене много мокрых *пятен*.",
            },
            {
              en: "We have a **multitude** of goods in our shop.",
              ru: "У нас есть *множество* товаров в нашем магазине.",
            },
            {
              en: "We need another two bottles of this **lotion**.",
              ru: "Нам нужно ещё две бутылки этого *лосьона*.",
            },
            {
              en: "We haven't got such drugs **in stock**.",
              ru: "У нас на складе нет таких лекарств.",
            },
            {
              en: "A cup of **camomile** tea will do you good.",
              ru: "Чашка *ромашкового* чая будет тебе полезна.",
            },
            {
              en: "That soup has a strong **herb flavour**.",
              ru: "У этого супа сильный *травяной вкус*.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Дополните английские предложения недостающими словами и словосочетаниями:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Вы могли бы сделать это сразу, пожалуйста?",
              en: "Could you do it {{straightaway}}, please?",
            },
            {
              ru: "Тебе больше не нужно это втирать.",
              en: "You no longer need to {{rub it in}}.",
            },
            {
              ru: "Мне нужна эта мазь. Где я ее могу купить?",
              en: "I need this {{ointment}}. Where can I buy it?",
            },
            {
              ru: "Я надеюсь, что эта тайна вскоре прояснится.",
              en: "I hope that this mystery will soon be {{cleared up}}.",
            },
            {
              ru: "Я был покрыт красными пятнами.",
              en: "I was covered with red {{spots}}.",
            },
            {
              ru: "Эта сыпь высыпала у меня на теле вчера.",
              en: "This rash {{broke out}} on my body yesterday.",
            },
            {
              ru: "Тебе нельзя использовать этот лосьон.",
              en: "You're not allowed to use this {{lotion}}.",
            },
            {
              ru: "У моих детей никогда не было никакой сыпи.",
              en: "My children have never {{come out in}} a rash.",
            },
            {
              ru: "Мы будем иметь это на складе на следующей неделе.",
              en: "We'll have it {{in stock}} next week.",
            },
            {
              ru: "Мне не нравится вкус чеснока.",
              en: "I don't like the {{flavour}} of garlic.",
            },
            {
              ru: "У нас есть множество проблем.",
              en: "We have a {{multitude}} of problems.",
            },
            {
              ru: "Врач советовал мне пить чай из ромашки.",
              en: "The doctor advised me to drink {{camomile}} tea.",
            },
            {
              ru: "Какие травы ты добавила в эту подливку?",
              en: "What {{herbs}} have you added to this gravy?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите очередной диалог, в котором Мэри Браун покупает лекарства в аптеке:</p>
        <div>
          <p>
            <strong>Mary Brown is buying her medicine at the chemist's.</strong>
          </p>
          <p>
            <strong>Mary:</strong> I've just been given this prescription by Doctor Johnson. Can I
            leave it with you?
          </p>
          <p>
            <strong>Pharmacist:</strong> Of course. I can do it for you straightaway if you want. It
            will only take a moment.
          </p>
          <p>
            <strong>M:</strong> How much is it?
          </p>
          <p>
            <strong>P:</strong> Five pounds, please. Remember to rub in the ointment every five
            hours, even at night.
          </p>
          <p>
            <strong>M:</strong> I hope it'll clear up my trouble, and I'll be able to get back to
            work soon.
          </p>
          <p>
            <strong>P:</strong> Anything else, madam?
          </p>
          <p>
            <strong>M:</strong> Yes. Do you stock herb tea?
          </p>
          <p>
            <strong>P:</strong> Of course. What flavour would you like?
          </p>
          <p>
            <strong>M:</strong> Camomile, please. One more thing: I'd like something for a rash. My
            husband came out in a rash yesterday. There are lots of red spots all over his body.
          </p>
          <p>
            <strong>P:</strong> I'm afraid I can't give you anything for your husband's rash until
            he has been examined and prescribed treatment by a doctor. We have a multitude of
            ointments and lotions in stock, but it's hard to say which is suitable for your
            husband's rash.
          </p>
          <p>
            <strong>M:</strong> I see. I must tell my husband to go and see the doctor as soon as
            possible before it breaks out on my body. Goodbye.
          </p>
          <p>
            <strong>P:</strong> Goodbye.
          </p>
        </div>
      </Group>
      <Group>
        <p>Прочтите диалог еще раз, чтобы безошибочно ответить на следующие вопросы:</p>
        <TransExercise
          direction="en-en2"
          items={[
            { en: "How much is the ointment?", en2: "{{Five pounds.}}" },
            {
              en: "How often should it be rubbed in?",
              en2: "{{Every five hours, even at night.}}",
            },
            {
              en: "When did Mary's husband come out in a rash?",
              en2: "{{Mary's husband came out in a rash yesterday.}}",
            },
            {
              en: "How many lotions and ointments are there in stock?",
              en2: "{{There is a multitude of ointments and lotions in stock.}}",
            },
            {
              en: "What must Mary tell her husband to do?",
              en2: "{{She must tell her husband to go and see the doctor as soon as possible.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>В очередном упражнении переведите некоторые предложения диалога на русский язык:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I can do it for you straightaway.",
              ru: "{{Я могу сделать это для Вас сразу.}}",
            },
            {
              en: "Remember to rub in the ointment.",
              ru: "{{Помните о втирании мази.}}",
            },
            { en: "It'll clear up my trouble.", ru: "{{Это решит мою проблему.}}" },
            {
              en: "Do you stock herb tea?",
              ru: "{{Есть ли у Вас травяной чай на складе?}}",
            },
            {
              en: "What flavour would you like?",
              ru: "{{Какого вкуса (чай) Вы бы хотели?}}",
            },
            { en: "Camomile, please.", ru: "{{Ромашковый, пожалуйста.}}" },
            {
              en: "My husband came out in a rash yesterday.",
              ru: "{{У моего мужа вчера высыпала сыпь.}}",
            },
            {
              en: "There are a lot of red spots all over his body.",
              ru: "{{Всё его тело покрыто множеством красных пятен.}}",
            },
            {
              en: "We have a multitude of ointments and lotions in stock.",
              ru: "{{У нас есть множество мазей и лосьонов на складе.}}",
            },
            {
              en: "...before it breaks out on my body.",
              ru: "{{... прежде чем она (сыпь) появится на моем теле.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите выражения на английский язык:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            {
              ru: "сделать что-то сразу, быстро",
              en: "{{to do something straightaway}}",
            },
            { ru: "каждые пять часов", en: "{{every five hours}}" },
            { ru: "вернуться на работу", en: "{{to get back to work}}" },
            { ru: "идти к врачу", en: "{{to go and see a/the doctor}}" },
            {
              ru: "до тех пор пока врач его не обследует и не выпишет ему лекарство",
              en: "{{until he has been examined and prescribed treatment by a doctor}}",
            },
            {
              ru: "Трудно сказать, что (какое лекарство) подходит для сыпи вашего мужа.",
              en: "{{It's hard to say which is suitable for your husband's rash.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Уделим немного внимания слову <strong>matter</strong>, которое встречается во многих
          выражениях. Вот некоторые из них:
        </p>
        <ul>
          <li>a matter of life and death — дело (вопрос) жизни и смерти</li>
          <li>to make matters worse — и что еще хуже</li>
          <li>reading matter — материалы для чтения</li>
          <li>printed matter — печатные материалы</li>
          <li>it doesn't matter — это не имеет значения, ничего страшного</li>
          <li>no matter what — все равно что, несмотря на то, что</li>
          <li>no matter how — все равно как, несмотря на то, как</li>
          <li>as a matter of fact — в сущности</li>
          <li>matter-of-fact — (о человеке) практичный, реально мыслящий, трезвый</li>
          <li>matter of (time, taste etc.) — вопрос (времени, вкуса и т.д.)</li>
          <li>another matter (= a different matter) — другая история (другой вопрос)</li>
          <li>
            That's the end of the matter. (= That's an end to the matter.) — Не о чем говорить. Это
            уже все.
          </li>
          <li>Nothing is the matter. — Ничего не произошло.</li>
          <li>It matters a lot. — Это имеет большое значение. Это много значит.</li>
          <li>What's the matter? — Что случилось? Что происходит?</li>
          <li>What's the matter with you? — Что с тобой случилось? Что с тобой происходит?</li>
        </ul>
      </Group>
      <Group>
        <p>Переведите предложения на английский язык, используя приведенные выше выражения:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Они не обратились бы к нам за помощью, если бы это не было делом жизни и смерти.",
              en: "{{They wouldn't have asked us for help if it weren't a matter of life and death.}}",
            },
            {
              ru: "Я должен отобрать для него материалы для чтения.",
              en: "{{I must select some reading matter for him.}}",
            },
            {
              ru: "Он тебя простит; это только вопрос времени.",
              en: "{{He'll forgive you; it's just a matter of time.}}",
            },
            {
              ru: "Он говорил о своем опыте очень трезво.",
              en: "{{He talked about his experiences in a matter-of-fact way.}}",
            },
            {
              ru: "Я поговорю с ним, что бы ни произошло.",
              en: "{{I'll talk to him no matter what happens.}}",
            },
            {
              ru: "Я ее люблю, но это уже другая история.",
              en: "{{I love her, but that's another matter.}}",
            },
            {
              ru: "Я не соглашусь на это, и здесь не о чем говорить.",
              en: "{{I won't agree to it and that's an end to the matter.}}",
            },
            {
              ru: "Что случилось с твоей рукой?",
              en: "{{What's the matter with your hand?}}",
            },
            {
              ru: "И что еще хуже, никто не пришел.",
              en: "{{To make matters worse, no one came.}}",
            },
            {
              ru: "Моя политическая карьера - это единственная вещь, которая имеет значение.",
              en: "{{My political career is the only thing that matters.}}",
            },
            {
              ru: "У меня от него нет известий около месяца, но я надеюсь, что с ним ничего не случилось.",
              en: "{{I haven't heard from him for a month or so, but I hope nothing's the matter with him.}}",
            },
            {
              ru: "Они хотят победить, несмотря ни на что.",
              en: "{{They want to win no matter what.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Выполните еще одно упражнение на перевод. Оно поможет проверить, насколько хорошо Вы
          знаете слова и словосочетания:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Он говорит, что сделал это сразу.",
              en: "{{He says he did it straightaway.}}",
            },
            {
              ru: "Никогда не втирай эту мазь.",
              en: "{{Never rub in this ointment.}}",
            },
            {
              ru: "Кто разрешит эту проблему?",
              en: "{{Who will clear up this problem?}}",
            },
            {
              ru: "У нас никогда не было этих книг на складе.",
              en: "{{We've never had those books in stock.}}",
            },
            {
              ru: "Такая сыпь появляется на ее теле весной.",
              en: "{{Such a rash breaks out on her body in spring.}}",
            },
            {
              ru: "Этот лосьон уже не прописывается врачами.",
              en: "{{This lotion is no longer prescribed by physicians.}}",
            },
            {
              ru: "Эти пятна должны исчезнуть в течение ближайших нескольких дней.",
              en: "{{These spots should disappear within the next few days.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          В фонетическом упражнении займемся д и ф т о н г о м <span data-transcription>[əu]</span>
        </p>
        <p>know; no; nowhere; low; load; post; fellow; coat; old; nose; phone; boat; broken</p>
      </Group>
      <Group>
        <p>А теперь поупражняемся в чтении предложений:</p>
        <ol>
          <li>This fellow phoned me.</li>
          <li>I don't know whether to unload this boat.</li>
          <li>I have seen no phone in the post office.</li>
          <li>He has broken his nose.</li>
          <li>She is low in funds.</li>
        </ol>
      </Group>
      <Group>
        <p>
          <em>
            Обратите внимание на то, что слова <strong>bow</strong> и <strong>row</strong> могут
            принимать различные значения, в зависимости от их произношения:
          </em>
        </p>
        <ul>
          <li>bow — кланяться</li>
          <li>row — ссора</li>
          <li>bow — лук</li>
          <li>row — грести (вёслами)</li>
        </ul>
      </Group>
    </>
  );
}
