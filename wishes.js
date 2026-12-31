"use strict";

// Each paragraph is a complete wish. Keep related thoughts together when shuffling.
const newYearWish = (() => {
  const groups = [
    [5, [
      "Tết này, anh chúc em ăn ngon, ngủ ngoan, mặc áo mới đi chúc Tết cả nhà. Chúc em lớn thêm một chút để với tới những thứ mình thích, mà vẫn còn bé vừa đủ để được bế mỗi khi đi chơi mỏi chân!",
      "Năm mới, anh chúc em có thật nhiều buổi tối được chọn truyện cho cả nhà cùng đọc. Đến đoạn em thuộc rồi, cứ kể tiếp nhé. Biết đâu con thỏ trong truyện của em lại có cái kết vui hơn!",
      "Chúc em năm nay tự làm được thêm bao nhiêu là việc, từ đi dép đến cài khuy áo. Anh mong lúc em loay hoay mãi với chiếc khuy cuối cùng, cả nhà vẫn thong thả đợi để được nghe em reo “Xong rồi!”",
      "Anh chúc em năm mới khỏe mạnh, được đi chơi thật nhiều. Tết này, mong em được chọn một chậu hoa nhỏ mang về, ngày nào cũng tự tay tưới nước rồi chạy đi khoe với cả nhà mỗi khi có bông mới nở.",
      "Năm mới, chúc em có một khoảng sân để tha hồ chạy nhảy, có bạn cùng chơi và có người lớn chịu chơi cùng. Nhất là lúc trốn tìm, mong cả nhà chịu khó tìm lâu lâu một tí cho em cười đã nhé!",
      "Tết này, anh chúc em có một hộp bút đủ màu và thật nhiều giấy trắng. Em cứ vẽ ông mặt trời màu xanh, con mèo màu tím hay cả nhà đang bay. Anh mong lúc nào cũng có người ngồi nghe em kể về bức tranh.",
      "Chúc em năm mới hay ăn chóng lớn, biết thêm thật nhiều từ mới. Mong mỗi lần em ríu rít kể chuyện đi chơi, dù có kể lộn xộn một chút, cả nhà vẫn ngồi nghe từ đầu đến cuối rồi vỗ tay thật to.",
      "Năm nay, anh chúc em có bạn cùng xếp một tòa tháp cao hơn cả hai đứa. Nếu tháp đổ thì cứ cười một trận rồi xếp lại nhé. Chúc hai đứa chơi với nhau vui đến mức hôm sau vừa ngủ dậy đã hỏi thăm nhau!",
      "Anh chúc em năm mới có nhiều ngày vui, tối đến nằm kể mãi vẫn còn chuyện. Hôm nào em buồn hay bị đau, mong sẽ có người ôm em một lúc, nghe em kể vì sao rồi cùng em nghĩ cách cho vui trở lại.",
      "Tết này, anh chúc em được vào bếp làm bánh cùng cả nhà. Chúc đôi tay bé xíu nặn được chiếc bánh đầu tiên, dù hơi méo một tí. Đến lúc dọn ra đĩa, mong em nhận ra ngay và hãnh diện khoe “Bánh của con đấy!”"
    ]],
    [11, [
      "Năm mới, anh chúc em có một người bạn hay để dành cho em nửa cái bánh và một chỗ trong đội lúc ra chơi. Mong hai đứa có giận nhau thì cũng kịp làm lành trước khi chuông vào lớp reo.",
      "Tết này, anh lì xì em một lời chúc. Chúc em lúc nào cũng có cả trăm câu hỏi “vì sao” và có người cùng em đi tìm câu trả lời. Câu nào người lớn cũng chịu thua thì hai bên cùng tra sách, thế lại càng vui!",
      "Chúc em năm nay tìm được một cuốn truyện hay đến mức đọc xong phải kể ngay cho cả nhà nghe. Anh mong đến sinh nhật, món quà em nhận được lại đúng là tập tiếp theo mà em chờ mãi.",
      "Anh chúc em năm mới khỏe mạnh, học được nhiều điều hay và có những buổi chiều chơi với bạn đến lấm lem cả giày. Mong khi ai hỏi hôm nay ở trường có gì vui, em phải nghĩ một lúc xem nên kể chuyện nào trước.",
      "Năm nay, anh chúc em gặp nhiều bài toán khó vừa đủ để phải nghĩ một chút. Đến lúc tự tìm ra cách giải, mong em vui đến mức lấy ngay giấy bút, gọi cả nhà lại để giảng cho mọi người nghe thử!",
      "Chúc em có một cái Tết thật vui, được đi thăm họ hàng và ăn món mình thích. Anh mong hôm đi học lại, em với bạn cùng bàn có nhiều chuyện để kể đến nỗi hết giờ ra chơi vẫn còn phải hẹn nhau kể tiếp.",
      "Chúc em năm mới mạnh dạn giơ tay kể chuyện trước lớp. Có quên mất một đoạn thì cứ nhìn xuống đứa bạn thân ngồi dưới nhé. Anh mong đến lúc em kể xong, cả lớp lại đòi nghe thêm một chuyện nữa!",
      "Tết này, anh chúc em tự tay làm được một tấm thiệp mừng tuổi người em quý. Cứ viết điều em muốn nói bằng chữ của mình nhé. Biết đâu sang năm, em vẫn thấy tấm thiệp ấy được cất cẩn thận trong ngăn bàn.",
      "Năm mới, anh chúc em có một hộp kho báu của riêng mình. Một viên bi ve, chiếc lá ép khô hay mẩu giấy bạn vẽ tặng đều cất vào được. Tết sau mở ra, mong món nào em cũng nhớ được một chuyện vui.",
      "Anh chúc em năm nay học được một việc em vẫn thấy các anh chị làm mà mê, như đạp xe hay chơi một bài đàn. Chúc em có người kiên nhẫn tập cùng đến hôm em tự tin bảo “Để em tự làm thử nhé!”"
    ]],
    [15, [
      "Chúc em năm mới có một đứa bạn chỉ cần nhìn nhau là cả hai đã bật cười. Những hôm em ít nói hơn mọi ngày, mong nó cũng đủ tinh ý để đi chậm lại, đợi em cùng về rồi hỏi xem có chuyện gì.",
      "Năm mới, anh chúc em tìm được một việc mình thích đến mức quên cả xem giờ. Có thể là vẽ, chơi đàn hay lắp một món đồ. Mong em được thoải mái làm chỉ vì thấy vui, chẳng cần phải giỏi ngay từ buổi đầu.",
      "Tết này, chắc em sẽ được hỏi khá nhiều về điểm số. Anh chúc em có dịp kể cả những điều chẳng ghi trong học bạ, như lần em bênh một người bạn. Những chuyện như thế cũng đáng để tự hào lắm.",
      "Anh chúc em năm nay thử tham gia đội mà lâu nay em vẫn đứng ngoài xem. Mong hôm đầu tiên có bạn vẫy tay gọi “Về đội tớ này!” Rồi ít lâu sau, đến lượt em vẫy tay gọi một bạn mới còn đang ngại.",
      "Chúc em năm mới có nhiều buổi tan học thật vui. Đi hết đường về mà mấy đứa vẫn đứng trước cổng kể nốt câu chuyện. Anh mong vài năm nữa, dù học khác trường, tụi em vẫn còn hẹn nhau ở cái cổng ấy.",
      "Năm nay, mỗi khi em ngập ngừng nói “Hôm nay ở lớp…”, anh mong có người chịu đặt điện thoại xuống để nghe. Chuyện vui thì cùng cười, còn chuyện khó nói, em cứ từ từ kể theo cách của em.",
      "Chúc em năm mới tự tin giơ tay hỏi lại khi chưa hiểu bài, kể cả lúc cả lớp đang im phăng phắc. Biết đâu giờ ra chơi sẽ có đứa chạy tới bảo “May mà cậu hỏi, tớ cũng đang bí đúng chỗ ấy!”",
      "Năm mới, anh chúc em học hành tiến bộ và bớt lo mỗi khi thấy bạn bên cạnh làm xong trước mình. Mong đến cuối năm, mở lại trang vở chi chít nét tẩy, em bật cười vì giờ bài ấy dễ quá rồi.",
      "Anh chúc em năm nay được khen đúng điều mình đã bỏ công tập suốt mấy tháng. Có khi chỉ là một câu “Dạo này cậu vẽ tay đẹp thế!” nhưng nghe xong cũng đủ để em vui suốt cả đường về.",
      "Chúc em năm mới có một nhóm bạn mà ở đó em được nói thật mình thích gì, kể cả khi cả nhóm thích một thứ khác. Biết đâu bài hát em vẫn ngại mở lại thành bài mấy đứa hát to nhất mỗi lần đi chơi!"
    ]],
    [17, [
      "Năm mới, anh chúc em học hành suôn sẻ, thi cử như ý. Mùa hè này nhớ chụp với đám bạn một tấm dưới tán phượng nhé. Sau này xem lại, có khi thứ làm em cười nhất là cái mặt đứa đứng ở góc hình.",
      "Tết này, nếu được hỏi sau này muốn làm gì, anh mong em thấy thoải mái khi nói “Em vẫn đang tìm hiểu”. Chúc năm nay em có dịp thử vài việc mình tò mò, để lúc chọn, em biết mình thích điều gì ở công việc ấy.",
      "Chúc em năm nay có một người bạn cùng ôn bài thật ăn ý. Đứa giỏi phần này, đứa rành phần kia, giảng cho nhau một hồi cả hai cùng hiểu. Gấp sách lại vẫn còn khối chuyện vui để nói trên đường về.",
      "Mấy hôm Tết, anh chúc em ngủ một giấc thật ngon đến khi tự tỉnh. Mong sau kỳ nghỉ, em tìm được cách học hợp với mình để tối vẫn đi ngủ đúng giờ, sáng đến lớp còn đủ tỉnh táo mà cười với đám bạn.",
      "Chúc em một năm có thật nhiều kỷ niệm với lớp. Mong hôm cả đám ngồi xem ảnh cuối năm, tấm nào cũng có chuyện để kể, từ lần tập văn nghệ quên động tác đến hôm cả bọn trú mưa dưới mái hiên trường.",
      "Năm mới, chúc em vào phòng thi thật bình tĩnh, đọc kỹ đề và làm được những gì mình đã ôn. Thi xong, mong em yên tâm gấp sách lại, đi ăn một bữa thật ngon rồi tận hưởng mùa hè mình đã mong suốt cả năm.",
      "Anh chúc em năm nay được thầy cô nhìn nhận đúng điều em làm tốt, kể cả khi em chưa tự tin lắm. Có khi một câu “Bài này em nghĩ ra cách giải hay đấy” lại khiến em thích luôn cả một môn học.",
      "Chúc em năm mới học tốt và còn thời gian cho những buổi chiều đá bóng, tập đàn hay ngồi lê la với bạn. Mong lúc nhớ lại năm học này, em kể được nhiều chuyện vui hơn cả số lần phải thức khuya ôn bài.",
      "Năm nay, anh chúc em đủ can đảm gửi đi lời nhắn đã gõ rồi lại xóa. Một câu chúc Tết cũng là cái cớ hay để bắt chuyện. Biết đâu người bạn lâu rồi em chưa gặp cũng đang định hỏi thăm em đấy.",
      "Chúc em năm mới có một lần cùng cả lớp làm được điều ban đầu đứa nào cũng nghĩ là khó. Có thể chỉ là diễn trọn một tiết mục. Mong đến lúc cúi chào, cả đám nhìn nhau cười vì đã làm được thật."
    ]],
    [18, [
      "Mười tám tuổi, anh chúc em đủ tự tin chọn điều mình muốn và đủ kiên nhẫn cho mình thời gian thử sức. Nếu sau này hiểu mình hơn rồi muốn đổi hướng, mong em vẫn thấy những gì đã học là có ích.",
      "Tết này, giữa bao câu hỏi về trường lớp, anh mong có người ngồi cạnh em, bóc một quả quýt rồi hỏi “Dạo này em có vui không?” Chúc em có đủ thời gian để nghĩ một lát và kể thật lòng về năm vừa qua.",
      "Anh chúc tuổi mười tám của em có một hôm cả nhà cùng reo lên vì tin vui đã đợi suốt mấy tháng. Mong lúc ấy em cũng nhớ tự khen mình một câu, vì những hôm mệt mà vẫn ngồi vào bàn học thì chỉ em biết rõ nhất.",
      "Chúc tuổi mười tám của em có một lời hẹn giữ được thật lâu. Mai này mỗi đứa một nơi, cứ Tết về lại ngồi đúng quán xưa. Chuyện mới kể cả buổi chưa hết mà chuyện hồi đi học vẫn phải nhắc lại vài lần.",
      "Năm mới, anh chúc em đi xa được như em muốn. Mong ở nơi mới, em sớm tìm được một hàng cơm hợp khẩu vị, một con đường đi bộ quen chân và một người bạn để gọi mỗi khi muốn ra ngoài hít thở một chút.",
      "Tuổi mười tám, anh chúc em có chuyến đi đầu tiên do chính em thu xếp, từ chọn ngày đến mua vé. Mong lúc về, ngoài một ba lô chuyện vui, em còn mang theo cảm giác tự tin vì mình đã tự lo được từng ấy việc.",
      "Giữa bao nhiêu nguyện vọng phải điền, anh chúc em nhận ra điều mình thật sự muốn. Mong em có dịp trò chuyện với người đang học ngành em thích, hỏi cả chuyện hay lẫn chuyện khó, rồi yên tâm đặt bút chọn.",
      "Năm nay, anh chúc em có một cuốn sổ đầy những điều muốn thử. Tết sau mở lại, mong có vài dòng đã được đánh dấu, vài dòng em gạch đi vì đổi ý và cả những dự định mới thú vị hơn em nghĩ bây giờ.",
      "Chúc em một mùa hè thật vui bên đám bạn trước khi mỗi đứa có lịch riêng. Có rảnh thì đi ăn sáng với nhau thêm vài bữa nhé. Sau này muốn gom đủ cả nhóm có khi phải hẹn từ trước Tết mấy tháng đấy!",
      "Anh chúc tuổi mười tám của em có người chịu ngồi nghe hết một ước mơ rất lớn, rồi hỏi “Thế mình bắt đầu từ đâu nhỉ?” Mong đến Tết sau em đã có một chuyện thật vui để kể với người ấy về bước đầu tiên."
    ]],
    [19, [
      "Tuổi mười chín, anh chúc em có một tình bạn thật lâu bền, bắt đầu từ câu hỏi “Chỗ này có ai ngồi chưa?” Rồi đến một hôm em vào muộn, vừa đẩy cửa đã thấy người ấy để sẵn cho em một chỗ bên cạnh.",
      "Năm mới, anh chúc em có một góc nhỏ thật dễ chịu để trở về sau ngày dài. Có món ruột em tự nấu ngày càng ngon, có bạn thỉnh thoảng ghé chơi đúng bữa, ngồi ăn cùng rồi ở lại rửa bát giúp em luôn.",
      "Chúc em năm nay có một chuyến đi vừa túi tiền với mấy người bạn hợp tính. Mong cả những đoạn lạc đường hay cơn mưa bất chợt cũng thành chuyện vui để Tết sau cứ nhắc tới là cả nhóm lại cười.",
      "Anh chúc em tuổi mười chín mạnh dạn nói “Cho em thử với!” khi gặp một việc mình thích. Mong người hướng dẫn đủ kiên nhẫn chỉ em lúc còn vụng và đủ tin tưởng để lần sau giao hẳn việc ấy cho em.",
      "Năm mới, chúc em học được cách nấu món mình nhớ nhất mỗi khi xa nhà. Mong sau vài cuộc gọi hỏi xem nêm bao nhiêu là vừa, cuối cùng em cũng có thể mời cả nhà ngồi vào bàn để em trổ tài một bữa.",
      "Mười chín tuổi, có bạn đã đi làm, có bạn còn đang cân nhắc xem mình học đúng ngành chưa. Anh chúc em bớt sốt ruột khi nhìn quanh và có một việc mình thích đủ để ngày mai muốn làm tốt hơn hôm nay một chút.",
      "Năm mới, anh chúc em có nhiều cuộc gọi về nhà mở đầu bằng câu “Để con kể cái này vui lắm!” Hôm nào thấy mệt, mong em cũng thoải mái gọi về, chẳng cần đợi đến khi có tin gì hay mới nhấc máy.",
      "Chúc em năm nay vừa được đi khám phá vài nơi mới, vừa có những ngày thong thả về nhà. Mong có hôm em dậy sớm đi chợ cùng người thân, vừa chọn đồ ăn vừa kể hết những chuyện kể qua điện thoại mấy lần vẫn chưa hết.",
      "Tết này, anh chúc em gặp đủ đám bạn cũ. Xa nhau lâu, mỗi đứa có thêm bao nhiêu chuyện riêng, vậy mà vừa ngồi xuống đã kể tiếp được ngay chuyện hôm nào. Mong năm sau cả nhóm vẫn giữ được cái hẹn này.",
      "Tuổi mười chín, anh chúc em sớm có khoản tiền đầu tiên tự mình kiếm được. Dù nhiều hay ít, mong em kịp mua một món mình thích và còn dư chút đỉnh để mời người vẫn hay trả tiền cho em một bữa."
    ]],
    [20, [
      "Tuổi hai mươi, anh chúc em có một chuyến đi mà sau này chỉ cần nghe lại bài hát trên xe là nhớ cả đoạn đường. Mong lúc ấy em vẫn còn liên lạc với mấy đứa đi cùng để gửi bài hát vào nhóm rủ nhau đi tiếp.",
      "Năm mới, anh chúc em gặp người tận tình chỉ bảo, sẵn lòng giải thích cả những điều ai cũng tưởng em đã biết. Mong đến cuối năm, em được nghe chính người ấy nói “Việc này giao cho em là yên tâm rồi!”",
      "Anh chúc em năm nay mạnh dạn gửi đi lá thư xin việc đã sửa bao lần. Mong thư hồi âm bắt đầu bằng lời chúc mừng, và sau một thời gian làm thử, em thấy công việc ấy còn thú vị hơn những gì mình hình dung.",
      "Chúc tuổi hai mươi của em có những buổi sáng bận rộn vì điều mình thích và những buổi chiều thảnh thơi bên người mình quý. Mong lúc có ai rủ đi ăn, em còn đủ thời gian và tiền trong túi để gật đầu ngay.",
      "Tết này, chúc em để dành được khoản đầu tiên cho một dự định của riêng mình. Có thể là chuyến đi xa hay một khóa học. Mong đến ngày tự tay thanh toán, em thấy bao nhiêu lần cân nhắc chi tiêu đều đáng.",
      "Anh chúc em năm nay biến một câu “Sau này em sẽ…” thành chuyện có thật để kể bên mâm cơm Tết sang năm. Nhớ kể cả lần đầu làm hỏng nhé. Đoạn ấy thường vui nhất, nhất là khi cuối cùng mình đã làm được.",
      "Mong tuổi hai mươi của em có vài người bạn cùng nghĩ ra những kế hoạch táo bạo rồi chịu khó bắt tay vào làm. Chúc cả nhóm biết chia việc, biết nhường nhau lúc tranh luận và làm xong vẫn thích đi chơi cùng nhau.",
      "Chúc em năm mới tiến bộ đến mức có thể chỉ cho người khác làm việc mà Tết năm ngoái em còn lóng ngóng. Đến lúc ấy chắc em sẽ biết cách giải thích thật dễ hiểu, vì em còn nhớ mình từng mắc ở chỗ nào.",
      "Tuổi hai mươi, anh chúc em có nhiều dịp cười hết cỡ và có đứa bạn nhanh tay chụp lại đúng lúc ấy. Mai này xem ảnh, mong em nhớ ngay hôm đó vui vì chuyện gì, rồi nhấc máy gọi cho đứa cầm máy năm xưa.",
      "Năm mới, anh chúc em có vài buổi hẹn với chính mình. Tự đi xem bộ phim chẳng ai trong nhóm thích, ghé tiệm sách rồi ăn một món ngon. Mong em thấy đi một mình đôi khi cũng vui, lần sau khỏi phải chờ đủ hội."
    ]],
    [21, [
      "Tết này, tớ chúc cậu có thật nhiều tin vui. Riêng cái tin khiến cậu phải đọc đi đọc lại mấy lần mới dám tin là thật, nhớ gọi tớ nhé. Tớ muốn nghe giọng cậu lúc ấy hơn là đợi đến hôm gặp nhau mới được kể.",
      "Chúc tuổi hai mốt của tụi mình bớt những lần nhắn “để hôm nào” và thêm nhiều lần nhắn “xuống đi, tớ đến rồi”. Cũng chẳng cần đi đâu xa, ngồi ăn ở quán quen rồi đi bộ thêm một vòng là đủ chuyện để cười cả tối.",
      "Năm mới, tớ chúc cậu có người để gọi cả những hôm chẳng có gì vui để kể. Nếu thấy ngại mở lời thì cứ hỏi tớ ăn cơm chưa. Từ câu đấy, hai đứa mình thừa sức nói linh tinh cho đến khi cậu muốn kể chuyện của cậu.",
      "Chúc cậu năm nay được đặt chân đến nơi vẫn để làm hình nền điện thoại. Nhớ nhờ ai đó chụp cho một tấm có cả cậu trong hình nhé. Tớ nghĩ cảm giác tự tay đổi hình nền hôm ấy chắc sẽ thích lắm.",
      "Tớ chúc cậu năm nay kiếm được tiền từ việc mình làm tốt, mua được món đã nằm trong giỏ hàng mấy tháng mà cuối tháng vẫn còn dư. Hôm nào nhận khoản đầu tiên, mình đi ăn mừng nhé. Tiền bữa ấy chia đôi như cũ!",
      "Tớ mong đến Tết sau, khi nhắc lại chuyện đang làm cậu lo hôm nay, hai đứa mình có thể vừa cắn hạt dưa vừa cười “Hồi đấy lo ghê nhỉ!” Còn bây giờ, nếu có phần nào tớ giúp được thì cứ bảo tớ một tiếng.",
      "Hai mốt tuổi, chắc chẳng mấy đứa biết rõ vài năm nữa mình sẽ làm gì. Tớ chúc cậu năm nay thử được một việc vẫn tò mò từ lâu, gặp người chịu chỉ bảo và có ngày đi làm về hào hứng kể “Ê, cái này hợp với tớ thật!”",
      "Cảm ơn cậu vì những lần đang bận vẫn nhớ hỏi tớ “Rồi chuyện hôm nọ sao rồi?” Năm mới, tớ chúc cậu cũng có người nhớ cả những chuyện nhỏ cậu từng kể vu vơ. Riêng chuyện nào cần người nghe ngay thì cứ gọi tớ.",
      "Tết này, tớ lì xì cậu một buổi đi chơi. Cậu chọn ngày, tớ chọn quán, còn chuyện gì để kể thì cứ đến rồi tính. Mong năm nay tụi mình có nhiều dịp nhìn thấy nhau cười hơn là gửi mặt cười qua tin nhắn.",
      "Có một điều tớ mong cho cả hai đứa năm nay. Dù bận đến đâu, hễ có chuyện vui là vẫn nghĩ ngay “Phải kể cho nó mới được!” Chúc cậu có thật nhiều dịp làm điện thoại tớ reo, kể cả lúc tớ đang ngủ trưa."
    ]],
    [25, [
      "Mình chúc bạn năm mới sớm nhận được một tin vui lớn đến mức đọc xong phải gọi ngay về nhà. Mong người bắt máy là người từng nghe bạn kể từ lúc mọi thứ còn là dự định, để hai bên được cùng mừng một phen cho đã.",
      "Chúc bạn năm mới làm việc thuận lợi, được ghi nhận xứng đáng cho cả những hôm ở lại muộn mà ít ai biết. Mong tin vui đến ngay kỳ lương tới, còn những buổi tối sau đó thì bạn được về sớm hơn.",
      "Năm nay, mình chúc bạn sắm được món vẫn ngắm mỗi lần đi ngang qua cửa tiệm. Mong đến lúc trả tiền, bạn thấy vui vì đã tự dành dụm được, mà vẫn yên tâm vì trong tài khoản còn đủ cho những việc bất ngờ.",
      "Mình chúc bạn năm mới gặp được những đồng nghiệp dễ mến. Ngày đầu còn bỡ ngỡ đã nghe “Trưa đi ăn cùng nhé!” Đến khi làm chung một thời gian, mong mọi người vẫn góp ý thẳng thắn và sẵn sàng đỡ việc cho nhau lúc cần.",
      "Chúc bạn năm nay có việc làm ổn định, vài người bạn hợp gu ăn trưa và những buổi tan làm còn kịp ngắm trời chiều. Mong thỉnh thoảng bạn được nhắn về nhà một câu rất vui “Hôm nay con về sớm, để con nấu cơm”.",
      "Năm mới, mong những cuộc hẹn trong nhóm bạn sớm có ngày giờ cụ thể. Chúc cả nhóm thu xếp được chuyến đi mà ai cũng góp mặt, để lần này tấm ảnh chung có đủ người, khỏi phải ghép thêm đứa bận việc vào sau.",
      "Mình chúc bạn năm nay được sống bằng nghề mình thích. Mong những điều đã bỏ công học có dịp đem ra dùng, còn những gì chưa biết thì có người chỉ dẫn. Cuối ngày về, mong bạn vẫn háo hức kể chuyện đi làm.",
      "Tết này, chúc bạn được ngồi thật lâu bên người mình nhớ. Có những chuyện vẫn để dành đến lúc gặp nhau, chỉ vì muốn tận mắt thấy người ấy cười. Mong năm nay bạn có thêm nhiều dịp như thế, kể cả vào ngày thường.",
      "Năm mới, chúc bạn kiếm được nhiều hơn, ngủ ngon hơn và dành được một khoản cho điều mình thích. Mong có ngày bạn đăng ký lớp học hay mua tấm vé đã ngắm từ lâu mà chẳng phải chờ thêm kỳ lương nào nữa.",
      "Xuân này, mình chúc bạn có một buổi hẹn thật vui. Lúc đi còn ngại, lúc về đã muốn nhắn “Mai mình gặp nữa nhé?” Mong sau vài lần gặp, cả hai đủ thoải mái để kể cả những chuyện hơi ngớ ngẩn của mình."
    ]],
    [30, [
      "Chúc bạn năm mới công việc thuận lợi, thu nhập khá hơn và có một kỳ nghỉ đúng nghĩa. Mong đến hôm xếp đồ đi chơi, bạn yên tâm để máy tính ở nhà, còn điện thoại chủ yếu dùng để tìm quán ngon và chụp ảnh.",
      "Năm mới, mình chúc bạn giữ được một lời hẹn với chính mình. Có thể là chuyến đi đã hoãn hai lần, cũng có thể chỉ là một chiều mỗi tuần để vẽ. Mong lần này lịch của bạn có sẵn chỗ cho điều bạn thích.",
      "Xuân này, mong những người bạn ở xa lại ngồi vừa đủ một bàn. Chuyện cũ kể lần thứ mười vẫn có người cười chảy nước mắt. Chúc cả nhóm năm nay gặp nhau thường hơn để còn có thêm chuyện mới mà kể.",
      "Chúc bạn năm nay làm được điều đã ấp ủ bấy lâu. Mong hôm ăn mừng, những người từng ngồi cùng bạn tính tới tính lui từ những ngày đầu đều có mặt. Chắc bữa ấy ai cũng nhớ ít nhất một phen tưởng phải bỏ cuộc.",
      "Mình chúc bạn một năm làm ăn thuận lợi, gặp được người giữ chữ tín và nói chuyện thẳng thắn. Mong đến cuối ngày, việc nào ra việc ấy, bạn còn thời gian ghé chợ nấu món mình thèm rồi ngồi ăn thật thong thả.",
      "Năm mới, chúc bạn có nhiều buổi sáng thức dậy thấy người khỏe khoắn, đầu óc thảnh thơi. Mong thỉnh thoảng bạn kịp pha một ly cà phê, ngồi uống cho hết lúc còn nóng rồi mới bắt đầu nghĩ đến công việc trong ngày.",
      "Chúc bạn năm nay có dịp rủ cả nhà đi chơi xa và vui vẻ nói “Mọi người chọn ngày đi, vé để con lo!” Mong chuyến ấy lịch trình thật thư thả, ai thích dừng đâu thì dừng, về nhà còn nguyên sức để hẹn chuyến sau.",
      "Tết này, chúc bạn được nghỉ ngơi cho đã, gặp lại bạn cũ và có một buổi chiều chẳng cần nhìn đồng hồ. Mong qua Tết rồi, giữa những tuần bận rộn, bạn vẫn giữ được đôi ba buổi như thế cho mình.",
      "Năm mới, chúc bạn có người nhớ cả những điều bạn chỉ buột miệng nói một lần. Như hôm đi làm về muộn, mở nắp nồi lại thấy đúng món mình vừa nhắc hôm qua. Mong bạn cũng có nhiều dịp làm ai đó vui theo cách ấy.",
      "Mình chúc bạn một năm có nhiều niềm vui bất ngờ, như lúc vừa nghĩ đến một người bạn cũ thì điện thoại reo, đúng người ấy gọi. Mong cuộc gọi ấy kết thúc bằng một cái hẹn rõ ngày, rõ quán, cả hai cùng đến được."
    ]],
    [45, [
      "Chúc bạn năm mới công việc hanh thông, nhà cửa ấm êm. Mong bữa cơm tối nào cũng đủ thong thả để mỗi người kể hết chuyện trong ngày, ăn xong vẫn còn muốn ngồi lại với nhau thêm một lúc.",
      "Đầu xuân, chúc cả nhà mạnh khỏe và có thêm nhiều dịp đi chơi cùng nhau. Mong năm nay có vài tấm ảnh gia đình mà người vẫn hay cầm máy cũng được đứng vào giữa, để sau này xem lại thấy đủ từng gương mặt quen.",
      "Chúc bạn năm mới làm ăn có lộc, gặp được người đáng tin để cùng lo những việc lớn. Mong những dự định còn nằm trên giấy sớm thành tin vui, để cả nhà có dịp ngồi lại ăn mừng sau bao tháng cùng nhau tính toán.",
      "Mình chúc bạn năm nay có nhiều bữa cơm đông đủ, kể cả vào một tối giữa tuần chẳng nhân dịp gì. Món ăn cứ đơn giản thôi, ai về trước nấu trước, người về sau vừa đến cửa đã nghe gọi vào ăn cho nóng.",
      "Năm mới, chúc bạn có người san sẻ việc nhà, có đồng nghiệp đỡ đần lúc bận và có thời gian dành cho mình. Mong cuốn sách vẫn nằm ở đầu giường cuối cùng cũng được đọc hết vào một ngày chủ nhật thong thả.",
      "Chúc bạn một năm khỏe mạnh, đi xa được nhiều nơi và có thời gian trở về thăm nhà. Mong mỗi lần về, bạn ở lại được thêm đôi hôm để cùng đi chợ, nấu cơm, hỏi han nhau cả những chuyện nhỏ thường ngày.",
      "Xuân này, chúc bạn được hưởng thành quả sau bao năm làm lụng. Mong đến khi mọi việc đã ổn thỏa, bạn có dịp thực hiện một dự định từng gác lại vì bận lo cho gia đình. Lần này đến lượt cả nhà phụ bạn một tay.",
      "Mừng năm mới, chúc bạn nối lại một cuộc hẹn đã lỡ từ lâu. Có những người chỉ cần gặp lại là mình trẻ ra cả chục tuổi. Mong lần này ngồi với nhau thật lâu, đủ để hỏi cả chuyện bây giờ sau khi đã ôn hết chuyện xưa.",
      "Năm mới, chúc bạn làm ăn phát đạt, khách cũ vẫn tin, khách mới tìm đến. Mong công việc ngày càng ổn định để những hôm trong nhà có việc vui, bạn thu xếp về sớm được mà chẳng phải vừa ăn cơm vừa nghe điện thoại.",
      "Chúc bạn năm nay có dịp đưa cả nhà về thăm chốn cũ, đi lại con đường ngày bé và ghé xem hàng quà năm ấy còn không. Mong những chuyện bạn vẫn kể ở nhà lần này trở thành kỷ niệm chung của cả nhà."
    ]],
    [60, [
      "Kính chúc năm mới dồi dào sức khỏe, gia đình êm ấm. Mong những người thân ở xa có thêm nhiều dịp trở về, mỗi lần về lại ở được lâu hơn đôi chút để cả nhà thong thả hỏi han nhau chuyện làm ăn, chuyện học hành.",
      "Xuân về, kính chúc cả nhà đón nhiều tin lành. Mong bàn trà ngày Tết có vài người bạn cũ ghé chơi, ngồi đến chiều vẫn còn chuyện kể. Qua Tết, mong những cuộc gặp thân tình ấy thành cái hẹn thường xuyên.",
      "Kính chúc một năm an khang, mọi việc thuận lòng. Mong Tết này, người vẫn lo toan cho cả nhà cũng được cả nhà chăm chút, có hôm thong thả đi chơi, lúc trở về đã thấy mâm cơm tươm tất chờ sẵn.",
      "Năm mới, kính chúc sức khỏe dồi dào để thực hiện chuyến đi đã dự tính từ lâu. Mong có bạn đồng hành hợp ý, đi đường thuận lợi, đến nơi được thảnh thơi ngắm cảnh và trở về với thật nhiều chuyện vui.",
      "Kính chúc một mùa xuân ấm áp bên gia đình. Mong năm nay công việc ổn thỏa, có thêm nhiều buổi sáng thong thả chăm cây, pha trà và ngồi chuyện trò cùng người thân trước khi mỗi người bắt đầu một ngày mới.",
      "Mừng xuân mới, kính chúc gia đình hòa thuận, làm ăn tấn tới. Mong qua ba ngày Tết, trong nhà vẫn rộn rã tiếng cười như sáng mùng Một. Việc lớn có người cùng bàn, việc nhỏ có người cùng làm, ai nấy đều yên tâm.",
      "Kính chúc năm mới bình an, vơi bớt lo toan. Mong năm nay có dịp trở lại với thú vui đã gác lại vì bận rộn, gặp thêm vài người cùng sở thích để mỗi tuần đều có một buổi hẹn mà mình mong chờ.",
      "Đón xuân Đinh Mùi, kính chúc cả nhà mạnh khỏe, đi xa về gần đều bình an. Mong những cuộc gọi từ người thân ở xa ngày một nhiều, khi thì báo tin vui, khi chỉ để hỏi hôm nay nhà mình ăn món gì.",
      "Đầu năm, kính chúc công việc hanh thông, gặp được nhiều bạn quý. Mong những việc đã dày công vun đắp nay có kết quả tốt đẹp, để khi nhìn lại một năm, cả nhà vừa mừng cho công việc vừa vui vì có thời gian bên nhau.",
      "Xuân này, kính chúc cả nhà an vui. Mong có nhiều bữa cơm sum họp thật đông, phải kê thêm bàn, lấy thêm bát. Vui nhất là lúc vừa định hỏi thăm người ở xa thì đã nghe tiếng chào ngay ngoài cửa."
    ]],
    [120, [
      "Đầu xuân, kính chúc sức khỏe dồi dào, ăn ngon, ngủ yên. Mong con cháu thường về thăm, hôm thì mang theo món ngon, hôm chỉ ghé ngồi trò chuyện. Cứ thế, ngày thường trong nhà cũng vui như mấy ngày Tết.",
      "Kính chúc năm mới an khang, phúc lộc đầy nhà. Mong bên ấm trà thơm, con cháu lại được nghe kể chuyện những cái Tết ngày xưa, từ buổi đi chợ cuối năm đến đêm cả nhà thay nhau thức canh nồi bánh.",
      "Mừng xuân mới, kính chúc mỗi ngày đều được thảnh thơi. Sáng có nắng bên thềm, chiều có bạn ghé chơi, tối có cả nhà quây quần. Mong những niềm vui giản dị ấy theo suốt cả năm, từ mùa xuân này sang mùa xuân tới.",
      "Kính chúc năm mới thân khỏe, tâm an. Mong nhà mình luôn thuận hòa, con cháu làm ăn yên ổn, học hành tiến bộ. Mỗi lần cả nhà ngồi vào mâm cơm lại có thêm một chuyện vui để kể, một dịp mừng để hẹn nhau về.",
      "Xuân Đinh Mùi, kính chúc phúc thọ an khang, gia đình trên thuận dưới hòa. Mong con cháu dù làm ăn gần nhà hay đi xa đều bình an, thường ghé thăm để cùng ăn bữa cơm, uống chén trà và hỏi han sức khỏe.",
      "Kính chúc một mùa xuân vui vẻ bên những người thân yêu. Mong năm nay có dịp gặp lại bạn hiền, cùng nhắc chuyện Tết thuở còn thơ. Chuyện cũ đã nghe bao lần, gặp đúng người kể lại vẫn vui như mới hôm qua.",
      "Năm mới, kính chúc thật nhiều sức khỏe để mỗi độ xuân về, cả nhà lại cùng đi chợ hoa, chọn cành đẹp nhất mang về đón Tết. Mong hoa nở vừa đúng sáng mùng Một, lúc con cháu về đông đủ mừng tuổi.",
      "Kính chúc năm mới bình an, tuổi mới thêm vui. Mong sáng nào cũng có tiếng hỏi thăm, chiều nào cũng có người thân ghé chuyện trò. Những hôm con cháu bận ở xa, mong vẫn được nghe giọng nhau qua điện thoại.",
      "Mừng xuân Đinh Mùi, kính chúc phúc thọ dài lâu. Mong cả nhà lại có dịp quây quần xem ảnh cũ, kể cho con cháu nghe chuyện ngày xưa, rồi cùng chụp thêm một tấm thật đông đủ để dành đến Tết sang năm.",
      "Đầu xuân, kính chúc sức khỏe dồi dào, lòng luôn thanh thản. Mong cây trong vườn sai trái, hoa trước hiên nở đẹp. Đến mùa quả chín, con cháu lại về đông, cùng hái rồi chia nhau mang về làm quà."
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

  // The sender speaks as "em" to both older siblings. Let the reader choose
  // the form of address instead of guessing it from a name or age.
  const sibling = {
    bodies: [
      "Tết này, em chúc {kin} có nhiều thời gian cho những việc vẫn hay để dành đến lúc rảnh. Mong năm nay, khi có người hỏi cuối tuần làm gì, {kin} đã có sẵn một kế hoạch thật vui cho mình.",
      "Năm mới, em chúc {kin} thật khỏe và gặp nhiều người tử tế. Mong những lúc {kin} cần một lời khuyên cũng có người ngồi nghe thật kỹ, như cách {kin} vẫn dành thời gian cho người khác.",
      "Em chúc {kin} một mùa xuân thong thả. Có hôm dậy muộn một chút, nhâm nhi ly cà phê đến tận giọt cuối rồi mới tính chuyện đi đâu. Mấy ngày như thế, mong cả năm còn nhiều.",
      "Mừng năm mới, em chúc {kin} sớm làm được điều đã ấp ủ. Ngày nhận tin vui, dù là chuyện lớn hay nhỏ, cho em được góp một tiếng reo và mời {kin} một bữa thật ngon nhé!",
      "Đầu năm, em mong {kin} luôn thấy yên lòng với con đường mình chọn. Những đoạn khó đi, chúc {kin} gặp được người chỉ lối. Những đoạn đẹp, mong {kin} có thời gian dừng lại ngắm.",
      "Em chúc {kin} một năm có nhiều cuộc hẹn vui, nhiều chuyến về nhà đúng bữa cơm và cả những buổi tối chẳng cần vội đi đâu. Tết này, em mong được ngồi nghe {kin} kể chuyện năm qua."
    ],
    endings: [
      "Em mời {kin} {name} cùng ngắm pháo hoa đầu năm nhé!",
      "Em dành tặng {kin} {name} một trời pháo hoa mừng xuân.",
      "Mời {kin} {name} đón giao thừa cùng em dưới trời pháo hoa!"
    ]
  };
  const relationships = new Map([
    ["friend", {
      bodies: [
        "Tết này, tớ chúc cậu có thật nhiều tin vui để vừa nhận được đã muốn gọi cho tớ ngay. Còn hôm nào chỉ muốn ngồi ăn một bát mì rồi than thở đủ chuyện, cứ gọi nhé. Tớ cũng thích những hôm ấy.",
        "Chúc cậu năm nay có đủ can đảm thử một việc từng khiến cậu chần chừ. Nếu cần ai đi cùng buổi đầu tiên, nhớ rủ tớ. Tớ có thể chẳng biết làm gì ngoài vỗ tay, nhưng khoản ấy thì tớ giỏi!",
        "Có cậu làm bạn, những chuyện vụn vặt trong ngày cũng thành chuyện đáng kể. Năm mới, tớ chúc cậu nhiều ngày vui đến mức hai đứa phải hẹn nhau cả buổi mới kể cho hết.",
        "Năm nay mình bớt nói “hôm nào đi” và chốt hẳn một ngày nhé. Tớ chúc cậu có sức khỏe, có tiền để dành và có cả những chuyến đi mà mấy năm sau nhắc lại, hai đứa vẫn cười đau bụng.",
        "Tớ thích cái cảm giác nhắn cho cậu một câu chẳng đầu chẳng cuối mà cậu vẫn hiểu. Mong năm mới cậu luôn được ở bên những người khiến cậu thấy thoải mái như thế, kể cả những lúc chẳng muốn nói gì.",
        "Tết đến, tớ chỉ mong cậu bớt nghiêm khắc với mình một chút. Hôm nào thấy bản thân chưa làm được gì ra trò, cứ hỏi tớ. Tớ có cả một danh sách những điều ở cậu mà tớ rất tự hào."
      ],
      endings: [
        "{name} ơi, ra đây ngắm pháo hoa với tớ nào!",
        "Chỗ đẹp nhất để xem pháo hoa, tớ giữ cho {name} rồi đấy!",
        "Cùng ước một điều lúc pháo hoa nở nhé, {name}!"
      ]
    }],
    ["classmate", {
      bodies: [
        "Nhắc đến lớp mình, tớ hay nghĩ đến mấy phút ra chơi ngắn ngủi mà chuyện gì cũng kịp kể. Năm mới, chúc cậu giữ được niềm vui gặp bạn mỗi ngày và sự háo hức mỗi khi học được điều hay.",
        "Năm mới, tớ chúc cậu gặp nhiều điều thú vị đến mức muốn tự tìm hiểu thêm dù chẳng có bài kiểm tra nào cả. Hôm nào tìm ra điều gì hay, nhớ giảng lại cho đứa bạn cùng lớp này với nhé!",
        "Có những bài học rồi sẽ quên, nhưng tiếng cười của cả lớp thì dễ nhớ thật lâu. Tết này, tớ chúc cậu đi đâu cũng gặp được những người bạn khiến một ngày bình thường trở nên đáng nhớ.",
        "Tớ chúc cậu một năm dám giơ tay cả khi chưa chắc câu trả lời. Mong lúc cậu thử một điều mới, luôn có ai đó bên cạnh sẵn lòng kéo ghế bảo “ngồi đây, tụi mình cùng làm”.",
        "Mong năm nay cậu có nhiều khoảnh khắc vui như lúc loay hoay mãi rồi tự giải được một bài khó. Tớ chúc cậu cứ tò mò, cứ thử, và nhớ dành cho mình cả những giờ ra chơi thật dài.",
        "Tết này, chúc cậu có dịp lật lại vài tấm ảnh của lớp rồi bật cười vì một chi tiết trước giờ chẳng để ý. Mong năm nay lớp mình còn có dịp đứng sát vào nhau, chen cho đủ mặt trong một khung hình."
      ],
      endings: [
        "Tết đến rồi, {name} ơi. Đi xem pháo hoa với tớ nhé!",
        "Tặng {name} một bầu trời pháo hoa rực rỡ như ngày hội trường!",
        "{name} ơi, mình cùng đếm ngược chờ pháo hoa nhé!"
      ]
    }],
    ["colleague", {
      bodies: [
        "Chúc bạn năm mới có nhiều ngày tan làm đúng giờ, khi trời vẫn còn sáng và quán quen vẫn còn bàn. Mong công sức bạn bỏ ra được ghi nhận, cả những phần việc ít ai nhìn thấy.",
        "Mình chúc bạn năm nay được làm một việc mà khi kể với người nhà, mắt bạn sáng lên vì thích. Mong bên cạnh bạn luôn có đồng đội biết lắng nghe và sẵn lòng chia nhau những lúc bận.",
        "Đầu năm, chúc bạn mở hộp thư ra gặp tin vui, bước vào cuộc họp gặp người hiểu ý. Mong những ý tưởng bạn đã dành nhiều tâm sức được trao cơ hội để thành hình.",
        "Tết này, mong bạn yên tâm gác việc lại, ăn cơm cùng nhà và ngủ một giấc thật ngon. Mình chúc năm mới lịch làm việc của bạn vẫn còn chỗ cho những điều bạn yêu thích ngoài giờ.",
        "Có đồng nghiệp để cùng nghĩ cách gỡ một việc khó là điều rất đáng quý. Năm mới, mình chúc bạn có nhiều cộng sự như thế và nhiều lần được nói với nhau rằng “mình làm được rồi”.",
        "Chúc bạn một năm có thêm những bước tiến đúng như mình mong đợi. Có người tin tưởng giao việc mới, có thời gian học điều mình còn thiếu, có cả những buổi trưa thong thả ngồi ăn cùng đồng nghiệp."
      ],
      endings: [
        "Tạm khép lịch làm việc, mời {name} cùng ngắm pháo hoa!",
        "Mừng năm mới, {name}! Cùng xem pháo hoa với mình nhé.",
        "Mời {name} đón một năm nhiều tin vui dưới trời pháo hoa."
      ]
    }],
    ["brother", sibling],
    ["sister", sibling],
    ["younger", {
      bodies: [
        "Tết này, anh chúc em có đủ can đảm để thử điều em vẫn hay kể bằng hai chữ “giá mà”. Cứ bắt đầu từ một việc nhỏ thôi. Hôm nào làm được, nhớ báo anh để anh còn mời em ăn mừng nhé!",
        "Anh chúc em năm mới thật khỏe, đi đâu cũng gặp người tử tế. Có hôm nào thấy mọi chuyện hơi khó, em cứ gọi anh. Anh có thể chưa biết cách gỡ, nhưng lúc nào cũng sẵn lòng nghe em kể.",
        "Năm mới, anh mong em bớt sốt ruột khi nhìn bạn bè đi xa. Em cứ đi theo nhịp của mình. Có những việc hồi đầu năm em còn thấy khó, đến cuối năm ngoảnh lại đã làm được từ bao giờ.",
        "Chúc em năm nay có nhiều chuyện vui đến mức vừa về tới nhà đã muốn kể ngay. Anh mong trong những chuyện ấy có cả một chuyến đi em tự lên kế hoạch, đến nơi em đã muốn ghé từ lâu.",
        "Tết đến, anh mong em dành cho mình vài ngày thật thảnh thơi. Ngủ một giấc cho đã, ăn món em thích rồi ngồi thật lâu bên những người em thương. Sang năm mới, mình lại cùng cố gắng nhé!",
        "Có những điều em làm được mà chính em lại thấy bình thường. Anh mong năm nay, mỗi lần vượt qua một việc khó, em nhớ dừng lại một chút và tự khen mình. Em xứng đáng được nghe lời ấy."
      ],
      endings: [
        "{name} ơi, ra đây ngắm pháo hoa cùng anh nhé!",
        "Anh dành tặng em cả một trời pháo hoa, {name} ạ!",
        "Đến giao thừa rồi, {name} ơi. Anh em mình cùng đón năm mới nhé!"
      ]
    }],
    ["love", {
      bodies: [
        "Điều mình mong cho hai đứa trong năm mới giản dị lắm. Có thêm nhiều bữa tối ăn cùng nhau, những đoạn đường được đi chậm lại và những lần vừa quay sang đã thấy người kia mỉm cười.",
        "Tết này, mình chúc người mình thương có một năm thật dịu dàng. Những hôm ngoài kia nhiều chuyện quá, mong khi ở bên nhau, hai đứa có thể yên lặng một lúc mà vẫn thấy được vỗ về.",
        "Mình mong năm nay hai đứa được cùng nhau làm vài điều lần đầu tiên. Thử một món lạ, đi một con đường mới, trồng một chậu cây nhỏ rồi mỗi sáng lại tranh nhau xem đã nhú thêm lá nào chưa.",
        "Có những lúc giữa một ngày rất bình thường, mình bỗng nghĩ “giá mà có người ấy ở đây”. Năm mới, mong những lúc như thế, mình chỉ cần quay sang là đã có thể nắm lấy tay nhau.",
        "Chúc người mình thương năm nay có đủ thời gian theo đuổi ước mơ riêng. Mình mong được nghe kể cả những bước đầu vụng về và được có mặt vào ngày điều ấy trở thành sự thật.",
        "Thêm một mùa xuân, mình mong hai đứa vẫn tò mò về một ngày của nhau. Dù ngày ấy chỉ có một cơn mưa bất chợt hay một bữa trưa ngon, mình vẫn muốn nghe kể đến tận cuối."
      ],
      endings: [
        "{name} ơi, cùng mình ngắm chùm pháo hoa đầu tiên nhé!",
        "Gửi {name} một cái ôm dưới trời pháo hoa giao thừa.",
        "Mình cùng đón năm mới dưới trời pháo hoa nhé, {name}!"
      ]
    }],
    ["family", {
      bodies: [
        "Tết này, Nguyên chúc nhà mình ai cũng khỏe, đi đâu cũng bình an. Mong năm nay nhiều bữa cơm phải kê thêm ghế vì đông đủ, ăn xong rồi vẫn ngồi mãi ở bàn vì còn bao nhiêu chuyện để kể.",
        "Điều Nguyên mong nhất trong năm mới là nhà mình có thêm nhiều ngày bình thường mà vui như Tết. Sáng có tiếng gọi nhau dậy ăn, chiều có người nhắn “sắp về rồi, chờ cơm nhé”.",
        "Năm mới, Nguyên chúc cả nhà có thật nhiều dịp chụp ảnh chung. Mong lần nào mở album ra cũng thấy thêm một tấm có đủ mặt mọi người, kể cả người thường đứng sau máy ảnh.",
        "Tết này, Nguyên chúc nhà mình luôn có thời gian dành cho nhau. Người ở xa có ngày về thăm, người ở gần thường ghé qua, người hay lo cho cả nhà cũng được nghỉ ngơi và chiều chuộng.",
        "Mừng xuân mới, Nguyên mong mọi người trong nhà đều khỏe mạnh, mỗi người đều có một niềm vui riêng để đem về kể. Còn lúc có chuyện phải lo, mong nhà mình cứ quây lại cùng bàn như thế.",
        "Nguyên chúc cả nhà năm mới an vui, trong bếp lúc nào cũng có món ai đó thích. Mong năm nay mình được học thêm vài món nhà mình hay nấu, để đi xa vẫn có thể tự làm một bữa cơm quen."
      ],
      endings: [
        "Mời {name} cùng cả nhà ngắm pháo hoa đón Tết!",
        "Nguyên gửi tặng {name} một trời pháo hoa đầu xuân.",
        "Cùng đón giao thừa dưới trời pháo hoa với gia đình mình nhé, {name}!"
      ]
    }],
    ["reunion", {
      bodies: [
        "Lâu rồi mình chưa gặp nhau. Tết này, mình chúc bạn ở nơi nào cũng có người thân bên cạnh, có những ngày vui để nhớ. Nếu có dịp ngồi lại, mình muốn nghe dạo này bạn thích làm gì nhất.",
        "Có những người lâu lắm mới gặp mà chỉ cần nghe tiếng cười là thấy thân quen như cũ. Năm mới, mình chúc bạn thật nhiều bình an. Mong năm nay hai đứa có dịp thử xem câu ấy đúng đến đâu.",
        "Tết là dịp hay để bắt đầu lại một cuộc trò chuyện đã ngắt quãng. Mình chúc bạn một năm nhẹ lòng, đủ đầy và có nhiều chuyện vui. Khi nào tiện, nhắn mình vài dòng kể chuyện bạn nhé.",
        "Nếu gặp nhau bây giờ, chắc hai đứa phải gọi thêm một lượt nước mới kể hết những chuyện đã bỏ lỡ. Chúc bạn năm mới mạnh khỏe, làm được điều mình mong và sớm có một buổi thật rảnh.",
        "Đã lâu mình chưa hỏi thăm nhau, nên nhân dịp đầu năm, mình gửi bạn lời chúc này. Mong những điều từng khiến bạn bận lòng đã dịu đi, và phía trước là những ngày bạn thấy háo hức khi thức dậy.",
        "Lâu rồi chẳng biết bạn còn giữ những sở thích ngày trước hay đã mê một điều gì mới. Năm nay, chúc bạn có nhiều thời gian cho điều ấy. Mong có dịp gặp để mình được nghe bạn say sưa kể lại."
      ],
      endings: [
        "Hẹn gặp lại nhé, {name}. Giờ mình cùng ngắm pháo hoa nào!",
        "Dù ở đâu, mời {name} cùng mình đón năm mới dưới trời pháo hoa.",
        "Gửi {name} một trời pháo hoa thay lời hỏi thăm đầu năm."
      ]
    }]
  ]);

  // One shuffle bag per age band or relationship for this page visit.
  const seen = new Map(), remaining = new Map();
  return function wish(name, age, relation = "") {
    const group = relationships.get(relation);
    const [limit, wishes] = group ? [relation, group.bodies] : groups.find(([max]) => age <= max);
    const endings = group ? group.endings : age > 45 ? formalInvitations : invitations;
    const key = JSON.stringify([limit, age, name.toLocaleLowerCase("vi")]);
    if (!seen.has(key)) {
      if (!remaining.get(limit)?.length) remaining.set(limit, wishes.slice());
      const pool = remaining.get(limit);
      const [body] = pool.splice(Math.floor(Math.random() * pool.length), 1);
      const ending = endings[Math.floor(Math.random() * endings.length)];
      const template = body + "\n\n" + ending;
      seen.set(key, group === sibling ? template.replaceAll("{kin}", relation === "brother" ? "anh" : "chị") : template);
    }
    return seen.get(key).replace("{name}", () => name);
  };
})();
