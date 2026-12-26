// Listening — すべて書き下ろし。c[0] が正解（表示順は tools/build.mjs が決める）。ev = 根拠（本文に実在することを検証済み）
export const p1 = [
{scene:'meeting',v:'W1',c:['One of the women is pointing at a chart.','A man is handing out documents.','Some people are leaving the room.','The table is covered with dishes.'],ja:'立っている女性がグラフを指しています。point at「〜を指す」。書類の配布、退室、食器は描かれていません。'},
{scene:'warehouse',v:'M2',c:['A worker is pushing a cart.','A worker is climbing a ladder.','Some boxes have fallen onto the floor.','A truck is being unloaded.'],ja:'作業員が箱を載せた台車を押しています。箱は床に落ちてはおらず、トラックも見えません。'},
{scene:'bikes',v:'W2',c:['Bicycles have been parked in a row.','A cyclist is crossing the street.','Bicycles are being repaired.','A railing is being painted.'],ja:'人物のいない写真では have been + 過去分詞（〜された状態）が正解になりやすく、are being + 過去分詞（今まさに〜されている）は動作をする人がいないと誤りです。'},
{scene:'reception',v:'M1',c:['A woman is handing a document to a man.','A man is using a photocopier.','They are shaking hands.','They are seated side by side.'],ja:'カウンター越しに女性が男性へ書類を渡しています。hand A to B「AをBに手渡す」。'},
{scene:'market',v:'W1',c:['Some fruit is displayed for sale.','A customer is paying at a register.','A vendor is folding up a table.','Some baskets are being washed.'],ja:'果物が売り場に並べられている状態です。be displayed for sale「販売用に陳列されている」。'},
{scene:'painting',v:'M2',c:['A man is standing on a ladder.','A man is looking through a window.','A ladder is being carried across a lawn.','Workers are removing a door.'],ja:'男性がはしごの上に立って壁を塗っています。はしごは運ばれている最中ではありません。'},
];

