import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function IntermediateLesson15Part1() {
  return (
    <>
      <h2>УРОК 15. ЧАСТЬ ПЕРВАЯ</h2>
      <p>Начинаем новый урок с повторения уже выученных Вами слов.</p>
      <ExerciseSection title="A.">
        <Group>
          <p>
            Дополните английские предложения одним из слов, приведенных ниже: 1. bill　2. change　3.
            library　4. colour　5. fruit　6. neighbours　7. pears　8. grapes　9. orange　10.
            break　11. grass　12. food
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Когда-то здесь была библиотека.",
                en: "There used to be a {{library}} here.",
              },
              {
                ru: "Незадолго до захода солнце было оранжевым.",
                en: "Shortly before sunset the sun was {{orange}}.",
              },
              {
                ru: "Мы должны оплатить этот счет до вторника.",
                en: "We have to pay this {{bill}} before Tuesday.",
              },
              {
                ru: "Мне не нравится цвет твоих брюк.",
                en: "I don’t like the {{colour}} of your trousers.",
              },
              {
                ru: "Вы должны регулярно есть фрукты.",
                en: "You must eat {{fruit}} regularly.",
              },
              {
                ru: "Ты встретила своих новых соседей?",
                en: "Have you met your new {{neighbours}}?",
              },
              { ru: "Вино делается из винограда.", en: "Wine is made of {{grapes}}." },
              {
                ru: "Купи немного груш в овощном магазине!",
                en: "Get some {{pears}} at the greengrocer’s.",
              },
              {
                ru: "Пора снова косить траву.",
                en: "It is time to mow the {{grass}} again.",
              },
              {
                ru: "Я устала, давай сейчас сделаем перерыв.",
                en: "I am tired, let’s have a {{break}} now.",
              },
              {
                ru: "Мы сделали некоторые изменения в наших планах.",
                en: "We’ve made some {{changes}} in our plans.",
              },
              { ru: "Котам нравится такой вид еды.", en: "Cats like this kind of {{food}}." },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>
            В следующем упражнении заполните пропуски в английских предложениях соответствующими
            словами:
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Австрия - красивая страна.",
                en: "Austria is a {{beautiful}} country.",
              },
              { ru: "Ты мало изменился.", en: "You have not {{changed}} much." },
              {
                ru: "Какие это уродливые животные!",
                en: "What {{ugly}} animals these are!",
              },
              {
                ru: "Он ничего об этом не помнит.",
                en: "He {{remembers}} nothing of it.",
              },
              {
                ru: "Я рад, что ты уже вернулся.",
                en: "I’m {{glad}} you’re back already.",
              },
              {
                ru: "Они никогда не спали больше 5 часов.",
                en: "They have never {{slept}} more than 5 hours.",
              },
              {
                ru: "Что случилось в течение того дня?",
                en: "What happened {{during}} that day?",
              },
              {
                ru: "Они вернулись очень усталыми.",
                en: "They {{returned}} very tired.",
              },
              { ru: "Почему Вы такой грустный?", en: "Why are you so {{sad}}?" },
              {
                ru: "Вам полезно есть свежие фрукты.",
                en: "{{Fresh}} fruit is good for you.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          Следующее упражнение закрепит употребление глагола <strong>to do</strong> в качестве
          вспомогательного и смыслового. Переведите предложения на английский язык, обращая особое
          внимание на значение глагола <strong>to do</strong>:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Напиши мне непременно!", en: "{{Do write to me!}}" },
            {
              ru: "Побывай у нас, когда у тебя будет время!",
              en: "{{Do visit us when you have time!}}",
            },
            { ru: "Будь же терпеливым!", en: "{{Do be patient!}}" },
            {
              ru: "Я это сделаю на следующей неделе.",
              en: "{{I will do it next week.}}",
            },
            {
              ru: "Она сделала прическу своей сестре.",
              en: "{{She has done her sister’s hair.}}",
            },
            { ru: "Почему Вы этого не сделали?", en: "{{Why didn’t you do it?}}" },
            { ru: "Он сделал всю работу.", en: "{{He did all the work.}}" },
            {
              ru: "Мы смотрим столько же фильмов, сколько и Вы.",
              en: "{{We watch as many films as you do.}}",
            },
            {
              ru: "Она вела машину так же быстро, как и я.",
              en: "{{She drove as quickly as I did.}}",
            },
            {
              ru: "Вы работаете напряженнее, чем они.",
              en: "{{You work harder than they do.}}",
            },
            {
              ru: "Он тратит столько же денег, сколько и она.",
              en: "{{He spends as much money as she does.}}",
            },
            {
              ru: "Я вернулся раньше, чем Вы.",
              en: "{{I returned earlier than you did.}}",
            },
            {
              ru: "Вы их знаете? - Нет. Но он знает.",
              en: "{{Do you know them? - No. But he does.}}",
            },
            {
              ru: "Кто видел программу на прошлой неделе? - Я.",
              en: "{{Who saw the programme last week? - I did.}}",
            },
            {
              ru: "Его попросили почистить это, и он это сделал.",
              en: "{{He was asked to clean it and he did so.}}",
            },
            {
              ru: "Я всегда думаю, что он не знает таких вещей, а он знает.",
              en: "{{I always think he does not know such things but he does.}}",
            },
            {
              ru: "Я думал, они дадут мне больше информации, а они не дали.",
              en: "{{I thought they would give me more information but they did not.}}",
            },
            { ru: "Поспеши!", en: "{{Do hurry!}}" },
            {
              ru: "Могу ли я что-нибудь для Вас сделать?",
              en: "{{Is there anything I can do for you?}}",
            },
            {
              ru: "Она не сделала домашнего задания.",
              en: "{{She hasn’t done her homework.}}",
            },
            {
              ru: "Кто поймал больше всего рыбы? - Он.",
              en: "{{Who caught the most fish? - He did.}}",
            },
            {
              ru: "Они обещали не делать этого и не сделали.",
              en: "{{They promised not to do it and they did not.}}",
            },
            {
              ru: "Он попросил нас подождать еще чуть-чуть и мы так и сделали.",
              en: "{{He asked us to wait a bit longer, and we did so.}}",
            },
            {
              ru: "Кто из Вас чинит велосипеды? - Я.",
              en: "{{Which of you repairs bicycles? - I do.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Новые слова обоих уроков касаются темы религии и церкви. Вот первая порция новых
          существительных. Читайте выразительно вслух:
        </p>
        <VocabList
          items={[
            { en: "grace", ru: "милость" },
            { en: "sin", ru: "грех" },
            { en: "churchyard", ru: "церковный двор" },
            { en: "grave", ru: "могила" },
            { en: "priest", ru: "священник" },
            { en: "organ", ru: "орган" },
            { en: "pulpit", ru: "амвон, кафедра" },
            { en: "pew", ru: "церковная скамья" },
            { en: "altar", ru: "алтарь" },
            { en: "collection-box", ru: "ящичек для пожертвований" },
            { en: "nave", ru: "неф" },
            { en: "sermon", ru: "проповедь" },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите их внимательно в другой последовательности:</p>
        <VocabList
          items={[
            { en: "collection-box", ru: "ящичек для пожертвований" },
            { en: "grave", ru: "могила" },
            { en: "sin", ru: "грех" },
            { en: "sermon", ru: "проповедь" },
            { en: "pulpit", ru: "амвон, кафедра" },
            { en: "churchyard", ru: "церковный двор" },
            { en: "grace", ru: "милость" },
            { en: "pew", ru: "церковная скамья" },
            { en: "priest", ru: "священник" },
            { en: "nave", ru: "неф" },
            { en: "organ", ru: "орган" },
            { en: "altar", ru: "алтарь" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Понаблюдайте за употреблением новых существительных в предложениях и обратите внимание на
          их перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Who is playing the **organ** tomorrow?",
              ru: "Кто играет завтра на органе?",
            },
            {
              en: "His previous **sermon** was better.",
              ru: "Его прошлая проповедь была лучше.",
            },
            {
              en: "This is a very old **pulpit**.",
              ru: "Это очень старый амвон.",
            },
            {
              en: "There are fewer and fewer **priests**.",
              ru: "Становится все меньше и меньше священников.",
            },
            {
              en: "We were walking down the church **nave**.",
              ru: "Мы шли вдоль церковного нефа.",
            },
            {
              en: "Whose **grave** is near your father’s?",
              ru: "Чья могила рядом с могилой Вашего отца?",
            },
            {
              en: "You can do it with God’s **grace**.",
              ru: "Вы можете сделать это Божьей милостью.",
            },
            {
              en: "There is a lot of money in the **collection-box**.",
              ru: "В ящичке для пожертвований много денег.",
            },
            {
              en: "Who is sitting in the first **pew**?",
              ru: "Кто сидит на первой скамье?",
            },
            {
              en: "There is a small **churchyard** there.",
              ru: "Там небольшой церковный двор.",
            },
            {
              en: "I have never thought it was a **sin**.",
              ru: "Я никогда не думал, что это грех.",
            },
            {
              en: "The **altar** was built in the fourteenth century.",
              ru: "Алтарь был построен в четырнадцатом веке.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь употребите новые слова самостоятельно, вставив их в английские предложения:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Украли ящичек для пожертвований.",
              en: "The {{collection-box}} was stolen.",
            },
            { ru: "Нет людей без греха.", en: "Nobody is without {{sin}}." },
            {
              ru: "Новость прочитали нам с амвона.",
              en: "The news was read to us from the {{pulpit}}.",
            },
            {
              ru: "Они больше не посещали могилу.",
              en: "They didn’t visit the {{grave}} any more.",
            },
            {
              ru: "Кто будет играть на органе на свадьбе?",
              en: "Who will play the {{organ}} at the wedding?",
            },
            {
              ru: "Священника попросили поспешить в больницу.",
              en: "The {{priest}} was asked to hurry to the hospital.",
            },
            { ru: "Попроси Божьей милости.", en: "Ask for God’s {{grace}}." },
            {
              ru: "Какая это длинная проповедь!",
              en: "What a long {{sermon}} this is!",
            },
            {
              ru: "Скамьи медленно заполнялись людьми.",
              en: "The {{pews}} were slowly filled with people.",
            },
            {
              ru: "Жених и невеста стояли перед алтарем.",
              en: "The bride and bridegroom were standing before the {{altar}}.",
            },
            {
              ru: "Когда-то рядом с гостиницей был церковный двор.",
              en: "There used to be a {{churchyard}} next to the hotel.",
            },
            {
              ru: "У нефа будет новая крыша.",
              en: "The {{nave}} will get a new roof.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Вот очередная группа новых слов. Поработайте над их произношением и запомните их русские
          значения:
        </p>
        <VocabList
          items={[
            { en: "Roman Catholic", ru: "римско-католический" },
            { en: "to say grace", ru: "произносить благодарственную молитву перед едой" },
            { en: "central", ru: "центральный" },
            { en: "to worship", ru: "поклоняться" },
            { en: "holy", ru: "святой" },
            { en: "to preach", ru: "проповедовать" },
            { en: "divine", ru: "божественный" },
            { en: "to sin", ru: "грешить" },
            { en: "graceful", ru: "грациозный, изящный" },
            { en: "to pray", ru: "молиться" },
            { en: "sinful", ru: "грешный" },
            { en: "to repent of", ru: "раскаяться" },
          ]}
        />
        <p>
          Слово <strong>divine</strong> встречается в выражении <strong>divine service</strong> -{" "}
          <em>служба божья</em>.
        </p>
      </Group>
      <Group>
        <p>А вот употребление новых слов в предложениях:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Not everybody can live a **holy** life.",
              ru: "Не каждый может жить святой жизнью.",
            },
            {
              en: "You have to **repent of** your sins.",
              ru: "Ты должен раскаяться в своих грехах.",
            },
            {
              en: "The nave is the **central** part of the church.",
              ru: "Неф - центральная часть церкви.",
            },
            {
              en: "We are members of the **Roman Catholic** Church.",
              ru: "Мы - члены Римско-католической церкви.",
            },
            {
              en: "Is it **sinful** to do that?",
              ru: "Так поступать грешно?",
            },
            {
              en: "He **prays** before he goes to bed.",
              ru: "Он молится перед тем, как ложится спать.",
            },
            {
              en: "Her movements are very **graceful**.",
              ru: "Ее движения очень грациозны.",
            },
            {
              en: "We say **grace** before and after meals.",
              ru: "Мы произносим благодарственные молитвы до и после еды.",
            },
            {
              en: "We can **worship** only one God.",
              ru: "Мы можем поклоняться только одному Богу.",
            },
            {
              en: "We **sin** every day of our lives.",
              ru: "Мы грешим каждый день нашей жизни.",
            },
            {
              en: "What is he going to **preach** about?",
              ru: "О чем он собирается проповедовать?",
            },
            {
              en: "Do you often attend **divine service**?",
              ru: "Вы часто ходите на службу божью?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Проверьте свое знание новых слов, заполнив ими пропуски в английских предложениях:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "“Божественный” означает “подобный Богу”.",
              en: "{{”Divine”}} means “like God”.",
            },
            { ru: "Воровать - грешно.", en: "It is {{sinful}} to steal." },
            { ru: "Мы молимся о помощи.", en: "We {{pray}} for help." },
            {
              ru: "Это римско-католическая церковь?",
              en: "Is it a {{Roman Catholic}} church?",
            },
            {
              ru: "Этот священник не будет проповедовать в следующее воскресенье.",
              en: "This {{priest}} will not {{preach}} next Sunday.",
            },
            {
              ru: "Он не раскаялся в своих грехах.",
              en: "He didn’t {{repent of}} his sins.",
            },
            {
              ru: "В центральной части города был пожар.",
              en: "There was a fire in the {{central}} part of the town.",
            },
            {
              ru: "Перед завтраком мы произносим благодарственную молитву.",
              en: "Before having breakfast we {{say grace}}.",
            },
            {
              ru: "Попытайтесь больше не грешить.",
              en: "Try not to {{sin}} any more.",
            },
            { ru: "Он пишет изящно.", en: "He writes in a {{graceful}} way." },
            {
              ru: "Это церковь, где мы поклоняемся Богу каждое воскресенье.",
              en: "This is the church where we {{worship}} every Sunday.",
            },
            {
              ru: "Кого называют Святым Отцом?",
              en: "Who is called the {{Holy Father}}?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь займемся грамматикой. Нам предстоит изучить новые правила, касающиеся вспомогательного
          употребления глагола <strong>to do</strong>.
        </p>
        <p>
          <em>
            Вы уже знаете, что соответствующие формы вспомогательного глагола <strong>to do</strong>{" "}
            употребляются в простом настоящем и прошедшем временах, если в предложении нет иного
            вспомогательного или модального глагола:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I **don’t know**.",
              ru: "*Я не знаю.*",
            },
            {
              en: "They **didn’t come**.",
              ru: "Они *не пришли.*",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>Существуют следующие исключения из этого правила:</em>
        </p>
        <p>
          <em>1. Отрицательная форма повелительного наклонения:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Don’t** be sad!",
              ru: "*Не грусти!*",
            },
          ]}
        />
        <p>
          <em>
            2. Отрицательная форма модального глагола <strong>to have to</strong>:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "You **don’t have to** leave yet.",
              ru: "Вам еще *не нужно* уходить.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Вспомогательный глагол <strong>to do</strong> не употребляется в отрицательных
          предложениях, относящихся к целой части предыдущего предложения:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Is it going to rain? - I **hope not**.",
              ru: "Будет дождь? - Я надеюсь, нет.",
            },
            {
              en: "Does he like pop music? - I **suppose not**.",
              ru: "Ему нравится поп-музыка? - Я полагаю, нет.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Вы также знаете, что вспомогательный глагол <strong>to do</strong> служит и для
            образования вопросительных или вопросительно-отрицательных предложений, если в этих
            предложениях нет иного вспомогательного или модального глагола:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Do** they **know**?",
              ru: "Они знают?",
            },
            {
              en: "**Don’t** they **know**?",
              ru: "Разве они не знают?",
            },
            {
              en: "**Did** I **show** it to you?",
              ru: "Я Вам это показывал?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            В вопросах к подлежащему вспомогательный глагол не употребляется, если в вопросе нет
            отрицания. Форма глагола такая же, как и в утвердительном предложении:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Who visited** you there?",
              ru: "Кто Вас там навещал?",
            },
            {
              en: "**Which** of you **wants** to stay longer?",
              ru: "Кто из вас хочет остаться дольше?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Однако, если в вопросе к подлежащему есть отрицание, мы употребляем соответствующую
            форму глагола <strong>to do</strong>:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Who **didn’t enjoy** the beautiful weather?",
              ru: "Кому не понравилась прекрасная погода?",
            },
            {
              en: "Who **doesn’t want** to drink tea?",
              ru: "Кто не хочет пить чай?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Форма <strong>to do</strong> употребляется в предложениях, начинающихся с наречий и с
          оборотов, содержащих наречия с отрицательным или ограничительным значением. В этом случае
          используется обратный порядок слов в предложении, то есть <strong>do/did</strong> ставится
          перед подлежащим, как в вопросительных предложениях:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Only after** I had seen it with my own eyes **did** I believe it.",
              ru: "Я в это поверил только после того, как увидел своими собственными глазами.",
            },
            {
              en: "**Hardly had** the boy seen me when he ran away.",
              ru: "Едва мальчик увидел меня, как убежал.",
            },
            {
              en: "**Little does** he know how hard we tried.",
              ru: "Он и не подозревает, как усердно мы старались.",
            },
            {
              en: "**Only** yesterday **did** she tell me.",
              ru: "Она мне сказала только вчера.",
            },
            {
              en: "**Not until very late did** they arrive.",
              ru: "Они прибыли только очень поздно.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Переведите предложения на английский язык. Выполнив это упражнение, Вы сможете проверить,
          насколько Вы усвоили грамматический материал:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Она не курит много.", en: "{{She doesn’t smoke much.}}" },
            {
              ru: "Они не слушают эту программу.",
              en: "{{They don’t listen to this programme.}}",
            },
            { ru: "Мы не торопимся.", en: "{{We are not in a hurry.}}" },
            {
              ru: "Вы не сможете починить это сами.",
              en: "{{You can’t repair it yourself.}}",
            },
            { ru: "Не будьте таким серьезным!", en: "{{Don’t be so serious!}}" },
            {
              ru: "Им еще не нужно садиться в самолет.",
              en: "{{They don’t have to board the plane yet.}}",
            },
            {
              ru: "Могу я его сейчас видеть? - Боюсь, что нет.",
              en: "{{Can I see him now? - I am afraid not.}}",
            },
            { ru: "Он часто ездит за границу?", en: "{{Does he often go abroad?}}" },
            { ru: "Они рады?", en: "{{Are they glad?}}" },
            { ru: "Можно нам войти?", en: "{{May we come in?}}" },
            {
              ru: "Кто Вас встретил на вокзале?",
              en: "{{Who met you at the railway station?}}",
            },
            {
              ru: "Кто из вас заработал больше всего денег?",
              en: "{{Which of you earned the most money?}}",
            },
            {
              ru: "Какой мальчик не хочет быть летчиком?",
              en: "{{What boy doesn’t want to be a pilot?}}",
            },
            {
              ru: "Кто не хочет быть счастливым?",
              en: "{{Who doesn’t want to be happy?}}",
            },
            {
              ru: "Едва он вошел в комнату, как стал задавать вопросы.",
              en: "{{Hardly had he entered the room when he started asking questions.}}",
            },
            {
              ru: "Лишь через два дня я вспомнил, куда положил это.",
              en: "{{Only after two days did I remember where I had put it.}}",
            },
            {
              ru: "Никогда я такого не видел.",
              en: "{{Never had I seen such a thing.}}",
            },
            {
              ru: "Только потом мы их заметили.",
              en: "{{Only then did we notice them.}}",
            },
            {
              ru: "Только на прошлой неделе они сказали, что тогда произошло.",
              en: "{{Not until last week did they say what had happened then.}}",
            },
          ]}
        />
      </Group>
    </>
  );
}
