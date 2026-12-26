// Part 5 / 6 — すべて書き下ろし。c[0] が正解。
export const p5 = [
{s:'The new safety guidelines will take ___ on the first day of April.',c:['effect','effective','effectively','effected'],t:'品詞',ja:'take effect「発効する・施行される」。take の目的語なので名詞が入ります。'},
{s:'Ms. Hoffman reviewed the contract ___ before sending it to the client.',c:['thoroughly','thorough','thoroughness','more thorough'],t:'品詞',ja:'動詞 reviewed を修飾するので副詞。完成した文（S+V+O）の後ろの空所は副詞が基本です。'},
{s:'All employees must submit ___ travel receipts within ten days of returning.',c:['their','they','them','themselves'],t:'代名詞',ja:'名詞 travel receipts の前なので所有格です。'},
{s:'The museum extended its opening hours ___ the popularity of the photography exhibition.',c:['because of','because','although','so that'],t:'前置詞・接続詞',ja:'空所の後は名詞句（the popularity ...）なので前置詞句 because of。because / although / so that の後には主語＋動詞が必要です。'},
{s:'Neither the manager nor the assistants ___ aware of the change in the schedule.',c:['were','was','is','being'],t:'主述の一致',ja:'neither A nor B の動詞は近い方の B（assistants＝複数）に合わせます。'},
{s:'By the time the inspectors arrive next Monday, the crew ___ the repairs.',c:['will have completed','completed','has completed','was completing'],t:'時制',ja:'By the time + 現在形（未来の内容）には未来完了 will have + 過去分詞が対応します。'},
{s:'Customers ___ purchase two or more items will receive free shipping.',c:['who','whose','whom','what'],t:'関係詞',ja:'直後が動詞 purchase なので主格の関係代名詞。先行詞 Customers は人です。'},
{s:'The committee was impressed by the ___ of Mr. Adeyemi’s proposal.',c:['originality','original','originally','originate'],t:'品詞',ja:'the ___ of の形なので名詞。-ity は名詞の語尾です。'},
{s:'Please keep your voice down, as an interview is ___ progress in the next room.',c:['in','on','at','for'],t:'前置詞・接続詞',ja:'in progress「進行中で」という決まった表現です。'},
{s:'Sales of the portable heater have risen ___ since the cold weather began.',c:['sharply','sharp','sharpen','sharpness'],t:'品詞',ja:'自動詞 rise を修飾する副詞。rise sharply「急増する」は頻出の組み合わせです。'},
{s:'The hotel offers a shuttle bus to the airport, which runs ___ thirty minutes.',c:['every','each of','all','whole'],t:'語法',ja:'every + 数 + 複数名詞で「〜ごとに」。each of の後には the などの限定詞が必要です。'},
{s:'Mr. Laurent asked that the report ___ to him directly rather than to his assistant.',c:['be sent','is sent','was sent','sending'],t:'語法',ja:'ask / request / recommend などの that 節では動詞の原形を使います（仮定法現在）。'},
{s:'The restaurant’s terrace is a pleasant place to eat, ___ it can get noisy on weekends.',c:['though','despite','unless','during'],t:'前置詞・接続詞',ja:'後ろに主語＋動詞があり、内容が対照的なので though。despite / during は前置詞です。unless「〜でない限り」は意味が通りません。'},
{s:'Our technicians are highly ___ and can solve most problems within an hour.',c:['experienced','experience','experiencing','experiences'],t:'品詞',ja:'人を修飾する形容詞 experienced「経験豊富な」。highly experienced はよく使われる組み合わせです。'},
{s:'The ___ of the old library into an art center took nearly two years.',c:['conversion','reservation','invitation','explanation'],t:'語彙',ja:'the conversion of A into B「AをBに転用すること」。into との結び付きがヒントです。'},
{s:'To avoid delays, applicants should ___ that all required documents are attached.',c:['ensure','remind','inform','prevent'],t:'語彙',ja:'ensure that 〜「〜を確実にする」。remind / inform は直後に人が必要です。'},
{s:'Tickets are nonrefundable ___ the concert is canceled by the organizer.',c:['unless','whether','despite','without'],t:'前置詞・接続詞',ja:'「主催者が中止しない限り払い戻し不可」。unless ＝ except if。'},
{s:'The company plans to hire ___ thirty seasonal workers for the winter holidays.',c:['approximately','approximate','approximation','approximated'],t:'品詞',ja:'数詞 thirty を修飾するのは副詞。approximately ＝ about。'},
{s:'Ms. Castillo has worked in the shipping industry ___ more than two decades.',c:['for','since','by','until'],t:'前置詞・接続詞',ja:'現在完了＋期間には for。since の後には起点（since 2005 など）が来ます。'},
{s:'The renovated lobby is much ___ than the previous one.',c:['brighter','bright','brightest','brightly'],t:'比較',ja:'than があるので比較級。much は比較級を強める語です。'},
{s:'Any questions ___ the new insurance plan should be directed to human resources.',c:['regarding','regard','regarded','regards'],t:'前置詞・接続詞',ja:'regarding「〜に関する」は前置詞で、about と同じ働きをします。'},
{s:'The factory was able to reduce waste by ___ its packaging process.',c:['simplifying','simplify','simplified','simplification'],t:'準動詞',ja:'前置詞 by の後で、さらに目的語 its packaging process を取るので動名詞です。名詞 simplification は直接目的語を取れません。'},
{s:'Because the item is fragile, it must be ___ with care.',c:['handled','reached','spent','noticed'],t:'語彙',ja:'handle with care「取り扱い注意」。'},
{s:'Mr. Ito prepared the entire presentation by ___ over the weekend.',c:['himself','him','his','he'],t:'代名詞',ja:'by oneself「一人で」。主語と同じ人を指すので再帰代名詞です。'},
{s:'The city council has ___ a plan to build a new bicycle path along the river.',c:['approved','objected','consisted','responded'],t:'語彙',ja:'approve は他動詞で直接目的語を取ります。object to、consist of、respond to は前置詞が必要です。'},
{s:'Employees who wish to work remotely should obtain permission in ___.',c:['advance','advanced','advancing','advances'],t:'語彙',ja:'in advance「前もって」。'},
{s:'The software is easy to use, and ___, it is available in fifteen languages.',c:['moreover','otherwise','instead','nevertheless'],t:'つなぎ言葉',ja:'長所にさらに長所を加えているので moreover「その上」。nevertheless は逆接です。'},
{s:'___ interested in joining the volunteer program should contact Mr. Reyes.',c:['Those','They','Them','Which'],t:'代名詞',ja:'those (who are) interested in 〜「〜に興味がある人々」。they は後ろから修飾を受けられません。'},
{s:'The delivery company guarantees that packages will arrive ___ two business days.',c:['within','until','between','along'],t:'前置詞・接続詞',ja:'within + 期間「〜以内に」。until は「〜までずっと」で、arrive のような1回の動作には使いません。'},
{s:'Having ___ the training course, Ms. Novak was promoted to team leader.',c:['completed','complete','completing','completion'],t:'準動詞',ja:'having + 過去分詞の分詞構文で「〜を修了した後」。'},
];