// v: [質問者, 応答者]
export const p2 = [
{v:['M1','W2'],q:'Where should I leave these packages?',c:['Next to the front desk, please.','About five kilos each.','She left yesterday.'],t:'WH疑問文',ja:'Where に場所で答えています。left は質問の leave と音・意味のつながりを使ったひっかけです。'},
{v:['W1','M2'],q:'When will the new catalog be printed?',c:['By the end of the month.','At the printing company.','In full color.'],t:'WH疑問文',ja:'When に時期で答えています。printing は print の派生語を使ったひっかけです。'},
{v:['M2','W1'],q:"Who's leading the training session tomorrow?",c:["It's been canceled, actually.",'In the main conference room.','The train leaves at ten.'],t:'間接的な応答',ja:'「誰が担当？」に「実は中止になった」と前提を覆す応答。人名を待っていると逃しやすい形です。training / train の音に注意。'},
{v:['W2','M1'],q:'Why was the delivery delayed?',c:['There was heavy snow in the north.','To the loading dock.','No, it was on Tuesday.'],t:'WH疑問文',ja:'Why に理由を平叙文で答えています。WH疑問文に Yes / No では答えられません。'},
{v:['M1','W1'],q:'How often do you update the website?',c:['Every Friday afternoon.','Since last year.','On the second page.'],t:'WH疑問文',ja:'How often（頻度）には Every 〜 が対応します。Since は How long への答えです。'},
{v:['W1','M1'],q:'Would you like tea or coffee?',c:['Just water is fine, thanks.','Yes, I like the office.','For about an hour.'],t:'選択疑問文',ja:'A or B に「どちらでもなく水で」と答える定番の形です。選択疑問文は Yes / No では答えません。'},
{v:['M2','W2'],q:"Didn't you send the invoice this morning?",c:["I'm still waiting for approval.",'In a small envelope.','The voice was too quiet.'],t:'否定疑問文',ja:'「送らなかったの？」に「まだ承認待ち」と答え、未送付だと間接的に伝えています。invoice / voice は似た音のひっかけです。'},
{v:['W2','M2'],q:'Could you help me move this cabinet?',c:['Sure, let me finish this e-mail first.','The movie was excellent.','He helped himself to lunch.'],t:'依頼・提案',ja:'依頼への承諾です。move / movie、help / helped は音のひっかけです。'},
{v:['M1','W2'],q:"The projector in Room 4 isn't working.",c:["I'll call the technical team.",'Yes, I work on weekends.','Four people signed up.'],t:'平叙文',ja:'問題の報告に対して解決策を申し出ています。平叙文は「話し手が何を期待しているか」を考えます。'},
{v:['W1','M2'],q:'Which candidate did you like best?',c:["I haven't met all of them yet.",'The best time is noon.','Yes, she did.'],t:'間接的な応答',ja:'「まだ全員に会っていない」と、答えられない理由を返す間接応答です。'},
{v:['M2','W1'],q:"You've been to the Osaka office, haven't you?",c:['Yes, twice last year.','An official statement.','It has ten floors.'],t:'付加疑問文',ja:'付加疑問は「行ったことがある」という事実に Yes で答えます。office / official の音に注意。'},
{v:['W2','M1'],q:'How much does the premium plan cost?',c:["There's a price list on our site.",'It was a good plan.','For three users.'],t:'間接的な応答',ja:'金額を言わず「サイトに料金表がある」と情報のありかを示す応答です。'},
{v:['M1','W1'],q:"Why don't we take a short break?",c:['Good idea. Let’s meet back here at three.','Because it was broken.','He took the short route.'],t:'依頼・提案',ja:'Why don’t we 〜? は理由ではなく「〜しませんか」という提案です。Because は典型的なひっかけです。'},
{v:['W1','M1'],q:'Has the manager signed the contract?',c:['It’s on her desk now.','At the sign on the corner.','A two-year contract.'],t:'間接的な応答',ja:'「今、彼女の机の上」＝まだ署名されていない、という含みです。sign の名詞用法はひっかけです。'},
{v:['M2','W2'],q:'What’s the fastest way to the convention center?',c:['Take the express train from Platform 2.','It starts fast.','About two thousand people.'],t:'WH疑問文',ja:'What’s the fastest way to 〜? は行き方の質問で、交通手段が答えになります。'},
{v:['W2','M2'],q:'Should I book the flight now or wait until next week?',c:['Prices usually go up later.','I read that book.','A window seat, please.'],t:'選択疑問文',ja:'「後だと値上がりする」＝今予約すべき、という間接応答です。book（予約する／本）の多義に注意。'},
{v:['M1','W2'],q:"Isn't the workshop supposed to start at nine?",c:['The speaker is stuck in traffic.','I bought it at the shop.','Yes, I suppose he is.'],t:'否定疑問文',ja:'始まらない理由を述べています。workshop / shop、supposed / suppose が音のひっかけです。'},
{v:['W1','M2'],q:'Do you know where the spare keys are kept?',c:['Try the drawer under the counter.','Yes, he is very tall.','I kept the receipt.'],t:'間接疑問文',ja:'Do you know where 〜? は実質 Where の質問です。Try 〜「〜を見てみて」で場所を示しています。'},
{v:['M2','W1'],q:"We're running low on printer paper.",c:['I ordered some more this morning.','He runs every day.','The newspaper is on the table.'],t:'平叙文',ja:'run low on 〜「〜が残り少ない」。run / paper を使ったひっかけに注意。'},
{v:['W2','M1'],q:'Who do I talk to about changing my shift?',c:['The schedule is handled by Ms. Rivera.','A little more change, please.','Yes, we talked yesterday.'],t:'WH疑問文',ja:'Who への答えが受け身の文の最後に来ています。by の後まで聞き取ることが大切です。'},
{v:['M1','W1'],q:'Will the store be open during the renovation?',c:['Only the first floor.','A new carpet.','I opened it carefully.'],t:'Yes/No疑問文',ja:'Yes / No を言わずに「1階だけ（営業する）」と条件で答えています。'},
{v:['W1','M1'],q:'Can you give me a hand with this report?',c:["I have a meeting in five minutes.",'On the other hand.','The reporter arrived early.'],t:'依頼・提案',ja:'give 〜 a hand「〜を手伝う」。予定を述べて間接的に断っています。'},
{v:['M2','W2'],q:'How did the presentation go?',c:['The clients asked a lot of questions.','I went by taxi.','Yes, it is present.'],t:'WH疑問文',ja:'How did 〜 go?「〜はどうだった？」。様子を述べる文が答えです。go / went by taxi はひっかけです。'},
{v:['W2','M2'],q:'Whose turn is it to order lunch?',c:['I did it last time.','Turn left at the light.','A sandwich and a salad.'],t:'間接的な応答',ja:'「前回は私だった」＝今回は自分ではない、という応答です。turn（順番／曲がる）の多義に注意。'},
{v:['M1','W1'],q:"Let's review the budget before the meeting.",c:['Do you have the latest figures?','The view is beautiful.','It was after the meeting.'],t:'平叙文',ja:'提案に対し質問で返す応答です。figures「数字」。review / view は音のひっかけです。'},
];

