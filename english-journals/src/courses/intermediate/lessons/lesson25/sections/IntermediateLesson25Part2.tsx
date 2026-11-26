import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function IntermediateLesson25Part2() {
  return (
    <>
      <h2>УРОК 25. ЧАСТЬ ВТОРАЯ</h2>
      <p>Вернемся к словам, связанным с деревенской и сельскохозяйственной тематикой.</p>
      <ExerciseSection title="A.">
        <Group>
          <p>Дополните английские предложения следующими словами:</p>
          <p>
            1. country lanes　2. hedges　3. crow　4. scarecrow　5. cattle　6. cattle farming　7.
            arable farming　8. mixed farming　9. rat　10. rodents　11. dairy　12. dairy produce
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "В пахотном земледелии выращиваются различные культуры.",
                en: "In {{arable farming}} various crops are grown.",
              },
              {
                ru: "Молоко и масло — это молочные продукты.",
                en: "Milk and butter are {{dairy produce}}.",
              },
              { ru: "Та черная птица — ворона?", en: "Is that black bird a {{crow}}?" },
              {
                ru: "На этой ферме содержится пятьдесят голов скота.",
                en: "We have fifty head of {{cattle}} on this farm.",
              },
              {
                ru: "Пугало должно быть похожим на человека.",
                en: "A {{scarecrow}} is meant to resemble a human being.",
              },
              { ru: "Мыши являются грызунами.", en: "Mice are {{rodents}}." },
              {
                ru: "Для скотоводства требуется большое количество пастбищ.",
                en: "{{Cattle farming}} needs a lot of pasture.",
              },
              {
                ru: "Сельские дороги окружены живой изгородью.",
                en: "The country roads are lined with {{hedges}}.",
              },
              { ru: "Крысы распространяют болезни.", en: "Rats spread diseases." },
              {
                ru: "Мы содержим скот и выращиваем растения; это называется смешанным хозяйством.",
                en: "We have cattle and we grow crops; this is called {{mixed farming}}.",
              },
              {
                ru: "Эти сельские тропинки довольно узкие.",
                en: "These {{country lanes}} are rather narrow.",
              },
              {
                ru: "Каждое утро молоко забирают на маслозавод.",
                en: "Every morning the milk is taken to the {{dairy}}.",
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
              { ru: "Конечно, я не против.", en: "{{Of course}}, I don’t mind." },
              {
                ru: "Поторопись: солнце уже зашло.",
                en: "Hurry up; the sun has already {{set}}.",
              },
              {
                ru: "Он шел по деревенской дороге.",
                en: "He was walking {{along}} a country road.",
              },
              {
                ru: "Вся эта работа, которую мы сделали, не дала обильных результатов.",
                en: "All the work we have done has not {{yielded}} much.",
              },
              { ru: "Эти насекомые вредны.", en: "These insects are {{harmful}}." },
              {
                ru: "Завтра мы будем сажать картофель.",
                en: "We are {{planting}} the potatoes tomorrow.",
              },
              {
                ru: "Климат в вашей стране еще более влажный.",
                en: "The climate in your country is even {{wetter}}.",
              },
              {
                ru: "Должен ли я стричь эту овцу?",
                en: "Shall I {{shear}} the sheep?",
              },
              { ru: "Почва сейчас слишком сухая.", en: "The soil is too {{dry}} now." },
              {
                ru: "Эта древесина недостаточно высохла.",
                en: "The wood hasn’t {{dried}} enough.",
              },
              { ru: "Держать свиней выгодно.", en: "Keeping pigs is {{profitable}}." },
              {
                ru: "Нет ли лучшего способа, чтобы отпугнуть этих птиц?",
                en: "Isn’t there a better way to {{scare}} the birds away?",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          В очередном упражнении сосредоточимся на употреблении некоторых наречий и союзов.
          Переведите на английский:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Он знает, что я должен тебе деньги.",
              en: "{{He knows I owe you money.}}",
            },
            {
              ru: "Я вижу, что у тебя сейчас нет времени.",
              en: "{{I see you have no time now.}}",
            },
            {
              ru: "Я думаю, что он там встретится с тобой.",
              en: "{{I think he will meet you there.}}",
            },
            {
              ru: "Мы понимаем, что Вы будете платить по частям.",
              en: "{{We understand you will pay in instalments.}}",
            },
            {
              ru: "Я чувствую, что в этом конверте ничего нет.",
              en: "{{I can feel the envelope is empty.}}",
            },
            {
              ru: "Он забыл, что они уже выехали.",
              en: "{{He has forgotten they have already left.}}",
            },
            {
              ru: "Оказалось, что все магазины были закрыты.",
              en: "{{It appeared all the shops were closed.}}",
            },
            {
              ru: "Кот также поцарапал мою кузину.",
              en: "{{The cat has scratched my cousin too.}}",
            },
            {
              ru: "Доктор перевязал также и твое колено?",
              en: "{{Has the doctor bandaged your knee too?}}",
            },
            { ru: "Я тоже должен позвонить.", en: "{{I have to make a call too.}}" },
            {
              ru: "Этот другой номер тоже находится в списке.",
              en: "{{The other number is listed too.}}",
            },
            {
              ru: "Ты не можешь послать свои собственные письма?",
              en: "{{Can’t you post your own letters?}}",
            },
            {
              ru: "У тебя нет собственного телефонного справочника?",
              en: "{{Haven’t you got a telephone directory of your own?}}",
            },
            {
              ru: "Мы все вели собственные автомобили.",
              en: "{{We all drove our own cars.}}",
            },
            {
              ru: "У него никогда не было собственного телевизора.",
              en: "{{He has never had a television set of his own.}}",
            },
            {
              ru: "Они уже забинтовали его ногу.",
              en: "{{They have bandaged his leg already.}}",
            },
            { ru: "Ты еще этого не отослал?", en: "{{Haven’t you posted it yet?}}" },
            {
              ru: "Ты уже продиктовала все те письма?",
              en: "{{Have you dictated all those letters already?}}",
            },
            { ru: "Еще не слишком поздно.", en: "{{It is not too late yet.}}" },
            { ru: "Уже половина восьмого.", en: "{{It is half past seven already.}}" },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите вслух новые слова, особое внимание уделяя произношению:</p>
        <VocabList
          items={[
            { en: "psychiatric hospital", ru: "психиатрическая больница" },
            { en: "psychiatric patient", ru: "пациент психиатрической больницы" },
            { en: "insanity", ru: "умопомешательство, безумие" },
            { en: "reason", ru: "разум, рассудок" },
            { en: "consciousness", ru: "сознание" },
            { en: "memory", ru: "память" },
            { en: "common sense", ru: "здравый смысл" },
            { en: "presence of mind", ru: "полное сознание, вменяемость, присутствие духа" },
            { en: "reminder", ru: "напоминание, предупреждение" },
            { en: "hint", ru: "подсказка, совет" },
            { en: "allusion", ru: "упоминание, намек" },
          ]}
        />
      </Group>
      <Group>
        <p>Повторим еще раз в другом порядке:</p>
        <VocabList
          items={[
            { en: "reason", ru: "разум, рассудок" },
            { en: "psychiatric hospital", ru: "психиатрическая больница" },
            { en: "allusion", ru: "упоминание, намек" },
            { en: "common sense", ru: "здравый смысл" },
            { en: "insanity", ru: "умопомешательство, безумие" },
            { en: "presence of mind", ru: "присутствие духа, полное сознание, вменяемость" },
            { en: "hint", ru: "подсказка, совет" },
            { en: "memory", ru: "память" },
            { en: "psychiatric patient", ru: "пациент психиатрической больницы" },
            { en: "consciousness", ru: "сознание" },
            { en: "reminder", ru: "напоминание, предупреждение" },
          ]}
        />
      </Group>
      <Group>
        <p>Громко и старательно прочтите предложения, в которых употреблены новые слова:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Was your **hint** understood?",
              ru: "Понят ли твой намёк?",
            },
            {
              en: "**Reason** tells me it cannot be done.",
              ru: "Разум говорит мне, что этого нельзя сделать.",
            },
            {
              en: "He is always making **allusions** to my weight.",
              ru: "Он всегда делает намеки на мой вес.",
            },
            {
              en: "He has a good **memory** for names.",
              ru: "У него хорошая память на имена.",
            },
            {
              en: "It’s a question of using your **common sense**.",
              ru: "Это вопрос использования вашего здравого смысла.",
            },
            {
              en: "My uncle has been in **a psychiatric hospital** for years.",
              ru: "Мой дядя многие годы находится в психиатрической больнице.",
            },
            {
              en: "Let us send them another **reminder**.",
              ru: "Давайте вышлем им очередное напоминание.",
            },
            {
              en: "The decision was sheer **insanity**.",
              ru: "Это решение было чистым безумием.",
            },
            {
              en: "The **psychiatric patients** may not leave the building.",
              ru: "Пациенты психиатрической больницы не могут покидать это здание.",
            },
            {
              en: "He showed great **presence of mind** when his house was on fire.",
              ru: "Он проявил (досл.: показал) великолепное присутствие духа, когда его дом был в огне.",
            },
            {
              en: "At that moment he **lost consciousness**.",
              ru: "В тот момент он потерял сознание.",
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
              ru: "Моя дочь не хочет руководствоваться разумом. (досл.: прислушиваться к разуму).",
              en: "My daughter won’t listen to {{reason}}.",
            },
            {
              ru: "Мы делаем это ежегодно для того, чтобы почтить память друзей, которых мы потеряли на войне.",
              en: "We do this every year in {{memory}} of the friends we lost in the war.",
            },
            {
              ru: "Деликатное напоминание заставит их заплатить.",
              en: "A gentle {{reminder}} will make them pay.",
            },
            {
              ru: "Эта психиатрическая больница может вместить восемьдесят пациентов.",
              en: "This {{psychiatric hospital}} can accommodate eighty patients.",
            },
            {
              ru: "Украсть те деньги было чистым сумасшествием.",
              en: "It was pure {{insanity}} to steal that money.",
            },
            {
              ru: "Много говорят о твоем присутствии духа во время той критической ситуации.",
              en: "Your {{presence of mind}} in that emergency is much talked about.",
            },
            {
              ru: "Пациенты психиатрической больницы имеют здесь прекрасный уход. (страдательный залог)",
              en: "The {{psychiatric patients}} are taken excellent care of here.",
            },
            {
              ru: "Руководствуйся своим здравым смыслом! (досл.: Используй свой здравый смысл.)",
              en: "Use your {{common sense}}!",
            },
            {
              ru: "Ему не понравился тот намёк на его ошибку.",
              en: "He didn’t like that {{allusion}} to his mistake.",
            },
            {
              ru: "Большое спасибо за то, что дали мне ту подсказку.",
              en: "Thank you very much for giving me that {{hint}}.",
            },
            {
              ru: "Через пять минут он пришел в сознание.",
              en: "After five minutes he recovered {{consciousness}}.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>А вот и последняя порция новых слов этого урока. Читайте их громко вслух:</p>
        <VocabList
          items={[
            { en: "meddlesome", ru: "въедливый, дотошный" },
            { en: "to allude to", ru: "сделать намек (ссылку) на" },
            { en: "absent-minded", ru: "рассеянный, невнимательный" },
            { en: "to retain", ru: "удерживать, сохранять" },
            { en: "retentive", ru: "о памяти: длительная, хорошая, верная" },
            { en: "to reason", ru: "убеждать, спорить" },
            { en: "memorable", ru: "памятный" },
            { en: "to recollect", ru: "вспоминать, припоминать" },
            { en: "conscious", ru: "сознательный" },
            { en: "to mind", ru: "иметь что-то против; остерегаться, обращать внимание; следить" },
            { en: "subconscious", ru: "подсознательный" },
            { en: "to remind of", ru: "напоминать (что-то, кому-то)" },
          ]}
        />
      </Group>
      <Group>
        <p>Используем новые слова в предложениях. Читайте их вслух, обращая внимание на перевод:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I didn’t make a **conscious** decision to do it.",
              ru: "Я не принимал сознательного решения это сделать.",
            },
            {
              en: "They **reasoned** that our plans would fail.",
              ru: "Они рассудили, что наши планы потерпят неудачу.",
            },
            {
              en: "She has a **retentive memory**.",
              ru: "У нее хорошая память.",
            },
            {
              en: "Tell him **to mind** his own business.",
              ru: "Скажи ему, чтобы он следил за своими делами.",
            },
            {
              en: "These things can be present in your **subconscious** mind without you knowing it.",
              ru: "Даже если ты об этом не знаешь, эти вещи существуют в твоем подсознании.",
            },
            {
              en: "He **alluded to** his father’s riches.",
              ru: "Он намекал на богатства своего отца.",
            },
            {
              en: "He was so **absent-minded** that he forgot to shave.",
              ru: "Он был такой рассеянный, что забыл побриться.",
            },
            {
              en: "You can’t **retain** all that money.",
              ru: "Вы не можете сохранить все эти деньги.",
            },
            {
              en: "Keep that **meddlesome** person at a distance.",
              ru: "Держись от этой въедливой особы подальше (досл.: на расстоянии).",
            },
            {
              en: "It was a **memorable** day.",
              ru: "Это был памятный день.",
            },
            {
              en: "She **reminds** me of somebody I knew long ago.",
              ru: "Она напоминает мне кого-то, кого я знал давно.",
            },
            {
              en: "I can’t **recollect** where I went that evening.",
              ru: "Я не могу вспомнить, куда я пошел в тот вечер.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          И снова упражнение, которое заключается в дополнении английских предложений недостающими
          словами:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Это бесполезно — спорить с ним.",
              en: "It’s no use {{reasoning}} with him.",
            },
            {
              ru: "Он не понимал, что делает что-то плохое.",
              en: "He was not {{conscious}} of doing anything wrong.",
            },
            {
              ru: "Эта въедливая особа считает, что я не могу ничего сделать без нее.",
              en: "That {{meddlesome}} person thinks I can do nothing without her.",
            },
            {
              ru: "Я не могу вспомнить, что случилось потом.",
              en: "I can’t {{recollect}} what happened next.",
            },
            {
              ru: "Это один из самых памятных дней моей жизни.",
              en: "It’s one of the most {{memorable}} days of my life.",
            },
            {
              ru: "Он напомнил мне о встрече, которая должна была состояться на следующий день.",
              en: "He {{reminded}} me of the meeting that would take place the next day.",
            },
            {
              ru: "Наш разум очень активен на уровне подсознания.",
              en: "Our minds are very active on the {{subconscious}} level.",
            },
            {
              ru: "Оратор намекнул на забастовку, которая по-прежнему продолжалась.",
              en: "The speaker {{alluded}} to the strike that was still going on.",
            },
            {
              ru: "Рассеянные люди теряются в своих собственных мыслях.",
              en: "{{Absent-minded}} people are lost in their own thoughts.",
            },
            {
              ru: "Смотри, заплати деньги вовремя.",
              en: "{{Mind}} you pay the money on time.",
            },
            {
              ru: "Если ты хорошо помнишь разные вещи, то у тебя цепкая память.",
              en: "If you are good at remembering things, your memory is {{retentive}}.",
            },
            {
              ru: "Она сохранила много от своей прежней красоты.",
              en: "She has {{retained}} much of her earlier beauty.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Запомним, что после глагола <strong>to reason</strong> в значении{" "}
          <em>убеждать кого-то</em> употребляется предлог <strong>with</strong>, например:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "You can’t reason **with** him.",
              ru: "С ним невозможно рассуждать.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Некоторые существительные, обозначающие какой-то материал, выступая в роли
            прилагательного, принимают окончание <strong>-en</strong>, например:
          </em>
        </p>
        <VocabList
          items={[
            { en: "an earthen floor", ru: "земляной пол" },
            { en: "a wooden spoon", ru: "деревянная ложка" },
            { en: "a woollen jersey", ru: "шерстяной свитер" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            А некоторые существительные, обозначающие материал, часть которых мы упоминали в первой
            части урока, могут играть роль прилагательного как без окончания, в своей обычной форме,
            так и с окончанием <strong>-en</strong>, в зависимости от того, выступают ли они в
            прямом или переносном смысле, например:
          </em>
        </p>
        <VocabList
          items={[
            { en: "a gold watch", ru: "золотые часы" },
            { en: "a golden opportunity", ru: "золотая возможность" },
            { en: "a silk dress", ru: "шелковое платье" },
            { en: "silken hair", ru: "шелковистые волосы" },
            { en: "a lead box", ru: "свинцовый ящик" },
            { en: "leaden sky", ru: "свинцовое небо (о цвете)" },
            { en: "a brass lamp", ru: "латунная лампа" },
            { en: "brazen lie", ru: "наглая ложь" },
            { en: "a wax candle", ru: "восковая свеча" },
            { en: "waxen skin", ru: "восковая (о цвете) кожа" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Прилагательное <strong>wooden</strong> и некоторые существительные, обозначающие
            материал, могут быть использованы в качестве прилагательных в переносном смысле,
            например:
          </em>
        </p>
        <VocabList
          items={[
            { en: "a silver wedding", ru: "серебряная свадьба" },
            { en: "a wooden expression", ru: "невыразительное лицо" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            В качестве прилагательных можно также использовать некоторые формы причастия
            совершенного вида, имеющие окончание <strong>-en</strong>, например:
          </em>
        </p>
        <VocabList
          items={[
            { en: "sunken cheeks", ru: "ввалившиеся щеки" },
            { en: "a drunken driver", ru: "пьяный водитель" },
            { en: "rotten apples", ru: "сгнившие яблоки" },
            { en: "a clean-shaven face", ru: "выбритое лицо" },
            { en: "a swollen leg", ru: "опухшая нога" },
          ]}
        />
      </Group>
      <Group>
        <p>А теперь заключительное упражнение этого урока. Переведите на английский язык:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "По дороге домой мы всегда немного выпивали.",
              en: "{{On the way home we always had a few drinks.}}",
            },
            {
              ru: "Наша тетя всегда говорила нам, чтобы мы ничего не трогали.",
              en: "{{Our aunt was always telling us not to touch anything.}}",
            },
            {
              ru: "Видели ли Вы уже моего маленького брата?",
              en: "{{Have you seen my baby brother yet?}}",
            },
            {
              ru: "Варшавские госпитали были заполнены ранеными людьми.",
              en: "{{The Warsaw hospitals were full of wounded people.}}",
            },
            {
              ru: "Как тебе нравятся эти латунные пуговицы?",
              en: "{{How do you like these brass buttons?}}",
            },
            {
              ru: "Ее запавшие щеки заставили меня спросить о ее здоровье.",
              en: "{{Her sunken cheeks made me inquire about her health.}}",
            },
            {
              ru: "Во всех (этих) старых домах были земляные полы.",
              en: "{{All the old houses had earthen floors.}}",
            },
            {
              ru: "Этот деревянный самолет был быстрее всех вражеских истребителей.",
              en: "{{This wooden plane was faster than all the enemy fighters.}}",
            },
            {
              ru: "Где изготавливаются эти духовые музыкальные инструменты?",
              en: "{{Where are these brass instruments made?}}",
            },
            {
              ru: "Не доверяй его сладким (досл.: шелковым) словам.",
              en: "{{Don’t trust his silken words.}}",
            },
            {
              ru: "Много восковых свечек было украдено прошлой ночью из церкви.",
              en: "{{A lot of wax candles were stolen from the church last night.}}",
            },
            {
              ru: "Эта свинцовая стена предохранит тебя от радиоактивного излучения.",
              en: "{{This lead wall will protect you from radiation.}}",
            },
            {
              ru: "Я с нетерпением жду их золотую свадьбу.",
              en: "{{I’m looking forward to their golden wedding.}}",
            },
            {
              ru: "Золотое сияние солнца сделало все вокруг еще прекрасней.",
              en: "{{The golden sunshine made everything look even more beautiful.}}",
            },
            {
              ru: "Он прячет свои эмоции за деревянным выражением лица.",
              en: "{{He hides his emotions behind a wooden expression.}}",
            },
            {
              ru: "Пьяный мужчина не мог в этом разобраться.",
              en: "{{The drunken man couldn’t make sense of it.}}",
            },
            {
              ru: "Выбрось те гнилые яблоки прочь.",
              en: "{{Throw those rotten apples away.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>И наконец, прочтите громко вслух группы слов, которые содержат одинаковые звуки:</p>
        <div>
          <p>
            rash — scratch — attack — bandage — back
            <br />
            limp — squint — linen — victim — silk
            <br />
            meddlesome — memory — presence — mental — leaden
            <br />
            retain — aid — pale — sprain — lay
          </p>
        </div>
      </Group>
    </>
  );
}
