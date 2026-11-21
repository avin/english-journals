import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function AdvancedLesson14Part1() {
  return (
    <>
      <h2>УРОК 14. ЧАСТЬ ПЕРВАЯ</h2>
      <Group>
        <p>
          <strong>A.</strong> Дополните английские предложения недостающими словами или выражениями:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Не нажимай на клавиши фортепиано так сильно.",
              en: "Don't press the piano {{keys}} so hard.",
            },
            {
              ru: "Никогда раньше я не слышал этого произведения.",
              en: "I've never heard this {{composition}} before.",
            },
            {
              ru: "Следует отремонтировать этот микрофон.",
              en: "This {{microphone}} needs to be repaired.",
            },
            {
              ru: "(Эта) записывающая головка нуждается в чистке.",
              en: "The {{recording-head}} has to be cleaned.",
            },
            {
              ru: "Это очень интересная интерпретация этой пьесы.",
              en: "This is a very interesting {{adaptation}} of the play.",
            },
            {
              ru: "Ты не должен был покупать такое дорогое оборудование.",
              en: "You shouldn't have bought such expensive {{equipment}}.",
            },
            {
              ru: "Эта сцена слишком маленькая для такого большого оркестра.",
              en: "This {{stage}} is too small for such a big orchestra.",
            },
            {
              ru: "Мы желаем им больших успехов.",
              en: "We wish them a lot of {{success}}.",
            },
            {
              ru: "В конкурсе победил самый молодой пианист.",
              en: "The competition was won by the youngest {{pianist}}.",
            },
            {
              ru: "Я знаю все его достижения.",
              en: "I'm familiar with all his {{achievements}}.",
            },
            {
              ru: "Мы должны купить новые комплекты клавиатуры.",
              en: "We must buy new {{keyboards}}.",
            },
            {
              ru: "Этот театр может вместить много публики.",
              en: "The theatre can accommodate a very large {{audience}}.",
            },
            {
              ru: "Ты достиг уже всего, чего хотел.",
              en: "You've already {{achieved}} all you wanted.",
            },
            {
              ru: "Он может прекрасно имитировать голоса животных.",
              en: "He can perfectly {{imitate}} animal voices.",
            },
            {
              ru: "Тебе не нужно знать этот текст наизусть.",
              en: "You don't have to know the text {{by heart}}.",
            },
            {
              ru: "Как ты объяснишь своё вчерашнее отсутствие?",
              en: "How can you {{account}} for your absence yesterday?",
            },
            {
              ru: "Как часто ты встречался с ней прошлым летом?",
              en: "How {{frequently}} did you meet her last summer?",
            },
            {
              ru: "Ты можешь забрать меня сегодня вечером с железнодорожного вокзала.",
              en: "You can {{pick me up}} at the railway station tonight.",
            },
            {
              ru: "Почему президент перенёс (отложил) встречу со своим политическим оппонентом?",
              en: "Why did the president {{postpone}} the meeting with his political opponent?",
            },
            {
              ru: "Я не могу больше слушать эту оглушающую музыку.",
              en: "I can no longer listen to that {{deafening}} music.",
            },
            {
              ru: "Я хочу быть удачливым бизнесменом.",
              en: "I want to be a {{successful}} businessman.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>B.</strong> В грамматическом упражнении Вы повторите глаголы <strong>need</strong>
          , <strong>dare</strong> и <strong>used to</strong>. В вопросах и отрицаниях с dare чаще
          используют do. Переведите на английский язык:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Действительно ли тебе нужны эти деньги?",
              en: "{{Do you really need this money?}}",
            },
            {
              ru: "Нам не нужна никакая новая одежда.",
              en: "{{We don't need any new clothes.}}",
            },
            {
              ru: "Нам нужно было больше информации, чем Вы нам предоставили.",
              en: "{{We needed more information than you'd given to us.}}",
            },
            {
              ru: "Нам была не нужна твоя помощь.",
              en: "{{We didn't need your aid.}}",
            },
            {
              ru: "Должен ли ты найти ещё одного человека?",
              en: "{{Do you need to find another person?}}",
            },
            {
              ru: "Нам не нужно работать так усердно.",
              en: "{{We needn't work so hard.}}",
            },
            {
              ru: "Мне сказали, что мне не нужно писать ещё одно заявление.",
              en: "{{I was told I needn't write another application.}}",
            },
            {
              ru: "Тебе не следовало покупать так много цветов.",
              en: "{{You needn't have bought so many flowers.}}",
            },
            {
              ru: "Ей не следовало так долго ждать.",
              en: "{{She needn't have waited so long.}}",
            },
            {
              ru: "Он осмеливается опаздывать на работу?",
              en: "{{Does he dare to come to work late?}}",
            },
            {
              ru: "Как она смеет говорить так (таким образом)?",
              en: "{{How dare she speak like that?}}",
            },
            {
              ru: "Он что, не осмеливается поговорить со своим боссом?",
              en: "{{Doesn't he dare to talk to his boss?}}",
            },
            {
              ru: "Он осмелился изменить своё мнение.",
              en: "{{He dared to change his mind.}}",
            },
            {
              ru: "Она осмелилась критиковать его.",
              en: "{{She dared to criticize him.}}",
            },
            { ru: "Он осмелится это написать.", en: "{{He will dare to write it.}}" },
            {
              ru: "Мы не осмеливаемся с ним ссориться.",
              en: "{{We don't dare to quarrel with him.}}",
            },
            {
              ru: "Он не осмелился меня прервать.",
              en: "{{He didn't dare to interrupt me.}}",
            },
            {
              ru: "Как ты смеешь говорить со мной так (таким образом)?",
              en: "{{How dare you speak to me like that?}}",
            },
            {
              ru: "Он был (когда-то) удачливым писателем.",
              en: "{{He used to be a successful writer.}}",
            },
            {
              ru: "Обычно я ездил последним поездом.",
              en: "{{I used to take the last train.}}",
            },
            {
              ru: "Когда-то он бегал в этом парке.",
              en: "{{He used to run in the park.}}",
            },
            {
              ru: "Он раньше работал в этой фирме?",
              en: "{{Did he use to work for this company?}}",
            },
            {
              ru: "Он обычно мало говорил, когда работал у нас.",
              en: "{{He didn't use to speak much when he was our employee.}}",
            },
            {
              ru: "Он не учился много, когда был студентом.",
              en: "{{He didn't use to study hard when he was a student.}}",
            },
            {
              ru: "Я не привык пить так много чая.",
              en: "{{I am not used to drinking so much tea.}}",
            },
            {
              ru: "Я не привык ложиться спать так рано.",
              en: "{{I'm not used to going to bed so early.}}",
            },
            {
              ru: "Она привыкла молиться по утрам.",
              en: "{{She was used to saying her prayers early in the morning.}}",
            },
            { ru: "Он привык печатать на машинке.", en: "{{He got used to typing.}}" },
          ]}
        />
      </Group>
      <Group>
        <p>Познакомьтесь с новыми словами, которые встречаются в последней части текста:</p>
        <VocabList
          items={[
            { en: "ideogram", ru: "идеограмма" },
            { en: "to attain", ru: "достигнуть, добиться" },
            { en: "attainment", ru: "достижение" },
            { en: "wisdom", ru: "мудрость" },
            { en: "serenity", ru: "ясность, безмятежность" },
            { en: "combination", ru: "объединение, комбинация, сочетание" },
            { en: "inner", ru: "внутренний" },
            { en: "tranquillity", ru: "спокойствие" },
            { en: "to link", ru: "соединить" },
            { en: "concept", ru: "понятие, концепция" },
            { en: "to ascend", ru: "войти (на что-то), подниматься, восходить" },
            { en: "feat", ru: "подвиг, геройский поступок" },
            { en: "above all", ru: "выше всего, прежде всего" },
            { en: "spiritual", ru: "духовный" },
            { en: "in view of", ru: "с точки зрения, в свете" },
            { en: "to conquer", ru: "подчинить, завоевать, добыть" },
          ]}
        />
      </Group>
      <Group>
        <p>Познакомьтесь с предложениями, в которых употребляются новые слова:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Do you know any Chinese or Japanese **ideograms**?",
              ru: "Знаешь ли ты какие-нибудь китайские или японские идеограммы?",
            },
            {
              en: "Do you have any idea how to **attain** this goal?",
              ru: "Есть ли у тебя какое-нибудь представление, как достичь этой цели?",
            },
            {
              en: "We all admire his **wisdom**.",
              ru: "Мы все восхищаемся его мудростью.",
            },
            {
              en: "I envy your enthusiasm and **serenity**.",
              ru: "Я завидую твоему энтузиазму и спокойствию.",
            },
            {
              en: "She needs **inner** tranquillity.",
              ru: "Ей нужно внутреннее спокойствие.",
            },
            {
              en: "It's a rare **combination** of heavy metals.",
              ru: "Это редкое сочетание тяжёлых металлов.",
            },
            {
              en: "There is a relative political **tranquillity** in this country.",
              ru: "В этой стране царит относительное политическое спокойствие.",
            },
            {
              en: "This problem is by no means **linked** to ours.",
              ru: "Эта проблема никак не связана с нашей.",
            },
            {
              en: "Are you familiar with the **concept**?",
              ru: "Это понятие тебе знакомо?",
            },
            {
              en: "You must **ascend** to the top floor.",
              ru: "Ты должен подняться на самый верхний этаж.",
            },
            {
              en: "He received a medal for his heroic **feat**.",
              ru: "Он получил медаль за свой героический поступок.",
            },
            {
              en: "He is, **above all**, a politician.",
              ru: "Прежде всего он политик.",
            },
            {
              en: "The novel presents a **spiritual** journey of the main hero.",
              ru: "Роман представляет духовное путешествие главного героя.",
            },
            {
              en: "Do you think that the **attainment** of happiness is at all possible?",
              ru: "Думаешь ли ты, что достижение счастья вообще возможно?",
            },
            {
              en: "**In view of** what has been said, I feel obliged to give up this position.",
              ru: "В свете того, что было сказано, я чувствую себя обязанным отказаться от этой должности.",
            },
            {
              en: "What nations **conquered** this country in the eleventh century?",
              ru: "Какие народы завоевали эту страну в одиннадцатом веке?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Используйте новые слова для дополнения английских предложений:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Все восхищались его подвигом.",
              en: "Everybody admired his heroic feat.",
            },
            {
              ru: "Это было хорошее сочетание цветов.",
              en: "It was a good colour combination.",
            },
            {
              ru: "Ты переоцениваешь мою мудрость.",
              en: "You overestimate my wisdom.",
            },
            {
              ru: "Никто не в состоянии этого достичь, как бы сильно они ни пытались.",
              en: "Nobody will attain it no matter how hard they try.",
            },
            {
              ru: "Я никогда не видел таких идеограмм.",
              en: "I've never seen such ideograms.",
            },
            {
              ru: "И прежде всего помни о том, чтобы дать нам знать, когда ты выезжаешь.",
              en: "And above all remember to let us know when you're leaving.",
            },
            {
              ru: "Он советник в духовных делах.",
              en: "He is an advisor in spiritual matters.",
            },
            {
              ru: "Сколько раз эта страна была завоевана иностранными захватчиками?",
              en: "How many times has this country been conquered by foreign invaders?",
            },
            {
              ru: "Я по-прежнему не способен понять эту концепцию.",
              en: "I'm still unable to understand this concept.",
            },
            {
              ru: "Его спокойствие помогает ему справляться с самыми трудными ситуациями.",
              en: "His serenity helps him to cope with the most difficult situations.",
            },
            {
              ru: "Было много квартир, окна которых выходили во внутренний дворик.",
              en: "There were many flats overlooking the inner courtyard.",
            },
            {
              ru: "Это период относительного политического спокойствия.",
              en: "This is a period of relative political tranquillity.",
            },
            {
              ru: "Ты должен мне обещать, что никогда не будешь пробовать подняться на ту гору.",
              en: "You must promise me you'll never try to ascend that mountain.",
            },
            {
              ru: "Ты думаешь, что достижение этой цели возможно?",
              en: "Do you think that the {{attainment}} of this aim is possible?",
            },
            {
              ru: "В свете этого факта я думаю, что не имею права отклонить их заявление.",
              en: "{{In view of this fact I think I have no right to reject their application.}}",
            },
            {
              ru: "Нет основания связывать между собой эти две вещи.",
              en: "There is no evidence to {{link}} these two things.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь познакомьтесь с текстом:</p>
        <div>
          <p>
            <strong>Chinese Ideogram</strong>
          </p>
          <p>
            In China the ideogram for a man who has attained wisdom and serenity is a combination of
            the word for "man" and "mountain". Inner tranquillity and the knowledge of self are
            linked to the concept of a mountain. Ascending a mountain is not only a physical feat;
            it is, above all, a spiritual attainment as people spiritually unite with nature.
          </p>
          <p>
            In view of it, humans must learn that they should not "conquer" all things around them.
            They must learn to be with all things because they are a part of all things around them.
          </p>
        </div>
      </Group>
      <Group>
        <p>Прочтите текст ещё раз, чтобы правильно ответить на вопросы:</p>
        <TransExercise
          direction="en-en2"
          items={[
            {
              en: "What kind of combination is the ideogram for a man in China who has attained wisdom and serenity?",
              en2: '{{In China the ideogram for a man who has attained wisdom and serenity is a combination of the word for "man" and "mountain".}}',
            },
            {
              en: "What is inner tranquillity and the knowledge of self linked to?",
              en2: "{{Inner tranquillity and the knowledge of self are linked to the concept of a mountain.}}",
            },
            {
              en: "What does ascending a mountain mean?",
              en2: "{{Ascending a mountain is not only a physical feat; it is, above all, a spiritual attainment as people spiritually unite with nature.}}",
            },
            {
              en: "What must humans learn?",
              en2: '{{Humans must learn that they should not "conquer" all things around them. They must learn to be with all things because they are a part of all things around them.}}',
            },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите предложения текста на русский язык:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: 'In China the ideogram for a man who has attained wisdom and serenity is a combination of the word for "man" and "mountain".',
              ru: 'В Китае идеограмма, обозначающая человека, который достиг мудрости и спокойствия духа, является сочетанием слов, обозначающих "человек" и "гора".',
            },
            {
              en: "Inner tranquillity and the knowledge of self are linked to the concept of a mountain.",
              ru: "Внутренний покой и знание самого себя связаны с понятием горы.",
            },
            {
              en: "Ascending a mountain is not only a physical feat;",
              ru: "Восхождение на гору — это не только физический подвиг;",
            },
            {
              en: "it is, above all, a spiritual attainment as people spiritually unite with nature.",
              ru: "это, прежде всего, духовное достижение, когда человек духовно объединяется с природой.",
            },
            {
              en: 'In view of it, humans must learn that they should not "conquer" all things around them.',
              ru: "В свете этого люди должны понять, что они не должны подчинять себе всё вокруг (досл.: завоевывать).",
            },
            {
              en: "They must learn to be with all things because they are a part of all things around them.",
              ru: "Они должны научиться сосуществовать со всеми вещами, так как они являются частью всего, что находится вокруг них.",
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
              ru: "достичь мудрости и спокойствия духа",
              en: "{{to attain wisdom and serenity}}",
            },
            { ru: "знание самого себя", en: "{{the knowledge of self}}" },
            { ru: "внутренний покой", en: "{{inner tranquillity}}" },
            {
              ru: "восхождение на гору / завоевание горы",
              en: "{{ascending a mountain}}",
            },
            { ru: "триумф физического тела", en: "{{physical feat}}" },
            { ru: "духовное достижение", en: "{{spiritual attainment}}" },
          ]}
        />
      </Group>
      <Group>
        <p>В грамматической части проанализируем различия между несколькими парами выражений:</p>
        <p>
          <strong>in case of</strong> — в случае, на случай; <strong>in the case of</strong> — в
          случае, если речь идёт о ...
        </p>
        <p>In case of emergency dial this number. — В случае аварии набери этот номер.</p>
        <p>
          Jane's bad results were partly due to illness, but in the case of John, no such excuse is
          possible. — Плохие результаты Джэйн были отчасти вызваны её болезнью, но если речь идёт о
          Джоне (досл.: в случае Джона), такое объяснение неприемлемо.
        </p>
      </Group>
      <Group>
        <p>
          <strong>in (the) face of</strong> — несмотря на; <strong>on the face of (it)</strong> — с
          виду, на вид, на первый взгляд
        </p>
        <p>
          He was brave in the face of such danger. — Он проявил отвагу, несмотря на такую опасность.
        </p>
        <p>
          On the face of it, it sounds like a good idea. — На первый взгляд, это похоже на хорошую
          идею.
        </p>
      </Group>
      <Group>
        <p>
          <strong>by the name (of)</strong> — по имени/фамилии; <strong>in the name of</strong> — во
          имя, именем (закона)
        </p>
        <p>
          A woman by the name of Brown called you yesterday. — Женщина по фамилии Браун звонила вчера
          тебе.
        </p>
        <p>Stop it in the name of the law! — Именем закона, прекрати это!</p>
      </Group>
      <Group>
        <p>
          <strong>at the point of</strong> — буквально перед (книжное); <strong>to be on the point of</strong>{" "}
          — как раз собираться что-то сделать
        </p>
        <p>
          He is at the point of death. — Он при смерти. (досл.: Он уже буквально перед смертью; книжное выражение.)
        </p>
        <p>
          I was on the point of going to bed when my mother phoned. — Я как раз собирался пойти
          спать, когда позвонила моя мама.
        </p>
      </Group>
      <Group>
        <p>
          <strong>at the sight of</strong> — от вида, при виде; <strong>in the sight of</strong> —
          перед лицом
        </p>
        <p>
          She burst out laughing at the sight of his new trousers. — Она расхохоталась, когда
          увидела (досл.: при виде) его новые брюки.
        </p>
        <p>In the sight of God we are all equal. — Перед лицом Бога мы все равны.</p>
      </Group>
      <Group>
        <p>
          <strong>at the same time</strong> — одновременно; <strong>in the same time</strong> — за
          то же время
        </p>
        <p>We reached London at the same time. — Мы достигли Лондона одновременно.</p>
        <p>
          We reached London in the same time as they did. — Мы добрались до Лондона за то же время,
          что и они.
        </p>
      </Group>
      <Group>
        <p>
          <strong>at the time of</strong> — во время (конкретное); <strong>in time of</strong> — во
          время, в период (вообще)
        </p>
        <p>I was there at the time of his visit. — Я был там во время его визита.</p>
        <p>in time of hunger — в период голода</p>
      </Group>
      <Group>
        <p>
          <strong>in time</strong> — вовремя (перед каким-то моментом времени);{" "}
          <strong>on time</strong> — в назначенное время, пунктуально
        </p>
        <p>We arrived there in time. — Мы прибыли туда вовремя.</p>
        <p>We arrived there on time. — Мы прибыли туда пунктуально.</p>
      </Group>
      <Group>
        <p>
          <strong>in</strong> — через (какое-то время); <strong>within</strong> — в течение
          (какого-то времени)
        </p>
        <p>He will arrive in an hour. — Он будет через час.</p>
        <p>He will arrive within an hour. — Он будет в течение часа.</p>
      </Group>
      <Group>
        <p>Переведите предложения на английский язык, используя новые выражения:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Возьми свой зонт на случай дождя.",
              en: "{{Take your umbrella in case it rains.}}",
            },
            {
              ru: "Они по-прежнему улыбаются, несмотря на такие трудности.",
              en: "{{They keep on smiling in the face of such difficulties.}}",
            },
            {
              ru: "Именем закона, откройте дверь!",
              en: "{{Open the door in the name of the law!}}",
            },
            {
              ru: "Я как раз собрался выходить, когда услышал крик.",
              en: "{{I was on the point of leaving when I heard a scream.}}",
            },
            {
              ru: "Он потерял сознание при виде крови.",
              en: "{{He fainted at the sight of blood.}}",
            },
            { ru: "Мы как раз вовремя.", en: "{{We're just in time.}}" },
            {
              ru: "Он почти никогда не приходит в назначенное время.",
              en: "{{He hardly ever comes on time.}}",
            },
            { ru: "Я вернусь через час.", en: "{{I'll be back in an hour.}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          В этом упражнении Вы закрепите новый грамматический и лексический материал, с которым Вы
          познакомились в этой части урока. Переведите предложения на английский язык:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Перед лицом Бога богатые и бедные равны.",
              en: "{{In the sight of God the rich and the poor are equal.}}",
            },
            {
              ru: "Полиция подозревает, что эти два преступления между собой связаны.",
              en: "{{The police suspect that the two crimes are interlinked.}}",
            },
            {
              ru: "Я никогда не слышал об этой концепции.",
              en: "{{I've never heard of this concept.}}",
            },
            {
              ru: "Он пережил войну и дожил до старости. (досл.: достиг пожилых лет)",
              en: "{{He survived the war and attained an old age.}}",
            },
            {
              ru: "Идеограммы — это письменные знаки, которые символизируют идею или вещь.",
              en: "{{Ideograms are written signs which represent an idea or thing.}}",
            },
            {
              ru: "Никто не ожидал, что он прибудет в течение ближайших двух часов.",
              en: "{{No one expected him to arrive within the next two hours.}}",
            },
            {
              ru: "Несмотря на серьёзные трудности, ему удалось достичь своих целей.",
              en: "{{In the face of serious difficulties he managed to attain his goals.}}",
            },
            {
              ru: "Я как раз собирался начать работу, когда зашёл мой сосед.",
              en: "{{I was on the point of beginning my work when a neighbour of mine dropped by.}}",
            },
            {
              ru: "Все восхищались его подвигом.",
              en: "{{Everybody admired his feat.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          В фонетическом упражнении вернёмся ещё раз к звуку <span data-transcription>[ə:]</span>.
          На этот раз сравним его со звуком <span data-transcription>[æ]</span>, о котором шла речь
          в предыдущих уроках.
        </p>
        <ul>
          <li>
            bad <span data-transcription>[bæd]</span> — bird <span data-transcription>[bə:d]</span>
          </li>
          <li>
            hat <span data-transcription>[hæt]</span> — heard <span data-transcription>[hə:d]</span>
          </li>
          <li>
            had <span data-transcription>[hæd]</span> — herd <span data-transcription>[hə:d]</span>
          </li>
          <li>
            cat <span data-transcription>[kæt]</span> — curt <span data-transcription>[kə:t]</span>
          </li>
        </ul>
      </Group>
      <Group>
        <p>
          Потренируйтесь произносить <span data-transcription>[æ]</span> и{" "}
          <span data-transcription>[ə:]</span> в контексте предложений:
        </p>
        <ol>
          <li>That man heard a bird.</li>
          <li>He had a herd of goats.</li>
          <li>That cat had murdered that bad bird.</li>
          <li>She has heard that he can't go to church on Saturday.</li>
          <li>He has heard of a man who catches birds and cats.</li>
        </ol>
        <p>
          Слова <strong>that, has, had</strong> имеют свои ударные и безударные формы. При
          произношении это выражается соответственно звуком <span data-transcription>[æ]</span> или{" "}
          <span data-transcription>[ə]</span>
        </p>
      </Group>
    </>
  );
}