export const p3 = [
{title:'配送先の変更',lines:[
['W1','Hello, this is Dana Miller. I ordered an office chair from your store on Monday, and I’d like to change the delivery address.'],
['M2','Certainly. Could I have your order number, please?'],
['W1','It’s 4 7 1 9. We’re moving to a new building this weekend, so I’d like the chair sent there instead.'],
['M2','Let me check. I’m afraid it has already left our warehouse. However, I can contact the driver and ask him to hold it until you’re settled in.'],
['W1','That would be great. We’ll be in the new office from Tuesday.'],
['M2','All right. I’ll send you an e-mail once I’ve confirmed the new date with him.']],
qs:[
{q:'Why is the woman calling?',c:['To change where an item will be sent','To complain about a damaged chair','To cancel an order','To ask whether a discount is available'],ev:'I’d like to change the delivery address',t:'目的・主題',ja:'冒頭で配送先住所の変更を希望しています。delivery address が where an item will be sent に言い換えられています。'},
{q:'What problem does the man mention?',c:['An item has already been shipped.','An order number is incorrect.','A product is no longer being sold.','A driver is unavailable.'],ev:'it has already left our warehouse',t:'詳細',ja:'I’m afraid の後に悪い知らせが来ます。left our warehouse ＝ been shipped。'},
{q:'What will the man most likely do next?',c:['Contact a driver','Visit a new office','Issue a refund','Prepare an invoice'],ev:'I can contact the driver and ask him to hold it',t:'次の行動',ja:'運転手に連絡して日程を確認し、その後メールすると言っています。'}]},

{title:'研修室の予約',lines:[
['M1','Hi, Priya. Are you still using the training room this afternoon?'],
['W2','Yes, until four. I’m showing the new hires how to use our accounting software. Why?'],
['M1','I need a quiet place for a video interview at three thirty. Every other room is booked.'],
['W2','What about Mr. Tanaka’s office? He’s visiting the factory all day.'],
['M1','That could work. Do you think he’d mind?'],
['W2','I doubt it, but you should send him a quick message to be safe. He usually replies right away.']],
qs:[
{q:'What is the woman doing this afternoon?',c:['Training new employees','Interviewing a candidate','Visiting a factory','Repairing a computer'],ev:'I’m showing the new hires how to use our accounting software',t:'詳細',ja:'new hires「新入社員」に使い方を教えている＝ training new employees。interview は男性の予定です。'},
{q:'What does the woman suggest?',c:['Using a colleague’s office','Postponing an interview','Reserving a room at a nearby hotel','Moving some furniture'],ev:'What about Mr. Tanaka’s office?',t:'提案・依頼',ja:'What about 〜? は提案の合図。Mr. Tanaka’s office が a colleague’s office に言い換えられています。'},
{q:'What does the woman say about Mr. Tanaka?',c:['He responds quickly.','He works from home.','He dislikes noise.','He is new to the company.'],ev:'He usually replies right away',t:'詳細',ja:'replies right away ＝ responds quickly。'}]},

{title:'レストランの内装',lines:[
['W2','Thanks for coming to look at the restaurant, Marco. As you can see, the dining area feels rather dark.'],
['M1','I agree. I’d recommend replacing this wall with large glass doors. They’d open onto the garden, so you could add outdoor tables, too.'],
['W2','I love that! But I’m worried about the cost. And we can’t afford to close for more than a week.'],
['M1','We could do the work in January. That’s your slow season, isn’t it? I’ll draw up two plans at different prices.'],
['W2','Perfect. Could I see them before the fifteenth? I’m meeting my business partner that day.']],
qs:[
{q:'Who most likely is the man?',c:['A designer','A chef','A gardener','A real estate agent'],ev:'I’d recommend replacing this wall with large glass doors',t:'推測',ja:'改装を提案し図面を作る人物なので designer が適切です。garden につられて gardener を選ばないよう注意。'},
{q:'What is the woman concerned about?',c:['The price of a project','The size of a garden','A lack of staff','A change in the weather'],ev:'I’m worried about the cost',t:'詳細',ja:'worried about the cost ＝ concerned about the price。'},
{q:'What does the woman ask to do before the fifteenth?',c:['Review some plans','Order some tables','Close a restaurant','Visit another business'],ev:'Could I see them before the fifteenth?',t:'詳細',ja:'them は直前の two plans を指します。'}]},

{title:'展示会のブース',g:{title:'Expo Hall — Booth Fees',rows:[['Size','Fee'],['Small','$300'],['Medium','$450'],['Large','$700'],['Corner','$900']]},lines:[
['M2','Elena, have you filled out the application for the trade expo? The deadline is Friday.'],
['W1','Almost. I just need to choose a booth size. Last year we had a small one, and it was so crowded that visitors couldn’t see our samples.'],
['M2','Right. But a corner booth is beyond our budget. We were given up to 500 dollars this time.'],
['W1','Then there’s only one option that’s bigger than last year’s. I’ll put that on the form.'],
['M2','Good. By the way, have we decided who’s going to work at the booth?'],
['W1','Not yet. I’ll ask for volunteers at tomorrow’s staff meeting.']],
qs:[
{q:'What problem did the speakers have last year?',c:['Their booth was too small.','They missed a deadline.','Their samples arrived late.','They had too few visitors.'],ev:'it was so crowded that visitors couldn’t see our samples',t:'詳細',ja:'小さいブースが混雑して見本が見えなかった、と述べています。'},
{q:'Look at the graphic. How much will the speakers most likely pay?',c:['$450','$300','$700','$900'],ev:'We were given up to 500 dollars this time',t:'図表',ja:'「去年の Small より大きい」かつ「500ドルまで」を満たすのは Medium の450ドルだけです。'},
{q:'What does the woman say she will do tomorrow?',c:['Look for volunteers','Submit a payment','Collect samples','Visit an exhibition hall'],ev:'I’ll ask for volunteers at tomorrow’s staff meeting',t:'次の行動',ja:'ask for volunteers ＝ look for volunteers。'}]},

{title:'社内アプリの不具合',lines:[
['W1','Hey, is anyone else having trouble with the scheduling app? It keeps closing by itself.'],
['M1','Mine’s fine. Did you install the update that came out last night?'],
['W1','No, I didn’t see any notice about it.'],
['M2','It went out by e-mail around midnight. I had the same trouble this morning, and updating the app fixed it.'],
['W1','OK, I’ll try that. I have to post next week’s shifts by noon.'],
['M2','It takes about twenty minutes. If you’re in a hurry, you can use my computer.']],
qs:[
{q:'What is the conversation mainly about?',c:['A software problem','A late delivery','A job opening','A canceled meeting'],ev:'is anyone else having trouble with the scheduling app?',t:'目的・主題',ja:'アプリが勝手に閉じるという不具合の話です。'},
{q:'What does the woman need to do by noon?',c:['Share a work schedule','Send an e-mail notice','Order a computer','Attend a training course'],ev:'I have to post next week’s shifts by noon',t:'詳細',ja:'post next week’s shifts「来週のシフトを掲示する」＝ share a work schedule。'},
{q:'What does one of the men offer the woman?',c:['The use of his computer','Help with writing a report','A copy of a manual','A ride to the office'],ev:'you can use my computer',t:'提案・依頼',ja:'3人の会話では「one of the men」の発言を拾います。you can use my computer が申し出です。'}]},

{title:'健康診断の予約',lines:[
['M1','Lakeside Clinic, how may I help you?'],
['W2','Hello. I have an appointment for a health check on Thursday at nine, but something’s come up at work. Could I move it to the afternoon?'],
['M1','I’m sorry, health checks are only done in the morning because you can’t eat beforehand. We do have an opening on Friday at eight thirty.'],
['W2','Friday’s fine. Do I need to bring anything?'],
['M1','Just your insurance card and the form we mailed you. Please fill it out at home. It’ll save you time at the front desk.']],
qs:[
{q:'Why does the woman want to change her appointment?',c:['She has a work commitment.','She is feeling unwell.','She will be traveling.','She lost her insurance card.'],ev:'something’s come up at work',t:'詳細',ja:'something’s come up「急用ができた」。work が付くので仕事の都合です。'},
{q:'According to the man, why are health checks held in the morning?',c:['Patients must not eat before them.','The doctors leave at noon.','The clinic is less crowded.','The test results take several hours.'],ev:'you can’t eat beforehand',t:'詳細',ja:'because の後が理由。beforehand「事前に」。'},
{q:'What is the woman asked to do at home?',c:['Complete a form','Call an insurance company','Print a map','Pay a fee online'],ev:'Please fill it out at home',t:'提案・依頼',ja:'fill out ＝ complete。it は the form we mailed you を指します。'}]},

{title:'広告キャンペーン',lines:[
['W1','Did you see the results of our online campaign? Website visits went up by forty percent.'],
['M2','I did. But sales barely changed. People click on the ad, look around, and leave.'],
['W1','Maybe the checkout page is the issue. Customers have to create an account before they can buy anything.'],
['M2','You may be right. I hate doing that myself. Let’s ask the web team if guests can check out without one.'],
['W1','I’m having lunch with their manager today. I’ll bring it up then.']],
qs:[
{q:'What does the man say about the campaign?',c:['It did not increase sales much.','It cost more than expected.','It ended too early.','It attracted fewer visitors than usual.'],ev:'sales barely changed',t:'詳細',ja:'barely「ほとんど〜ない」が鍵。訪問者は40%増えているので few visitors は誤りです。'},
{q:'Why does the man say, “I hate doing that myself”?',c:['To agree with the woman’s opinion','To refuse a task','To ask for assistance','To apologize for making a mistake'],ev:'You may be right. I hate doing that myself.',t:'意図',ja:'直前の You may be right と合わせ、「アカウント作成が面倒」という見方への共感を示しています。'},
{q:'What will the woman do today?',c:['Speak with a manager','Create an account','Design a Web page','Place an advertisement'],ev:'I’m having lunch with their manager today. I’ll bring it up then.',t:'次の行動',ja:'bring it up「その話題を持ち出す」。昼食の席で話すつもりです。'}]},

{title:'空港でのチェックイン',g:{title:'Departures',rows:[['Flight','To','Time'],['JR 210','Denver','1:15'],['JR 342','Chicago','2:40'],['JR 518','Boston','4:05'],['JR 677','Seattle','6:30']]},lines:[
['W2','Hello. I’m supposed to fly to Chicago, but the board says my flight has been canceled.'],
['M1','I’m sorry about that. There’s a problem with the aircraft. I can put you on a flight tomorrow morning at no charge.'],
['W2','Actually, I have to be at a client meeting tonight. Is there any other way?'],
['M1','Let’s see. You could take the 4:05 flight and connect from there. You’d arrive at nine.'],
['W2','That’s cutting it close, but I’ll take it. What about the suitcase I’ve already checked?'],
['M1','It’ll be transferred automatically. Here’s your new boarding pass, and a voucher for lunch.']],
qs:[
{q:'What is the cause of the cancellation?',c:['An aircraft problem','Bad weather','A lack of crew members','A computer error'],ev:'There’s a problem with the aircraft',t:'詳細',ja:'機体の不具合が理由だと男性が説明しています。'},
{q:'Look at the graphic. Where will the woman go first?',c:['Boston','Denver','Chicago','Seattle'],ev:'You could take the 4:05 flight and connect from there',t:'図表',ja:'4:05発は表の Boston 行きです。そこから乗り継いで Chicago へ向かいます。'},
{q:'What does the man give the woman?',c:['A meal voucher','A luggage tag','A hotel reservation','A refund form'],ev:'a voucher for lunch',t:'詳細',ja:'新しい搭乗券と昼食券を渡しています。'}]},

{title:'新人の歓迎',lines:[
['M2','Good morning. I’m Kevin Park. Today’s my first day in the research department.'],
['W1','Welcome, Kevin! I’m Laura from human resources. Here’s your ID badge. You’ll need it to enter the lab.'],
['M2','Thank you. Should I go up to the lab now?'],
['W1','Not just yet. Everyone starts with a safety orientation. Olivia here will take you.'],
['W2','Hi, Kevin. It’s about an hour, and then we’ll tour the building. Did you bring your signed contract?'],
['M2','I did, but I left it in my car. I’ll run and get it.']],
qs:[
{q:'Where does the man most likely work?',c:['At a research facility','At a car rental company','At a travel agency','At a law firm'],ev:'Today’s my first day in the research department',t:'推測',ja:'research department と lab（研究室）から判断します。car や tour はひっかけです。'},
{q:'What will the man do first at work?',c:['Attend a safety session','Tour the building','Set up a laboratory','Meet a client'],ev:'Everyone starts with a safety orientation',t:'詳細',ja:'オリエンテーションの後に館内見学という順序です。first に注意。'},
{q:'What will the man get from his car?',c:['A contract','An ID badge','A laptop computer','A uniform'],ev:'I did, but I left it in my car',t:'次の行動',ja:'it は直前の your signed contract です。ID badge は既に受け取っています。'}]},

{title:'原稿の締め切り',lines:[
['W2','Daniel, how’s the article on electric buses coming along?'],
['M2','It’s nearly done. I’m just waiting for a photo from the city transport office. They promised it by yesterday.'],
['W2','We send the magazine to the printer on Wednesday. If the photo doesn’t arrive, could we use a chart instead?'],
['M2','Good thinking. I have figures showing how much fuel the city has saved. I’ll make one this afternoon, just in case.'],
['W2','Great. And please keep it under 800 words. The last piece had to be cut quite a bit.']],
qs:[
{q:'What industry do the speakers most likely work in?',c:['Publishing','Transportation','Energy','Photography'],ev:'We send the magazine to the printer on Wednesday',t:'推測',ja:'article, magazine, printer から出版業。バスは記事の題材にすぎません。'},
{q:'What is the man waiting for?',c:['A picture','A budget','A bus','A printer part'],ev:'I’m just waiting for a photo from the city transport office',t:'詳細',ja:'photo ＝ picture。'},
{q:'What does the woman remind the man about?',c:['A word limit','A dress code','A travel policy','A printing cost'],ev:'please keep it under 800 words',t:'提案・依頼',ja:'under 800 words ＝ a word limit。'}]},

{title:'備品の節約',lines:[
['M1','Hi, Grace. I’ve been going over our expenses. We spent twice as much on paper and ink this quarter as we did last quarter.'],
['W1','Really? It might be because of the client packets. We print about fifty a week.'],
['M1','Could we send those electronically? Most clients read them on a screen anyway.'],
['W1','Some prefer paper. How about asking each client which they’d like? I could add a question to the registration form.'],
['M1','Let’s do that. If it goes well, I’ll recommend it to the other branches.']],
qs:[
{q:'What are the speakers mainly discussing?',c:['Reducing office costs','Hiring a printing company','Attracting new clients','Opening a new branch'],ev:'We spent twice as much on paper and ink this quarter',t:'目的・主題',ja:'紙とインクの費用増への対策を話しています。'},
{q:'What does the woman say about some clients?',c:['They like printed materials.','They forgot to register.','They work in other branches.','They asked for a discount.'],ev:'Some prefer paper',t:'詳細',ja:'prefer paper ＝ like printed materials。'},
{q:'What does the woman offer to do?',c:['Revise a form','Call each client','Buy a new screen','Check some expenses'],ev:'I could add a question to the registration form',t:'提案・依頼',ja:'質問を1つ加える＝用紙を改訂する。I could 〜 は申し出の合図です。'}]},

{title:'ホテルの会議プラン',g:{title:'Harbor Hotel — Meeting Rooms',rows:[['Room','Seats'],['Coral','20'],['Pearl','45'],['Sail','80'],['Anchor','150']]},lines:[
['W1','Good afternoon. I’m planning a sales conference for our company, and I’d like to reserve a room for October 12.'],
['M1','Thank you for considering us. How many people are you expecting?'],
['W1','Originally 40, but our overseas team is joining now, so about 70.'],
['M1','We have a room that will be just right. It has a built-in sound system, and the rental includes coffee service.'],
['W1','Nice. Is there parking on-site?'],
['M1','There is, but it’s being repaired until November. The garage across the street will give your guests a discount if they show our card.']],
qs:[
{q:'Why has the number of participants increased?',c:['Employees from abroad will attend.','Clients have been invited.','The date has been changed.','The event is now free of charge for all.'],ev:'our overseas team is joining now',t:'詳細',ja:'overseas team ＝ employees from abroad。'},
{q:'Look at the graphic. Which room will the man most likely recommend?',c:['Sail','Coral','Pearl','Anchor'],ev:'so about 70',t:'図表',ja:'約70人がちょうど入るのは80席の Sail です。最初の40人につられて Pearl を選ばないように。'},
{q:'What does the man say about the parking area?',c:['It is under repair.','It is free for guests.','It is across the street.','It opens at noon.'],ev:'it’s being repaired until November',t:'詳細',ja:'向かいにあるのは別の駐車場（garage）です。ホテルの駐車場は修理中です。'}]},

{title:'商品の返品',lines:[
['M2','Hi. I bought this jacket here last week, but the zipper is already stuck. I’d like to exchange it.'],
['W2','I’m sorry to hear that. Do you have your receipt?'],
['M2','I paid with my store card. Can you look it up that way?'],
['W2','Yes, here it is. Hmm, we’ve sold out of this one in medium. Our Westgate store has two left. I could have one sent to your home.'],
['M2','I’m leaving for a ski trip on Friday, so I’d rather pick it up today.'],
['W2','In that case, I’ll call and ask them to set one aside for you.']],
qs:[
{q:'What is the problem with the jacket?',c:['A part of it is broken.','It is the wrong color.','It is too large for the man.','It has a stain on it.'],ev:'the zipper is already stuck',t:'詳細',ja:'zipper is stuck「ファスナーが動かない」＝一部が壊れている。'},
{q:'How will the woman find the purchase record?',c:['By checking a store card','By calling a bank','By reading a receipt','By scanning the tag on the jacket'],ev:'I paid with my store card. Can you look it up that way?',t:'詳細',ja:'that way は「会員カード（の記録）で」という意味です。'},
{q:'What will the man probably do today?',c:['Visit another store','Leave for a trip','Order a jacket online','Receive a delivery'],ev:'I’d rather pick it up today',t:'次の行動',ja:'在庫があるのは Westgate 店なので、今日そこへ取りに行くと推測できます。旅行は金曜日です。'}]},
];

