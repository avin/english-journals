import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson24Part1() {
  return (
    <>
      <h2>УРОК 24. ЧАСТЬ ПЕРВАЯ</h2>
      <Group>
        <p>Из большого города мы перенесёмся в деревню. Вот группа существительных на эту тему:</p>
        <VocabList
          items={[
            { en: "village", ru: "деревня" },
            { en: "farmer", ru: "фермер" },
            { en: "crop", ru: "урожай" },
            { en: "meadow", ru: "луг" },
            { en: "to produce", ru: "производить" },
            { en: "produce", ru: "продукция" },
            { en: "river", ru: "река" },
            { en: "field", ru: "поле" },
            { en: "fertilizer", ru: "удобрение" },
            { en: "soil", ru: "почва, грунт" },
            { en: "rye", ru: "рожь" },
            { en: "wheat", ru: "пшеница" },
            { en: "meal", ru: "мука, приём пищи" },
          ]}
        />
      </Group>
      <Group>
        <p>Ещё раз прочитайте их, упражняясь в произношении:</p>
        <VocabList
          items={[
            { en: "fertilizer", ru: "удобрение" },
            { en: "to produce", ru: "производить" },
            { en: "farmer", ru: "фермер" },
            { en: "wheat", ru: "пшеница" },
            { en: "river", ru: "река" },
            { en: "village", ru: "деревня" },
            { en: "crop", ru: "урожай" },
            { en: "meal", ru: "мука, приём пищи" },
            { en: "rye", ru: "рожь" },
            { en: "soil", ru: "почва, грунт" },
            { en: "meadow", ru: "луг" },
            { en: "field", ru: "поле" },
            { en: "produce", ru: "продукция" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Покажем на примерах употребление наших новых слов. Читайте вслух и следите за их русским
          значением:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I like walking in the **meadows**.",
              ru: "Я люблю гулять среди лугов.",
            },
            {
              en: "What is the name of your **village**?",
              ru: "Как называется Ваша деревня?",
            },
            { en: "What is **meal** used for?", ru: "Для чего используется мука?" },
            {
              en: "The **fields** are deserted in winter.",
              ru: "Зимой поля пустынны.",
            },
            {
              en: "**Farmers** always have to work hard.",
              ru: "Фермеры всегда должны много работать.",
            },
            { en: "They live near the **river**.", ru: "Они живут около реки." },
            {
              en: "Will there be a good **crop** this year?",
              ru: "В этом году будет хороший урожай?",
            },
            {
              en: "Sometimes a lot of **fertilizer** is necessary.",
              ru: "Иногда надо много удобрений.",
            },
            {
              en: "We buy **produce** at the market.",
              ru: "Мы покупаем продукты на рынке.",
            },
            {
              en: "Bread is made of **wheat** and **rye**.",
              ru: "Хлеб делают из пшеницы и ржи.",
            },
            { en: "The **soil** is not always good.", ru: "Почва не всегда хорошая." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Самостоятельно поработайте с новыми словами. Заполните пропуски в английских предложениях:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Три года у нас нет хорошего урожая.",
              en: "We haven't had a good {{crop}} for three years.",
            },
            {
              ru: "Они живут в деревне Коркино.",
              en: "They live in the {{village}} of Korkino.",
            },
            {
              ru: "Поля над рекой хорошие.",
              en: "The {{fields}} near the {{river}} are good.",
            },
            { ru: "Рожь растёт быстро?", en: "Does {{rye}} grow fast?" },
            { ru: "На лугах роса.", en: "There is dew on the {{meadows}}." },
            { ru: "Все мои братья - фермеры.", en: "All my brothers are {{farmers}}." },
            {
              ru: "Я предпочитаю пшеницу для выпечки хлеба.",
              en: "I prefer {{wheat}} for making bread.",
            },
            {
              ru: "Удобрение становится всё дороже.",
              en: "{{Fertilizer}} gets more and more expensive.",
            },
            {
              ru: "У нас три приёма пищи в день.",
              en: "We have three {{meals}} a day.",
            },
            {
              ru: "В этом гористом регионе хорошая почва?",
              en: "Is the {{soil}} good in this mountainous region?",
            },
            {
              ru: "Пекари используют много муки.",
              en: "Bakers use a lot of {{meal}}.",
            },
            { ru: "Фрукты - это тоже продукты?", en: "Is fruit {{produce}} too?" },
          ]}
        />
      </Group>
      <Group>
        <p>Новые слова Вам уже, конечно, знакомы. Переведите с русского на английский:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "луг", en: "{{meadow}}" },
            { ru: "поле", en: "{{field}}" },
            { ru: "деревня, село", en: "{{village}}" },
            { ru: "рожь", en: "{{rye}}" },
            { ru: "река", en: "{{river}}" },
            { ru: "продукты", en: "{{produce}}" },
            { ru: "пшеница", en: "{{wheat}}" },
            { ru: "мука, приём пищи", en: "{{meal}}" },
            { ru: "удобрение", en: "{{fertilizer}}" },
            { ru: "фермер", en: "{{farmer}}" },
            { ru: "урожай", en: "{{crop}}" },
            { ru: "почва, грунт", en: "{{soil}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            В восклицательных предложениях, выражающих чувства, часто встречается наречие{" "}
            <strong>how</strong> как, употребляющееся обычно с прилагательными или глаголами,
            например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**How** good of you to visit me!",
              ru: "**Как** мило (с вашей стороны) посетить меня!",
            },
            {
              en: "**How** __nice__ of them to help!",
              ru: "**Как** приятно, что они могут помочь!",
            },
            {
              en: "**How** __noisy__ those children are!",
              ru: "**Какие** шумные те дети!",
            },
            { en: "**How** they __work__!", ru: "**Как** они работают!" },
            { en: "**How** she __runs__!", ru: "**Как** она бегает!" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            После сочетания <strong>"how + прилагательное"</strong> может употребляться
            неопределённый артикль <strong>a(an)</strong>, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "**How** nice **a** man he is!", ru: "*Какой* он приятный человек!" },
            {
              en: "**How** delicious **an** apple that was!",
              ru: "*Каким* вкусным было то яблоко!",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь перейдём к новым английским словам и выражениям. Читайте вслух и следите за русским
          переводом:
        </p>
        <VocabList
          items={[
            { en: "in the country", ru: "на селе, в деревне" },
            { en: "to make hay", ru: "убирать сено, проводить сенокос" },
            { en: "abundant", ru: "зажиточный, богатый" },
            { en: "favourable", ru: "благосклонный; благоприятный, удобный" },
            { en: "domestic", ru: "домашний" },
            { en: "rural", ru: "деревенский, сельский" },
          ]}
        />
      </Group>
      <Group>
        <p>Употребим их в предложениях. Не забывайте о работе над произношением:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Do you like living **in the country**?",
              ru: "Ты любишь жить в деревне?",
            },
            {
              en: "We shall **make hay** next month.",
              ru: "В следующем месяце мы проведём сенокос.",
            },
            { en: "The crop will be **abundant**.", ru: "Урожай будет богатый." },
            {
              en: "Will the weather be **favourable**?",
              ru: "Погода будет благоприятной?",
            },
            {
              en: "We have many **domestic** animals.",
              ru: "У нас много домашних животных.",
            },
            {
              en: "He likes **rural** scenes.",
              ru: "Он любит сельские пейзажи (досл.: сцены).",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь дополните английские предложения соответствующими английскими словами:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Овцы домашние животные?", en: "Are sheep {{domestic}} animals?" },
            {
              ru: "Сегодня благоприятный ветер.",
              en: "There is a {{favourable}} wind today.",
            },
            {
              ru: "Эти сельские окрестности очень спокойны.",
              en: "These {{rural}} surroundings are very quiet.",
            },
            {
              ru: "Мы должны провести сенокос быстро.",
              en: "We have to {{make}} hay fast.",
            },
            {
              ru: "Этот урожай богаче, чем предыдущий.",
              en: "This crop is more {{abundant}} than the previous one.",
            },
            {
              ru: "На селе нет большого дорожного движения.",
              en: "There is not much traffic {{in the country}}.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Переведите с русского языка на английский и проверьте правильность перевода с помощью
          красного фильтра:
        </p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "деревенский, сельский", en: "{{rural}}" },
            { ru: "убирать сено, проводить сенокос", en: "{{to make hay}}" },
            { ru: "благосклонный; благоприятный, удобный", en: "{{favourable}}" },
            { ru: "на селе, в деревне, за городом", en: "{{in the country}}" },
            { ru: "зажиточный, богатый", en: "{{abundant}}" },
            { ru: "домашний", en: "{{domestic}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>Вернёмся к теме местоимений.</em>
        </p>
        <p>
          <em>
            Известные нам местоимения <strong>who</strong> кто, <strong>whom</strong> кого,{" "}
            <strong>whose</strong> чей, <strong>what</strong> что, какой, <strong>which</strong>{" "}
            который, какой, что, кто, <strong>that</strong> который, употребленные не в вопросе, а в
            качестве союзного слова, то есть для связи частей сложного (сложноподчиненного)
            предложения, образуют разряд относительных местоимений.
          </em>
        </p>
        <p>
          <em>
            Сложноподчиненное предложение состоит из главного и придаточного предложений. Они
            неравноправны: придаточное предложение зависит от главного (от главного к придаточному
            можно поставить вопрос) и поясняет его (поэтому не может употребляться самостоятельно).
          </em>
        </p>
        <p>
          <em>
            Придаточное предложение соединяется с главным при помощи союзов и союзных слов
            (относительных местоимений и наречий).
          </em>
        </p>
        <p>
          Рассмотрите пример:
          <br />
          [I have found the book], <strong>(which</strong> I was looking for).
          <br />
          <em>главное предложение — придаточное предложение</em>
          <br />
          [Я нашел книгу], (<em>какую?</em>) <strong>(которую</strong> я искал).
        </p>
        <p>
          <em>
            Придаточное предложение (в круглых скобках) относится к слову "книгу", определяет его и
            отвечает на вопрос какую? Такое придаточное, распространяющее одно слово в главном
            предложении и отвечающее на вопрос какой?, называется придаточным определительным.
            Определительное придаточное непосредственно следует за тем существительным или
            местоимением (определяемым словом) в главном предложении, к которому оно относится. В
            приведенном примере определяемое существительное - "книгу".
          </em>
        </p>
        <p>
          <em>
            Определительное придаточное в английском языке обычно отделяется запятой: с одной
            стороны, если придаточное стоит после главного, в конце предложения, и с двух сторон,
            если придаточное стоит в середине главного предложения;
          </em>
        </p>
        <p>
          <em>Например:</em>
          <br />
          The books, <strong>(which</strong> are on the table<strong>),</strong> must be returned to
          the library today.
          <br />
          Книги, <em>(которые лежат на столе),</em> должны быть возвращены в библиотеку сегодня.
        </p>
        <p>
          <em>
            Местоимения <strong>who, whom</strong> употребляются, когда придаточное предложение
            определяет существительное, обозначающее людей (1), а местоимение <strong>which</strong>{" "}
            - когда речь идет о неодушевленных предметах и животных (2). Местоимение{" "}
            <strong>that</strong> может относиться к любому существительному и местоимению.
          </em>
        </p>
        <p>
          <em>Например:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "1. My __father__, **who** is fifty years old, is a policeman.",
              ru: "Мой отец, *которому 50 лет*, - полицейский.",
            },
            {
              en: "Those __boys__, **who** are going to school, will be late.",
              ru: "Те __мальчики__, *которые идут в школу*, опоздают.",
            },
            {
              en: "2. Our __fields__, **which** are near the river, need no fertilizer.",
              ru: "Наши __поля__, *которые находятся возле реки*, не нуждаются в удобрении.",
            },
            {
              en: "I like __summer__, **which** brings good weather.",
              ru: "Я люблю __лето__, *которое приносит хорошую погоду.*",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Закрепляя новый грамматический материал, проанализируйте сложноподчиненные предложения с
          придаточными определительными:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I like that car, **which** is very fast.",
              ru: "Мне нравится та машина, *которая очень быстрая.*",
            },
            {
              en: "John, **who** has been fired, will soon have another job.",
              ru: "Джон, *которого уволили*, скоро найдет другую работу.",
            },
            {
              en: "His glasses, **which** he needs for reading, are very modern.",
              ru: "Его очки, *которые ему нужны для чтения*, очень современны.",
            },
            {
              en: "This bicycle, **which** I bought last week, is not very good.",
              ru: "Этот велосипед, *который я купил на прошлой неделе*, не очень хорош.",
            },
            {
              en: "My room, **which** is a large one, is expensive.",
              ru: "Моя комната, *которая велика*, дорого стоит.",
            },
            {
              en: "Those farmers, **who** have many fields, live in our village.",
              ru: "Те фермеры, *у которых много полей*, живут в нашей деревне.",
            },
            {
              en: "The rain, **which** started an hour ago, is good for our garden.",
              ru: "Дождь, *который начался час назад*, полезен для нашего сада.",
            },
            {
              en: "He finished the job, **which** was a dangerous one.",
              ru: "Он закончил работу, *которая была опасной.*",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь займёмся группой новых глаголов. Прочитайте вслух их три основные формы:</p>
        <VocabList
          items={[
            { en: "to thresh — threshed — threshed", ru: "молотить" },
            { en: "to grow — grew — grown", ru: "выращивать, культивировать" },
            { en: "to fertilize — fertilized — fertilized", ru: "удобрять" },
            { en: "to dig — dug — dug", ru: "копать, рыть" },
            { en: "to grind — ground — ground", ru: "молоть, размалывать" },
            { en: "to plough — ploughed — ploughed", ru: "пахать" },
          ]}
        />
      </Group>
      <Group>
        <p>И вот примеры с их употреблением в предложениях:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "We have **threshed** the wheat.", ru: "Мы обмолотили пшеницу." },
            {
              en: "They **grew** rye that year.",
              ru: "В том году они выращивали рожь.",
            },
            {
              en: "Have you **fertilized** your fields?",
              ru: "Вы удобрили Ваши поля?",
            },
            {
              en: "They **dug** their potatoes last week.",
              ru: "На прошлой неделе они копали картофель.",
            },
            {
              en: "All the wheat has been **ground**.",
              ru: "Вся пшеница была перемолота.",
            },
            {
              en: "He **ploughed** his fields when the weather was good.",
              ru: "Он пахал свои поля, когда была хорошая погода.",
            },
            {
              en: "They **threshed** their rye in one day.",
              ru: "Они обмолотили свою рожь за один день.",
            },
            {
              en: "We have **grown** wheat for many years.",
              ru: "Много лет мы выращивали пшеницу.",
            },
            {
              en: "The fields were **fertilized** before it started raining.",
              ru: "Поля были удобрены прежде, чем начался дождь.",
            },
            {
              en: "Have you **dug** your potatoes yet?",
              ru: "Вы уже выкопали Ваш картофель?",
            },
            {
              en: "They **ground** much wheat last year.",
              ru: "В прошлом году они намололи много пшеницы.",
            },
            {
              en: "Have you **ploughed** all your fields already?",
              ru: "Ты уже перепахал все свои поля?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Выберите соответствующую форму глаголов для английских предложений. Не забывайте о
          произношении:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Плохую почву нужно часто удобрять.",
              en: "Bad soil has to be often {{fertilized}}.",
            },
            {
              ru: "Мы были очень заняты пахотой.",
              en: "We have been very busy {{ploughing}}.",
            },
            {
              ru: "Все фермеры обмолачивают свой урожай?",
              en: "Do all farmers {{thresh}} their own crop?",
            },
            {
              ru: "Копать картофель - тяжёлая работа?",
              en: "Is {{digging}} potatoes hard work?",
            },
            {
              ru: "Когда пшеница перемолота, она становится мукой.",
              en: "When wheat is {{ground}}, it becomes meal.",
            },
            {
              ru: "Они выращивали помидоры перед тем, как переехать в эту деревню.",
              en: "They {{grew}} tomatoes before they moved to this village.",
            },
            {
              ru: "Он раньше выращивал овощи?",
              en: "Has he {{grown}} vegetables before?",
            },
            {
              ru: "Он намолол меньше ржи, чем пшеницы.",
              en: "He {{ground}} less rye than wheat.",
            },
            {
              ru: "Мы выкопали картофеля более чем достаточно.",
              en: "We have {{dug}} more than enough potatoes.",
            },
            {
              ru: "Почти ничего не обмолочено.",
              en: "Hardly anything has been {{threshed}}.",
            },
            { ru: "Поля (были) вспаханы.", en: "The fields have been {{ploughed}}." },
            {
              ru: "Мы удобрили почву в прошлом месяце.",
              en: "We {{fertilized}} the soil last month.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Существует несколько видов придаточных определительных предложений. Представим их на
            схеме:
          </em>
        </p>
        <p>
          определительные придаточные
          <br />— ограничительные: индивидуализирующие, классифицирующие
          <br />— описательные
        </p>
      </Group>
      <Group>
        <p>
          <em>
            <strong>1. Ограничительные</strong> определительные предложения конкретизируют признак
            лица (предмета):
          </em>
        </p>
        <p>
          <em>
            а) <strong>индивидуализирующие</strong> называют признак лица (предмета), отличающий его
            от других лиц (предметов) того же класса; перед определяемым существительным (и в ед., и
            во мн. ч.) ставится определенный артикль <strong>the.</strong>
          </em>
        </p>
        <p>
          <em>Например:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The letter **__that__**** I received from him yesterday** is very important.",
              ru: "Письмо, *которое я получил от него вчера*, очень важное.",
            },
            {
              en: "The children **__who__**** live in that house** are my son's friends.",
              ru: "Дети, *которые живут в этом доме*, - друзья моего сына.",
            },
          ]}
        />
        <p>
          <em>
            б) <strong>классифицирующие</strong> определительные предложения называют признак, по
            которому лицо (предмет) причисляется к какому-нибудь классу лиц (предметов); перед
            определяемым существительным в ед. ч. ставится неопределенный артикль <strong>a</strong>
            , а перед определяемым существительным во мн. ч. артикль отсутствует.
          </em>
        </p>
        <p>
          <em>Например:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "A letter **__which__**** is written in pencil** is difficult to read.",
              ru: "Письмо, *которое написано карандашом*, трудно читать.",
            },
            {
              en: "Children **__who__**** live by the sea** usually begin to swim at an early age.",
              ru: "Дети, *которые живут у моря*, обычно начинают плавать в раннем возрасте.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            <strong>2. Описательные</strong> определительные предложения служат для описания лица
            (предмета) или для сообщения о нем дополнительных сведений. Определяемое существительное
            может употребляться с определенным и неопределенным артиклем или без артикля.
          </em>
        </p>
        <p>
          <em>Например:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "We have read an article, **__which__**** contains interesting information about vegetables**.",
              ru: "Мы прочли статью, *которая содержит интересные сведения об овощах.*",
            },
            {
              en: "In the street I met some children, **__who__**** showed me the way to the station**.",
              ru: "На улице я встретил детей, *которые показали мне дорогу к вокзалу.*",
            },
          ]}
        />
        <p>
          <em>
            Ограничительные определительные предложения <strong>не отделяются</strong> от главного
            предложения запятой, а <strong>описательные отделяются.</strong>
          </em>
        </p>
      </Group>
      <Group>
        <p>
          Рассмотрим примеры употребления сложных предложений с придаточными определительными
          предложениями. Не забывайте о произношении:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The man whom we saw at the match is one of my colleagues.",
              ru: "Человек (мужчина), которого мы видели на матче, - один из моих коллег.",
            },
            {
              en: "The fertilizer that we use is not very good.",
              ru: "Удобрение, которым мы пользуемся, не слишком хорошее.",
            },
            {
              en: "The woman whose car was stolen last week has got it back.",
              ru: "Женщина, машина которой была украдена на прошлой неделе, получила ее обратно.",
            },
            {
              en: "The rye which was threshed yesterday has been sold already.",
              ru: "Рожь, которую обмолотили вчера, уже продали.",
            },
            {
              en: "I like to do business with people who are reliable.",
              ru: "Мне нравится иметь дело с надежными людьми (досл.: людьми, которые надежны).",
            },
            {
              en: "Many people want houses which are in the outskirts.",
              ru: "Многие люди хотят (иметь) дома, которые находятся на окраине.",
            },
            {
              en: "The potatoes which we have dug are too small.",
              ru: "Картошка (картофель), которую мы выкопали, маленькая.",
            },
            {
              en: "The crop which we had last year was better.",
              ru: "Урожай, который мы собрали в прошлом году, был лучше.",
            },
            {
              en: "This is the soil that has not been fertilized.",
              ru: "Это та почва, которую не удобряли.",
            },
            {
              en: "The baker's was one of the shops which were not yet open.",
              ru: "Булочная была одним из (тех) магазинов, которые еще не открылись.",
            },
            {
              en: "Animals which we keep around the house are called domestic animals.",
              ru: "Животные, которых мы держим дома, называются домашними (животными).",
            },
            {
              en: "Shoes which are too small hurt.",
              ru: "Туфли, которые очень малы, жмут (досл.: причиняют боль).",
            },
            {
              en: "Don't worry about the things that you have forgotten.",
              ru: "Не беспокойся о вещах, о которых ты (по)забыл.",
            },
            {
              en: "Where are the ties which I bought yesterday?",
              ru: "Где галстуки, которые я купил вчера?",
            },
            {
              en: "Many people don't like summers which are very hot.",
              ru: "Многие люди не любят лето, если (досл.: которое) оно очень жаркое.",
            },
            {
              en: "It was the kind of accident which happens very often.",
              ru: "Это было происшествие (авария, инцидент) такого рода, которые случаются очень часто.",
            },
            {
              en: "Those are the letters which I have already finished.",
              ru: "Это те письма, которые я уже закончил (написал).",
            },
            {
              en: "The chair which you are sitting on is a very old one.",
              ru: "Стул, на котором ты сидишь, очень старый.",
            },
            {
              en: "Take the beer that I have put in the fridge.",
              ru: "Возьми пиво, которое я поставил в холодильник.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Переходим к итоговому упражнению, в которое включены все правила, данные в этом уроке.
          Переведите предложения с русского на английский:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Как мило с Вашей стороны, что Вы копаете наш картофель.",
              en: "{{How nice of you to dig our potatoes!}}",
            },
            {
              ru: "Они из тех людей, которые любят жить в деревне. (досл.: Они люди, которые любят жить за городом.)",
              en: "{{They are people who like living in the country.}}",
            },
            {
              ru: "Какая была благоприятная погода!",
              en: "{{How favourable the weather has been!}}",
            },
            {
              ru: "У фермеров, которые не используют удобрения, небольшие урожаи.",
              en: "{{Farmers who use no fertilizers have small crops.}}",
            },
            {
              ru: "Это фермеры, которые уже убрали сено.",
              en: "{{These are the farmers who have made hay already.}}",
            },
            {
              ru: "Это настоящий сельский район!",
              en: "{{How rural this region is!}}",
            },
            {
              ru: "Неглубокие каналы (досл.: которые мелки) не могут использоваться всеми судами.",
              en: "{{Canals which are shallow cannot be used by all ships.}}",
            },
            {
              ru: "Это сено с лугов, (которые) возле реки.",
              en: "{{This hay is from the meadows which are near the river.}}",
            },
            {
              ru: "Это тот человек, мука которого была украдена?",
              en: "{{Is this the man whose meal has been stolen?}}",
            },
            {
              ru: "Какая она красивая (девушка)!",
              en: "{{How beautiful a girl she is!}}",
            },
            {
              ru: "Это поля, которые не стоит распахивать.",
              en: "{{These are the fields which are not worth ploughing.}}",
            },
            {
              ru: "В этом году урожай пшеницы обильный.",
              en: "{{The wheat crop is abundant this year.}}",
            },
            {
              ru: "Они те люди, которым мы продали наш урожай.",
              en: "{{They are the people to whom we have sold our crop.}}",
            },
            {
              ru: "Вся рожь была перемолота на муку.",
              en: "{{All the rye has been ground into meal.}}",
            },
            { ru: "Как они копают!", en: "{{How they are digging!}}" },
          ]}
        />
      </Group>
      <Group>
        <p>И ещё одно упражнение на произношение. Читайте построчно:</p>
        <p>
          meal - wheat - been - seen - people
          <br />
          grind - rye - sky - I - mind
          <br />
          plough - how - now - brown - town
          <br />
          village - river - which - dig - big
        </p>
      </Group>
    </>
  );
}