export const p6 = [
{docs:[{kind:'E-mail',head:[['To','All staff'],['From','Facilities Department'],['Subject','Elevator maintenance']],body:`The elevators in the east wing will be out of service on Wednesday, May 14. {1} this time, technicians will be replacing the control panels, which are more than twenty years old.

Staff who work on the upper floors are asked to use the elevators in the west wing. {2}. Please allow extra time when traveling between meetings.

If you are {3} a large delivery on that day, please contact us so that we can help you make other arrangements. We {4} for any inconvenience this may cause.`}],
qs:[
{n:1,c:['During','While','When','Meanwhile'],t:'前置詞・接続詞',ja:'名詞 this time の前なので前置詞 During。While / When は接続詞、Meanwhile は副詞です。'},
{n:2,c:['These are likely to be crowded in the morning','The west wing was built last year','The stairs have been painted white','Your meeting has been canceled'],t:'文挿入',ja:'These は直前の「西棟のエレベーター」を指し、「混雑が予想される→時間に余裕を」と次の文へ自然につながります。'},
{n:3,c:['expecting','expected','expectation','expect'],t:'時制',ja:'If you are ___ + 目的語 なので現在進行形です。'},
{n:4,c:['apologize','appreciate','compensate','complain'],t:'語彙',ja:'apologize for 〜「〜について謝る」。appreciate は for を取りません。'}]},
{docs:[{kind:'Article',title:'Local bakery to open second shop',body:`HARTWELL (June 3) — Golden Crust, the family-run bakery on Mill Street, will open a second shop near Hartwell Station this autumn.

Owner Teresa Bianchi said she had been looking for a suitable space {1} almost three years. "Our customers kept telling us they wanted to pick up bread on their way to work," she said. {2}.

The new shop will be {3} larger than the original and will include seating for thirty people. It will also serve coffee from a local roaster.

Ms. Bianchi is now looking for ten people to {4} the new location. Applications are available on the bakery’s Web site.`}],
qs:[
{n:1,c:['for','since','during','from'],t:'前置詞・接続詞',ja:'過去完了進行形＋期間（almost three years）なので for です。'},
{n:2,c:['The station location makes that possible','The bakery has since closed','Bread prices have fallen this year','Trains will no longer stop there'],t:'文挿入',ja:'that は「通勤途中にパンを買う」ことを指します。駅の近くへの出店という話と一致します。'},
{n:3,c:['considerably','considerable','consider','consideration'],t:'品詞',ja:'比較級 larger を強めるのは副詞です。considerably larger「かなり広い」。'},
{n:4,c:['staff','stay','state','stack'],t:'語彙',ja:'staff は動詞で「〜に人員を配置する・勤務する」。名詞だけだと思っていると迷う多義語です。'}]},
{docs:[{kind:'Letter',body:`Dear Mr. Okafor,

Thank you for your interest in the position of project coordinator at Brightline Engineering. We were very impressed with your experience and enjoyed {1} you last week.

We are pleased to offer you the position, starting on September 1. The details of your salary and benefits are {2} in the enclosed document. {3}.

If you decide to accept, please sign both copies and return one to me by August 10. {4} you have any questions, do not hesitate to call me at 555-0148.

Sincerely,
Janet Wu
Human Resources Director`}],
qs:[
{n:1,c:['meeting','to meet','met','meet'],t:'準動詞',ja:'enjoy の目的語は動名詞です。to 不定詞は取りません。'},
{n:2,c:['outlined','outlining','outline','outlines'],t:'品詞',ja:'details は「概説される」側なので受け身 are outlined です。'},
{n:3,c:['Please read it carefully before making your decision','We regret that the position has been filled','Your first day was a great success','The interview will take place on Friday'],t:'文挿入',ja:'it は the enclosed document。次段落の「受諾する場合は」へつながります。採用通知なので他の選択肢は状況と矛盾します。'},
{n:4,c:['Should','Would','Unless','Had'],t:'語法',ja:'If you should have any questions の if が省略され Should が前に出た倒置です。ビジネス文書の決まり文句です。'}]},
{docs:[{kind:'Notice',title:'Changes to the Greenway Loyalty Program',body:`Beginning on July 1, members will earn two points for every dollar they spend, {1} of one. Points can be exchanged for discounts at any Greenway store.

{2}. After that date, any points earned in the previous year will be removed from your account. To check your balance, simply log in to our app.

We are also introducing a birthday reward. Members will receive a gift coupon {3} is valid for thirty days.

Not a member yet? Joining is free and takes only a minute. Ask any cashier for {4}.`}],
qs:[
{n:1,c:['instead','rather','except','because'],t:'語法',ja:'instead of 〜「〜の代わりに」。rather なら than が続きます。except は except for の形です。'},
{n:2,c:['Please note that points now expire on March 31 each year','Our stores will be closed on national holidays','The app is no longer available','Discounts apply only to new members'],t:'文挿入',ja:'次の文の After that date が指す「日付」を含む選択肢が必要です。'},
{n:3,c:['that','it','what','whose'],t:'関係詞',ja:'先行詞 a gift coupon ＋ 動詞 is なので主格の関係代名詞 that です。'},
{n:4,c:['details','detailed','detailing','to detail'],t:'品詞',ja:'ask 人 for + 名詞。details「詳細」。'}]},
];
