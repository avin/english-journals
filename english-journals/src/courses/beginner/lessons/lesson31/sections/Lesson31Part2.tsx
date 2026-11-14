import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson31Part2() {
  return (
    <>
      <h2>УРОК 31. ЧАСТЬ ВТОРАЯ</h2>
      <Group>
        <p>
          Вторую часть нашего урока мы начинаем по традиции с группы новых существительных. Читайте
          вслух:
        </p>
        <VocabList
          items={[
            { en: "army", ru: "армия, войско" },
            { en: "navy", ru: "военно-морской флот" },
            { en: "air force", ru: "военно-воздушные силы" },
            { en: "civilian", ru: "гражданский" },
            { en: "trench", ru: "окоп" },
            { en: "weapon", ru: "оружие" },
            { en: "enemy", ru: "враг, неприятель" },
            { en: "ally", ru: "союзник" },
            { en: "cartridge", ru: "патрон" },
            { en: "atom-bomb", ru: "атомная бомба" },
            { en: "battle", ru: "битва, борьба" },
            { en: "submarine", ru: "подводная лодка" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Не очень приятная тема для последнего урока, не правда ли? Но выучим, однако, эти слова,
          чтобы знать, чего остерегаться:
        </p>
        <VocabList
          items={[
            { en: "enemy", ru: "враг, неприятель" },
            { en: "ally", ru: "союзник" },
            { en: "battle", ru: "битва, борьба" },
            { en: "navy", ru: "военно-морской флот" },
            { en: "cartridge", ru: "патрон" },
            { en: "submarine", ru: "подводная лодка" },
            { en: "army", ru: "армия, войско" },
            { en: "atom-bomb", ru: "атомная бомба" },
            { en: "air force", ru: "военно-воздушные силы" },
            { en: "weapon", ru: "оружие" },
            { en: "trench", ru: "окоп" },
            { en: "civilian", ru: "гражданский" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Переходим к употреблению этих слов в предложениях. Читайте внимательно и обращайте
          внимание на перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "This country has a small **army**.",
              ru: "У этой страны маленькая армия.",
            },
            {
              en: "In a war the **air forces** are often decisive.",
              ru: "В войне военно-воздушные силы часто имеют решающее значение.",
            },
            {
              en: "Many **civilians** were killed.",
              ru: "Погибло много гражданских лиц.",
            },
            {
              en: "The soldiers had to dig **trenches**.",
              ru: "Солдаты должны были рыть окопы.",
            },
            {
              en: "Our **weapons** are not modern enough.",
              ru: "Наше оружие недостаточно современно.",
            },
            {
              en: "We have no information on the **enemy**.",
              ru: "У нас нет никакой информации о противнике.",
            },
            {
              en: "Our **allies** were too late to help us.",
              ru: "Наши союзники прибыли слишком поздно, чтобы нам помочь.",
            },
            { en: "These are bad **cartridges**.", ru: "Это плохие патроны." },
            {
              en: "Was it necessary to use the **atom-bomb**?",
              ru: "Было ли необходимо использовать атомную бомбу?",
            },
            { en: "The **battle** started at night.", ru: "Битва началась ночью." },
            {
              en: "Their navy has no **submarines**.",
              ru: "Их военно-морской флот не имеет подводных лодок.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Заполните пропуски в английских предложениях:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Патронов достаточно?", en: "Are there enough {{cartridges}}?" },
            {
              ru: "У противника есть современные самолеты.",
              en: "The {{enemy}} has modern planes.",
            },
            {
              ru: "Окопы достаточно глубокие.",
              en: "The {{trenches}} are deep enough.",
            },
            { ru: "Наши союзники нас поддерживают.", en: "Our {{allies}} support us." },
            {
              ru: "Они строят много подводных лодок.",
              en: "They are building many {{submarines}}.",
            },
            {
              ru: "Много гражданских покидает город.",
              en: "Many {{civilians}} are leaving the town.",
            },
            {
              ru: "Битва продолжается уже неделю.",
              en: "The {{battle}} has continued for a week now.",
            },
            {
              ru: "Мы используем новейшее оружие.",
              en: "We are using the latest {{weapons}}.",
            },
            {
              ru: "Атомная бомба была использована нашим союзником.",
              en: "The {{atom-bomb}} was used by our ally.",
            },
            {
              ru: "Мой брат (служит) в военно-воздушных силах.",
              en: "My brother is in the {{air force}}.",
            },
            {
              ru: "Армии нужно много бензина.",
              en: "The {{army}} needs a lot of petrol.",
            },
            {
              ru: "Некоторые страны не имеют военно-морского флота.",
              en: "Some countries haven’t got a {{navy}}.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Для того, чтобы новые слова хорошо запомнились, попробуйте ещё раз перевести их с русского
          на английский:
        </p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "военно-воздушные силы", en: "{{air force}}" },
            { ru: "оружие", en: "{{weapon}}" },
            { ru: "патрон", en: "{{cartridge}}" },
            { ru: "подводная лодка", en: "{{submarine}}" },
            { ru: "битва, борьба", en: "{{battle}}" },
            { ru: "союзник", en: "{{ally}}" },
            { ru: "гражданский", en: "{{civilian}}" },
            { ru: "военно-морской флот", en: "{{navy}}" },
            { ru: "атомная бомба", en: "{{atom-bomb}}" },
            { ru: "войско, армия", en: "{{army}}" },
            { ru: "окоп", en: "{{trench}}" },
            { ru: "враг, неприятель", en: "{{enemy}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Конструкция с причастием несовершенного вида, имеющая собственное подлежащее, может
            также заменять обстоятельственное придаточное образа действия:
          </em>
        </p>
        <p>
          <strong>While their children were still at school</strong>, the parents made everything
          ready for their departure.
          <br />
          <em>Пока их дети были в школе</em>, родители подготовили все к их отъезду.
        </p>
        <p>
          <em>
            Выделенное жирным шрифтом придаточное образа действия замените теперь причастной
            конструкцией:
          </em>
        </p>
        <p>
          <strong>Their children still being at school</strong>, the parents made everything ready
          for their departure.
        </p>
      </Group>
      <Group>
        <p>
          Закрепите Ваши знания об использовании причастного оборота переводом на английский
          следующих предложений:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "В то время, как вдали появились темные тучи, небо над нашими головами было все еще синим.",
              en: "{{Dark clouds appearing in the distance}}, the sky over our heads was still blue.",
            },
            {
              ru: "В то время, когда дети играли на улице, мы наслаждались солнцем.",
              en: "{{The children playing in the street}}, we were enjoying the sun.",
            },
            {
              ru: "Гром гремел время от времени, поэтому он ехал домой как можно быстрее.",
              en: "{{The thunder rumbling occasionally}}, he was driving home as fast as possible.",
            },
            {
              ru: "В то время как моя жена наливала кофе, я пошел поискать еще стульев.",
              en: "{{My wife pouring out the coffee}}, I went looking for more chairs.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Переходим к новым словам:</p>
        <VocabList
          items={[
            { en: "tactical", ru: "тактический" },
            { en: "civilian", ru: "гражданский" },
            { en: "nuclear", ru: "атомный, ядерный" },
            { en: "live", ru: "боевой, заряженный (о патроне)" },
            { en: "naval", ru: "морской" },
            { en: "armoured", ru: "бронированный, броневой" },
          ]}
        />
      </Group>
      <Group>
        <p>Проследите за их употреблением в предложениях. Не забывайте о произношении.</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The enemy made a **tactical** mistake.",
              ru: "Противник сделал тактическую ошибку.",
            },
            {
              en: "**Civilian** planes are also used.",
              ru: "Используются также гражданские самолеты.",
            },
            {
              en: "**Nuclear** weapons are extremely dangerous.",
              ru: "Ядерное оружие чрезвычайно опасно.",
            },
            {
              en: "The police were using **live** cartridges.",
              ru: "Полиция использовала боевые патроны.",
            },
            {
              en: "**Naval** planes are important in a modern war.",
              ru: "Морские самолеты важны в современной войне.",
            },
            {
              en: "Their planes are only lightly **armoured**.",
              ru: "Их самолеты только легко бронированы.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Используйте новые слова в английских предложениях.</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Противник имеет две атомные подводные лодки.",
              en: "The enemy has two {{nuclear}} submarines.",
            },
            {
              ru: "Тактические самолеты обычно не очень большие.",
              en: "The {{tactical}} planes are usually not very big.",
            },
            {
              ru: "Бронированный самолет нелегко подбить.",
              en: "An {{armoured}} plane is not easy to damage.",
            },
            {
              ru: "Заряженные патроны были найдены этими детьми.",
              en: "{{Live}} cartridges have been found by these children.",
            },
            {
              ru: "Морской бой был решающим.",
              en: "The {{naval}} battle was decisive.",
            },
            {
              ru: "Солдаты были одеты в гражданскую одежду.",
              en: "The soldiers were wearing {{civilian}} clothes.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Попробуйте воспроизвести по памяти новые слова:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "морской", en: "{{naval}}" },
            { ru: "гражданский", en: "{{civilian}}" },
            { ru: "ядерный", en: "{{nuclear}}" },
            { ru: "тактический", en: "{{tactical}}" },
            { ru: "бронированный", en: "{{armoured}}" },
            { ru: "заряженный, боевой (патрон)", en: "{{live}}" },
          ]}
        />
      </Group>
      <Group>
        <p>Переходим к грамматическим упражнениям.</p>
        <p>
          Мы уже знакомы с употреблением местоимения <strong>one</strong>, заменяющего упомянутое
          существительное с целью избежать его повторения. Рассмотрим эту тему более подробно:
        </p>
        <p>
          <em>
            Местоимение <strong>one</strong> может опускаться после прилагательного{" "}
            <strong>own собственный</strong>, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I won’t give you my pen; use your *own*.",
              ru: "Я не дам тебе свою ручку, пользуйся своей *собственной*.",
            },
            {
              en: "He doesn’t need your car. He has his *own*.",
              ru: "Ему не нужна твоя машина, у него есть своя *собственная*.",
            },
            {
              en: "We never buy vegetables. We grow our *own*.",
              ru: "Мы никогда не покупаем овощи. Мы выращиваем свои *собственные*.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Вы встретитесь с примерами такого рода в следующих упражнениях, в которых мы одновременно
          познакомимся ещё и с новой группой глаголов:
        </p>
        <p>
          <em>а) правильные:</em>
        </p>
        <VocabList
          items={[
            { en: "to surrender — surrendered — surrendered", ru: "сдаваться, капитулировать" },
            { en: "to join — joined — joined", ru: "вос/при/соединяться, поступать" },
            { en: "to arm — armed — armed", ru: "вооружаться" },
            { en: "to fire (at) — fired — fired", ru: "стрелять (в), (по)" },
          ]}
        />
        <p>
          <em>б) неправильные:</em>
        </p>
        <VocabList
          items={[
            { en: "to sink — sank — sunk", ru: "топить, тонуть" },
            { en: "to fight — fought — fought", ru: "воевать, бороться, драться" },
          ]}
        />
      </Group>
      <Group>
        <p>Рассмотрим их употребление в предложениях:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "This country **has fought** many wars.",
              ru: "Эта страна принимала участие во многих войнах.",
            },
            { en: "We **fought** in vain.", ru: "Мы напрасно боролись." },
            { en: "The enemy soon **surrendered**.", ru: "Враг вскоре сдался." },
            {
              en: "He **has joined** his army, we have joined our own.",
              ru: "Он присоединился к своим войскам, мы присоединились к нашим.",
            },
            {
              en: "They **armed** themselves with knives; we had had our own.",
              ru: "Они вооружились ножами; у нас были свои собственные.",
            },
            {
              en: "They **have fired** at us occasionally.",
              ru: "Время от времени они в нас стреляли.",
            },
            {
              en: "The submarine **sank** five ships in two days.",
              ru: "Подлодка потопила пять судов за два дня.",
            },
            {
              en: "Our allies **have surrendered**.",
              ru: "Наши союзники капитулировали.",
            },
            { en: "**Will** you **join** us?", ru: "Ты присоединишься к нам?" },
            {
              en: "**Are** our soldiers sufficiently **armed**?",
              ru: "Наши солдаты достаточно вооружены?",
            },
            {
              en: "We **fired** at the enemy planes, not at our own.",
              ru: "Мы стреляли по самолетам противника, а не по нашим собственным.",
            },
            {
              en: "They **have sunk** too many of our ships already.",
              ru: "Они уже потопили слишком много наших судов.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          И вновь упражнение на употребление соответствующих форм новых глаголов в английских
          предложениях:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Мы перестанем воевать, как только враг сдастся.",
              en: "We {{shall}} stop {{fighting}} as soon as the enemy {{has surrendered}}.",
            },
            {
              ru: "Через неделю он присоединился к своей жене в Лондоне.",
              en: "After a week he {{joined}} his wife in London.",
            },
            {
              ru: "Мы потопили корабль в полночь.",
              en: "We {{sank}} the ship at midnight.",
            },
            {
              ru: "Я еще никогда ни в кого не стрелял.",
              en: "I {{have}} never {{fired}} at anybody.",
            },
            {
              ru: "Самолеты тяжело вооружены.",
              en: "The planes {{are}} heavily {{armed}}.",
            },
            {
              ru: "Мы будем биться до последнего человека.",
              en: "We {{shall fight}} to the last man.",
            },
            {
              ru: "Они сдались без боя.",
              en: "They {{surrendered}} without {{fighting}}.",
            },
            {
              ru: "Перед боем две армии соединились.",
              en: "The two armies {{joined}} before the battle.",
            },
            {
              ru: "Сколько судов потоплено на этой неделе?",
              en: "How many ships {{have been sunk}} this week?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Возвращаемся к примерам, в которых слово <strong>one</strong>, заменяющее уже упомянутое
            существительное, не употребляется.
          </em>
        </p>
        <p>
          <em>
            Слово <strong>one</strong> опускается также после количественных числительных, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I have three chairs and she has **five**.",
              ru: "У меня есть три стула, а у неё - *пять*.",
            },
            {
              en: "She bought two coats and stole **three**.",
              ru: "Она купила два пальто, а украла *три*.",
            },
            {
              en: "They sank one ship, but we sank **four**.",
              ru: "Они потопили один корабль, а мы потопили *четыре*.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь мы должны коснуться одной из предыдущих тем нашего курса - формы притяжательного
          падежа существительного с окончанием <strong>-’s.</strong>
        </p>
        <p>
          <em>
            Окончание <strong>-’s</strong> часто добавляется к существительным, которые обозначают
            время или расстояние, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Did you hear last night’s news?",
              ru: "Вы слышали вчерашние вечерние новости?",
            },
            {
              en: "The train leaves in two hours’ time.",
              ru: "Поезд отправляется через два часа.",
            },
            {
              en: "The school is two minutes’ walk from here.",
              ru: "До школы отсюда две минуты пешком.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Конструкция родительного падежа с предлогом <strong>of</strong> используется вместо{" "}
            <strong>-’s</strong> в тех случаях, когда ’s не дает понять, в каком числе употребляется
            существительное, например:
          </em>
        </p>
        <TransExercise
          direction="en-en2"
          items={[
            { en: "the books of the boys", en2: "вместо: the boys’ (boy’s) books" },
            {
              en: "the tools of the labourers",
              en2: "вместо: the labourers’ (labourer’s) tools",
            },
            { en: "the pens of the girls", en2: "вместо: the girls’ (girl’s) pens" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            С так называемыми собирательными существительными лучше использовать описательную форму
            притяжательного падежа с <strong>of:</strong>
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The attempts of the police were in vain.",
              ru: "Попытки полиции оказались напрасными.",
            },
            {
              en: "The houses of these people were built in the same year.",
              ru: "Дома этих людей были построены в один и тот же год.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Для закрепления знаний о притяжательном падеже поупражняйтесь в выборе одной из двух форм;
          переведите предложения, пользуясь конструкцией с <strong>-’s</strong> или описательной
          формой с <strong>of:</strong>
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Мы совершили 50-мильное путешествие.",
              en: "{{We went on a journey of fifty miles.}}",
            },
            {
              ru: "Это сигареты клиентов.",
              en: "{{These are the cigarettes of the customers.}}",
            },
            {
              ru: "Я должен идти к мяснику.",
              en: "{{I have to go to the butcher’s.}}",
            },
            {
              ru: "Двери дома открыты.",
              en: "{{The doors of the building are open.}}",
            },
            {
              ru: "Ты видел новую машину Ольги?",
              en: "{{Have you seen Olga’s new car?}}",
            },
            {
              ru: "После пяти часов работы мы ушли.",
              en: "{{We left after five hours’ work.}}",
            },
            {
              ru: "Велосипед моей матери не в порядке.",
              en: "{{My mother’s bicycle is out of order.}}",
            },
            {
              ru: "Задание полиции трудное.",
              en: "{{The task of the police is a difficult one.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Мы подошли к итоговому упражнению нашего урока. Самостоятельно переведите на английский
          язык предложения, обобщающие весь грамматический материал урока:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Поскольку мой багаж был тяжелым, я быстро устала.",
              en: "{{My luggage being heavy, I soon got tired.}}",
            },
            {
              ru: "Так как бой продолжался уже долгое время, солдаты покинули свои окопы.",
              en: "{{The battle having continued for a long time, the soldiers left their trenches.}}",
            },
            {
              ru: "Заметив, что становится темно, мы присоединились к нашим союзникам.",
              en: "{{Noticing it was getting dark, we joined our allies.}}",
            },
            {
              ru: "Нам не нужны подлодки их морфлота, у нас есть свои собственные.",
              en: "{{We don’t need the submarines of their navy; we have our own.}}",
            },
            {
              ru: "Он сделал две ошибки, а ты сделал шесть.",
              en: "{{He made two mistakes, but you made six.}}",
            },
            {
              ru: "Оружие противника несовременное.",
              en: "{{The weapons of the enemy are not modern.}}",
            },
            {
              ru: "Ты знаешь, когда была шестидневная война?",
              en: "{{Do you know when the Six-Day War was?}}",
            },
            {
              ru: "Это будет в завтрашней газете.",
              en: "{{It will be in tomorrow’s paper.}}",
            },
            {
              ru: "Жалобы клиентов стоит выслушать.",
              en: "{{The complaints of the customers are worth listening to.}}",
            },
            {
              ru: "Они решили использовать атомную бомбу.",
              en: "{{They have decided to use the atom-bomb.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Закончим урок фонетическим упражнением: Читайте построчно:</p>
        <p>
          weapon — trench — bed — enemy — left
          <br />
          navy — naval — mistake — space — lake
          <br />
          decide — live — decisive — fire — fight
          <br />
          army — arm — cartridge — armoured — car
        </p>
      </Group>
    </>
  );
}
