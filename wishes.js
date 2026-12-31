"use strict";

// Each paragraph is a complete wish. Keep related thoughts together when shuffling.
const newYearWish = (() => {
  const groups = [
    [5, [
      "Tết này, anh chúc em có đôi má hồng, hai túi áo đầy bánh và một vòng tay thật rộng để ôm cả nhà!",
      "Chúc em năm mới lớn thêm một chút, cười thêm thật nhiều. Tối nào cũng có người kể tiếp câu chuyện em nghe dở hôm qua.",
      "Anh chúc em năm nay tự làm được bao điều mới. Vui nhất là lúc em gọi cả nhà lại khoe “Con làm được rồi!”",
      "Mùng Một, chúc em mặc áo mới đi chơi xuân. Về nhà có món em mê, đến giờ ngủ có người ôm em thật ấm.",
      "Anh gửi em một túi nắng xuân. Chúc em chạy thật vui ngoài sân, ăn thật ngon và đêm về mơ thấy mình biết bay.",
      "Chúc em năm nay có hộp bút đủ màu để vẽ hoa đào, hoa mai và cả những bông hoa chỉ em mới nghĩ ra.",
      "Tết đến rồi, anh chúc em đi đến đâu cũng có người gọi tên em thật vui và dang hai tay đón em vào lòng.",
      "Năm mới, chúc em có bạn cùng xếp những tòa tháp thật cao. Lỡ tháp đổ thì hai đứa lại cười vang rồi xếp tiếp!"
    ]],
    [11, [
      "Anh chúc em năm mới có một người bạn luôn để dành cho em nửa cái bánh và một chỗ trong đội lúc ra chơi.",
      "Tết này, anh lì xì em một lời chúc. Mong em có thật nhiều câu hỏi “vì sao” và thật nhiều người kiên nhẫn cùng em tìm câu trả lời.",
      "Chúc em năm nay đọc được một cuốn truyện hay đến mức vừa gấp sách lại đã chạy đi kể cho cả nhà nghe.",
      "Anh chúc em năm mới có cả những trang vở đầy lời khen lẫn những chiều lấm chân vì mải chơi cùng bạn.",
      "Chúc em có một năm thật vui. Mỗi lần gặp bài khó, mong em đủ kiên nhẫn để rồi được reo lên “À, ra thế!”",
      "Chúc em một mùa xuân có áo mới, có lì xì và có thật nhiều chuyện vui để kể với bạn cùng bàn sau Tết.",
      "Năm mới, anh chúc em đủ tự tin giơ tay nói điều mình nghĩ. Có trả lời sai thì hôm ấy em cũng đã học thêm được một điều.",
      "Mong năm nay em tự tay làm được món quà đầu tiên tặng người em quý. Anh chúc em được thấy nụ cười thật tươi lúc người ấy mở quà."
    ]],
    [15, [
      "Chúc em năm nay có một đứa bạn thân đến mức chỉ cần nhìn nhau một cái là cả hai cùng bật cười.",
      "Anh chúc em tìm được một việc em mê đến mức quên cả xem giờ. Biết đâu một lần thử cho vui lại thành niềm vui suốt nhiều năm.",
      "Tết này, anh chúc em biết tự hào cả về những điều chẳng ghi trong học bạ, như lần em đứng về phía một người bạn đang buồn.",
      "Năm mới, mong em dám đăng ký điều mình vẫn đứng ngoài nhìn. Anh chúc lần đầu bước vào, em gặp ngay một người kéo ghế mời ngồi.",
      "Chúc em một năm có những buổi tan học thật vui. Đi hết đường về rồi mà mấy đứa vẫn đứng trước cổng kể nốt câu chuyện.",
      "Anh mong năm nay em có người chịu nghe hết câu “Hôm nay ở lớp…” của em, dù đó là chuyện vui hay một ngày hơi khó kể.",
      "Chúc em năm mới đủ can đảm hỏi lại khi chưa hiểu bài và đủ tự tin nói ra ý tưởng mà cả lớp chưa ai nghĩ tới.",
      "Đầu xuân, anh chúc em nhận ra mình đã tiến bộ biết bao khi mở lại trang vở từng chi chít những chỗ phải sửa."
    ]],
    [17, [
      "Anh chúc em năm mới học được điều mình thích, thi được điều mình mong và vẫn kịp ngắm một mùa phượng nở cùng bạn bè.",
      "Mong năm nay, khi ai đó hỏi về tương lai, em có thể hào hứng kể điều em muốn thử, kể cả khi chưa chọn được một con đường.",
      "Chúc em những ngày ôn bài có người cùng giải một câu khó. Đến lúc gấp sách lại, hai đứa vẫn còn khối chuyện vui để nói.",
      "Tết này, anh chúc em ngủ một giấc thật ngon sau những hôm thức khuya. Sáng ra, mong em thấy chuyện khó hôm qua đã dễ hơn một chút.",
      "Chúc em có một năm mà lúc xem lại ảnh lớp, tấm nào cũng gợi ra cả một câu chuyện khiến em bật cười.",
      "Năm mới, chúc em bình tĩnh lúc nhận đề, nhẹ nhõm khi đặt bút xuống và có một mùa hè đúng như em vẫn mong.",
      "Anh mong năm nay em gặp một người thầy nhận ra điều em làm tốt, ngay cả khi chính em vẫn còn nghi ngờ mình.",
      "Chúc em năm mới có thời gian cho cả bài vở lẫn những buổi chiều tập đàn, đá bóng hay ngồi tán chuyện với bạn thân."
    ]],
    [18, [
      "Mười tám tuổi, anh chúc em đủ can đảm chọn điều mình muốn và đủ yên tâm để đổi hướng nếu sau này em hiểu mình hơn.",
      "Tết này, giữa bao câu hỏi về trường lớp, anh mong có người ngồi cạnh em, tách một múi quýt rồi hỏi “Dạo này em có vui không?”",
      "Anh chúc tuổi mười tám của em có một ngày thật đáng nhớ, ngày em cầm trên tay tin vui mà mình đã đợi suốt bao tháng.",
      "Chúc em bước qua tuổi mười tám với những người bạn vẫn rủ nhau về ăn Tết, dù sau này mỗi đứa ở một nơi.",
      "Năm mới, anh chúc em đi xa được như em muốn. Mong ở mỗi nơi em đến, rồi sẽ có một góc nhỏ khiến em thấy thân quen.",
      "Mong tuổi mười tám cho em thật nhiều dịp tự quyết định, từ chuyến đi đầu tiên đến con đường em muốn theo đuổi.",
      "Chúc em một mùa xuân thật nhẹ lòng. Mong em tìm được điều mình muốn giữa bao nhiêu nguyện vọng phải điền.",
      "Năm nay, anh chúc em có một cuốn sổ đầy những điều muốn thử. Đến Tết sau, mong em đã tự tay đánh dấu được thật nhiều dòng."
    ]],
    [19, [
      "Anh chúc tuổi mười chín của em có một tình bạn thật lâu bền, bắt đầu từ câu hỏi “Chỗ này có ai ngồi chưa?”",
      "Mong năm nay em có một góc nhỏ của riêng mình, có món ăn tự nấu thật ngon và có người ghé qua vừa đúng bữa.",
      "Tết này, anh chúc em có một chuyến đi do chính em thu xếp. Lúc trở về, mong em mang theo cả một ba lô chuyện vui.",
      "Chúc em tuổi mười chín đủ mạnh dạn để nói “Cho em thử với!” Có những cơ hội rất hay bắt đầu từ một câu đơn giản như thế.",
      "Anh chúc em tìm được niềm vui trong những lần đầu tự lo cho mình, kể cả lần đầu nấu được món ăn có vị giống hệt ở nhà.",
      "Năm mới, mong em thấy vui với nhịp đi của riêng mình. Mười chín tuổi vẫn còn rất nhiều buổi sáng để em bắt đầu một điều mới.",
      "Anh chúc em một năm nhiều cuộc gọi về nhà chỉ để khoe chuyện vui, từ một món hời ngoài chợ đến một việc khó vừa làm xong.",
      "Chúc em có cả những ngày háo hức khám phá nơi mới và những ngày thật thong thả về ngồi ăn cơm với người thân."
    ]],
    [20, [
      "Tuổi hai mươi, anh chúc em có một chuyến đi mà sau này chỉ cần nghe lại bài hát trên xe là nhớ cả đoạn đường.",
      "Năm mới, anh chúc em gặp một người sẵn lòng chỉ cho em cách làm và đủ tin tưởng để lần sau giao hẳn việc ấy cho em.",
      "Chúc em sớm gửi đi lá thư xin thử sức mà em đã sửa đi sửa lại bao lần. Mong thư hồi âm bắt đầu bằng một lời chúc mừng!",
      "Anh chúc tuổi hai mươi của em có đủ những buổi sáng bận rộn vì điều mình thích và những chiều thảnh thơi bên người mình quý.",
      "Tết này, chúc em có một khoản nhỏ dành riêng cho ước mơ lớn. Bỏ vào đó đồng đầu tiên cũng đáng để ăn mừng rồi.",
      "Chúc em năm nay biến một câu “Sau này em sẽ…” thành chuyện có thật để kể bên mâm cơm ngày Tết sang năm.",
      "Mong tuổi hai mươi của em có những người bạn cùng nghĩ ra bao kế hoạch táo bạo, rồi xắn tay vào làm đến cùng.",
      "Anh chúc em đủ kiên trì để tập tiếp sau những lần đầu còn vụng về. Sẽ vui lắm khi em nhìn lại mình đã đi xa thế nào."
    ]],
    [21, [
      "Tết này, tớ chúc cậu có thật nhiều tin vui. Riêng tin nào khiến cậu vừa cười vừa muốn khóc, nhớ gọi tớ nghe với nhé!",
      "Chúc tuổi hai mốt của tụi mình bớt những lần nhắn “để hôm nào” và thêm thật nhiều lần nhắn “xuống đi, tớ đến rồi”.",
      "Năm mới, tớ mong cậu gặp được những người mà ở bên họ, cậu có thể kể cả một ngày chẳng làm được gì mà vẫn thấy mình được thương.",
      "Chúc cậu năm nay được đặt chân đến nơi mình vẫn để làm hình nền điện thoại. Nhớ chụp một tấm có cả cậu trong đó nhé!",
      "Tớ chúc cậu đủ tiền mua món mình đã ngắm từ lâu, đủ thời gian để dùng nó và cuối tháng vẫn dư một chầu ăn vặt với tớ.",
      "Tết sau, mong tụi mình có thể vừa cắn hạt dưa vừa cười khi nhắc lại chuyện làm cậu lo hôm nay.",
      "Ở tuổi hai mốt, có khi tụi mình vẫn chưa biết sau này sẽ làm gì. Tớ chúc cậu năm nay tìm được một việc khiến sáng thứ Hai cũng đáng mong chờ.",
      "Cảm ơn cậu vì đã có mặt trong tuổi trẻ của tớ. Năm nay, chúc hai đứa có thêm nhiều tấm ảnh chụp vội mà chẳng đứa nào nỡ xóa."
    ]],
    [25, [
      "Năm mới, mình chúc bạn sớm nhận được một tin vui lớn đến mức đọc xong phải gọi ngay về nhà, kể mãi vẫn chưa hết mừng.",
      "Chúc bạn một năm có người nhìn thấy cả những tối muộn đằng sau một việc bạn làm tưởng như rất dễ dàng.",
      "Mong năm nay bạn mua được món đồ đã để dành tiền từ lâu. Lúc bóc hộp, nhớ tự hào về những ngày mình đã chăm chỉ nhé!",
      "Tết này, mình chúc bạn gặp được người đầu tiên nói “Cứ thử đi, có gì tôi chỉ” khi bạn bước vào một công việc còn lạ lẫm.",
      "Chúc bạn năm nay có một chiếc bàn làm việc vừa ý, vài người bạn hợp gu ăn trưa và những buổi tan làm còn kịp ngắm trời chiều.",
      "Năm mới, mong những cuộc hẹn trong nhóm bạn sớm có ngày giờ cụ thể. Mình chúc cả nhóm có một chuyến đi mà ai cũng góp mặt.",
      "Mình chúc bạn gặp đúng cơ hội để đem điều đã học suốt mấy năm ra dùng. Cảm giác thấy mình làm được hẳn sẽ vui lắm!",
      "Chúc bạn một mùa xuân có thời gian ngồi thật lâu bên người mình nhớ. Bao nhiêu chuyện kể qua điện thoại vẫn cứ để dành đến lúc gặp nhau."
    ]],
    [30, [
      "Chúc bạn năm mới làm ăn thuận lợi, có khoản để dành và có cả những ngày nghỉ mà chẳng cần mở máy xem còn sót việc gì.",
      "Mình chúc bạn một năm giữ được lời hẹn với chính mình, dù chỉ là mỗi tuần dành một buổi cho điều bạn thích.",
      "Xuân này, mong những người bạn ở xa lại ngồi vừa đủ một bàn. Chuyện cũ kể lần thứ mười vẫn có người cười đến chảy nước mắt.",
      "Chúc bạn sớm được đánh dấu việc cuối cùng trong bản kế hoạch đã theo mình suốt mấy năm. Hôm đó nhớ ăn mừng cho thật vui nhé!",
      "Năm mới, mình chúc bạn gặp người hợp tác ăn ý, làm việc thuận tay và tối về còn đủ thảnh thơi để nấu món mình thèm.",
      "Mong bạn có nhiều buổi sáng thức dậy thấy người khỏe khoắn, lòng yên ổn và trong bếp còn thơm mùi cà phê mới pha.",
      "Chúc bạn năm nay có thể mời người thân một chuyến đi. Đến lượt mình lo vé xe, còn cả nhà chỉ việc chọn ngày.",
      "Tết này, chúc bạn có một khoảng nghỉ thật dài để ngủ bù, gặp bạn cũ và nhớ ra mình từng mê một điều đến thế nào."
    ]],
    [45, [
      "Chúc năm mới công việc hanh thông, nhà cửa ấm êm. Mong bữa cơm tối nào cũng đủ thong thả để mỗi người kể hết chuyện một ngày.",
      "Đầu xuân, chúc cả nhà mạnh khỏe. Mong năm nay có thêm nhiều bức ảnh chụp chung mà người vẫn hay cầm máy cũng được đứng vào giữa.",
      "Chúc một năm làm ăn có lộc, đi đường gặp may. Mong những dự định còn nằm trên giấy sớm thành tin vui để cả nhà cùng ăn mừng.",
      "Mong năm nay có thật nhiều bữa cơm đông đủ, kể cả vào một tối giữa tuần chẳng nhân dịp gì. Chúc cả nhà một mùa xuân an vui!",
      "Năm mới, chúc bạn có thêm người san sẻ những việc lớn nhỏ để thi thoảng được thảnh thơi ngồi đọc hết một cuốn sách mình thích.",
      "Chúc bạn năm nay có sức khỏe để đi xa, có thời gian để về thăm nhà và có những người thân tình luôn nhớ phần món bạn thích.",
      "Tết đến, mong bao công sức đã bỏ ra suốt mấy mùa qua nay đến kỳ đơm trái. Chúc bạn được thong thả tận hưởng niềm vui ấy.",
      "Mừng xuân mới, chúc bạn nối lại một cuộc hẹn đã lỡ từ lâu. Có những người chỉ cần gặp lại là mình trẻ ra cả chục tuổi."
    ]],
    [60, [
      "Kính chúc năm mới dồi dào sức khỏe, trong nhà rộn rã tiếng cười. Mong những người thương ở xa năm nay có thêm nhiều dịp về gần.",
      "Xuân về, kính chúc cả nhà đón nhiều tin lành. Mong bàn trà ngày Tết có thêm vài người bạn cũ ghé chơi, ngồi đến chiều vẫn còn chuyện kể.",
      "Kính chúc một năm an khang, mọi việc thuận lòng. Mong người vẫn hay lo cho cả nhà năm nay cũng được cả nhà chăm chút thật nhiều.",
      "Năm mới, kính chúc sức khỏe bền lâu để đi thăm những miền đất vẫn hằng mong đến và trở về với thật nhiều chuyện vui.",
      "Kính chúc một mùa xuân ấm áp bên gia đình. Mong năm nay có thêm nhiều buổi sáng thong thả chăm cây, pha trà và nghe chim ngoài ngõ.",
      "Mừng năm mới, kính chúc gia đình hòa thuận, làm ăn tấn tới. Mong hết ba ngày Tết, trong nhà vẫn giữ được tiếng cười như buổi đầu xuân.",
      "Kính chúc năm nay vạn sự bình an. Mong có thêm thật nhiều thời gian cho thú vui thuở trước mà bao năm bận rộn đành gác lại.",
      "Đón xuân Đinh Mùi, kính chúc cả nhà mạnh khỏe. Mong mỗi cuộc điện thoại của người thân ở xa đều mang về một tin vui."
    ]],
    [120, [
      "Đầu xuân, kính chúc sức khỏe dồi dào, ăn ngon, ngủ yên. Mong con cháu thường về thăm để trong nhà ngày nào cũng vui như Tết.",
      "Kính chúc một năm an khang, phúc lộc đầy nhà. Mong bên ấm trà thơm luôn có người ngồi nghe những câu chuyện từ mùa xuân năm cũ.",
      "Mừng xuân mới, kính chúc mỗi ngày đều được thảnh thơi. Sáng có nắng bên thềm, chiều có bạn ghé chơi, tối có cả nhà quây quần.",
      "Kính chúc năm mới thân khỏe, tâm an. Mong những lời hỏi han, những bữa cơm sum họp sẽ theo suốt cả năm, từ xuân này sang xuân tới.",
      "Xuân Đinh Mùi, kính chúc phúc thọ an khang. Mong gia đình trên thuận dưới hòa, con cháu đi xa về gần đều bình an, mạnh khỏe.",
      "Kính chúc một mùa xuân thật vui bên những người thân yêu. Mong năm nay có dịp gặp lại bạn hiền, cùng ôn chuyện Tết thuở còn thơ.",
      "Năm mới, kính chúc sức khỏe thật tốt để cùng cả nhà đi chợ hoa, chọn cành xuân đẹp nhất mang về đón Tết.",
      "Kính chúc năm mới bình an, tuổi mới thêm vui. Mong mỗi sớm mai thức dậy đều có một điều để mong, một người thân thương để trò chuyện."
    ]]
  ];
  const invitations = [
    "Giao thừa rồi, {name} ơi. Cùng ngắm pháo hoa nhé!",
    "{name} ơi, dành sẵn một điều ước cho chùm pháo hoa đầu tiên nhé!",
    "Pháo hoa sắp nở rồi. Ngước lên nào, {name} ơi!",
    "Còn một món quà trên bầu trời dành cho {name} đấy!",
    "{name} ơi, cùng ngắm bầu trời đêm đầu năm nhé!",
    "Đến lượt {name} ước một điều dưới trời pháo hoa rồi!",
    "Cùng đón những sắc màu đầu tiên của năm mới nhé, {name}!",
    "Một trời pháo hoa cho điều ước đầu năm của {name}!"
  ];
  const formalInvitations = [
    "Xin gửi đến {name} một trời pháo hoa mừng xuân mới.",
    "Mời {name} cùng ngắm pháo hoa đón xuân Đinh Mùi.",
    "Xin mời {name} ngắm pháo hoa cùng cả nhà.",
    "Mời {name} cùng đón phút giao thừa dưới trời pháo hoa."
  ];

  // Deal each paragraph once per age group before reusing it in this page visit.
  const seen = new Map(), remaining = new Map();
  return function wish(name, age) {
    const [limit, wishes] = groups.find(([max]) => age <= max);
    const key = age + ":" + name.toLocaleLowerCase("vi");
    const endings = age > 45 ? formalInvitations : invitations;
    if (!seen.has(key)) {
      if (!remaining.get(limit)?.length) remaining.set(limit, wishes.slice());
      const pool = remaining.get(limit);
      const [body] = pool.splice(Math.floor(Math.random() * pool.length), 1);
      const ending = endings[Math.floor(Math.random() * endings.length)];
      seen.set(key, body + "\n\n" + ending);
    }
    return seen.get(key).replace("{name}", () => name);
  };
})();