export const p4 = [
{title:'留守番電話',kind:'telephone message',lines:[
['M1','Hello, Ms. Carter. This is Paul from Greenfield Auto Repair.'],
['M1','We’ve finished checking your van, and the brakes are in good shape.'],
['M1','However, the battery is quite old, and it probably won’t last through the winter.'],
['M1','I’d suggest replacing it now. We have one in stock for 120 dollars, and it would only take half an hour.'],
['M1','Please call me back by five today and let me know if you’d like us to go ahead.'],
['M1','If we do it this afternoon, your van will still be ready tomorrow morning, as planned. Thank you.']],
qs:[
{q:'What does the speaker recommend?',c:['Replacing a part','Buying a new van','Checking the brakes again','Waiting until winter'],ev:'I’d suggest replacing it now',t:'提案・依頼',ja:'it はバッテリー。the battery → a part に言い換えられています。'},
{q:'What is the listener asked to do by five o’clock?',c:['Return a call','Pick up a vehicle','Make a payment','Order a battery'],ev:'Please call me back by five today',t:'提案・依頼',ja:'call back ＝ return a call。'},
{q:'When will the van be ready?',c:['Tomorrow morning','This afternoon','This evening','Next week'],ev:'your van will still be ready tomorrow morning',t:'詳細',ja:'今日の午後は作業の時間、引き渡しは明朝です。'}]},

{title:'美術館の館内放送',kind:'announcement',lines:[
['W2','Attention, visitors. The Riverside Museum of Design will be closing in thirty minutes.'],
['W2','Please begin making your way to the main exit on the ground floor.'],
['W2','If you left a coat or a bag at the cloakroom, please collect it before six o’clock, as items cannot be kept overnight.'],
['W2','The gift shop will remain open for one hour after the galleries close, and all posters are half price today.'],
['W2','Don’t forget that our new exhibition on chairs from around the world opens this Saturday.'],
['W2','Members can see it a day early. To become a member, speak to any member of staff at the information desk.']],
qs:[
{q:'What are visitors reminded to do?',c:['Collect their belongings','Turn off their phones','Keep their tickets','Return their audio guides'],ev:'please collect it before six o’clock',t:'提案・依頼',ja:'a coat or a bag ＝ belongings「持ち物」。'},
{q:'What does the speaker say about the gift shop?',c:['It is offering a discount.','It closes before the galleries.','It is on the second floor.','It sells chairs.'],ev:'all posters are half price today',t:'詳細',ja:'half price ＝ discount。店はギャラリーの閉館後も1時間開いています。'},
{q:'What benefit do members receive?',c:['Early access to an exhibition','Free parking','A monthly magazine','A private tour with an artist'],ev:'Members can see it a day early',t:'詳細',ja:'a day early「1日早く」＝ early access。'}]},

{title:'工場見学の案内',kind:'tour',lines:[
['M2','Welcome to Solena Chocolates. I’m Henry, and I’ll be showing you around our factory this morning.'],
['M2','Before we start, please put on the hats and shoe covers on the table. Everyone who enters the production area has to wear them.'],
['M2','First, we’ll see how the beans are roasted. Then we’ll watch the chocolate being poured into molds.'],
['M2','Normally we would finish in the packaging area, but a new machine is being installed there today.'],
['M2','Instead, we’ll visit our test kitchen, where you can try flavors that aren’t in stores yet.'],
['M2','I think you’re getting the better deal.']],
qs:[
{q:'What are the listeners asked to do first?',c:['Wear protective items','Sign a visitor document','Choose a flavor','Wash their hands'],ev:'please put on the hats and shoe covers on the table',t:'提案・依頼',ja:'hats and shoe covers ＝ protective items。'},
{q:'Why has the tour been changed?',c:['Equipment is being installed.','A guide is absent.','A test kitchen is being cleaned.','The group is too large.'],ev:'a new machine is being installed there today',t:'詳細',ja:'machine ＝ equipment の言い換えです。'},
{q:'What does the speaker mean when he says, “I think you’re getting the better deal”?',c:['The listeners will enjoy the replacement activity.','The price of the tour tickets has recently gone down.','The products are on sale.','The tour will finish early.'],ev:'you can try flavors that aren’t in stores yet',t:'意図',ja:'包装エリアの代わりに未発売の味を試食できるので「むしろ得ですよ」という意味です。価格の話ではありません。'}]},

{title:'交通情報',kind:'radio broadcast',lines:[
['W1','Good morning. This is Nina Lopez with your traffic update on Radio 88.'],
['W1','Highway 6 is moving slowly in both directions because of the marathon downtown.'],
['W1','Several streets around City Hall will be closed until two o’clock, so drivers should use the Harbor Bridge instead.'],
['W1','If you’re planning to watch the race, the best choice is the subway. Trains are running every four minutes this morning.'],
['W1','Organizers are expecting more than nine thousand runners, the largest number in the event’s history.'],
['W1','Stay with us. Up next, Tom Baker talks to last year’s winner about how she prepared for today.']],
qs:[
{q:'What is causing the traffic problem?',c:['A sports event','A road repair','A bridge closure','A car accident'],ev:'because of the marathon downtown',t:'詳細',ja:'marathon ＝ a sports event。橋は迂回路として勧められています。'},
{q:'What does the speaker recommend for people watching the event?',c:['Using public transportation','Arriving before noon','Parking near City Hall','Walking across the bridge'],ev:'the best choice is the subway',t:'提案・依頼',ja:'subway ＝ public transportation。'},
{q:'What will listeners hear next?',c:['An interview','A weather report','A commercial','Some music'],ev:'Tom Baker talks to last year’s winner',t:'次の行動',ja:'Up next「次は」が合図。去年の優勝者と話す＝インタビューです。'}]},

{title:'会議の冒頭',kind:'excerpt from a meeting',g:{title:'Customer Survey — Main Complaints',rows:[['Complaint','Share'],['Long wait times','42%'],['High prices','27%'],['Few menu items','19%'],['Noise','12%']]},lines:[
['W2','Thanks for joining, everyone. Let’s look at the survey results from our cafés.'],
['W2','As you can see, one complaint is much more common than the others, but the new ordering app will take care of that when it launches in June.'],
['W2','So today I’d like to focus on the second one on the list.'],
['W2','We can’t change our rents, but we can change our suppliers.'],
['W2','Raj has found a local bakery that charges fifteen percent less than the company we use now.'],
['W2','He’s brought some of their bread with him, so please try it and write down what you think.']],
qs:[
{q:'What will happen in June?',c:['An app will be introduced.','A survey will be conducted.','A café will open.','A menu will be translated.'],ev:'the new ordering app will take care of that when it launches in June',t:'詳細',ja:'launch「（サービスを）開始する」＝ be introduced。'},
{q:'Look at the graphic. Which complaint does the speaker want to discuss?',c:['High prices','Long wait times','Few menu items','Noise'],ev:'I’d like to focus on the second one on the list',t:'図表',ja:'表の2番目は High prices。続く仕入れ先の話とも一致します。'},
{q:'What are the listeners asked to do?',c:['Taste a product','Contact a supplier','Calculate a rent','Download some software'],ev:'please try it and write down what you think',t:'提案・依頼',ja:'it はパンを指すので try ＝ taste。'}]},

{title:'講演者の紹介',kind:'introduction',lines:[
['M1','Good evening, and welcome to the annual Small Business Awards.'],
['M1','Our first speaker tonight is Amara Osei, the founder of Loop Bags.'],
['M1','Ms. Osei began by sewing bags from old sails in her parents’ garage. Today, her company employs sixty people and sells in twelve countries.'],
['M1','She is also known for her free weekend classes, where she teaches young people how to start a business of their own.'],
['M1','Tonight, she’ll share what she learned from her first big mistake.'],
['M1','There will be time for questions afterward, so please hold them until then. Ms. Osei, the stage is yours.']],
qs:[
{q:'What does Ms. Osei’s company make?',c:['Bags','Boats','Sewing machines','Furniture'],ev:'Ms. Osei began by sewing bags from old sails',t:'詳細',ja:'材料が古い帆（sails）なだけで、製品はバッグです。'},
{q:'What does Ms. Osei do on weekends?',c:['She teaches classes.','She travels abroad.','She repairs garages.','She judges competitions.'],ev:'her free weekend classes, where she teaches young people',t:'詳細',ja:'無料の週末講座で若者に起業を教えています。'},
{q:'What are the listeners asked to do?',c:['Wait to ask questions','Vote for a winner','Move closer to the stage','Fill out a card'],ev:'please hold them until then',t:'提案・依頼',ja:'hold「控えておく」。them は questions、then は講演後を指します。'}]},

{title:'オンライン講座の広告',kind:'advertisement',lines:[
['W1','Do you want to speak with confidence at work? Then try ClearVoice, the online course designed for busy professionals.'],
['W1','Each lesson is only ten minutes long, so you can practice on the train or during lunch.'],
['W1','What makes ClearVoice different? After every lesson, a real coach listens to your recording and sends you personal advice within a day.'],
['W1','Thousands of users have already improved their presentations with us.'],
['W1','Sign up before the end of March and your first month is free.'],
['W1','Visit our Web site to watch a sample lesson today.']],
qs:[
{q:'What is being advertised?',c:['A speaking course','A travel service','A recording studio','A job fair'],ev:'the online course designed for busy professionals',t:'目的・主題',ja:'speak with confidence「自信を持って話す」ための講座です。'},
{q:'According to the speaker, what is special about the service?',c:['Users get individual feedback.','Lessons are held in person.','Users can choose a textbook.','Lessons are available in many languages.'],ev:'a real coach listens to your recording and sends you personal advice within a day',t:'詳細',ja:'What makes 〜 different? の直後が特長。personal advice ＝ individual feedback。'},
{q:'How can listeners receive a free month?',c:['By registering by a certain date','By introducing a friend','By watching a sample lesson online','By completing a survey'],ev:'Sign up before the end of March and your first month is free',t:'詳細',ja:'「3月末までに登録」＝ by a certain date。'}]},

{title:'停電のお知らせ',kind:'announcement',lines:[
['M2','Good morning, everyone. This is a message from building management.'],
['M2','On Sunday, electricians will be upgrading the power supply, and there will be no electricity from eight until noon.'],
['M2','If you’re planning to come in that day, please note that the elevators and the automatic doors won’t work. You’ll need to use the side entrance.'],
['M2','Also, before you leave on Friday, please unplug your computers and empty the refrigerators in the kitchens.'],
['M2','Last time, we threw away a lot of food.'],
['M2','If you have equipment that can’t be switched off, please contact us by Thursday so that we can arrange a generator.']],
qs:[
{q:'What will take place on Sunday?',c:['Electrical work','A kitchen inspection','An office move','A safety drill'],ev:'electricians will be upgrading the power supply',t:'目的・主題',ja:'upgrading the power supply ＝ electrical work。'},
{q:'Why does the speaker say, “Last time, we threw away a lot of food”?',c:['To encourage people to follow an instruction','To announce a new rule about recycling waste','To thank the cleaning staff','To invite people to a meal'],ev:'empty the refrigerators in the kitchens',t:'意図',ja:'直前の「冷蔵庫を空に」という指示を守ってもらうために、前回の失敗を挙げています。'},
{q:'Who should contact building management by Thursday?',c:['People with equipment that must stay on','People who work in the kitchens','People who lost a key','People who will be on vacation that weekend'],ev:'If you have equipment that can’t be switched off, please contact us by Thursday',t:'詳細',ja:'can’t be switched off ＝ must stay on。'}]},

{title:'旅行の案内',kind:'talk',g:{title:'Saturday Schedule',rows:[['Time','Activity'],['9:00','Old Town walk'],['11:00','Boat trip'],['1:00','Lunch at Pier 5'],['3:00','Market visit']]},lines:[
['W1','Good morning, and I hope you all slept well. Here’s a quick word about today’s plans.'],
['W1','It’ll be windy until noon, so the captain has asked us to switch two activities.'],
['W1','We’ll go to the market in the morning and get on the boat at three, when the sea should be calm.'],
['W1','Everything else stays the same. Lunch is still at one, and I recommend the grilled fish.'],
['W1','The streets in the Old Town are steep and uneven, so please wear comfortable shoes.'],
['W1','We’ll meet here in the lobby in fifteen minutes.']],
qs:[
{q:'Why has the schedule been changed?',c:['Because of the weather','Because of a public holiday','Because a restaurant is full','Because a guide is late'],ev:'It’ll be windy until noon',t:'詳細',ja:'windy ＝天候が理由です。'},
{q:'Look at the graphic. What time will the listeners visit the market?',c:['11:00','9:00','1:00','3:00'],ev:'We’ll go to the market in the morning and get on the boat at three',t:'図表',ja:'2つの活動を入れ替えるので、市場はもともとボートだった11:00になります。'},
{q:'What does the speaker advise the listeners to do?',c:['Wear suitable shoes','Bring a warm jacket','Carry some water','Buy tickets early'],ev:'please wear comfortable shoes',t:'提案・依頼',ja:'comfortable shoes ＝ suitable shoes。'}]},

{title:'新サービスの説明',kind:'excerpt from a meeting',lines:[
['M1','Good morning, team. I have some exciting news about our delivery service.'],
['M1','Starting next month, customers in the city center will be able to receive their groceries within two hours.'],
['M1','To make this possible, we’re leasing twenty electric bikes. They’re cheaper to run than vans, and they don’t get stuck in traffic.'],
['M1','I know some of you are wondering whether we’ll need more riders. We will.'],
['M1','We’d like to offer the positions to current staff first, so if you’re interested, talk to your supervisor this week.'],
['M1','Riders will be paid for a full day of training, including road safety.']],
qs:[
{q:'What kind of business does the speaker most likely work for?',c:['A grocery store','A bicycle maker','A taxi company','A driving school'],ev:'customers in the city center will be able to receive their groceries within two hours',t:'推測',ja:'食料品を配達する店です。自転車は手段で、リースしています。'},
{q:'What advantage of the bikes does the speaker mention?',c:['They have low running costs.','They can carry heavier loads.','They are easy to repair.','They are made locally.'],ev:'They’re cheaper to run than vans',t:'詳細',ja:'cheaper to run ＝ low running costs。渋滞に巻き込まれない点も挙げています。'},
{q:'What should interested employees do this week?',c:['Speak to a supervisor','Take a riding test','Submit a résumé online','Attend a full day of training'],ev:'talk to your supervisor this week',t:'提案・依頼',ja:'研修は採用後の話で、今週すべきことは上司に話すことです。'}]},
];
