"use strict";

// Each paragraph is a complete wish. Keep related thoughts together when shuffling.
const newYearWish = (() => {
  const groups = [
    [5, [
      "Mùng Một, anh chúc em có hai túi áo đầy lì xì, đôi má hồng và một vòng tay thật rộng để ôm cả nhà!",
      "Chúc em năm mới hay ăn, chóng lớn. Tối nào cũng có người ôm em thật ấm và kể tiếp câu chuyện còn dở tối qua.",
      "Năm nay, anh chúc em có thật nhiều lần chạy ù vào nhà, vừa chạy vừa reo “Con làm được rồi!”",
      "Tết này, chúc em đi chợ hoa được chọn bông hoa em thích nhất. Sáng mai thức dậy, hoa đã nở ngay bên cửa sổ rồi!",
      "Anh gửi em một túi nắng xuân. Chúc em chạy thật vui ngoài sân, ăn thật ngon và đêm về mơ thấy mình biết bay.",
      "Chúc em năm nay có hộp bút đủ màu để vẽ hoa đào, hoa mai và cả những bông hoa chỉ em mới nghĩ ra.",
      "Tết đến rồi, anh chúc em đi đến đâu cũng có người gọi tên em thật vui và dang hai tay đón em vào lòng.",
      "Năm mới, chúc em có bạn cùng xếp những tòa tháp thật cao. Lỡ tháp đổ thì hai đứa lại cười vang rồi xếp tiếp!",
      "Anh chúc em một năm đầy ắp tiếng cười. Chơi trốn tìm thì có người vờ tìm mãi, dù đôi chân bé xíu đã thò ra sau rèm!",
      "Năm mới, anh chúc em được vào bếp làm bánh cùng cả nhà. Chiếc bánh em tự nặn dù tròn hay méo, anh cá là ngon nhất mâm!"
    ]],
    [11, [
      "Anh chúc em năm mới có một người bạn luôn để dành cho em nửa cái bánh và một chỗ trong đội lúc ra chơi.",
      "Tết này, anh lì xì em một lời chúc. Mong em có thật nhiều câu hỏi “vì sao” và thật nhiều người kiên nhẫn cùng em tìm câu trả lời.",
      "Năm mới, chúc em đọc được một cuốn truyện hay đến nỗi vừa gấp sách lại đã chạy đi kể cho cả nhà nghe.",
      "Anh chúc em năm mới có cả những trang vở đầy lời khen lẫn những chiều lấm chân vì mải chơi cùng bạn.",
      "Chúc em năm nay có thật nhiều lần reo lên “Ra rồi!” như lúc tự giải được bài toán làm mình bí suốt cả chiều.",
      "Chúc em một mùa xuân có áo mới, có lì xì và có thật nhiều chuyện vui để kể với bạn cùng bàn sau Tết.",
      "Chúc em năm mới có một lần đứng trước cả lớp kể chuyện. Lúc đầu còn hơi run, kể xong thì cả lớp đòi nghe thêm!",
      "Tết này, anh chúc em được tự tay mừng tuổi người em thương bằng một tấm thiệp. Chắc người ấy sẽ đọc đi đọc lại suốt mấy ngày xuân!",
      "Năm mới, anh chúc em có một hộp kho báu đầy ắp những thứ chỉ em mới biết quý thế nào, từ viên bi ve đến chiếc lá ép khô.",
      "Năm mới, anh chúc em có thật nhiều buổi chiều vui chơi thỏa thích. Vui nhất là lúc xin chơi thêm tí nữa mà được gật đầu ngay!"
    ]],
    [15, [
      "Chúc em năm nay có một đứa bạn thân đến mức chỉ cần nhìn nhau một cái là cả hai cùng bật cười.",
      "Năm mới, anh chúc em tìm được một thú vui khiến em quên cả xem giờ. Biết đâu vài năm nữa em vẫn mê như ngày đầu!",
      "Tết này, anh chúc em tự hào cả về những điều chẳng ghi trong học bạ, như lần em lên tiếng bênh một người bạn.",
      "Năm nay, anh chúc em mạnh dạn xin vào đội mà em vẫn đứng ngoài xem. Mong hôm đầu tiên đã có bạn vẫy tay gọi “Về đội tớ này!”",
      "Chúc em một năm có những buổi tan học thật vui. Đi hết đường về rồi mà mấy đứa vẫn đứng trước cổng kể nốt câu chuyện.",
      "Năm nay, mỗi khi em ngập ngừng nói “Hôm nay ở lớp…”, anh mong có người ngồi xuống bên em, sẵn lòng nghe cả những chuyện khó kể.",
      "Chúc em năm mới đủ can đảm hỏi lại khi chưa hiểu bài và đủ tự tin nói ra ý tưởng mà cả lớp chưa ai nghĩ tới.",
      "Chúc em năm mới có ngày mở lại trang vở chi chít nét tẩy rồi bật cười “Hồi ấy mình thấy bài này khó thế cơ à?”",
      "Tết này, anh chúc em được khen một điều mà lâu nay em cứ tưởng chẳng ai để ý. Nghe xong chắc em sẽ cười tủm tỉm cả ngày!",
      "Chúc em một năm được thoải mái là mình. Mê bài nào cứ hát vang bài ấy, càng vui nếu có đứa bạn thuộc luôn cả lời hai!"
    ]],
    [17, [
      "Chúc em năm mới học hành suôn sẻ, thi cử như ý. Nhớ chụp với đám bạn một tấm thật đẹp dưới tán phượng mùa hè này nhé!",
      "Tết này, nếu có ai hỏi sau này em muốn làm gì, anh mong em được thoải mái nói “Em vẫn đang tìm hiểu” rồi kể về điều em thích.",
      "Chúc em những ngày ôn bài có người cùng giải một câu khó. Đến lúc gấp sách lại, hai đứa vẫn còn khối chuyện vui để nói.",
      "Mấy hôm Tết, anh chúc em ngủ một giấc đến khi tự tỉnh. Lúc mở mắt ra, điều khó chọn nhất chỉ là mặc áo nào đi chơi xuân!",
      "Chúc em có một năm mà lúc xem lại ảnh lớp, tấm nào cũng gợi ra cả một câu chuyện khiến em bật cười.",
      "Năm mới, chúc em bình tĩnh lúc nhận đề, nhẹ nhõm khi đặt bút xuống và có một mùa hè đúng như em vẫn mong.",
      "Năm mới, anh chúc em luôn được thầy cô tin tưởng. Có khi chỉ một câu “Cô biết em làm được” cũng đủ để em nhớ mãi.",
      "Chúc em một năm học thật vui, còn đủ những chiều rảnh để đá một trận bóng, tập một bài đàn hay ngồi lê la cùng đám bạn.",
      "Anh chúc em mùa xuân này có đủ can đảm gửi đi lời nhắn đã gõ rồi lại xóa. Biết đâu bên kia cũng đang chờ em chúc Tết!",
      "Năm nay, anh chúc em có một kỷ niệm để sau này họp lớp, chỉ cần một đứa nhắc “Nhớ cái hôm…” là cả bàn đã cười vang."
    ]],
    [18, [
      "Mười tám tuổi, anh chúc em đủ can đảm chọn điều mình muốn. Mai này nếu đổi ý, mong em vẫn tin mình có thể chọn lại.",
      "Tết này, giữa bao câu hỏi về trường lớp, anh mong có người ngồi cạnh em, tách một múi quýt rồi hỏi “Dạo này em có vui không?”",
      "Anh chúc tuổi mười tám của em có một hôm cả nhà cùng reo lên. Tin vui em chờ suốt mấy tháng cuối cùng cũng đến rồi!",
      "Chúc tuổi mười tám của em có một lời hẹn thật lâu bền. Sau này mỗi đứa một nơi, cứ Tết về là cả nhóm lại ngồi đúng quán xưa.",
      "Năm mới, anh chúc em đi xa được như em muốn. Mong ở mỗi nơi em đến, rồi sẽ có một góc nhỏ khiến em thấy thân quen.",
      "Tuổi mười tám, anh chúc em được tự tay mua tấm vé đầu tiên đến nơi em hằng ao ước. Nhớ chọn chỗ cạnh cửa sổ nhé!",
      "Giữa bao nhiêu nguyện vọng phải điền, anh chúc em nhận ra điều mình thật sự muốn. Mong lúc đặt bút viết dòng đầu tiên, em mỉm cười.",
      "Năm nay, anh chúc em có một cuốn sổ đầy những điều muốn thử. Đến Tết sau, mong em đã tự tay đánh dấu được thật nhiều dòng.",
      "Năm mới, anh chúc em có một mùa hè thật dài bên đám bạn. Mong đến tận nhiều năm sau, em vẫn nhớ tiếng cười của từng đứa.",
      "Chúc em tuổi mười tám gặp được người chịu ngồi nghe em kể hết một ước mơ thật lớn, rồi hào hứng hỏi “Thế bao giờ mình bắt đầu?”"
    ]],
    [19, [
      "Anh chúc tuổi mười chín của em có một tình bạn thật lâu bền, bắt đầu từ câu hỏi “Chỗ này có ai ngồi chưa?”",
      "Chúc em năm nay có một góc nhỏ thật ấm cúng, có món ruột tự tay nấu và có bạn ghé chơi vừa đúng bữa.",
      "Tết này, anh chúc em có một chuyến đi do chính em thu xếp. Lúc trở về, mong em mang theo cả một ba lô chuyện vui.",
      "Tuổi mười chín, anh chúc em mạnh dạn nói “Cho em thử với!” và được đáp lại bằng một câu thật vui “Đang thiếu đúng một người đây!”",
      "Anh chúc em một năm có nhiều niềm vui nho nhỏ, như hôm tự nêm nồi canh, nếm thử một thìa đã thấy đúng vị ở nhà.",
      "Mười chín tuổi, có đứa bạn đã đi thật xa, có đứa vừa mới bắt đầu. Năm nay, anh chúc em cứ thong thả đi theo nhịp của mình.",
      "Năm mới, chúc em có thật nhiều cuộc gọi về nhà mở đầu bằng câu “Để con kể cái này vui lắm!”",
      "Chúc em có cả những ngày háo hức khám phá nơi mới và những ngày thật thong thả về ngồi ăn cơm với người thân.",
      "Tết này, anh chúc em gặp lại đám bạn cũ. Xa nhau cả năm, vậy mà ngồi xuống một cái là kể tiếp được ngay câu chuyện hôm nào.",
      "Tuổi mười chín, anh chúc em sớm được nhận tháng lương đầu tiên và mua món quà em đã ngắm từ lâu cho người mình thương."
    ]],
    [20, [
      "Tuổi hai mươi, anh chúc em có một chuyến đi mà sau này chỉ cần nghe lại bài hát trên xe là nhớ cả đoạn đường.",
      "Năm mới, anh chúc em gặp người tận tình chỉ bảo. Mong một ngày em được nghe chính người ấy nói “Giao cho em là yên tâm rồi!”",
      "Năm mới, anh chúc em mạnh dạn gửi đi lá thư xin việc đã sửa bao lần. Mong dòng đầu tiên trong thư hồi âm là “Chúc mừng em!”",
      "Anh chúc tuổi hai mươi của em có đủ những buổi sáng bận rộn vì điều mình thích và những chiều thảnh thơi bên người mình quý.",
      "Tết này, chúc em bỏ được khoản tiền đầu tiên vào quỹ đi chơi. Mong đến cuối năm, em đã có ảnh đẹp ở nơi mình hằng mơ tới!",
      "Chúc em năm nay biến một câu “Sau này em sẽ…” thành chuyện có thật để kể bên mâm cơm ngày Tết sang năm.",
      "Mong tuổi hai mươi của em có những người bạn cùng nghĩ ra bao kế hoạch táo bạo, rồi xắn tay vào làm đến cùng.",
      "Tết năm ngoái em còn lóng ngóng học từng chút một. Năm nay, anh chúc em làm giỏi đến mức có người nhờ em chỉ lại!",
      "Chúc em tuổi hai mươi có người chụp lại những lúc em cười hết cỡ. Mai này xem ảnh, mong em nhớ ngay hôm ấy mình vui vì điều gì.",
      "Chúc em tuổi hai mươi có vài buổi hẹn với chính mình. Đi xem phim, ghé tiệm sách, rồi thong thả ăn một món thật ngon."
    ]],
    [21, [
      "Tết này, tớ chúc cậu có thật nhiều tin vui. Riêng tin nào khiến cậu vừa cười vừa muốn khóc, nhớ gọi tớ nghe với nhé!",
      "Chúc tuổi hai mốt của tụi mình bớt những lần nhắn “để hôm nào” và thêm thật nhiều lần nhắn “xuống đi, tớ đến rồi”.",
      "Năm mới, tớ chúc cậu có người để gọi cả những hôm chẳng có gì vui để kể. Cứ gọi tớ nhé, hai đứa cùng ngồi im một lát cũng được.",
      "Chúc cậu năm nay được đặt chân đến nơi mình vẫn để làm hình nền điện thoại. Nhớ chụp một tấm có cả cậu trong đó nhé!",
      "Tớ chúc cậu năm nay mua được món đã nằm trong giỏ hàng suốt mấy tháng. Mua xong vẫn còn dư tiền đi ăn khuya với tớ!",
      "Tớ mong đến Tết sau, lúc nhắc lại chuyện đang làm cậu lo hôm nay, hai đứa mình có thể vừa cắn hạt dưa vừa cười “Hồi đấy lo ghê nhỉ!”",
      "Tuổi hai mốt, tớ chúc cậu tìm được một việc khiến sáng thứ Hai cũng đáng mong chờ. Còn tối thứ Bảy thì để dành cho tụi mình nhé!",
      "Cảm ơn cậu vì đã có mặt trong tuổi trẻ của tớ. Năm nay, chúc hai đứa có thêm nhiều tấm ảnh chụp vội mà chẳng đứa nào nỡ xóa.",
      "Tết này, tớ lì xì cậu một buổi đi chơi. Cậu chọn ngày, tớ chọn quán. Mong năm nay tụi mình cười với nhau nhiều hơn gửi mặt cười qua tin nhắn!",
      "Có một điều tớ mong cho cả hai đứa mình năm nay. Dù bận đến đâu, hễ có chuyện vui là vẫn nghĩ ngay “Phải kể cho nó mới được!”"
    ]],
    [25, [
      "Năm mới, mình chúc bạn sớm nhận được một tin vui lớn đến mức đọc xong phải gọi ngay về nhà, kể mãi vẫn chưa hết mừng.",
      "Năm mới, chúc bạn được ghi nhận xứng đáng cho cả những tối làm muộn mà chẳng mấy ai hay. Mong tin vui đến ngay kỳ lương tới!",
      "Chúc bạn năm nay sắm được món mình vẫn ngắm mỗi lần đi ngang qua cửa tiệm. Cảm giác tự mua bằng tiền mình dành dụm hẳn là vui lắm!",
      "Mình chúc bạn năm mới gặp được một người đồng nghiệp thật dễ mến. Ngày đầu còn bỡ ngỡ đã nghe “Có gì cứ hỏi, trưa đi ăn cùng nhé!”",
      "Chúc bạn năm nay có một chiếc bàn làm việc vừa ý, vài người bạn hợp gu ăn trưa và những buổi tan làm còn kịp ngắm trời chiều.",
      "Năm mới, mong những cuộc hẹn trong nhóm bạn sớm có ngày giờ cụ thể. Mình chúc cả nhóm có một chuyến đi mà ai cũng góp mặt.",
      "Mình chúc bạn năm nay được sống bằng nghề mình yêu. Mong sau ngày đầu tiên đi làm, bạn vẫn háo hức như đêm trước đó.",
      "Tết này, chúc bạn được ngồi thật lâu bên người mình nhớ. Có những chuyện để dành đến lúc gặp nhau, chỉ vì muốn tận mắt thấy người ấy cười.",
      "Chúc bạn năm nay kiếm được nhiều hơn, ngủ ngon hơn và những ngày nhận lương đều có một khoản dành riêng cho điều mình thích.",
      "Xuân này, mình chúc bạn có một buổi hẹn thật vui. Lúc đi còn ngại ngùng, lúc về đã muốn nhắn “Mai mình gặp nữa nhé?”"
    ]],
    [30, [
      "Chúc bạn năm mới làm ăn thuận lợi, có khoản để dành và có cả những ngày nghỉ mà chẳng cần mở máy xem còn sót việc gì.",
      "Năm mới, mình chúc bạn giữ được một lời hẹn với chính mình. Có thể là chuyến đi xa, cũng có thể chỉ là một chiều mỗi tuần để vẽ.",
      "Xuân này, mong những người bạn ở xa lại ngồi vừa đủ một bàn. Chuyện cũ kể lần thứ mười vẫn có người cười đến chảy nước mắt.",
      "Chúc bạn năm nay làm được điều mình đã ấp ủ bấy lâu. Mong hôm ăn mừng, những người đã cùng bạn chờ tin vui đều có mặt.",
      "Mình chúc bạn một năm làm ăn thuận lợi, gặp người hợp ý. Tan làm về vẫn còn thời gian ghé chợ, nấu món mình thèm.",
      "Mong bạn có nhiều buổi sáng thức dậy thấy người khỏe khoắn, lòng yên ổn và trong bếp còn thơm mùi cà phê mới pha.",
      "Năm mới, chúc bạn có dịp rủ cả nhà đi chơi xa. Vui nhất là khi mình có thể nói “Mọi người chọn ngày đi, vé để con lo!”",
      "Tết này, chúc bạn được nghỉ ngơi cho đã, gặp lại bạn cũ và có một buổi chiều chẳng cần nhìn đồng hồ lấy một lần.",
      "Năm mới, chúc bạn gặp được người nhớ cả những điều bạn chỉ buột miệng nói một lần, từ món bạn thích đến nơi bạn muốn đi.",
      "Mình chúc bạn một năm có nhiều tin vui bất ngờ, kiểu như vừa nghĩ đến một người bạn cũ thì điện thoại reo, đúng người ấy gọi!"
    ]],
    [45, [
      "Chúc bạn năm mới công việc hanh thông, nhà cửa ấm êm. Mong bữa cơm tối nào cũng đủ thong thả để mỗi người kể hết chuyện trong ngày.",
      "Đầu xuân, chúc cả nhà mạnh khỏe. Mong năm nay có thêm nhiều bức ảnh gia đình mà người vẫn hay cầm máy cũng được đứng vào giữa.",
      "Chúc bạn năm mới làm ăn có lộc, đi đường gặp may. Mong những dự định còn nằm trên giấy sớm thành tin vui để cả nhà cùng ăn mừng.",
      "Mong năm nay có thật nhiều bữa cơm đông đủ, kể cả vào một tối giữa tuần chẳng nhân dịp gì. Chúc cả nhà một mùa xuân an vui!",
      "Năm mới, chúc bạn có người san sẻ việc nhà, có bạn đồng hành trong công việc và có cả những buổi chiều thảnh thơi cho riêng mình.",
      "Chúc bạn một năm khỏe mạnh, đi xa được nhiều nơi. Mỗi bận về nhà, mong vẫn có người nhớ để phần bạn món ngon nhất.",
      "Xuân này, chúc bạn được hái quả ngọt sau bao mùa vun trồng. Mong người từng cùng bạn lo toan cũng ở bên bạn trong ngày vui ấy.",
      "Mừng xuân mới, chúc bạn nối lại một cuộc hẹn đã lỡ từ lâu. Có những người chỉ cần gặp lại là mình trẻ ra cả chục tuổi.",
      "Năm mới, chúc bạn làm ăn phát đạt, gặp khách quý, thêm bạn hiền. Mong mỗi lần ghé thăm nhau đều có chuyện mừng để kể.",
      "Chúc bạn năm mới có thời gian đưa cả nhà về thăm chốn cũ, đi lại con đường ngày bé và ghé xem hàng quà năm ấy còn không."
    ]],
    [60, [
      "Kính chúc năm mới dồi dào sức khỏe, gia đình êm ấm. Mong những người thân ở xa có thêm nhiều dịp trở về sum họp.",
      "Xuân về, kính chúc cả nhà đón nhiều tin lành. Mong bàn trà ngày Tết có thêm vài người bạn cũ ghé chơi, ngồi đến chiều vẫn còn chuyện kể.",
      "Kính chúc một năm an khang, mọi việc thuận lòng. Mong Tết này, người vẫn lo toan cho cả nhà cũng được cả nhà chăm chút thật nhiều.",
      "Kính chúc năm mới mạnh khỏe, có dịp cùng người thân đi thăm vùng đất hằng mong đến và mang về thật nhiều kỷ niệm đẹp.",
      "Kính chúc một mùa xuân ấm áp bên gia đình. Mong năm nay có thêm nhiều buổi sáng thong thả chăm cây, pha trà và nghe chim ngoài ngõ.",
      "Mừng xuân mới, kính chúc gia đình hòa thuận, làm ăn tấn tới. Mong qua ba ngày Tết, nhà mình vẫn rộn rã tiếng cười như sáng mùng Một.",
      "Kính chúc năm mới bình an, vơi bớt lo toan. Mong năm nay có nhiều thời gian cho thú vui thuở trước, sau bao năm bận rộn phải gác lại.",
      "Đón xuân Đinh Mùi, kính chúc cả nhà mạnh khỏe. Mong mỗi cuộc điện thoại của người thân ở xa đều mang về một tin vui.",
      "Đầu năm, kính chúc công việc hanh thông, gặp nhiều bạn quý. Mong những điều đã dày công vun đắp nay đến mùa đơm hoa kết trái.",
      "Xuân này, kính chúc cả nhà an vui. Mong có một bữa cơm sum họp thật đông, phải kê thêm bàn, lấy thêm bát, ai nấy đều mừng."
    ]],
    [120, [
      "Đầu xuân, kính chúc sức khỏe dồi dào, ăn ngon, ngủ yên. Mong con cháu thường về thăm để trong nhà ngày nào cũng vui như Tết.",
      "Kính chúc năm mới an khang, phúc lộc đầy nhà. Mong bên ấm trà thơm, con cháu lại được nghe kể chuyện những cái Tết ngày xưa.",
      "Mừng xuân mới, kính chúc mỗi ngày đều được thảnh thơi. Sáng có nắng bên thềm, chiều có bạn ghé chơi, tối có cả nhà quây quần.",
      "Kính chúc năm mới thân khỏe, tâm an. Mong nhà mình thường có những bữa cơm đông đủ, ngày thường cũng đầm ấm như ngày Tết.",
      "Xuân Đinh Mùi, kính chúc phúc thọ an khang. Mong gia đình trên thuận dưới hòa, con cháu đi xa về gần đều bình an, mạnh khỏe.",
      "Kính chúc một mùa xuân thật vui bên những người thân yêu. Mong năm nay có dịp gặp lại bạn hiền, cùng ôn chuyện Tết thuở còn thơ.",
      "Kính chúc năm mới thật nhiều sức khỏe để mỗi độ xuân về, cả nhà lại cùng đi chợ hoa, chọn cành đẹp nhất đem về đón Tết.",
      "Kính chúc năm mới bình an, tuổi mới thêm vui. Mong sớm mai nào cũng có tiếng hỏi thăm, chiều nào cũng có người thân ghé chuyện trò.",
      "Mừng xuân Đinh Mùi, kính chúc phúc thọ dài lâu. Mong cả nhà lại có dịp quây quần xem ảnh cũ, cùng kể cho con cháu nghe chuyện ngày xưa.",
      "Đầu xuân, kính chúc sức khỏe dồi dào, lòng luôn thanh thản. Mong cây trong vườn sai trái, hoa trước hiên nở đẹp, nhà lúc nào cũng vui."
    ]]
  ];
  const invitations = [
    "Giao thừa rồi, {name} ơi. Cùng ngắm pháo hoa nhé!",
    "{name} ơi, ước một điều trước khi pháo hoa nở nhé!",
    "Nhìn lên kìa, {name} ơi! Pháo hoa sắp nở rồi.",
    "Còn một món quà trên bầu trời dành cho {name} đấy!",
    "{name} ơi, cùng đón năm mới dưới trời pháo hoa nhé!",
    "Đố {name} biết chùm pháo hoa đầu tiên sẽ có màu gì?",
    "Cùng đếm ngược đón pháo hoa nhé, {name} ơi!",
    "Tặng {name} một trời pháo hoa đêm giao thừa!"
  ];
  const formalInvitations = [
    "Xin gửi đến {name} một trời pháo hoa mừng xuân mới.",
    "Kính mời {name} cùng ngắm pháo hoa đón xuân Đinh Mùi.",
    "Mời {name} cùng cả nhà ngắm pháo hoa đầu năm.",
    "Kính mời {name} cùng đón giao thừa dưới trời pháo hoa."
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
