"use strict";

// A greeting stays the same when reopened in this tab. Names and variation
// numbers stay in memory and are never sent to a server.
const newYearWish = (() => {
  const senderAge = 21;
  const groups = [
    [5, [
      "mỗi sáng thức dậy đều có một trò mới để chơi",
      "có thật nhiều buổi tối được ôm thật chặt và nghe kể chuyện",
      "lớn lên khỏe mạnh, hay cười và thích khám phá",
      "có những giấc mơ đầy bóng bay và những người bạn nhỏ",
      "được chạy nhảy dưới nắng xuân và cười thật giòn",
      "học thêm bao điều hay qua từng lần vui chơi"
    ]],
    [11, [
      "có những giờ ra chơi vui đến mức quên cả tiếng trống",
      "tìm được một cuốn truyện hay mà đọc mãi vẫn thích",
      "luôn háo hức khi tự làm được một điều mới",
      "có thêm những người bạn cùng chia quà bánh và kể chuyện vui",
      "thật tự tin mỗi lần giơ tay phát biểu",
      "được tự tay làm một món quà khiến cả nhà bất ngờ",
      "có một kỳ nghỉ đầy những chuyến đi thú vị",
      "luôn tò mò và tìm ra lời giải cho thật nhiều câu hỏi vì sao"
    ]],
    [15, [
      "gặp những người bạn có thể cùng học, cùng chơi và cùng giữ bí mật",
      "khám phá được một sở thích khiến ngày nào cũng đáng mong chờ",
      "thấy tự hào về cả những tiến bộ rất nhỏ của mình",
      "tự tin nói lên ý kiến của mình, kể cả khi khác với số đông",
      "có thật nhiều kỷ niệm vui cùng lớp để sau này nhắc lại vẫn cười",
      "thử sức với điều em từng nghĩ là quá khó",
      "có những buổi tan học ríu rít kể chuyện cùng bạn bè",
      "luôn nhớ rằng một bài kiểm tra không thể nói hết em giỏi tới đâu"
    ]],
    [17, [
      "có một năm học vừa đủ thử thách và thật nhiều kỷ niệm đẹp",
      "dần tìm ra điều khiến em say mê mà không cần ai nhắc nhở",
      "vững tin vào lựa chọn của mình khi nghĩ về tương lai",
      "gặp được người sẵn lòng giải đáp những điều em còn băn khoăn",
      "có đủ thời gian cho cả bài vở lẫn những buổi đi chơi cùng bạn bè",
      "giữ được sự bình tĩnh trước mỗi kỳ thi",
      "có thật nhiều tấm ảnh chụp cùng bạn bè mà sau này xem lại vẫn vui",
      "thấy những ngày chăm chỉ ôn bài được đền đáp bằng kết quả như ý"
    ]],
    [18, [
      "bước vào tuổi trưởng thành với sự tự tin và một chút háo hức",
      "đủ can đảm để chọn hướng đi hợp với mình ở tuổi mười tám",
      "đón nhận những lần đầu tự quyết định bằng một trái tim bình tĩnh",
      "gặp được người đồng hành tốt trong những khởi đầu mới",
      "có một tuổi mười tám đáng nhớ theo cách riêng của em",
      "vững vàng trước những cột mốc lớn và cả những thay đổi bất ngờ",
      "không ngại bắt đầu lại nếu lựa chọn đầu tiên chưa hợp",
      "biết mình luôn có một nơi để trở về sau mỗi lần đi xa"
    ]],
    [19, [
      "tận hưởng năm cuối của tuổi mười mấy thật trọn vẹn",
      "có một tuổi mười chín với thật nhiều trải nghiệm lần đầu",
      "ngày càng tự tin khi tự lo cho mình những việc nhỏ mỗi ngày",
      "dám thử một điều mới ngay cả khi chưa biết mình có giỏi hay không",
      "tìm được những người bạn khiến nơi xa lạ cũng trở nên thân quen",
      "dành được chút tiền đầu tiên cho một món quà tự thưởng",
      "thoải mái lớn lên theo nhịp của mình mà không phải chạy đua với ai",
      "làm được một điều mà năm ngoái em còn ngại thử"
    ]],
    [20, [
      "có một tuổi hai mươi rực rỡ với những chuyến đi tự mình lên kế hoạch",
      "tìm được việc em thích đến mức muốn học thêm mỗi ngày",
      "tự tin gõ cửa một cơ hội mà bấy lâu em còn chần chừ",
      "có đủ kiên nhẫn cho những dự định đầu tiên của tuổi đôi mươi",
      "gặp được người chỉ cho em những điều chưa từng có trong sách vở",
      "dám bắt tay làm điều em vẫn hay kể trong những lần nói về tương lai",
      "có một tuổi hai mươi thật vui bên những người hiểu và quý em",
      "thấy mình trưởng thành hơn qua từng việc nhỏ tự tay làm được"
    ]],
    [senderAge, [
      "có một tuổi hai mốt thật đáng nhớ, kể cả những ngày chẳng có kế hoạch gì",
      "đón tin vui từ một cơ hội cậu đã chờ từ lâu",
      "được làm điều mình thích và có tiền để đi nơi mình mê",
      "gặp được những người cùng chí hướng để biến ý tưởng thành chuyện thật",
      "có một năm dám thử, dám sai và vẫn cười thật tươi",
      "thực hiện được chuyến đi mà cậu đã lưu cả trăm tấm ảnh tham khảo",
      "ngày càng tự tin với con đường mình chọn ở tuổi hai mốt",
      "giữ được chút hồn nhiên giữa bao chuyện phải lo của tuổi tụi mình",
      "có thật nhiều buổi hẹn ngẫu hứng mà sau này nhắc lại vẫn thấy vui",
      "tìm ra câu trả lời của riêng cậu cho câu hỏi sau này muốn làm gì"
    ]],
    [25, [
      "gặp được người dẫn dắt tận tâm khi thử sức ở một lĩnh vực mới",
      "sớm nhận được một lời mời khiến bạn chỉ muốn gọi ngay về nhà báo tin",
      "có đủ tự tin để nói về những điều mình làm tốt",
      "để dành được một khoản cho dự định riêng mà bạn hằng ấp ủ",
      "có những bước đi vững vàng dù kế hoạch đôi lúc thay đổi",
      "được làm việc với những người biết trân trọng công sức của bạn",
      "có những ngày bận rộn vì điều mình yêu thích",
      "thử được công việc bạn vẫn tò mò bấy lâu",
      "có cả niềm vui kiếm được tiền lẫn niềm vui tự thưởng cho mình"
    ]],
    [30, [
      "tìm được nhịp sống vừa sức để cuối ngày vẫn còn năng lượng cho mình",
      "biến một kế hoạch trên giấy thành điều có thể tự hào kể lại",
      "đón một cơ hội mới xứng đáng với những gì bạn đã tích lũy",
      "xây được một khoản dành dụm khiến lòng nhẹ đi đôi chút",
      "có những người bạn dù bận đến mấy vẫn thu xếp gặp nhau",
      "ngày càng vững nghề và có thêm quyền lựa chọn điều mình muốn làm",
      "dành nhiều thời gian hơn cho những điều từng hẹn để hôm khác",
      "thấy những cố gắng thầm lặng của mình được ghi nhận"
    ]],
    [45, [
      "có những ngày làm việc thuận lợi và những tối về nhà thật thảnh thơi",
      "thu xếp được một chuyến đi cùng những người mình quý",
      "gặp nhiều thuận lợi với những kế hoạch dài hạn",
      "có thời gian quay lại với một sở thích tưởng chừng đã bỏ quên",
      "gặt hái thành quả từ những việc đã kiên trì theo đuổi suốt mấy năm qua",
      "có thêm nhiều bữa cơm đông đủ và những ngày nghỉ đúng nghĩa",
      "đủ sức khỏe để vừa lo việc chung vừa chăm sóc tốt cho mình",
      "gặp được những cộng sự đáng tin để cùng san sẻ công việc"
    ]],
    [60, [
      "có thật nhiều buổi sáng thong thả bên tách trà và câu chuyện vui",
      "được tận hưởng thành quả của bao năm nỗ lực",
      "có sức khỏe dẻo dai để thăm lại những nơi mình nhớ",
      "thu xếp được những cuộc gặp với bạn bè lâu ngày xa cách",
      "có nhiều ngày quây quần bên gia đình mà chẳng cần đợi đến dịp lễ",
      "thảnh thơi làm những điều trước đây còn bận chưa kịp làm",
      "đón nhiều tin lành từ những người thân yêu",
      "thấy lòng an yên khi nhìn lại những chặng đường đã qua"
    ]],
    [120, [
      "luôn mạnh khỏe, ăn ngon và ngủ thật yên giấc",
      "đón một năm an khang bên những người thân yêu",
      "mỗi ngày đều có tin vui, mỗi tuần đều có người ghé chơi",
      "giữ được sức khỏe để đi thăm những miền đất mình yêu mến",
      "có những buổi sum họp ấm cúng, đầy ắp chuyện vui",
      "mỗi sáng thức dậy đều thấy trong lòng thư thái",
      "có thêm nhiều dịp ôn chuyện xưa cùng những người bạn cũ",
      "tận hưởng những ngày bình dị trong tiếng cười của cả nhà"
    ]]
  ];
  const starts = [
    "Nhân dịp năm mới,","Đêm giao thừa này,","Trong những phút đầu năm,",
    "Tết này,","Đón xuân Đinh Mùi,","Bước sang năm 2027,",
    "Nhân lúc trời đất sang xuân,","Khai xuân bằng một lời chúc nhé! {S}",
    "Xuân sang rồi! {S}","Năm mới đến rồi! {S}"
  ];
  const extras = [
    "Mong nhà {you} lúc nào cũng rộn tiếng cười như ngày mùng Một.",
    "Chúc cả nhà một năm an lành, đi đâu cũng gặp điều may.",
    "Mong mâm cơm ngày Tết nhà {you} có đủ những món {you} thích nhất.",
    "Mong {you} mở cửa đón xuân là gặp ngay một điều dễ thương.",
    "Chúc {you} đi chúc Tết nhà nào cũng được đón bằng những nụ cười thật tươi.",
    "Mong điều ước đầu tiên của {you} trong năm nay sớm thành sự thật.",
    "Mong mỗi tháng trong năm đều có một ngày vui đáng để khoanh tròn trên lịch.",
    "Chúc {you} một mùa xuân nhiều nắng đẹp và thật nhiều ảnh chụp chung với cả nhà.",
    "Mong những người {you} thương đều khỏe mạnh và bình an.",
    "Chúc {you} đón nhiều điều bất ngờ, nhất là những điều vui hơn cả mong đợi.",
    "Mong niềm vui của mấy ngày Tết còn ở lại với {you} suốt cả năm.",
    "Chúc {you} hái được thật nhiều lộc may trong chuyến du xuân đầu năm.",
    "Mong năm nay có thêm một kỷ niệm mà Tết nào cả nhà cũng muốn kể lại.",
    "Mong mỗi lần nghe câu “về ăn cơm thôi” là {you} lại thấy ấm lòng.",
    "Chúc {you} có một cái Tết thật vui, từ lúc đón giao thừa đến tận khi hết bánh chưng.",
    "Mong những điều tốt lành tìm đến {you} cả trong những ngày bình thường nhất."
  ];
  const invitations = [
    "Cùng {me} ngắm pháo hoa nhé, {name}!",
    "{name} ơi, cùng {me} đón màn pháo hoa đầu năm nhé!",
    "Pháo hoa sắp sáng cả bầu trời rồi. {name} xem cùng {me} nhé!",
    "{name} nhớ ước một điều khi pháo hoa nở nhé!",
    "Bây giờ, {name} cùng {me} ngắm bầu trời đêm giao thừa nhé!",
    "Cùng {me} đếm những chùm pháo hoa đầu tiên của năm nhé, {name}!",
    "Đến phần {me} thích nhất rồi. Ngắm pháo hoa thôi, {name} ơi!",
    "Đón năm mới cùng {me} dưới trời pháo hoa nhé, {name}!"
  ];
  const seen = new Map(), used = new Map();
  return function wish(name, age) {
    const [limit, wishes] = groups.find(([max]) => age <= max);
    const [me,you] = age < senderAge ? ["anh","em"] : age === senderAge ? ["tớ","cậu"] : ["mình","bạn"];
    const key = age + ":" + name.toLocaleLowerCase("vi");
    const total = wishes.length * starts.length * extras.length * invitations.length;
    if (!used.has(limit)) used.set(limit, new Set());
    const taken = used.get(limit);
    let id = seen.get(key);
    if (id === undefined) {
      if (taken.size === total) taken.clear();
      id = Math.floor(Math.random()*total);
      while (taken.has(id)) id = (id+1)%total;
      taken.add(id);
      seen.set(key,id);
    }
    function pick(list) {
      const item = list[id % list.length];
      id = Math.floor(id/list.length);
      return item;
    }
    const first = pick(starts);
    const subject = first.endsWith("{S}") ? me[0].toUpperCase()+me.slice(1) : me;
    const opening = first.replace(" {S}","") + " " + subject + " chúc " + you + " " + pick(wishes) + ".";
    const message = opening + " " + pick(extras) + "\n\n" + pick(invitations);
    return message.replace(/\{(me|you|name)\}/g, (_,key)=>({me,you,name})[key]);
  };
})();
