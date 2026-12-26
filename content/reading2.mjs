// Part 7 — すべて書き下ろし。c[0] が正解（fixed:true は表示順固定・a が正解番号）。
export const p7 = [
{type:'single',docs:[{kind:'Text message',body:`Oakridge Dental: This is a reminder that you have an appointment with Dr. Senn on Tuesday, March 4, at 10:20 A.M. Please arrive ten minutes early. Reply YES to confirm. If you need to change the time, call 555-0127 at least 24 hours in advance to avoid a fee.`}],
qs:[
{q:'What should the recipient do to confirm the appointment?',c:['Send a reply','Make a phone call','Visit a Web site','Pay a fee'],ev:'Reply YES to confirm',t:'詳細',ja:'電話は時間変更の場合。確認は YES と返信します。'},
{q:'When should the recipient arrive?',c:['At 10:10 A.M.','At 10:00 A.M.','At 10:20 A.M.','At 10:30 A.M.'],ev:'Please arrive ten minutes early',t:'推測',ja:'予約10:20の10分前なので10:10です。'}]},

{type:'single',docs:[{kind:'Advertisement',title:'Copper Lane Cookware — Moving Sale',body:`After fifteen years on Copper Lane, we are moving to a larger store in Eastfield Mall!

Help us lighten the load. From October 5 to 18, everything in our current shop is 30 percent off, and display models are half price. Knives can be sharpened free of charge with any purchase.

Our new location opens on November 2. The first fifty customers that day will receive a wooden spoon made by a local craftsperson.

Please note: sale items cannot be returned.`}],
qs:[
{q:'Why is the store holding a sale?',c:['It is changing its location.','It is going out of business.','It is celebrating an anniversary.','It is introducing a new product line.'],ev:'we are moving to a larger store in Eastfield Mall',t:'目的・主題',ja:'Help us lighten the load「荷物を減らすのを手伝って」からも移転のためのセールだと分かります。'},
{q:'What is offered to all customers who buy something during the sale?',c:['A knife-sharpening service','A wooden spoon','Free delivery to their homes','A display model'],ev:'Knives can be sharpened free of charge with any purchase',t:'詳細',ja:'木のスプーンは新店舗の開店日に先着50名へ。セール中の購入者全員が対象なのは研ぎサービスです。'}]},

{type:'single',docs:[{kind:'Form',title:'Fenwick Tool Library — Borrowing Form',rows:[['Borrower','Hana Schultz (Member 2088)'],['Item','Electric floor sander'],['Date out','Friday, April 11'],['Due back','Monday, April 14, by 5 P.M.'],['Deposit','$40 (returned when the item comes back clean and undamaged)'],['Staff notes','Member has completed the online safety video. Two extra sheets of sandpaper included at no cost.']]}],
qs:[
{q:'What is suggested about Ms. Schultz?',c:['She has watched a video.','She works for the library.','She bought some sandpaper.','She damaged a tool.'],ev:'Member has completed the online safety video',t:'推測',ja:'completed the online safety video ＝ watched a video。サンドペーパーは無料で付いたもので、買ってはいません。'},
{q:'Under what condition will the deposit be returned?',c:['The tool is in good condition.','The form is signed by a manager.','The tool is returned on Friday.','A membership is renewed.'],ev:'returned when the item comes back clean and undamaged',t:'詳細',ja:'clean and undamaged ＝ in good condition。金曜日は貸出日です。'}]},

{type:'single',docs:[{kind:'Online chat',chat:[['Mei Tan','9:02 A.M.','Good morning. The caterer just called. They can’t get enough salmon for Friday’s lunch.'],['Ruben Diaz','9:04 A.M.','Oh no. How many portions are they short?'],['Mei Tan','9:05 A.M.','About twenty. They’re offering mushroom pasta or grilled chicken for the same price.'],['Ruben Diaz','9:07 A.M.','Several of our guests don’t eat meat.'],['Mei Tan','9:08 A.M.','Pasta it is, then. I’ll let them know.'],['Ruben Diaz','9:10 A.M.','Thanks. Could you also have them print the ingredients on small cards? Someone always asks.'],['Mei Tan','9:11 A.M.','Sure. I’ll add that to the order now.']]}],
qs:[
{q:'What problem does Ms. Tan report?',c:['Some food is unavailable.','A lunch has been postponed.','Prices have increased.','A caterer is running late.'],ev:'They can’t get enough salmon for Friday’s lunch',t:'詳細',ja:'サーモンが足りない＝食材の一部が入手できない。価格は変わりません（for the same price）。'},
{q:'At 9:08 A.M., what does Ms. Tan mean when she writes, “Pasta it is, then”?',c:['She has understood which dish to choose.','She thinks that pasta is too expensive.','She has already ordered pasta.','She prefers pasta to salmon.'],ev:'Several of our guests don’t eat meat',t:'意図',ja:'「肉を食べない客がいる」を受け「ではパスタにしましょう」という決定です。注文はこれから伝えます。'},
{q:'What does Mr. Diaz ask Ms. Tan to do?',c:['Request some printed cards','Count the number of guests again','Find another caterer','Send out invitations'],ev:'Could you also have them print the ingredients on small cards?',t:'提案・依頼',ja:'have + 人 + 原形「人に〜してもらう」。ケータリング業者に依頼するよう頼んでいます。'}]},

{type:'single',docs:[{kind:'Web page',title:'Volunteer with Clearwater Trails',body:`Clearwater Trails looks after 85 kilometers of walking paths around Lake Moran. We are a nonprofit group, and nearly all of our work is done by volunteers.

No experience is necessary. New volunteers attend a two-hour introduction on the first Saturday of the month and are then paired with a longtime member. Tasks include clearing branches, repairing signs, and counting birds.

We supply all tools and gloves. You should bring your own water and lunch, and wear sturdy boots.

Volunteers under 16 are welcome but must be accompanied by an adult. To join, complete the form below. A coordinator will reply within a week.`}],
qs:[
{q:'What is indicated about Clearwater Trails?',c:['It relies mainly on unpaid workers.','It charges a membership fee.','It was founded by an expert on birds.','It operates only on Saturdays.'],ev:'nearly all of our work is done by volunteers',t:'詳細',ja:'volunteers ＝ unpaid workers。土曜日は導入研修の日にすぎません。'},
{q:'What are volunteers asked to bring?',c:['Food','Gloves','Tools','A signed form'],ev:'You should bring your own water and lunch',t:'詳細',ja:'道具と手袋は団体が用意します（We supply all tools and gloves）。'},
{q:'What is true about volunteers who are younger than 16?',c:['They must come with an adult.','They cannot use tools.','They receive a separate introduction.','They must write to a coordinator.'],ev:'must be accompanied by an adult',t:'詳細',ja:'be accompanied by 〜 ＝ come with 〜。'}]},

{type:'single',docs:[{kind:'E-mail',head:[['To','Lucia Ferrante'],['From','Simon Achebe'],['Date','February 9'],['Subject','Your visit']],body:`Dear Ms. Ferrante,

I am writing to confirm the arrangements for your visit to our Lisbon plant next week. A driver will meet you at the airport on Monday evening and take you to the Hotel Miramar.

On Tuesday, our production manager will show you the new assembly line. We have set aside the whole afternoon for your technical questions. On Wednesday morning, you will meet our sales team before your flight home.

You mentioned that you would like to see our older plant in Setúbal as well. Unfortunately, it is closed for repairs this month. I would be glad to arrange a tour on your next trip.

Finally, could you let me know your shoe size? Safety boots are required on the factory floor, and we would like to have a pair ready for you.

Best regards,
Simon Achebe`}],
qs:[
{q:'What is the main purpose of the e-mail?',c:['To provide details of a schedule','To request a sales report','To offer a job','To apologize for a late shipment'],ev:'I am writing to confirm the arrangements for your visit',t:'目的・主題',ja:'I am writing to 〜 は目的を示す決まり文句です。'},
{q:'Why will Ms. Ferrante be unable to visit the plant in Setúbal?',c:['It is being repaired.','It is too far away.','It has been sold.','It is fully booked this month.'],ev:'it is closed for repairs this month',t:'詳細',ja:'closed for repairs ＝ being repaired。'},
{q:'What information does Mr. Achebe request?',c:['A shoe size','A flight number','A list of questions','A hotel preference'],ev:'could you let me know your shoe size?',t:'提案・依頼',ja:'安全靴を用意するためです。'}]},

{type:'single',docs:[{kind:'Memo',head:[['To','Store managers'],['From','Ingrid Solheim, Operations'],['Subject','Self-checkout trial']],body:`Last autumn we installed self-checkout machines in four of our stores. —[1]— The results of the six-month trial are now in, and they are encouraging.

Average waiting times fell from seven minutes to three. —[2]— Customers buying fewer than ten items were especially satisfied. However, shoppers with full carts reported that the machines were slow and that there was too little space for their bags.

—[3]— For this reason, we will keep at least two regular checkout counters open at all times. Staff who no longer work at the counters will be moved to the sales floor to assist customers.

We plan to install machines in the remaining stores by the end of the year. —[4]— Please send me the measurements of your checkout area by June 20.`}],
qs:[
{q:'What is the memo mainly about?',c:['The results of an experiment','The opening of new stores','A change in store hours','A shortage of checkout employees'],ev:'The results of the six-month trial are now in',t:'目的・主題',ja:'trial ＝ experiment。'},
{q:'What complaint did some shoppers make?',c:['There was not enough room for bags.','Items were priced incorrectly.','Staff members were unhelpful.','The machines were often broken.'],ev:'there was too little space for their bags',t:'詳細',ja:'too little space ＝ not enough room。機械は「遅い」のであって故障ではありません。'},
{q:'In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong?\n“Clearly, the machines are not suitable for everyone.”',c:['[1]','[2]','[3]','[4]'],fixed:true,a:2,ev:'For this reason, we will keep at least two regular checkout counters open',t:'文挿入',ja:'「大量に買う客には不評」→「全員に適しているわけではない」→ For this reason「だから有人レジも残す」という流れです。'}]},

{type:'single',docs:[{kind:'Review',title:'A quiet success on the coast',body:`★★★★☆  by Owen Pritchard

I booked three nights at the Saltmarsh Inn after a friend recommended it, and I was not disappointed. The building was once a sailmaker’s workshop, and the owners have kept many of its original features, including the heavy wooden doors and a rope pulley in the hall.

Breakfast was the highlight: warm bread, local cheese, and eggs from the owners’ own hens. Dinner is not served, but the staff gave me a hand-drawn map of nearby restaurants, all within walking distance.

My only complaint is that the walls are rather thin. On my second night, I could hear a television in the next room. When I mentioned it, the manager moved me to a corner room without hesitation, and I slept perfectly after that.

I will certainly return, though next time I will ask for the corner room from the start.`}],
qs:[
{q:'What is indicated about the inn’s building?',c:['It used to be a workplace.','It was recently constructed.','It has an elevator.','It is owned by a restaurant.'],ev:'The building was once a sailmaker’s workshop',t:'詳細',ja:'once a workshop「かつて作業場だった」＝ used to be a workplace。'},
{q:'What did Mr. Pritchard like most about his stay?',c:['The morning meals','The view of the sea','The size of the room','The evening entertainment'],ev:'Breakfast was the highlight',t:'詳細',ja:'highlight「一番良かった点」。breakfast ＝ morning meals。'},
{q:'How did the manager respond to a complaint?',c:['By offering a different room','By giving a refund','By turning off a noisy television','By repairing a wall'],ev:'the manager moved me to a corner room without hesitation',t:'詳細',ja:'moved me to a corner room ＝ offered a different room。'}]},

{type:'single',docs:[{kind:'Article',title:'Farm robots find work after dark',body:`Until recently, the strawberry fields at Dunmore Farm were silent at night. Now, from May to July, four small robots roll between the rows until sunrise, picking ripe fruit by the light of their own lamps.

Farm manager Colm Brady bought the machines two years ago, when he could not find enough seasonal workers. “We were leaving fruit in the field,” he says. “That hurt.” The robots are slower than people, but they work for ten hours without a break, and the cool night air keeps the berries fresh for longer.

The change has not been simple. In the first season, the robots struggled to tell red leaves from red fruit, and nearly a fifth of what they picked had to be thrown away. After the manufacturer improved the cameras, that figure dropped to three percent.

Mr. Brady has not reduced his staff. Instead, workers now begin at a more comfortable hour and spend their time checking quality and packing. Neighboring farms have taken notice; two have already asked to rent the robots when the Dunmore harvest is over.`}],
qs:[
{q:'Why did Mr. Brady purchase the robots?',c:['He had difficulty hiring workers.','He wanted to grow a new crop.','He was offered a discount.','He was planning to expand his fields.'],ev:'when he could not find enough seasonal workers',t:'詳細',ja:'could not find enough workers ＝ had difficulty hiring workers。'},
{q:'What problem occurred in the first season?',c:['The robots picked the wrong things.','The lamps were not bright enough.','The robots worked too quickly.','The berries became too warm.'],ev:'the robots struggled to tell red leaves from red fruit',t:'詳細',ja:'tell A from B「AとBを見分ける」。葉と実を区別できませんでした。'},
{q:'The word “figure” in paragraph 3 is closest in meaning to',c:['number','shape','person','drawing'],ev:'that figure dropped to three percent',t:'語彙言い換え',ja:'「廃棄の割合（5分の1）が3%に下がった」という文脈なので「数値」です。figure の「図・人影」の意味は合いません。'},
{q:'What is suggested about the farm’s employees?',c:['They start work later than before.','They have learned to repair robots.','They work fewer days each week.','They have moved to neighboring farms.'],ev:'workers now begin at a more comfortable hour',t:'推測',ja:'夜の収穫はロボットが行うため「より楽な時間に始業」＝以前より遅い開始だと推測できます。人員は減っていません。'}]},

{type:'single',docs:[{kind:'Letter',body:`Harborview Apartments
Resident Services

May 2

Dear Residents,

Over the coming months, we will be replacing the windows in every apartment. The new windows are designed to keep heat in during the winter, and we expect heating bills to fall by about 15 percent.

Work will begin on the top floor on June 9 and move down one floor each week. A notice showing the exact date will be placed on your door at least five days beforehand. The work in each apartment takes about four hours. Someone aged 18 or over must be at home during that time. If this is impossible, you may leave a key with the front desk.

Before the workers arrive, please move furniture at least one meter away from the windows and take down any curtains. The workers will cover your floors and remove all waste when they finish.

There will be no charge to residents, and your rent will not change as a result of this project. If you have questions, please come to the information evening in the lobby on May 21 at 7 P.M., where samples of the new windows will be on display.

Yours sincerely,
Beatriz Moreau
Property Manager`}],
qs:[
{q:'What is the purpose of the letter?',c:['To inform residents about upcoming work','To announce a rent increase','To invite residents to choose a window design','To remind residents to pay heating bills'],ev:'we will be replacing the windows in every apartment',t:'目的・主題',ja:'これから行われる窓の交換工事の案内です。家賃は変わりません。'},
{q:'How will residents learn the exact date of the work?',c:['From a notice on their door','From a phone call','From the front desk','From an e-mail'],ev:'A notice showing the exact date will be placed on your door',t:'詳細',ja:'受付は鍵を預ける場所です。'},
{q:'What are residents NOT asked to do?',c:['Cover their floors','Move some furniture','Remove their curtains','Have an adult at home'],ev:'The workers will cover your floors',t:'NOT問題',ja:'床を覆うのは作業員です。家具の移動、カーテンの取り外し、18歳以上の在宅は住民に求められています。'},
{q:'What will happen on May 21?',c:['Residents will be able to see some samples.','Work will begin in the top-floor apartments.','Keys will be returned to residents.','A new lobby will open.'],ev:'samples of the new windows will be on display',t:'詳細',ja:'5月21日は説明会。工事開始は6月9日です。'}]},

{type:'double',docs:[{kind:'Advertisement',title:'Studio space for rent — The Old Print Works',body:`Bright studios for artists, designers, and small businesses in the heart of the Canal District.`,table:[['Studio','Size','Monthly rent','Features'],['A','18 m²','$380','Ground floor, sink'],['B','25 m²','$490','Second floor, large windows'],['C','32 m²','$620','Second floor, private balcony'],['D','40 m²','$700','Ground floor, wide loading door']],foot:`All tenants have 24-hour access and free use of the shared kitchen. A minimum lease of six months is required. Tenants who sign a one-year lease pay no rent for the first month. Contact Yusuf Demir at y.demir@oldprintworks.example.`},
{kind:'E-mail',head:[['To','y.demir@oldprintworks.example'],['From','clara.jennings@jenningsclay.example'],['Date','August 18'],['Subject','Studio inquiry']],body:`Dear Mr. Demir,

I make ceramic tableware and am looking for a new studio, since the building I now use is being sold. I saw your advertisement and would like to view one of your studios this week, if possible.

My kiln weighs over 300 kilograms, so I need to be on the ground floor, and it will not fit through an ordinary door. I also run evening classes for up to six students. Would that be allowed?

I would be happy to sign a lease for a full year. I must leave my present studio by September 30, so I would like to move in shortly before then.

Kind regards,
Clara Jennings`}],
qs:[
{q:'What is indicated about all the studios?',c:['They can be used at any time of day.','They have a private kitchen.','They are located on the ground floor.','They have a balcony.'],ev:'All tenants have 24-hour access',t:'詳細',ja:'24-hour access ＝ at any time of day。キッチンは共用（shared）です。'},
{q:'Why is Ms. Jennings looking for a new studio?',c:['Her current building is being sold.','Her rent has been raised.','Her business is closing.','Her students asked her to move closer.'],ev:'the building I now use is being sold',t:'詳細',ja:'since「〜なので」が理由を導いています。'},
{q:'Which studio would best suit Ms. Jennings?',c:['Studio D','Studio A','Studio B','Studio C'],ev:['it will not fit through an ordinary door','Ground floor, wide loading door'],t:'複数文書参照',ja:'「1階」だけなら A と D ですが、「普通のドアは通らない」ので広い搬入口のある D に決まります。'},
{q:'What benefit will Ms. Jennings most likely receive?',c:['A month without rent','A larger parking space','A free class','A reduced deposit'],ev:['Tenants who sign a one-year lease pay no rent for the first month','I would be happy to sign a lease for a full year'],t:'複数文書参照',ja:'メールの「1年契約」と広告の「1年契約なら初月無料」を結び付けます。'},
{q:'In the e-mail, the word “run” in paragraph 2 is closest in meaning to',c:['conduct','hurry','chase','complete'],ev:'I also run evening classes for up to six students',t:'語彙言い換え',ja:'run classes「教室を運営する」＝ conduct。'}]},

{type:'double',docs:[{kind:'Notice',title:'Winslow Public Library — Summer Reading Challenge',body:`Read any eight books between July 1 and August 31 and win a prize!

How it works:
• Pick up a record card at any branch.
• Write down each book you finish and ask a librarian to stamp it.
• Hand in your completed card by September 5.

Adults who complete the challenge will receive a canvas bag. Children under 12 will receive a puzzle and an invitation to our closing party on September 13.

Audiobooks count, but magazines do not.`},
{kind:'E-mail',head:[['To','info@winslowlibrary.example'],['From','Tobias Lindqvist'],['Date','September 3'],['Subject','Reading challenge']],body:`Hello,

My daughter Freja, who is nine, has completed the Summer Reading Challenge. She is very proud of her card! Unfortunately, we are visiting relatives and will not be home until September 7. May we bring the card in on that day? Alternatively, I could send you a photo of it today.

I also have a suggestion. Freja read two books in Swedish that we own at home, and the librarian at the Elm Street branch kindly stamped them for her. It would be wonderful if the library had more children’s books in other languages. I would be happy to donate some of ours.

Thank you for organizing such an enjoyable event.

Tobias Lindqvist`}],
qs:[
{q:'What is NOT mentioned as part of the challenge?',c:['Writing a book review','Getting a card stamped','Reading eight books','Handing in a card'],ev:'Write down each book you finish and ask a librarian to stamp it',t:'NOT問題',ja:'記録するのは読んだ本の題名で、感想文は求められていません。'},
{q:'Why did Mr. Lindqvist write the e-mail?',c:['To ask about a deadline','To report a lost card','To register for an event','To complain about a librarian'],ev:'May we bring the card in on that day?',t:'目的・主題',ja:'締め切り（9/5）に間に合わないため、9/7の提出が可能か尋ねています。'},
{q:'What will Freja most likely receive if her card is accepted?',c:['A puzzle','A canvas bag','A magazine','A Swedish book'],ev:['My daughter Freja, who is nine','Children under 12 will receive a puzzle'],t:'複数文書参照',ja:'9歳 → 12歳未満の景品。布バッグは大人用です。'},
{q:'What is suggested about the Elm Street branch?',c:['Its librarian accepted books from outside the library.','It has a large collection of books in foreign languages.','It is closed until September 7.','It will host the closing party.'],ev:'the librarian at the Elm Street branch kindly stamped them for her',t:'推測',ja:'them は「家にある本」。図書館の本以外も認めたことになります。'},
{q:'What does Mr. Lindqvist offer to do?',c:['Give some books to the library','Translate a notice','Volunteer at a party','Teach a Swedish language class'],ev:'I would be happy to donate some of ours',t:'詳細',ja:'donate ＝ give。ours は our books です。'}]},

{type:'triple',docs:[{kind:'Web page',title:'Fernhill Cooking School — One-day classes in May',table:[['Class','Date','Teacher','Fee'],['Fresh Pasta','May 3','Paolo Conti','$75'],['Bread Basics','May 10','Anne Dubois','$60'],['Thai Kitchen','May 17','Malee Srisai','$80'],['Cakes and Icing','May 24','Anne Dubois','$70']],foot:`All classes run from 10 A.M. to 2 P.M. and end with a shared lunch. Aprons are provided. Groups of four or more receive a 10 percent discount. Cancellations made at least seven days before the class will be refunded in full.`},
{kind:'E-mail',head:[['To','bookings@fernhillcooking.example'],['From','Derek Mbeki'],['Date','April 21'],['Subject','Group booking']],body:`Hello,

I would like to book places for five people from my office. We are celebrating a colleague’s promotion, and she loves spicy food, so the choice was easy!

One member of our group cannot eat peanuts. Could you please tell the teacher? Also, is there somewhere to park near the school?

Thank you,
Derek Mbeki`},
{kind:'E-mail',head:[['To','Derek Mbeki'],['From','bookings@fernhillcooking.example'],['Date','April 22'],['Subject','RE: Group booking']],body:`Dear Mr. Mbeki,

Thank you for your message. We have reserved five places for your group. Our teacher has assured me that every dish can be prepared without peanuts, and separate equipment will be used.

Parking on our street is limited to one hour, so I suggest the garage on Willow Road, a five-minute walk away.

One small change: because a television crew will be using our main kitchen in the morning, your class will begin at noon and finish at 4 P.M. I hope this is not a problem. If it is, we would be glad to refund your payment.

Warm regards,
Sophie Lang`}],
qs:[
{q:'What is indicated about the classes at Fernhill Cooking School?',c:['They include a meal.','They are held every weekday.','Students must bring an apron.','They are taught by the same teacher.'],ev:'end with a shared lunch',t:'詳細',ja:'shared lunch ＝ a meal。エプロンは用意されています。'},
{q:'Who will most likely teach Mr. Mbeki’s group?',c:['Malee Srisai','Paolo Conti','Anne Dubois','Sophie Lang'],ev:['she loves spicy food, so the choice was easy','Malee Srisai'],t:'複数文書参照',ja:'「辛い物が好き」→ Thai Kitchen → 担当は Malee Srisai。Sophie Lang は予約担当者です。'},
{q:'What is suggested about the price Mr. Mbeki’s group will pay?',c:['It will be reduced by 10 percent.','It will be exactly $60 per person.','It will include parking.','It must be paid in cash.'],ev:['Groups of four or more receive a 10 percent discount','I would like to book places for five people'],t:'複数文書参照',ja:'5人なので「4人以上で10%引き」の条件を満たします。'},
{q:'Why does Ms. Lang recommend a garage?',c:['There is a time limit for parking on the street.','The school’s parking area is being repaired.','It is free for students.','A television crew will be using the street.'],ev:'Parking on our street is limited to one hour',t:'詳細',ja:'limited to one hour ＝ a time limit。'},
{q:'What does Ms. Lang say has changed?',c:['The time of a class','The number of students','The location of a kitchen','The dishes that will be made'],ev:'your class will begin at noon and finish at 4 P.M.',t:'詳細',ja:'Webページの10時〜2時から、正午〜4時へ変更されています。'}]},

{type:'triple',docs:[{kind:'Press release',title:'Norvik Outdoor to recall camping stove',body:`OSLO (November 6) — Norvik Outdoor announced today that it is recalling its Ember 2 camping stove. The company has found that the plastic knob on some stoves can crack in very cold temperatures. No injuries have been reported.

The recall applies only to stoves made between January and March of this year. The production date is printed on the bottom of each stove. Owners may choose a full refund or a free replacement knob, which can be fitted at home in minutes.

“Our customers trust us in difficult conditions,” said company president Liv Aasen. “We would rather act early than be sorry later.”`},
{kind:'Online form',title:'Norvik Outdoor — Recall Request',rows:[['Name','Graham Whitlock'],['Product','Ember 2'],['Production date','February 18'],['Place of purchase','Peak & Pine, Calgary'],['I would like','☐ a refund   ☑ a replacement knob'],['Comments','I am leading a winter camping trip on December 5 and will need the stove by then. It has worked well so far, even in the snow.']]},
{kind:'E-mail',head:[['To','Graham Whitlock'],['From','Norvik Outdoor Customer Care'],['Date','November 14'],['Subject','Your request']],body:`Dear Mr. Whitlock,

Thank you for completing our form. Because of the large number of requests, replacement knobs are now taking about four weeks to ship.

As this will be too late for your trip, we would like to send you an Ember 3 at no cost instead. It is lighter than your current stove and has a metal knob. You should receive it within five business days. There is no need to return your old stove; please take it to a local recycling center.

We are sorry for the trouble and wish you a safe journey.

Customer Care Team`}],
qs:[
{q:'Why is the product being recalled?',c:['A part may break in cold weather.','It is heavier than advertised.','Its instructions contain an error.','It has caused several injuries.'],ev:'the plastic knob on some stoves can crack in very cold temperatures',t:'詳細',ja:'knob ＝ a part、crack ＝ break。けが人は報告されていません。'},
{q:'How can owners find out when their stove was made?',c:['By looking at the bottom of the product','By contacting the store','By checking a receipt','By entering a number on a Web site'],ev:'The production date is printed on the bottom of each stove',t:'詳細',ja:'製造日は底面に印刷されています。'},
{q:'What is true about Mr. Whitlock’s stove?',c:['It is covered by the recall.','It has already cracked.','It was purchased in Oslo.','It was a gift from a friend.'],ev:['The recall applies only to stoves made between January and March of this year','February 18'],t:'複数文書参照',ja:'2月18日製造なので、1〜3月製という対象範囲に入ります。'},
{q:'Why is the company unable to give Mr. Whitlock what he requested in time?',c:['Too many people have made requests.','The metal knob is no longer produced.','His form was incomplete.','A store has closed.'],ev:'Because of the large number of requests',t:'詳細',ja:'依頼が殺到し、発送に約4週間かかっています。'},
{q:'What is suggested about the Ember 3?',c:['It does not have the problem that the Ember 2 has.','It is heavier and more difficult to use than the Ember 2.','It will arrive after Mr. Whitlock’s trip.','It must be returned after use.'],ev:['has a metal knob','the plastic knob on some stoves can crack'],t:'複数文書参照',ja:'問題はプラスチック製つまみ。Ember 3 は金属製なので同じ問題は起きないと推測できます。'}]},

{type:'triple',docs:[{kind:'Schedule',title:'Regional Tourism Forum — Friday, September 26',table:[['Time','Session','Speaker','Room'],['9:30','Welcoming cyclists','Petra Novotny','Maple'],['11:00','Small towns, big festivals','Luis Arroyo','Birch'],['1:30','Telling your story online','Dana Whitfield','Maple'],['3:00','Travel in the quiet season','Kenji Mori','Cedar']],foot:`Lunch will be served in the main hall from 12:15. Slides will be posted on our Web site after the forum.`},
{kind:'E-mail',head:[['To','Forum volunteers'],['From','Rosa Keller'],['Date','September 25'],['Subject','Changes for tomorrow']],body:`Hi everyone,

Two last-minute changes for tomorrow. Petra Novotny’s train does not arrive until ten, so she and Luis Arroyo have agreed to exchange time slots. They will stay in their original rooms.

Also, the projector in Cedar is broken. The three o’clock session will be held in the main hall instead. Please put a sign on the door of Cedar before lunch.

As before, please be at the entrance by 8:30 to collect your badges.

Rosa`},
{kind:'Survey',title:'Participant feedback',rows:[['Name (optional)','Bridget Callahan'],['Occupation','Owner, Callahan’s Guesthouse'],['Overall rating','4 out of 5'],['Most useful session','The talk on the quiet season. I had never thought of offering winter craft weekends, and I have already planned two.'],['What could we improve?','I had to leave after the first session of the day to deal with a problem at work, and I missed the talk on cycling. Please consider recording the sessions.']]}],
qs:[
{q:'What is mentioned about the forum’s slides?',c:['They will be available online.','They will be printed for participants.','They must be submitted in advance.','They will be sold after the event.'],ev:'Slides will be posted on our Web site after the forum',t:'詳細',ja:'posted on our Web site ＝ available online。'},
{q:'When will Ms. Novotny speak?',c:['At 11:00','At 9:30','At 1:30','At 3:00'],ev:['she and Luis Arroyo have agreed to exchange time slots','Small towns, big festivals'],t:'複数文書参照',ja:'Arroyo 氏の枠は11:00。時間枠を交換するので Novotny 氏が11:00になります。'},
{q:'What are the volunteers asked to do before lunch?',c:['Put up a sign','Repair a projector','Collect their badges','Prepare the main hall'],ev:'Please put a sign on the door of Cedar before lunch',t:'提案・依頼',ja:'バッジの受け取りは8:30までに入口で、です。'},
{q:'Where did Ms. Callahan attend the session she found most useful?',c:['In the main hall','In Cedar','In Maple','In Birch'],ev:['The talk on the quiet season','The three o’clock session will be held in the main hall instead'],t:'複数文書参照',ja:'「閑散期」の講演は3:00、予定は Cedar でしたが、メールで main hall に変更されています。3文書をまたぐ問題です。'},
{q:'What does Ms. Callahan suggest?',c:['Making recordings of the talks','Serving lunch earlier','Inviting more local business owners','Holding the forum in winter'],ev:'Please consider recording the sessions',t:'詳細',ja:'Please consider 〜ing は提案の表現です。'}]},
];
