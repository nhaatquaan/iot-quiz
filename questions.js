// Bộ 240 câu hỏi ôn tập môn Internet of Things (IoT) - Trích xuất từ CAU HOI ON TAP IoT.pdf
// answer: 0 = A, 1 = B, 2 = C, 3 = D

const CLO_GROUPS = [
  { id: "CLO1", title: "Chương 1: Tổng quan & Hệ sinh thái IoT", sub: ["CLO1.1", "CLO1.2", "CLO1.3"] },
  { id: "CLO2", title: "Chương 2: Kiến trúc, Mạng & Giao thức IoT", sub: ["CLO2.1", "CLO2.2", "CLO2.3"] },
  { id: "CLO3", title: "Chương 3: Lập trình, Nền tảng & Hạ tầng Biên/Cloud", sub: ["CLO3.1", "CLO3.2", "CLO3.3", "CLO3.4"] },
  { id: "CLO4", title: "Chương 4: An ninh, Bảo mật & Quy chuẩn IoT", sub: ["CLO4.1", "CLO4.2", "CLO4.3", "CLO4.4"] },
  { id: "CLO5", title: "Chương 5: Thiết kế Phần cứng, Firmware & Tối ưu Hệ thống", sub: ["CLO5.1", "CLO5.2", "CLO5.3", "CLO5.4"] }
];

const QUESTIONS = [
  // ==================== CLO1.1 (1 - 15) ====================
  {
    id: 1, clo: "CLO1.1", group: "CLO1",
    q: "IoT là viết tắt của cụm từ tiếng Anh nào?",
    options: [
      "Internet of Technology",
      "Internet of Things",
      "Internal of Things",
      "Internet of Telecommunication"
    ],
    answer: 1
  },
  {
    id: 2, clo: "CLO1.1", group: "CLO1",
    q: "Ai là người đầu tiên đưa ra thuật ngữ \"Internet of Things\"?",
    options: [
      "Bill Gates",
      "Steve Jobs",
      "Kevin Ashton",
      "John Romkey"
    ],
    answer: 2
  },
  {
    id: 3, clo: "CLO1.1", group: "CLO1",
    q: "Chức năng chính của cảm biến (sensor) trong hệ thống IoT là gì?",
    options: [
      "Thực hiện một hành động vật lý",
      "Xử lý dữ liệu tại chỗ",
      "Thu thập dữ liệu từ môi trường xung quanh",
      "Truyền dữ liệu lên đám mây"
    ],
    answer: 2
  },
  {
    id: 4, clo: "CLO1.1", group: "CLO1",
    q: "Chức năng chính của cơ cấu chấp hành (actuator) trong hệ thống IoT là gì?",
    options: [
      "Thu thập dữ liệu về nhiệt độ",
      "Chuyển đổi tín hiệu điều khiển thành một hành động vật lý",
      "Mã hóa dữ liệu trước khi gửi đi",
      "Phân tích dữ liệu từ cảm biến"
    ],
    answer: 1
  },
  {
    id: 5, clo: "CLO1.1", group: "CLO1",
    q: "Đâu là bộ ba cảm biến phổ biến nhất trong các ứng dụng IoT?",
    options: [
      "Cảm biến nhiệt độ, cảm biến chuyển động, cảm biến khí gas",
      "Cảm biến GPS, camera, microphone",
      "Cảm biến RFID, NFC, cảm biến vân tay",
      "Cảm biến âm thanh, cảm biến áp suất, cảm biến trọng lực"
    ],
    answer: 0
  },
  {
    id: 6, clo: "CLO1.1", group: "CLO1",
    q: "Wi-Fi là công nghệ kết nối thuộc loại mạng nào trong IoT?",
    options: [
      "Mạng cá nhân không dây (WPAN)",
      "Mạng cục bộ không dây (WLAN)",
      "Mạng diện rộng công suất thấp (LPWAN)",
      "Mạng di động (Cellular Network)"
    ],
    answer: 1
  },
  {
    id: 7, clo: "CLO1.1", group: "CLO1",
    q: "Kiến trúc IoT cơ bản nhất gồm 3 lớp. Đâu KHÔNG PHẢI là một trong các lớp đó?",
    options: [
      "Tầng Nhận thức (Perception Layer)",
      "Tầng Mạng (Network Layer)",
      "Tầng Ứng dụng (Application Layer)",
      "Tầng Kinh doanh (Business Layer)"
    ],
    answer: 3
  },
  {
    id: 8, clo: "CLO1.1", group: "CLO1",
    q: "IIoT là viết tắt của cụm từ gì và được ứng dụng chủ yếu trong lĩnh vực nào?",
    options: [
      "Intelligent IoT, ứng dụng trong nhà thông minh",
      "Industrial IoT, ứng dụng trong sản xuất và công nghiệp",
      "Internal IoT, ứng dụng trong mạng nội bộ",
      "Integrated IoT, ứng dụng trong tích hợp hệ thống"
    ],
    answer: 1
  },
  {
    id: 9, clo: "CLO1.1", group: "CLO1",
    q: "Bảo trì dự đoán (Predictive Maintenance) trong công nghiệp có nghĩa là gì?",
    options: [
      "Bảo trì máy móc theo một lịch trình cố định hàng tháng",
      "Sửa chữa máy móc ngay sau khi chúng bị hỏng",
      "Sử dụng dữ liệu để dự đoán thời điểm máy móc có khả năng hỏng và bảo trì trước",
      "Nâng cấp toàn bộ máy móc sau một thời gian sử dụng"
    ],
    answer: 2
  },
  {
    id: 10, clo: "CLO1.1", group: "CLO1",
    q: "Đâu là hai ứng dụng tiêu biểu của IoT trong Thành phố Thông minh (Smart City)?",
    options: [
      "Quản lý giao thông và chiếu sáng thông minh",
      "Chăm sóc sức khỏe từ xa và nông nghiệp chính xác",
      "Mua sắm trực tuyến và giải trí tại nhà",
      "An ninh ngân hàng và quản lý tài chính"
    ],
    answer: 0
  },
  {
    id: 11, clo: "CLO1.1", group: "CLO1",
    q: "IoMT là viết tắt của cụm từ gì?",
    options: [
      "Internet of Mobile Things",
      "Internet of Medical Things",
      "Internet of Machine Things",
      "Internet of Major Things"
    ],
    answer: 1
  },
  {
    id: 12, clo: "CLO1.1", group: "CLO1",
    q: "Vai trò chính của Cổng kết nối (Gateway) trong kiến trúc IoT là gì?",
    options: [
      "Là cảm biến chính của hệ thống",
      "Là thiết bị hiển thị dữ liệu cho người dùng",
      "Là cầu nối trung gian, tổng hợp dữ liệu từ cảm biến và gửi lên Internet",
      "Là máy chủ lưu trữ toàn bộ dữ liệu"
    ],
    answer: 2
  },
  {
    id: 13, clo: "CLO1.1", group: "CLO1",
    q: "Điện toán đám mây (Cloud Computing) đóng vai trò gì trong hầu hết các hệ thống IoT?",
    options: [
      "Là thiết bị kết nối vật lý",
      "Là \"bộ não\" trung tâm để lưu trữ, xử lý và phân tích dữ liệu quy mô lớn",
      "Là một giao thức truyền thông không dây",
      "Là lớp phần cứng của hệ thống"
    ],
    answer: 1
  },
  {
    id: 14, clo: "CLO1.1", group: "CLO1",
    q: "Một trong những rủi ro bảo mật phổ biến và nguy hiểm nhất của các thiết bị IoT giá rẻ là gì?",
    options: [
      "Tiêu thụ quá nhiều năng lượng",
      "Tốc độ kết nối mạng chậm",
      "Sử dụng mật khẩu mặc định, dễ đoán và không thể thay đổi",
      "Kích thước thiết bị quá lớn"
    ],
    answer: 2
  },
  {
    id: 15, clo: "CLO1.1", group: "CLO1",
    q: "\"Matter\" là gì trong lĩnh vực nhà thông minh?",
    options: [
      "Một loại cảm biến đo chất lượng không khí mới",
      "Một nền tảng đám mây của Google",
      "Một chuẩn giao thức kết nối chung được nhiều hãng công nghệ lớn hỗ trợ",
      "Một thuật toán trí tuệ nhân tạo"
    ],
    answer: 2
  },

  // ==================== CLO1.2 (16 - 35) ====================
  {
    id: 16, clo: "CLO1.2", group: "CLO1",
    q: "Sự khác biệt cơ bản nhất giữa Điện toán Đám mây (Cloud) và Điện toán Biên (Edge) là gì?",
    options: [
      "Cloud luôn nhanh hơn Edge",
      "Edge có khả năng lưu trữ lớn hơn Cloud",
      "Cloud xử lý dữ liệu tập trung ở xa, Edge xử lý dữ liệu ngay tại nguồn",
      "Cloud chỉ dùng cho doanh nghiệp, Edge chỉ dùng cho cá nhân"
    ],
    answer: 2
  },
  {
    id: 17, clo: "CLO1.2", group: "CLO1",
    q: "Tại sao giao thức MQTT thường được ưa chuộng hơn HTTP trong các ứng dụng IoT?",
    options: [
      "Vì HTTP kém bảo mật hơn MQTT",
      "Vì MQTT nhẹ, hiệu quả về băng thông và được thiết kế cho mạng không ổn định",
      "Vì HTTP chỉ hoạt động trên máy tính, không hoạt động trên thiết bị IoT",
      "Vì MQTT có tốc độ truyền dữ liệu nhanh hơn hàng nghìn lần"
    ],
    answer: 1
  },
  {
    id: 18, clo: "CLO1.2", group: "CLO1",
    q: "Mối quan hệ cộng sinh giữa IoT, Dữ liệu lớn (Big Data) và Trí tuệ nhân tạo (AI) được mô tả đúng nhất là:",
    options: [
      "Chúng là 3 công nghệ cạnh tranh lẫn nhau",
      "AI tạo ra IoT, IoT tạo ra Big Data",
      "IoT tạo ra Big Data, Big Data là \"nhiên liệu\" cho AI, và AI làm cho IoT thông minh hơn",
      "Big Data chỉ là một tên gọi khác của dữ liệu do IoT tạo ra"
    ],
    answer: 2
  },
  {
    id: 19, clo: "CLO1.2", group: "CLO1",
    q: "So với kiến trúc 3 lớp, kiến trúc IoT 5 lớp bổ sung thêm hai lớp nào?",
    options: [
      "Lớp Mạng và Lớp Ứng dụng",
      "Lớp Xử lý (Middleware) và Lớp Kinh doanh",
      "Lớp Bảo mật và Lớp Dữ liệu",
      "Lớp Phần cứng và Lớp Phần mềm"
    ],
    answer: 1
  },
  {
    id: 20, clo: "CLO1.2", group: "CLO1",
    q: "IoT giúp thực hiện \"Canh tác chính xác\" (Precision Farming) bằng cách nào?",
    options: [
      "Sử dụng các loại máy nông nghiệp có kích thước lớn hơn",
      "Chỉ trồng một loại cây duy nhất trên một diện tích lớn",
      "Dùng cảm biến để thu thập dữ liệu chi tiết, cho phép tưới tiêu và bón phân ở cấp độ vi mô",
      "Canh tác hoàn toàn dựa trên kinh nghiệm truyền thống của người nông dân"
    ],
    answer: 2
  },
  {
    id: 21, clo: "CLO1.2", group: "CLO1",
    q: "Tại sao \"khả năng tương tác\" (interoperability) lại là một thách thức lớn trong IoT?",
    options: [
      "Do chi phí của các cảm biến còn quá cao",
      "Do thiếu kết nối Internet ở nhiều khu vực",
      "Do thị trường bị phân mảnh với nhiều hãng sử dụng các giao thức độc quyền, khiến thiết bị không \"nói chuyện\" được với nhau",
      "Do giới hạn về năng lượng pin của các thiết bị"
    ],
    answer: 2
  },
  {
    id: 22, clo: "CLO1.2", group: "CLO1",
    q: "Vai trò quan trọng nhất của mạng 5G đối với tương lai của IoT là gì?",
    options: [
      "Giúp giảm chi phí sản xuất thiết bị IoT",
      "Giúp tăng thời lượng pin của thiết bị lên nhiều năm",
      "Cung cấp độ trễ cực thấp và băng thông cao, mở đường cho các ứng dụng phức tạp như xe tự hành",
      "Thay thế hoàn toàn công nghệ Wi-Fi trong nhà"
    ],
    answer: 2
  },
  {
    id: 23, clo: "CLO1.2", group: "CLO1",
    q: "Một hệ thống quản lý chất thải thông minh trong thành phố hoạt động dựa trên nguyên tắc nào?",
    options: [
      "Tăng gấp đôi số lượng thùng rác trên đường phố",
      "Yêu cầu xe thu gom rác đi qua tất cả các tuyến đường mỗi ngày",
      "Dùng cảm biến đo độ đầy của thùng rác để tạo ra tuyến đường thu gom tối ưu",
      "Phân loại rác tự động ngay tại thùng rác công cộng"
    ],
    answer: 2
  },
  {
    id: 24, clo: "CLO1.2", group: "CLO1",
    q: "Mối lo ngại lớn nhất về quyền riêng tư trong các ứng dụng nhà thông minh và y tế thông minh là gì?",
    options: [
      "Các thiết bị tiêu thụ quá nhiều điện năng",
      "Tín hiệu Wi-Fi trong nhà bị yếu đi",
      "Việc thu thập một lượng lớn dữ liệu cá nhân cực kỳ nhạy cảm về thói quen và sức khỏe",
      "Các ứng dụng điều khiển quá khó để cài đặt và sử dụng"
    ],
    answer: 2
  },
  {
    id: 25, clo: "CLO1.2", group: "CLO1",
    q: "\"Bảo mật ngay từ khâu thiết kế\" (security-by-design) trong IoT có nghĩa là gì?",
    options: [
      "Cài đặt một phần mềm diệt virus tốt sau khi thiết bị được sản xuất",
      "Tích hợp các yếu tố bảo mật vào sản phẩm ngay từ giai đoạn đầu của quá trình thiết kế",
      "Chỉ tập trung vào việc mã hóa dữ liệu khi nó được lưu trữ trên đám mây",
      "Yêu cầu người dùng cuối phải tự đặt một mật khẩu thật phức tạp"
    ],
    answer: 1
  },
  {
    id: 26, clo: "CLO1.2", group: "CLO1",
    q: "Đâu là đặc điểm của giao thức mạng lưới (mesh network) như Zigbee?",
    options: [
      "Mỗi thiết bị chỉ có thể kết nối trực tiếp với gateway trung tâm",
      "Các thiết bị có thể giao tiếp với nhau để mở rộng phạm vi phủ sóng của mạng",
      "Yêu cầu công suất phát sóng rất cao",
      "Chỉ hoạt động trong phạm vi dưới 1 mét"
    ],
    answer: 1
  },
  {
    id: 27, clo: "CLO1.2", group: "CLO1",
    q: "Lợi tức đầu tư (ROI) của việc triển khai IIoT trong nhà máy sản xuất KHÔNG đến từ yếu tố nào sau đây?",
    options: [
      "Giảm thời gian ngừng hoạt động của máy móc",
      "Tăng chi phí nhân công vận hành",
      "Giảm tỷ lệ sản phẩm lỗi",
      "Tiết kiệm chi phí năng lượng"
    ],
    answer: 1
  },
  {
    id: 28, clo: "CLO1.2", group: "CLO1",
    q: "\"Internet of Bodies\" (IoB) là một nhánh của IoMT, bao gồm các thiết bị nào?",
    options: [
      "Chỉ bao gồm các thiết bị đeo tay như đồng hồ thông minh",
      "Các thiết bị có thể đeo, cấy ghép vào cơ thể hoặc nuốt được",
      "Các robot y tế trong phòng phẫu thuật",
      "Các máy chủ lưu trữ hồ sơ bệnh án điện tử"
    ],
    answer: 1
  },
  {
    id: 29, clo: "CLO1.2", group: "CLO1",
    q: "Tại sao IPv6 lại quan trọng cho sự phát triển của IoT?",
    options: [
      "Vì nó có tốc độ nhanh hơn IPv4",
      "Vì nó cung cấp một không gian địa chỉ gần như vô hạn cho hàng tỷ thiết bị",
      "Vì nó bảo mật hơn IPv4 một cách tuyệt đối",
      "Vì nó tiêu thụ ít năng lượng hơn"
    ],
    answer: 1
  },
  {
    id: 30, clo: "CLO1.2", group: "CLO1",
    q: "Công nghệ Blockchain có thể giúp giải quyết vấn đề nào của IoT?",
    options: [
      "Tăng tốc độ xử lý dữ liệu",
      "Giảm chi phí sản xuất cảm biến",
      "Tăng cường bảo mật, tin cậy và minh bạch cho các giao dịch dữ liệu",
      "Tăng thời lượng pin cho thiết bị"
    ],
    answer: 2
  },
  {
    id: 31, clo: "CLO1.2", group: "CLO1",
    q: "Trong các hệ thống công nghiệp thời gian thực như robot, giao thức nào thường được ưu tiên hơn MQTT do kiến trúc phi tập trung và độ trễ thấp?",
    options: [
      "HTTP",
      "CoAP",
      "DDS",
      "AMQP"
    ],
    answer: 2
  },
  {
    id: 32, clo: "CLO1.2", group: "CLO1",
    q: "Một \"cặp song sinh kỹ thuật số\" (Digital Twin) trong bối cảnh IIoT là gì?",
    options: [
      "Hai cỗ máy vật lý giống hệt nhau hoạt động song song",
      "Một bản sao kỹ thuật số, ảo của một tài sản hoặc quy trình vật lý, được cập nhật dữ liệu thời gian thực",
      "Một phần mềm mô phỏng hoạt động của nhà máy nhưng không có dữ liệu thực",
      "Một kỹ thuật sao lưu dữ liệu từ các cảm biến"
    ],
    answer: 1
  },
  {
    id: 33, clo: "CLO1.2", group: "CLO1",
    q: "Thị giác máy tính (Computer Vision) được ứng dụng trong IIoT để làm gì?",
    options: [
      "Chỉ để ghi lại video an ninh trong nhà máy",
      "Để tự động kiểm tra chất lượng sản phẩm và giám sát an toàn lao động",
      "Để tối ưu hóa giao diện người dùng trên màn hình điều khiển",
      "Để giảm độ sáng của đèn trong nhà máy"
    ],
    answer: 1
  },
  {
    id: 34, clo: "CLO1.2", group: "CLO1",
    q: "Đâu là thách thức lớn khi tích hợp IoT với các hệ thống cũ (Legacy Systems) trong nhà máy?",
    options: [
      "Các hệ thống cũ quá nhanh và mạnh",
      "Các hệ thống cũ không được thiết kế để kết nối mạng và chia sẻ dữ liệu",
      "Các hệ thống cũ quá bảo mật",
      "Các hệ thống cũ tiêu thụ quá ít năng lượng"
    ],
    answer: 1
  },
  {
    id: 35, clo: "CLO1.2", group: "CLO1",
    q: "3V của Dữ liệu lớn (Big Data) do IoT tạo ra là gì?",
    options: [
      "Vision, Voice, Video (Thị giác, Giọng nói, Video)",
      "Volume, Velocity, Variety (Khối lượng, Tốc độ, Đa dạng)",
      "Value, Veracity, Validity (Giá trị, Tin cậy, Hợp lệ)",
      "Virtual, Volatile, Verified (Ảo, Biến đổi, Đã xác minh)"
    ],
    answer: 1
  },

  // ==================== CLO1.3 (36 - 50) ====================
  {
    id: 36, clo: "CLO1.3", group: "CLO1",
    q: "Ngoài lợi ích về kinh tế và tiện nghi, tác động tiêu cực tiềm tàng nào của IoT trên quy mô lớn cần được xã hội quan tâm nhất?",
    options: [
      "Tăng chi phí hóa đơn tiền điện",
      "Các thiết bị điện tử nhanh bị lỗi thời",
      "Nguy cơ mất việc làm hàng loạt, gia tăng khoảng cách số và các vấn đề về quyền riêng tư, giám sát",
      "Gây ra tình trạng nhiễu sóng Wi-Fi và di động"
    ],
    answer: 2
  },
  {
    id: 37, clo: "CLO1.3", group: "CLO1",
    q: "Theo bạn, giữa \"An ninh mạng\" và \"Tiêu chuẩn hóa\", yếu tố nào là rào cản CƠ BẢN HƠN đối với việc người tiêu dùng đại chúng chấp nhận IoT?",
    options: [
      "An ninh mạng, vì nó ảnh hưởng trực tiếp đến sự an toàn và lòng tin của người dùng.",
      "Tiêu chuẩn hóa, vì nó ảnh hưởng đến sự tiện lợi và chi phí khi sử dụng.",
      "Cả hai đều quan trọng như nhau và không thể tách rời.",
      "Không yếu tố nào, rào cản chính là giá thành thiết bị còn cao."
    ],
    answer: 0
  },
  {
    id: 38, clo: "CLO1.3", group: "CLO1",
    q: "Trong một hệ thống tưới tiêu thông minh cho một trang trại ở vùng sâu vùng xa, công nghệ kết nối nào giữa cảm biến và gateway là phù hợp nhất?",
    options: [
      "Wi-Fi",
      "Bluetooth",
      "LoRaWAN",
      "5G"
    ],
    answer: 2
  },
  {
    id: 39, clo: "CLO1.3", group: "CLO1",
    q: "Về mặt đạo đức, ai nên được coi là chủ sở hữu chính của dữ liệu sức khỏe do thiết bị IoMT thu thập?",
    options: [
      "Bệnh viện hoặc bác sĩ điều trị",
      "Công ty sản xuất thiết bị IoMT",
      "Công ty bảo hiểm sức khỏe",
      "Chính bệnh nhân"
    ],
    answer: 3
  },
  {
    id: 40, clo: "CLO1.3", group: "CLO1",
    q: "\"Điện toán biên sẽ thay thế hoàn toàn điện toán đám mây trong tương lai của IoT\". Nhận định này đúng hay sai?",
    options: [
      "Đúng, vì Điện toán biên nhanh và bảo mật hơn.",
      "Sai, vì chúng là hai thành phần bổ sung cho nhau trong một kiến trúc lai.",
      "Đúng, vì chi phí cho Điện toán biên rẻ hơn rất nhiều.",
      "Sai, vì Điện toán đám mây có thể xử lý mọi tác vụ mà không cần Điện toán biên."
    ],
    answer: 1
  },
  {
    id: 41, clo: "CLO1.3", group: "CLO1",
    q: "Vai trò quan trọng nhất của chính phủ trong việc thúc đẩy sự phát triển IoT là gì?",
    options: [
      "Tự sản xuất và bán tất cả các thiết bị IoT",
      "Xây dựng khung pháp lý và tiêu chuẩn về an ninh mạng, quyền riêng tư, đồng thời đầu tư vào hạ tầng số",
      "Cung cấp kết nối Internet miễn phí cho tất cả mọi người",
      "Cấm nhập khẩu các thiết bị IoT từ nước ngoài"
    ],
    answer: 1
  },
  {
    id: 42, clo: "CLO1.3", group: "CLO1",
    q: "Nếu là CTO của một công ty logistics, sáng kiến IoT nào sau đây sẽ mang lại hiệu quả tức thời và rõ rệt nhất?",
    options: [
      "Lắp đặt máy pha cà phê thông minh trong văn phòng",
      "Trang bị đồng hồ thông minh cho tất cả nhân viên",
      "Gắn thiết bị theo dõi GPS và cảm biến lên các xe tải và container",
      "Xây dựng một ứng dụng mạng xã hội nội bộ"
    ],
    answer: 2
  },
  {
    id: 43, clo: "CLO1.3", group: "CLO1",
    q: "Phản biện nào là hợp lý nhất cho nhận định: \"IoT sẽ tạo ra nhiều dữ liệu rác hơn là dữ liệu hữu ích\"?",
    options: [
      "Nhận định này hoàn toàn đúng, không thể phản biện.",
      "Giá trị của IoT không nằm ở dữ liệu thô, mà ở thông tin chi tiết được chắt lọc từ nó thông qua AI và phân tích dữ liệu.",
      "Dữ liệu rác có thể được bán để kiếm thêm lợi nhuận.",
      "Tất cả dữ liệu do cảm biến tạo ra đều hữu ích."
    ],
    answer: 1
  },
  {
    id: 44, clo: "CLO1.3", group: "CLO1",
    q: "Sự cân bằng giữa tiện nghi và quyền riêng tư trong nhà thông minh được mô tả chính xác nhất là:",
    options: [
      "Không có sự đánh đổi nào, chúng ta có thể có cả hai một cách tuyệt đối.",
      "Đây là một sự đánh đổi có thật, đòi hỏi sự minh bạch từ nhà sản xuất và sự lựa chọn có ý thức từ người dùng.",
      "Quyền riêng tư không quan trọng bằng sự tiện nghi.",
      "Sự tiện nghi chỉ là ảo, không có thật."
    ],
    answer: 1
  },
  {
    id: 45, clo: "CLO1.3", group: "CLO1",
    q: "Tác động tiêu cực tiềm tàng của IoT đối với môi trường là gì?",
    options: [
      "Gây ra ô nhiễm tiếng ồn",
      "Tạo ra một lượng lớn rác thải điện tử (e-waste) và tiêu thụ nhiều năng lượng ở các trung tâm dữ liệu",
      "Làm giảm đa dạng sinh học",
      "Gây ra hiệu ứng nhà kính trực tiếp"
    ],
    answer: 1
  },
  {
    id: 46, clo: "CLO1.3", group: "CLO1",
    q: "Rủi ro lớn nhất khi một quốc gia phụ thuộc vào các nền tảng và thiết bị IoT của nước ngoài trong các lĩnh vực quan trọng là gì?",
    options: [
      "Giá thiết bị có thể tăng cao",
      "Rủi ro về an ninh quốc gia, gián điệp và bị phụ thuộc về công nghệ",
      "Hướng dẫn sử dụng không có tiếng bản địa",
      "Thời gian bảo hành ngắn"
    ],
    answer: 1
  },
  {
    id: 47, clo: "CLO1.3", group: "CLO1",
    q: "Để cải thiện an toàn cho công nhân xây dựng, giải pháp IoT nào sau đây là hiệu quả nhất?",
    options: [
      "Lắp camera giám sát toàn bộ công trường",
      "Trang bị cho mỗi công nhân mũ bảo hiểm và thiết bị đeo thông minh có khả năng phát hiện ngã và gửi cảnh báo SOS",
      "Phát cho mỗi công nhân một chiếc điện thoại thông minh",
      "Sử dụng drone để giao vật liệu xây dựng"
    ],
    answer: 1
  },
  {
    id: 48, clo: "CLO1.3", group: "CLO1",
    q: "Điều gì mô tả đúng nhất về tương lai của các hệ sinh thái nhà thông minh?",
    options: [
      "Sẽ chỉ có một công ty duy nhất thống trị toàn bộ thị trường.",
      "Sẽ có một chuẩn mở chung (như Matter) làm nền tảng, nhưng các hãng lớn vẫn cạnh tranh bằng các dịch vụ giá trị gia tăng.",
      "Thị trường sẽ ngày càng phân mảnh hơn với hàng trăm giao thức không tương thích.",
      "Công nghệ nhà thông minh sẽ không phát triển thêm."
    ],
    answer: 1
  },
  {
    id: 49, clo: "CLO1.3", group: "CLO1",
    q: "Thách thức lớn nhất trong việc hiện thực hóa một thế giới IoT thông minh toàn diện được cho là:",
    options: [
      "Công nghệ (tốc độ mạng, sức mạnh xử lý)",
      "Con người và xã hội (lòng tin, pháp lý, chấp nhận sự thay đổi)",
      "Chi phí sản xuất cảm biến",
      "Nguồn cung năng lượng"
    ],
    answer: 1
  },
  {
    id: 50, clo: "CLO1.3", group: "CLO1",
    q: "Ứng dụng IoT nào sau đây có tiềm năng tạo ra sự đột phá lớn nhất cho sức khỏe con người trong tương lai?",
    options: [
      "Máy đếm bước chân thông minh",
      "Cân điện tử kết nối Wi-Fi",
      "Hệ thống giám sát sức khỏe liên tục bằng cảm biến sinh học, kết hợp AI để phòng bệnh cá nhân hóa",
      "Hộp đựng thuốc thông minh nhắc uống thuốc"
    ],
    answer: 2
  },

  // ==================== CLO2.1 (51 - 69) ====================
  {
    id: 51, clo: "CLO2.1", group: "CLO2",
    q: "Kiến trúc IoT 3 lớp cơ bản bao gồm những lớp nào?",
    options: [
      "Lớp Vật lý (Thiết bị), Lớp Mạng và Lớp Ứng dụng.",
      "Lớp Thiết bị, Lớp Xử lý Dữ liệu và Lớp Kinh doanh.",
      "Lớp Mạng, Lớp Middleware và Lớp Ứng dụng.",
      "Lớp Cảm biến, Lớp Gateway và Lớp Đám mây."
    ],
    answer: 0
  },
  {
    id: 52, clo: "CLO2.1", group: "CLO2",
    q: "Chức năng chính của Lớp Nhận thức/Thiết bị là gì?",
    options: [
      "Chỉ phân tích dữ liệu nhận được từ đám mây.",
      "Thu thập dữ liệu từ môi trường vật lý và thực hiện các hành động vật lý.",
      "Chỉ truyền dữ liệu lên mạng Internet.",
      "Quản lý các quy trình kinh doanh của hệ thống."
    ],
    answer: 1
  },
  {
    id: 53, clo: "CLO2.1", group: "CLO2",
    q: "Hai công nghệ mạng tầm ngắn (WPAN) nào sau đây phổ biến nhất trong lĩnh vực nhà thông minh?",
    options: [
      "4G và 5G.",
      "LoRaWAN và NB-IoT.",
      "Zigbee và Z-Wave.",
      "Wi-Fi và Ethernet."
    ],
    answer: 2
  },
  {
    id: 54, clo: "CLO2.1", group: "CLO2",
    q: "LPWAN là viết tắt của cụm từ gì và nó được thiết kế để giải quyết vấn đề gì?",
    options: [
      "Local Power Wide Area Network - Kết nối tầm gần, công suất cao.",
      "Low Power Wide Area Network - Kết nối tầm xa, công suất thấp, pin lâu dài.",
      "Long Protocol Wide Area Network - Giao thức phức tạp cho mạng diện rộng.",
      "Low Protocol Wide Area Network - Giao thức đơn giản cho mạng diện rộng."
    ],
    answer: 1
  },
  {
    id: 55, clo: "CLO2.1", group: "CLO2",
    q: "Giao thức MQTT hoạt động theo mô hình nào?",
    options: [
      "Client-Server (Yêu cầu/Phản hồi).",
      "Peer-to-Peer (Ngang hàng).",
      "Publish/Subscribe (Xuất bản/Đăng ký).",
      "Master-Slave (Chủ/Tớ)."
    ],
    answer: 2
  },
  {
    id: 56, clo: "CLO2.1", group: "CLO2",
    q: "Thành phần trung tâm trong mô hình của MQTT, có nhiệm vụ nhận và phân phối tin nhắn, được gọi là gì?",
    options: [
      "Client (Máy khách).",
      "Publisher (Người xuất bản).",
      "Subscriber (Người đăng ký).",
      "Broker (Trình truyền tải)."
    ],
    answer: 3
  },
  {
    id: 57, clo: "CLO2.1", group: "CLO2",
    q: "CoAP được coi là phiên bản \"nhẹ\" của giao thức nào sau đây?",
    options: [
      "FTP.",
      "HTTP.",
      "TCP.",
      "AMQP."
    ],
    answer: 1
  },
  {
    id: 58, clo: "CLO2.1", group: "CLO2",
    q: "Vai trò quan trọng nhất của điện toán đám mây trong hệ sinh thái IoT là gì?",
    options: [
      "Cung cấp kết nối Internet cho các thiết bị.",
      "Sản xuất các thiết bị cảm biến.",
      "Cung cấp khả năng lưu trữ, xử lý dữ liệu quy mô lớn và các dịch vụ phân tích nâng cao.",
      "Thiết kế giao diện người dùng cho ứng dụng di động."
    ],
    answer: 2
  },
  {
    id: 59, clo: "CLO2.1", group: "CLO2",
    q: "Đâu là hai nhà cung cấp nền tảng đám mây IoT hàng đầu thế giới?",
    options: [
      "Facebook và Google.",
      "Apple và Samsung.",
      "Amazon Web Services (AWS) và Microsoft Azure.",
      "VNPT và Viettel."
    ],
    answer: 2
  },
  {
    id: 60, clo: "CLO2.1", group: "CLO2",
    q: "Thiết bị nào sau đây là một ví dụ về Thiết bị chấp hành (Actuator)?",
    options: [
      "Cảm biến nhiệt độ.",
      "Camera an ninh.",
      "Van nước thông minh có thể đóng/mở từ xa.",
      "Micro thu âm."
    ],
    answer: 2
  },
  {
    id: 61, clo: "CLO2.1", group: "CLO2",
    q: "Trong kiến trúc 5 lớp, lớp nào chịu trách nhiệm tích hợp dữ liệu IoT vào các quy trình vận hành và chiến lược của doanh nghiệp?",
    options: [
      "Lớp Ứng dụng.",
      "Lớp Xử lý.",
      "Lớp Mạng.",
      "Lớp Kinh doanh."
    ],
    answer: 3
  },
  {
    id: 62, clo: "CLO2.1", group: "CLO2",
    q: "Wi-Fi HaLow (IEEE 802.11ah) hoạt động ở băng tần nào để có tầm phủ sóng xa hơn Wi-Fi truyền thống?",
    options: [
      "Băng tần 2.4 GHz.",
      "Băng tần 5 GHz.",
      "Băng tần sub-1GHz.",
      "Băng tần 6 GHz."
    ],
    answer: 2
  },
  {
    id: 63, clo: "CLO2.1", group: "CLO2",
    q: "NB-IoT và LTE-M hoạt động trên loại băng tần nào?",
    options: [
      "Băng tần không cần cấp phép (ISM).",
      "Băng tần được cấp phép của mạng di động.",
      "Băng tần dành riêng cho quân sự.",
      "Băng tần radio AM/FM."
    ],
    answer: 1
  },
  {
    id: 64, clo: "CLO2.1", group: "CLO2",
    q: "Giao thức 6LoWPAN được tạo ra để giải quyết vấn đề gì?",
    options: [
      "Tăng tốc độ truyền dữ liệu cho mạng Wi-Fi.",
      "Cho phép các thiết bị công suất thấp, tài nguyên hạn chế có thể giao tiếp bằng IPv6.",
      "Mã hóa dữ liệu cho các giao dịch tài chính.",
      "Thay thế hoàn toàn giao thức Bluetooth."
    ],
    answer: 1
  },
  {
    id: 65, clo: "CLO2.1", group: "CLO2",
    q: "Kỹ thuật chính mà 6LoWPAN sử dụng để truyền các gói tin IPv6 lớn qua các mạng bị hạn chế là gì?",
    options: [
      "Chỉ tăng công suất phát của thiết bị.",
      "Nén Header và Phân mảnh gói tin.",
      "Gửi dữ liệu qua nhiều kênh cùng lúc.",
      "Yêu cầu thiết bị phải có bộ nhớ lớn hơn."
    ],
    answer: 1
  },
  {
    id: 66, clo: "CLO2.1", group: "CLO2",
    q: "Giao thức nào sau đây hoạt động theo mô hình peer-to-peer (ngang hàng) và không cần broker trung tâm?",
    options: [
      "MQTT.",
      "AMQP.",
      "DDS.",
      "HTTP."
    ],
    answer: 2
  },
  {
    id: 67, clo: "CLO2.1", group: "CLO2",
    q: "Dịch vụ nào của AWS cho phép chạy các hàm tính toán và suy luận học máy cục bộ trên các thiết bị biên?",
    options: [
      "AWS IoT Core.",
      "AWS S3.",
      "AWS EC2.",
      "AWS IoT Greengrass."
    ],
    answer: 3
  },
  {
    id: 68, clo: "CLO2.1", group: "CLO2",
    q: "Đâu là thách thức được quan tâm hàng đầu khi triển khai các hệ thống IoT?",
    options: [
      "Tốc độ xử lý của thiết bị.",
      "Bảo mật.",
      "Thiết kế giao diện người dùng.",
      "Chi phí lưu trữ dữ liệu."
    ],
    answer: 1
  },
  {
    id: 69, clo: "CLO2.1", group: "CLO2",
    q: "Xu hướng nào sau đây cho phép tạo ra một mô hình số của một đối tượng vật lý, được cập nhật liên tục bằng dữ liệu từ cảm biến IoT?",
    options: [
      "Điện toán Lượng tử.",
      "Bản sao số (Digital Twins).",
      "Chuỗi khối (Blockchain).",
      "Thực tế ảo (Virtual Reality)."
    ],
    answer: 1
  },

  // ==================== CLO2.2 (70 - 88) ====================
  {
    id: 70, clo: "CLO2.2", group: "CLO2",
    q: "Mô hình kiến trúc 3 lớp phù hợp nhất cho trường hợp nào sau đây?",
    options: [
      "Hệ thống xe tự lái yêu cầu xử lý dữ liệu tức thì.",
      "Một nhà máy thông minh với hàng nghìn cảm biến cần phản ứng nhanh.",
      "Một dự án giám sát nhiệt độ trong một phòng đơn lẻ, không yêu cầu phân tích phức tạp.",
      "Một giải pháp quản lý chuỗi cung ứng toàn cầu tích hợp với hệ thống ERP."
    ],
    answer: 2
  },
  {
    id: 71, clo: "CLO2.2", group: "CLO2",
    q: "Trong Lớp Xử lý, vai trò của Điện toán Biên (Edge Computing) khác với Điện toán Đám mây (Cloud Computing) như thế nào?",
    options: [
      "Điện toán Biên xử lý phân tích phức tạp, còn Đám mây chỉ lưu trữ dữ liệu thô.",
      "Điện toán Biên thực hiện xử lý sơ bộ, lọc dữ liệu và phản ứng nhanh; còn Đám mây thực hiện phân tích sâu và lưu trữ dài hạn.",
      "Cả hai đều có vai trò giống hệt nhau, chỉ khác về vị trí đặt máy chủ.",
      "Điện toán Biên chỉ dùng cho thiết bị di động, còn Đám mây dùng cho máy tính."
    ],
    answer: 1
  },
  {
    id: 72, clo: "CLO2.2", group: "CLO2",
    q: "Điểm khác biệt cơ bản về mặt kỹ thuật giữa Zigbee và Z-Wave là gì?",
    options: [
      "Zigbee nhanh hơn và dùng băng tần 2.4 GHz, trong khi Z-Wave chậm hơn nhưng dùng băng tần sub-1GHz ít nhiễu hơn.",
      "Z-Wave nhanh hơn và hỗ trợ mạng lưới lớn hơn Zigbee.",
      "Zigbee là công nghệ độc quyền, còn Z-Wave là tiêu chuẩn mở.",
      "Cả hai đều dùng chung băng tần 5 GHz và có tốc độ tương đương."
    ],
    answer: 0
  },
  {
    id: 73, clo: "CLO2.2", group: "CLO2",
    q: "So sánh LoRaWAN và NB-IoT, lựa chọn nào cho phép một tổ chức tự xây dựng và quản lý mạng riêng mà không phải trả phí thuê bao?",
    options: [
      "NB-IoT.",
      "Cả hai đều cho phép.",
      "LoRaWAN.",
      "Cả hai đều không cho phép, phải phụ thuộc vào nhà mạng."
    ],
    answer: 2
  },
  {
    id: 74, clo: "CLO2.2", group: "CLO2",
    q: "Tại sao Wi-Fi HaLow được coi là công nghệ \"lai\" giữa WPAN và LPWAN?",
    options: [
      "Vì nó chỉ hoạt động ở tầm ngắn nhưng tiêu thụ năng lượng rất cao.",
      "Vì nó có tầm phủ sóng xa và tiêu thụ năng lượng thấp (giống LPWAN) nhưng vẫn duy trì tốc độ dữ liệu tương đối cao (giống WPAN).",
      "Vì nó chỉ có thể kết nối với các thiết bị LPWAN khác.",
      "Vì nó yêu cầu cả kết nối Wi-Fi và LoRa để hoạt động."
    ],
    answer: 1
  },
  {
    id: 75, clo: "CLO2.2", group: "CLO2",
    q: "Mô hình \"publish/subscribe\" của MQTT giúp ích gì cho các thiết bị IoT có kết nối mạng không ổn định?",
    options: [
      "Nó buộc các thiết bị phải kết nối trực tiếp với nhau, tăng độ tin cậy.",
      "Nó tách rời bên gửi và bên nhận, cho phép broker lưu và chuyển tiếp tin nhắn khi thiết bị kết nối lại.",
      "Nó làm giảm kích thước tin nhắn xuống còn 0 byte để không cần mạng.",
      "Nó chỉ hoạt động trên các mạng có dây ổn định."
    ],
    answer: 1
  },
  {
    id: 76, clo: "CLO2.2", group: "CLO2",
    q: "Trong trường hợp nào thì CoAP là lựa chọn tốt hơn MQTT?",
    options: [
      "Khi cần gửi dữ liệu từ một cảm biến đến nhiều người nhận khác nhau.",
      "Khi cần một hệ thống nhắn tin tin cậy cho ngành tài chính.",
      "Khi cần truy vấn trạng thái hoặc điều khiển trực tiếp một thiết bị cụ thể theo mô hình yêu cầu/phản hồi.",
      "Khi cần giao tiếp ngang hàng giữa các robot công nghiệp."
    ],
    answer: 2
  },
  {
    id: 77, clo: "CLO2.2", group: "CLO2",
    q: "Tại sao AMQP thường được sử dụng trong các hệ thống backend của doanh nghiệp thay vì các thiết bị cảm biến đầu cuối?",
    options: [
      "Vì AMQP rất gọn nhẹ và yêu cầu ít tài nguyên.",
      "Vì AMQP cung cấp các tính năng cao cấp như giao dịch, định tuyến phức tạp, phù hợp cho các ứng dụng đòi hỏi độ tin cậy cao nhưng cũng phức tạp và tốn nhiều tài nguyên hơn.",
      "Vì AMQP không hỗ trợ bảo mật.",
      "Vì AMQP chỉ hoạt động trên mạng nội bộ."
    ],
    answer: 1
  },
  {
    id: 78, clo: "CLO2.2", group: "CLO2",
    q: "Cách tiếp cận \"data-centric\" của DDS khác với \"message-centric\" của MQTT ở điểm nào?",
    options: [
      "DDS tập trung vào việc gửi các \"tin nhắn\", còn MQTT tập trung vào việc chia sẻ \"dữ liệu\".",
      "DDS tập trung vào việc chia sẻ \"dữ liệu\" qua một không gian dữ liệu ảo, còn MQTT tập trung vào việc gửi các \"tin nhắn\" qua một broker.",
      "Cả hai đều là \"message-centric\" nhưng DDS không cần broker.",
      "Cả hai đều là \"data-centric\" nhưng MQTT yêu cầu broker."
    ],
    answer: 1
  },
  {
    id: 79, clo: "CLO2.2", group: "CLO2",
    q: "Việc Google ngừng cung cấp dịch vụ IoT Core cho thấy xu hướng gì trên thị trường nền tảng IoT đám mây?",
    options: [
      "Thị trường đang thu hẹp và ít nhà cung cấp hơn.",
      "Việc chỉ cung cấp kết nối đơn lẻ là không đủ, giá trị nằm ở việc xây dựng một hệ sinh thái toàn diện tích hợp phân tích và AI.",
      "Các nền tảng đám mây đang chuyển sang mô hình miễn phí hoàn toàn.",
      "Các doanh nghiệp đang từ bỏ đám mây để tự xây dựng trung tâm dữ liệu."
    ],
    answer: 1
  },
  {
    id: 80, clo: "CLO2.2", group: "CLO2",
    q: "Mối quan hệ giữa tầm phủ sóng và tốc độ dữ liệu của các công nghệ LPWAN thường là gì?",
    options: [
      "Tầm phủ sóng càng xa, tốc độ dữ liệu càng cao.",
      "Tầm phủ sóng càng xa, tốc độ dữ liệu càng thấp.",
      "Tầm phủ sóng và tốc độ dữ liệu không liên quan đến nhau.",
      "Tất cả các công nghệ LPWAN đều có tầm phủ sóng và tốc độ dữ liệu như nhau."
    ],
    answer: 1
  },
  {
    id: 81, clo: "CLO2.2", group: "CLO2",
    q: "Tại sao LTE-M hỗ trợ các thiết bị di động (ví dụ: thiết bị theo dõi tài sản) tốt hơn NB-IoT?",
    options: [
      "Vì LTE-M tiêu thụ nhiều năng lượng hơn.",
      "Vì LTE-M có tầm phủ sóng ngắn hơn.",
      "Vì LTE-M hỗ trợ đầy đủ tính năng chuyển vùng (handover) giữa các trạm phát sóng, trong khi NB-IoT thì không.",
      "Vì NB-IoT yêu cầu phải có kết nối Wi-Fi."
    ],
    answer: 2
  },
  {
    id: 82, clo: "CLO2.2", group: "CLO2",
    q: "Chức năng \"observe\" trong CoAP mang lại lợi ích gì so với việc client phải liên tục \"polling\" (gửi yêu cầu lặp lại)?",
    options: [
      "\"Observe\" làm tăng lượng dữ liệu truyền đi.",
      "\"Observe\" cho phép client nhận thông báo khi tài nguyên thay đổi, giúp tiết kiệm năng lượng và băng thông so với việc phải hỏi liên tục.",
      "\"Polling\" nhanh và hiệu quả hơn \"observe\".",
      "\"Observe\" chỉ hoạt động trên mạng TCP."
    ],
    answer: 1
  },
  {
    id: 83, clo: "CLO2.2", group: "CLO2",
    q: "Tại sao DDS là lựa chọn hàng đầu cho các hệ thống tự hành như xe tự lái?",
    options: [
      "Vì nó có độ trễ cao, giúp hệ thống có thời gian xử lý.",
      "Vì nó phụ thuộc vào một broker trung tâm duy nhất, dễ quản lý.",
      "Vì nó cung cấp giao tiếp peer-to-peer với độ trễ cực thấp và độ tin cậy cao, cần thiết cho việc ra quyết định tức thì.",
      "Vì nó là giao thức tiết kiệm năng lượng nhất."
    ],
    answer: 2
  },
  {
    id: 84, clo: "CLO2.2", group: "CLO2",
    q: "Một doanh nghiệp đã và đang sử dụng rộng rãi các sản phẩm của Microsoft (Office 365, Power BI) nên ưu tiên nền tảng IoT nào và tại sao?",
    options: [
      "AWS IoT, vì nó có nhiều dịch vụ nhất.",
      "Google Cloud IoT, vì nó mạnh về phân tích dữ liệu.",
      "Tự xây dựng một nền tảng riêng.",
      "Azure IoT, vì khả năng tích hợp liền mạch với hệ sinh thái Microsoft sẽ tạo ra luồng công việc hiệu quả."
    ],
    answer: 3
  },
  {
    id: 85, clo: "CLO2.2", group: "CLO2",
    q: "Ngoài vai trò chuyển tiếp dữ liệu, Gateway còn có chức năng quan trọng nào khác?",
    options: [
      "Chỉ lưu trữ dữ liệu tạm thời.",
      "Tăng cường bảo mật, lọc dữ liệu và có thể thực thi điện toán biên.",
      "Thay thế hoàn toàn cho nền tảng đám mây.",
      "Cung cấp giao diện người dùng cuối."
    ],
    answer: 1
  },
  {
    id: 86, clo: "CLO2.2", group: "CLO2",
    q: "Trong MQTT, mức Chất lượng Dịch vụ (QoS) nào đảm bảo tin nhắn được gửi \"chính xác một lần\"?",
    options: [
      "QoS 0.",
      "QoS 1.",
      "QoS 2.",
      "QoS 3."
    ],
    answer: 2
  },
  {
    id: 87, clo: "CLO2.2", group: "CLO2",
    q: "Tại sao bảo mật là một thách thức đa tầng trong IoT?",
    options: [
      "Vì chỉ có lớp mạng cần được bảo vệ.",
      "Vì các mối đe dọa có thể xuất hiện ở bất kỳ lớp nào, từ thiết bị vật lý, mạng lưới truyền tải đến nền tảng đám mây.",
      "Vì bảo mật không quan trọng đối với các thiết bị IoT.",
      "Vì chỉ có dữ liệu người dùng cần được bảo mật, còn dữ liệu cảm biến thì không."
    ],
    answer: 1
  },
  {
    id: 88, clo: "CLO2.2", group: "CLO2",
    q: "\"Khả năng tương tác\" (Interoperability) trong IoT là gì?",
    options: [
      "Khả năng một thiết bị hoạt động mà không cần kết nối Internet.",
      "Khả năng các thiết bị và hệ thống từ các nhà sản xuất khác nhau có thể hoạt động cùng nhau một cách liền mạch.",
      "Khả năng nâng cấp phần mềm của thiết bị từ xa.",
      "Khả năng một thiết bị chống lại các cuộc tấn công mạng."
    ],
    answer: 1
  },

  // ==================== CLO2.3 (89 - 98) ====================
  {
    id: 89, clo: "CLO2.3", group: "CLO2",
    q: "Để thiết kế hệ thống giám sát độ ẩm đất cho một trang trại rộng lớn ở khu vực nông thôn, sự kết hợp công nghệ nào sau đây là hợp lý nhất?",
    options: [
      "Wi-Fi cho cảm biến và HTTP để gửi dữ liệu lên đám mây.",
      "Bluetooth LE cho cảm biến và CoAP để gửi dữ liệu lên đám mây.",
      "LoRaWAN cho cảm biến và MQTT để gửi dữ liệu lên đám mây.",
      "5G cho cảm biến và DDS để gửi dữ liệu lên đám mây."
    ],
    answer: 2
  },
  {
    id: 90, clo: "CLO2.3", group: "CLO2",
    q: "Một nhà máy cần giám sát rung động của các máy móc để dự đoán sự cố, yêu cầu độ trễ cực thấp và giao tiếp trực tiếp giữa các máy. Nếu chọn MQTT, rủi ro lớn nhất là gì?",
    options: [
      "Chi phí quá cao.",
      "Broker trung tâm sẽ tạo ra độ trễ và là một điểm lỗi đơn (single point of failure).",
      "Không đủ bảo mật.",
      "Băng thông quá thấp."
    ],
    answer: 1
  },
  {
    id: 91, clo: "CLO2.3", group: "CLO2",
    q: "Vấn đề quyền riêng tư lớn nhất đối với hệ thống nhà thông minh là gì?",
    options: [
      "Tiêu thụ quá nhiều điện năng.",
      "Dữ liệu về thói quen sinh hoạt của người dùng có thể bị thu thập và lạm dụng.",
      "Thiết bị có thể bị hỏng hóc.",
      "Tốc độ mạng bị chậm đi."
    ],
    answer: 1
  },
  {
    id: 92, clo: "CLO2.3", group: "CLO2",
    q: "Mạng 5G sẽ mang lại lợi ích đột phá nào cho các ứng dụng IoT như xe tự lái?",
    options: [
      "Chỉ tăng tầm phủ sóng.",
      "Giảm chi phí thiết bị.",
      "Cung cấp băng thông cực cao và độ trễ siêu thấp, cho phép ra quyết định và giao tiếp gần như tức thì.",
      "Tăng tuổi thọ pin của thiết bị lên nhiều năm."
    ],
    answer: 2
  },
  {
    id: 93, clo: "CLO2.3", group: "CLO2",
    q: "Lợi ích chính của xu hướng \"Trí tuệ nhân tạo tại Biên\" (Edge AI) là gì?",
    options: [
      "Tăng cường khả năng lưu trữ trên đám mây.",
      "Cho phép ra quyết định tức thì, tăng quyền riêng tư và hoạt động được khi mất kết nối Internet.",
      "Giảm độ phức tạp trong việc quản lý thiết bị.",
      "Yêu cầu tất cả dữ liệu phải được gửi lên đám mây để xử lý."
    ],
    answer: 1
  },
  {
    id: 94, clo: "CLO2.3", group: "CLO2",
    q: "Đối với ứng dụng cảm biến đỗ xe thông minh được đặt dưới lòng đất trong các bãi đỗ xe đô thị, công nghệ LPWAN nào là phù hợp nhất do khả năng thâm nhập tín hiệu tốt?",
    options: [
      "LoRaWAN.",
      "Sigfox.",
      "NB-IoT.",
      "Wi-Fi HaLow."
    ],
    answer: 2
  },
  {
    id: 95, clo: "CLO2.3", group: "CLO2",
    q: "\"Bản sao số\" (Digital Twin) của một động cơ máy bay, được cập nhật dữ liệu từ cảm biến IoT, có thể được sử dụng để làm gì?",
    options: [
      "Chỉ để hiển thị mô hình 3D của động cơ.",
      "Để chạy mô phỏng, dự đoán sự cố và tối ưu hóa lịch trình bảo trì.",
      "Để điều khiển máy bay từ xa.",
      "Để thay thế hoàn toàn động cơ vật lý."
    ],
    answer: 1
  },
  {
    id: 96, clo: "CLO2.3", group: "CLO2",
    q: "Một startup phát triển thiết bị đeo theo dõi sức khỏe cần kết nối với điện thoại thông minh. Tại sao Bluetooth LE (BLE) là lựa chọn thực tế hơn Wi-Fi HaLow?",
    options: [
      "Vì Wi-Fi HaLow có tầm phủ sóng ngắn hơn BLE.",
      "Vì BLE được tích hợp sẵn trong mọi điện thoại thông minh, trong khi Wi-Fi HaLow thì không.",
      "Vì Wi-Fi HaLow tiêu thụ nhiều năng lượng hơn BLE.",
      "Vì BLE có tốc độ dữ liệu cao hơn Wi-Fi HaLow."
    ],
    answer: 1
  },
  {
    id: 97, clo: "CLO2.3", group: "CLO2",
    q: "Một doanh nghiệp nông nghiệp có nhiều trang trại ở vùng sâu, nơi sóng di động yếu hoặc không có. Mô hình triển khai mạng nào phù hợp hơn?",
    options: [
      "NB-IoT, vì nó phụ thuộc vào nhà mạng.",
      "LoRaWAN với mô hình mạng riêng, vì doanh nghiệp có thể tự tạo vùng phủ sóng.",
      "5G, vì nó có ở khắp mọi nơi.",
      "Wi-Fi, vì nó có tầm phủ sóng rất xa."
    ],
    answer: 1
  },
  {
    id: 98, clo: "CLO2.3", group: "CLO2",
    q: "Tại sao xu hướng \"Điện toán Đám mây Bền vững\" ngày càng trở nên quan trọng đối với các hệ thống IoT?",
    options: [
      "Vì nó giúp tăng tốc độ xử lý dữ liệu.",
      "Vì khi quy mô IoT tăng lên, việc giảm thiểu tác động môi trường từ các trung tâm dữ liệu tiêu thụ năng lượng khổng lồ trở nên cấp thiết.",
      "Vì nó làm giảm chi phí phần cứng của thiết bị IoT.",
      "Vì nó là một yêu cầu bắt buộc để các thiết bị có thể kết nối với nhau."
    ],
    answer: 1
  },

  // ==================== CLO3.1 (99 - 109) ====================
  {
    id: 99, clo: "CLO3.1", group: "CLO3",
    q: "Ngôn ngữ lập trình nào được coi là tiêu chuẩn và phổ biến nhất cho các thiết bị vi điều khiển có tài nguyên hạn chế (RAM < 10KB)?",
    options: [
      "Python",
      "Java",
      "C/C++",
      "JavaScript"
    ],
    answer: 2
  },
  {
    id: 100, clo: "CLO3.1", group: "CLO3",
    q: "Thành phần nào trong kiến trúc IoT chịu trách nhiệm thu thập dữ liệu từ môi trường vật lý?",
    options: [
      "Lớp Mạng (Network Layer)",
      "Lớp Ứng dụng (Application Layer)",
      "Lớp Cảm nhận (Perception Layer)",
      "Lớp Kinh doanh (Business Layer)"
    ],
    answer: 2
  },
  {
    id: 101, clo: "CLO3.1", group: "CLO3",
    q: "ESP32 nổi bật so với Arduino Uno nhờ tính năng tích hợp nào?",
    options: [
      "Có nhiều chân GPIO hơn",
      "Tích hợp sẵn Wi-Fi và Bluetooth",
      "Sử dụng điện áp 5V",
      "Dễ lập trình hơn"
    ],
    answer: 1
  },
  {
    id: 102, clo: "CLO3.1", group: "CLO3",
    q: "Nền tảng nào sau đây là một IDE chuyên nghiệp thường chạy trên VS Code để phát triển IoT?",
    options: [
      "Arduino IDE",
      "Notepad++",
      "PlatformIO",
      "Eclipse"
    ],
    answer: 2
  },
  {
    id: 103, clo: "CLO3.1", group: "CLO3",
    q: "Trong mô hình OSI, giao thức HTTP nằm ở lớp nào?",
    options: [
      "Lớp Vật lý",
      "Lớp Vận chuyển",
      "Lớp Ứng dụng",
      "Lớp Mạng"
    ],
    answer: 2
  },
  {
    id: 104, clo: "CLO3.1", group: "CLO3",
    q: "Thiết bị nào sau đây được coi là Máy tính đơn bo (SBC) chạy hệ điều hành Linux?",
    options: [
      "ESP32",
      "Arduino Nano",
      "Raspberry Pi 4",
      "STM32"
    ],
    answer: 2
  },
  {
    id: 105, clo: "CLO3.1", group: "CLO3",
    q: "Định dạng dữ liệu phổ biến nhất để trao đổi thông tin trong IoT hiện đại là gì?",
    options: [
      "XML",
      "JSON",
      "CSV",
      "Binary"
    ],
    answer: 1
  },
  {
    id: 106, clo: "CLO3.1", group: "CLO3",
    q: "Chức năng chính của \"Broker\" trong MQTT là gì?",
    options: [
      "Lưu trữ dữ liệu lâu dài",
      "Phân tích dữ liệu AI",
      "Nhận và phân phối tin nhắn đến các thiết bị đăng ký",
      "Cấp phát địa chỉ IP cho thiết bị"
    ],
    answer: 2
  },
  {
    id: 107, clo: "CLO3.1", group: "CLO3",
    q: "Python (MicroPython) thường KHÔNG được ưu tiên cho tác vụ nào?",
    options: [
      "Xử lý logic ứng dụng nhanh",
      "Điều khiển thời gian thực cứng (Hard real-time)",
      "Phân tích dữ liệu tại biên",
      "Prototyping (tạo mẫu)"
    ],
    answer: 1
  },
  {
    id: 108, clo: "CLO3.1", group: "CLO3",
    q: "Giao thức nào sử dụng UDP làm nền tảng vận chuyển?",
    options: [
      "MQTT",
      "HTTP",
      "CoAP",
      "SSH"
    ],
    answer: 2
  },
  {
    id: 109, clo: "CLO3.1", group: "CLO3",
    q: "ThingsBoard là nền tảng IoT tập trung vào chức năng gì?",
    options: [
      "Thiết kế phần cứng",
      "Quản lý, thu thập và trực quan hóa dữ liệu",
      "Sản xuất chip bán dẫn",
      "Cung cấp dịch vụ mạng 5G"
    ],
    answer: 1
  },

  // ==================== CLO3.2 (110 - 122) ====================
  {
    id: 110, clo: "CLO3.2", group: "CLO3",
    q: "Lợi thế chính của việc sử dụng Kiến trúc 5 lớp so với 3 lớp trong IoT là gì?",
    options: [
      "Giảm chi phí phần cứng",
      "Tách biệt lớp Xử lý (Processing) và Kinh doanh (Business) để quản lý dữ liệu tốt hơn",
      "Tăng tốc độ truyền mạng",
      "Đơn giản hóa việc lập trình"
    ],
    answer: 1
  },
  {
    id: 111, clo: "CLO3.2", group: "CLO3",
    q: "Tại sao Node.js phù hợp cho các Gateway hoặc Server IoT xử lý nhiều kết nối?",
    options: [
      "Vì nó chạy đa luồng (multi-thread)",
      "Vì mô hình I/O không chặn (non-blocking I/O) và hướng sự kiện",
      "Vì nó biên dịch ra mã máy trực tiếp",
      "Vì nó không cần hệ điều hành"
    ],
    answer: 1
  },
  {
    id: 112, clo: "CLO3.2", group: "CLO3",
    q: "Tính năng \"Device Shadow\" trong AWS IoT Core có tác dụng gì?",
    options: [
      "Tạo bản sao lưu dự phòng của firmware",
      "Cho phép ứng dụng tương tác với trạng thái thiết bị ngay cả khi thiết bị offline",
      "Giám sát vị trí vật lý của thiết bị",
      "Mã hóa dữ liệu đường truyền"
    ],
    answer: 1
  },
  {
    id: 113, clo: "CLO3.2", group: "CLO3",
    q: "Sự khác biệt chính giữa MQTT QoS 0 và QoS 1 là gì?",
    options: [
      "QoS 0 đảm bảo tin nhắn đến ít nhất một lần, QoS 1 thì không",
      "QoS 0 là \"fire and forget\" (không xác nhận), QoS 1 đảm bảo đến ít nhất một lần (có xác nhận)",
      "QoS 0 chậm hơn QoS 1",
      "QoS 0 dùng UDP, QoS 1 dùng TCP"
    ],
    answer: 1
  },
  {
    id: 114, clo: "CLO3.2", group: "CLO3",
    q: "Giao thức LwM2M được thiết kế chủ yếu để giải quyết vấn đề gì mà MQTT thường bỏ ngỏ?",
    options: [
      "Truyền video trực tuyến",
      "Quản lý thiết bị (Device Management) và cập nhật Firmware (FOTA) chuẩn hóa",
      "Mã hóa dữ liệu",
      "Tăng tốc độ mạng"
    ],
    answer: 1
  },
  {
    id: 115, clo: "CLO3.2", group: "CLO3",
    q: "Khi thiết kế hệ thống chạy bằng pin lâu năm, tại sao CoAP có thể tốt hơn MQTT?",
    options: [
      "Vì CoAP không cần kết nối TCP liên tục (Keep-alive)",
      "Vì CoAP mã hóa dữ liệu tốt hơn",
      "Vì CoAP chạy trên vi xử lý 8-bit tốt hơn",
      "Vì CoAP không hỗ trợ gửi lại tin"
    ],
    answer: 0
  },
  {
    id: 116, clo: "CLO3.2", group: "CLO3",
    q: "Raspberry Pi Pico (RP2040) có tính năng đặc biệt nào giúp xử lý I/O tốc độ cao mà không làm bận CPU?",
    options: [
      "GPU tích hợp",
      "Khối PIO (Programmable I/O)",
      "Neural Engine",
      "FPGA"
    ],
    answer: 1
  },
  {
    id: 117, clo: "CLO3.2", group: "CLO3",
    q: "Để bảo mật kết nối MQTT ở mức cao nhất, phương pháp nào được khuyến nghị?",
    options: [
      "Chỉ dùng Username/Password",
      "Sử dụng Client ID phức tạp",
      "Mutual TLS (mTLS) với chứng chỉ X.509",
      "Mã hóa payload bằng Base64"
    ],
    answer: 2
  },
  {
    id: 118, clo: "CLO3.2", group: "CLO3",
    q: "\"Rule Engine\" trong ThingsBoard cho phép làm gì?",
    options: [
      "Viết driver cho thiết bị",
      "Xử lý, lọc và định tuyến dữ liệu theo quy trình (workflow) trực quan",
      "Thiết kế mạch in PCB",
      "Tạo máy chủ ảo"
    ],
    answer: 1
  },
  {
    id: 119, clo: "CLO3.2", group: "CLO3",
    q: "Google Cloud IoT Core đã bị khai tử. Giải pháp thay thế nào cho phép giữ nguyên cấu hình thiết bị MQTT?",
    options: [
      "Chuyển sang HTTP",
      "Sử dụng các dịch vụ có công cụ di chuyển tự động như ClearBlade",
      "Mua phần cứng mới",
      "Tự xây dựng Broker từ đầu"
    ],
    answer: 1
  },
  {
    id: 120, clo: "CLO3.2", group: "CLO3",
    q: "Cụm từ \"Vendor Lock-in\" ám chỉ rủi ro gì trong IoT?",
    options: [
      "Bị khóa tài khoản do nhập sai mật khẩu",
      "Phụ thuộc quá nhiều vào công nghệ độc quyền của một nhà cung cấp đám mây khó chuyển đổi",
      "Thiết bị bị khóa cứng (brick) khi cập nhật lỗi",
      "Nhà cung cấp ngừng bán phần cứng"
    ],
    answer: 1
  },
  {
    id: 121, clo: "CLO3.2", group: "CLO3",
    q: "Trong lập trình ESP32, \"Deep Sleep\" giúp ích gì?",
    options: [
      "Tăng tốc độ CPU",
      "Giảm tiêu thụ năng lượng xuống mức micro-ampere",
      "Tăng dung lượng bộ nhớ",
      "Tự động kết nối Wi-Fi nhanh hơn"
    ],
    answer: 1
  },
  {
    id: 122, clo: "CLO3.2", group: "CLO3",
    q: "Docker/Container thường được sử dụng ở đâu trong hệ thống IoT?",
    options: [
      "Trên vi điều khiển 8-bit (Arduino Uno)",
      "Trên cảm biến nhiệt độ",
      "Trên Gateway biên (Edge Gateway) hoặc Server",
      "Trên giao thức MQTT"
    ],
    answer: 2
  },

  // ==================== CLO3.3 (123 - 133) ====================
  {
    id: 123, clo: "CLO3.3", group: "CLO3",
    q: "K3s là gì và tại sao nó phù hợp cho Edge Computing?",
    options: [
      "Là ngôn ngữ lập trình mới cho AI",
      "Là phiên bản Kubernetes rút gọn, nhẹ (<100MB), tối ưu cho thiết bị biên",
      "Là một loại cảm biến 3D",
      "Là giao thức mạng thay thế TCP"
    ],
    answer: 1
  },
  {
    id: 124, clo: "CLO3.3", group: "CLO3",
    q: "Trong kiến trúc Microservices của ThingsBoard, công nghệ nào thường được dùng để trao đổi tin nhắn giữa các dịch vụ (services)?",
    options: [
      "HTTP REST API",
      "Kafka hoặc RabbitMQ",
      "Shared Database",
      "File Text"
    ],
    answer: 1
  },
  {
    id: 125, clo: "CLO3.3", group: "CLO3",
    q: "EdgeX Foundry giải quyết vấn đề gì trong IoT?",
    options: [
      "Tăng tốc độ Wi-Fi",
      "Tính tương tác (Interoperability) giữa các giao thức và thiết bị không đồng nhất tại biên",
      "Lưu trữ dữ liệu đám mây",
      "Thay thế hệ điều hành Linux"
    ],
    answer: 1
  },
  {
    id: 126, clo: "CLO3.3", group: "CLO3",
    q: "\"Global Interpreter Lock\" (GIL) trong Python gây trở ngại gì cho ứng dụng IoT Gateway hiệu năng cao?",
    options: [
      "Không cho phép chạy code Python",
      "Giới hạn khả năng thực thi đa luồng thực sự (true parallelism) trên CPU đa nhân",
      "Làm tốn bộ nhớ RAM",
      "Không hỗ trợ kết nối mạng"
    ],
    answer: 1
  },
  {
    id: 127, clo: "CLO3.3", group: "CLO3",
    q: "Để thực hiện \"Secure Boot\" trên ESP32, khóa (key) bảo mật cần được lưu ở đâu?",
    options: [
      "Trong mã nguồn chương trình",
      "Trong thẻ nhớ SD",
      "Trong bộ nhớ eFuse (One-time programmable)",
      "Trên Cloud"
    ],
    answer: 2
  },
  {
    id: 128, clo: "CLO3.3", group: "CLO3",
    q: "Quy trình JITP (Just-in-Time Provisioning) trong AWS IoT hoạt động như thế nào?",
    options: [
      "Tạo trước tất cả chứng chỉ thiết bị trên Cloud",
      "Thiết bị tự động đăng ký và nhận quyền khi kết nối lần đầu tiên bằng chứng chỉ CA gốc",
      "Người dùng nhập thủ công ID thiết bị vào hệ thống",
      "Thiết bị không cần chứng chỉ"
    ],
    answer: 1
  },
  {
    id: 129, clo: "CLO3.3", group: "CLO3",
    q: "LwM2M sử dụng cơ chế nào để tối ưu hóa việc truyền dữ liệu firmware lớn qua mạng NB-IoT hẹp?",
    options: [
      "Block-wise transfers",
      "MQTT Streaming",
      "Base64 Encoding",
      "Gửi toàn bộ file một lần"
    ],
    answer: 0
  },
  {
    id: 130, clo: "CLO3.3", group: "CLO3",
    q: "Sự khác biệt về kiến trúc cơ sở dữ liệu giữa ThingsBoard Community và Professional (hoặc cấu hình Hybrid)?",
    options: [
      "Community không hỗ trợ SQL",
      "Hybrid sử dụng PostgreSQL cho Entities và Cassandra/TimescaleDB cho Timeseries data",
      "Hybrid chỉ dùng MongoDB",
      "Community chỉ lưu dữ liệu trên RAM"
    ],
    answer: 1
  },
  {
    id: 131, clo: "CLO3.3", group: "CLO3",
    q: "Tại sao không nên dùng thẻ SD để lưu trữ CSDL (Database) trên Raspberry Pi làm Gateway công nghiệp?",
    options: [
      "Thẻ SD quá đắt",
      "Thẻ SD có giới hạn số lần ghi (write cycles), dễ hỏng khi ghi log liên tục",
      "Thẻ SD không hỗ trợ Linux",
      "Tốc độ đọc chậm"
    ],
    answer: 1
  },
  {
    id: 132, clo: "CLO3.3", group: "CLO3",
    q: "Để tích hợp một cảm biến công nghiệp dùng giao thức Modbus RTU (RS485) vào hệ thống IoT hiện đại, thiết bị nào là cần thiết nhất?",
    options: [
      "Một router Wi-Fi",
      "IoT Gateway có cổng Serial và chạy dịch vụ chuyển đổi (như EdgeX Modbus Device Service)",
      "Cloud Server",
      "Cáp Ethernet"
    ],
    answer: 1
  },
  {
    id: 133, clo: "CLO3.3", group: "CLO3",
    q: "Trong sơ đồ mTLS, Server xác thực Client bằng cách nào?",
    options: [
      "Client gửi mật khẩu",
      "Client gửi chứng chỉ (Certificate) của nó và Server kiểm tra chữ ký với CA gốc (Root CA)",
      "Server gửi mã OTP",
      "Client gửi địa chỉ MAC"
    ],
    answer: 1
  },

  // ==================== CLO3.4 (134 - 145) ====================
  {
    id: 134, clo: "CLO3.4", group: "CLO3",
    q: "Bạn đang thiết kế một hệ thống giám sát rừng rậm dùng pin mặt trời, mạng LoRaWAN rất chậm và chập chờn. Giao thức và kiến trúc nào là tối ưu nhất?",
    options: [
      "HTTP + JSON (Dễ debug)",
      "MQTT + TLS (Bảo mật)",
      "CoAP/LwM2M + CBOR (Tối ưu băng thông & năng lượng)",
      "WebSockets (Thời gian thực)"
    ],
    answer: 2
  },
  {
    id: 135, clo: "CLO3.4", group: "CLO3",
    q: "Khi hệ thống IoT phát triển từ 100 thiết bị lên 1 triệu thiết bị, tại sao kiến trúc Monolithic của ThingsBoard có thể gặp vấn đề và cần chuyển sang Microservices?",
    options: [
      "Monolithic khó cài đặt",
      "Monolithic có \"Single Point of Failure\" và khó mở rộng ngang (horizontal scaling) từng thành phần riêng lẻ (như MQTT Transport)",
      "Monolithic tốn nhiều RAM hơn Microservices",
      "Monolithic không hỗ trợ giao diện web"
    ],
    answer: 1
  },
  {
    id: 136, clo: "CLO3.4", group: "CLO3",
    q: "Trong bài toán cập nhật OTA cho hàng triệu thiết bị, sử dụng MQTT hay HTTP là tốt hơn?",
    options: [
      "MQTT vì nó nhanh hơn",
      "HTTP (Range Requests) thường tốt hơn để tải file lớn (chunking), MQTT dùng để gửi lệnh thông báo cập nhật",
      "MQTT tốt hơn vì nó giữ kết nối",
      "Cả hai đều không dùng được"
    ],
    answer: 1
  },
  {
    id: 137, clo: "CLO3.4", group: "CLO3",
    q: "Khi sử dụng AWS IoT Core, làm thế nào để giảm chi phí nếu thiết bị gửi dữ liệu tần suất cao (1s/lần) nhưng ứng dụng chỉ cần cập nhật trạng thái mỗi phút?",
    options: [
      "Gửi tất cả lên Cloud và lọc bằng Lambda",
      "Sử dụng AWS Greengrass tại biên để tổng hợp (aggregate) dữ liệu trước khi gửi lên Cloud",
      "Tắt thiết bị 59 giây mỗi phút",
      "Mua gói Enterprise"
    ],
    answer: 1
  },
  {
    id: 138, clo: "CLO3.4", group: "CLO3",
    q: "Sự cố \"Head-of-line blocking\" trong giao thức HTTP/1.1 ảnh hưởng thế nào đến IoT Gateway?",
    options: [
      "Làm Gateway bị treo",
      "Một request chậm sẽ chặn toàn bộ các request phía sau trên cùng một kết nối TCP",
      "Làm mất dữ liệu",
      "Làm tăng bảo mật"
    ],
    answer: 1
  },
  {
    id: 139, clo: "CLO3.4", group: "CLO3",
    q: "Để ngăn chặn việc sao chép thiết bị (Cloning) trong sản xuất, giải pháp bảo mật phần cứng nào là cần thiết?",
    options: [
      "Sử dụng mật khẩu Wi-Fi mạnh",
      "Sử dụng Secure Element để sinh và lưu Private Key, không bao giờ xuất key ra ngoài",
      "Mã hóa thẻ nhớ",
      "Dùng tem chống hàng giả"
    ],
    answer: 1
  },
  {
    id: 140, clo: "CLO3.4", group: "CLO3",
    q: "Khi thiết kế hệ thống \"Smart City\" với hàng nghìn cảm biến đường phố, tại sao mạng Mesh (như Zigbee/Thread) hoặc LPWAN (LoRaWAN) lại được ưu tiên hơn Wi-Fi?",
    options: [
      "Wi-Fi tốn quá nhiều năng lượng và phạm vi phủ sóng ngắn",
      "Wi-Fi không bảo mật",
      "Wi-Fi đắt tiền hơn",
      "Wi-Fi không hỗ trợ IP"
    ],
    answer: 0
  },
  {
    id: 141, clo: "CLO3.4", group: "CLO3",
    q: "Trong ThingsBoard, node \"Enrichment\" trong Rule Chain dùng để làm gì?",
    options: [
      "Làm giàu (tăng tiền) cho người dùng",
      "Bổ sung thêm thông tin vào tin nhắn từ cơ sở dữ liệu (ví dụ: thêm tên khách hàng dựa trên ID thiết bị)",
      "Nén dữ liệu",
      "Gửi email"
    ],
    answer: 1
  },
  {
    id: 142, clo: "CLO3.4", group: "CLO3",
    q: "Vấn đề lớn nhất khi sử dụng chứng chỉ tự ký (Self-signed certificate) trong môi trường Production là gì?",
    options: [
      "Tốn tiền mua",
      "Khó quản lý sự tin cậy (Trust) và thu hồi (Revocation) trên quy mô lớn, thiếu Root CA uy tín",
      "Không mã hóa được dữ liệu",
      "Chậm hơn chứng chỉ CA"
    ],
    answer: 1
  },
  {
    id: 143, clo: "CLO3.4", group: "CLO3",
    q: "Tại sao kiến trúc Event-driven (Hướng sự kiện) lại phù hợp cho Server IoT hơn là kiến trúc Thread-per-request (Mỗi yêu cầu một luồng)?",
    options: [
      "Vì IoT có rất nhiều kết nối nhàn rỗi (idle) đợi dữ liệu, Thread-per-request sẽ làm cạn kiệt RAM do tạo quá nhiều luồng",
      "Vì Event-driven dễ lập trình hơn",
      "Vì Event-driven bảo mật hơn",
      "Vì Thread-per-request không hỗ trợ TCP"
    ],
    answer: 0
  },
  {
    id: 144, clo: "CLO3.4", group: "CLO3",
    q: "Để tích hợp AI (ví dụ: nhận diện người) trên Camera giám sát mà không tốn băng thông gửi video về Server, giải pháp là gì?",
    options: [
      "Nén video thật nhỏ",
      "Edge AI (chạy model AI trực tiếp trên thiết bị biên) và chỉ gửi kết quả (metadata) về Server",
      "Gửi video vào ban đêm",
      "Dùng mạng 5G"
    ],
    answer: 1
  },
  {
    id: 145, clo: "CLO3.4", group: "CLO3",
    q: "Trong bối cảnh Google Cloud IoT Core ngừng hoạt động, chiến lược \"Multi-cloud\" hoặc \"Cloud-agnostic\" mang lại lợi ích gì lớn nhất?",
    options: [
      "Giảm giá thành dịch vụ",
      "Đảm bảo tính liên tục của kinh doanh (Business Continuity) và không phụ thuộc vào một nhà cung cấp duy nhất",
      "Tăng tốc độ lập trình",
      "Đơn giản hóa kiến trúc"
    ],
    answer: 1
  },

  // ==================== CLO4.1 (146 - 156) ====================
  {
    id: 146, clo: "CLO4.1", group: "CLO4",
    q: "Một trong những nguyên nhân chính khiến thiết bị IoT dễ bị tấn công là gì?",
    options: [
      "Thiết bị quá đắt tiền",
      "Sử dụng mật khẩu mặc định hoặc dễ đoán",
      "Kết nối mạng quá chậm",
      "Thiết bị có màn hình cảm ứng"
    ],
    answer: 1
  },
  {
    id: 147, clo: "CLO4.1", group: "CLO4",
    q: "Cuộc tấn công từ chối dịch vụ phân tán (DDoS) sử dụng thiết bị IoT thường được thực hiện thông qua mạng lưới nào?",
    options: [
      "Intranet",
      "Botnet",
      "Ethernet",
      "Darknet"
    ],
    answer: 1
  },
  {
    id: 148, clo: "CLO4.1", group: "CLO4",
    q: "Tổ chức nào đưa ra danh sách 10 lỗ hổng bảo mật hàng đầu cho IoT?",
    options: [
      "NASA",
      "WHO",
      "OWASP",
      "IEEE"
    ],
    answer: 2
  },
  {
    id: 149, clo: "CLO4.1", group: "CLO4",
    q: "Tại sao việc cập nhật firmware (phần mềm hệ thống) cho thiết bị IoT lại quan trọng?",
    options: [
      "Để làm đẹp giao diện",
      "Để vá các lỗ hổng bảo mật đã biết",
      "Để tăng dung lượng pin gấp đôi",
      "Để thay đổi màu sắc đèn LED"
    ],
    answer: 1
  },
  {
    id: 150, clo: "CLO4.1", group: "CLO4",
    q: "Giao thức nào sau đây thường được dùng để quản trị thiết bị từ xa nhưng không an toàn nếu không mã hóa?",
    options: [
      "Telnet",
      "HTTPS",
      "SSH",
      "TLS"
    ],
    answer: 0
  },
  {
    id: 151, clo: "CLO4.1", group: "CLO4",
    q: "Mã độc Mirai nổi tiếng với hành vi nào?",
    options: [
      "Mã hóa dữ liệu đòi tiền chuộc",
      "Quét và tấn công các thiết bị dùng mật khẩu mặc định",
      "Ăn cắp tài khoản ngân hàng",
      "Phá hủy phần cứng máy tính"
    ],
    answer: 1
  },
  {
    id: 152, clo: "CLO4.1", group: "CLO4",
    q: "Quyền riêng tư trong IoT thường bị xâm phạm do đâu?",
    options: [
      "Thiết bị thu thập dữ liệu cá nhân mà không bảo vệ hoặc xin phép",
      "Thiết bị không có kết nối Internet",
      "Người dùng tắt thiết bị",
      "Sử dụng mạng 4G"
    ],
    answer: 0
  },
  {
    id: 153, clo: "CLO4.1", group: "CLO4",
    q: "\"Edge Computing\" (Điện toán biên) giúp ích gì cho bảo mật IoT?",
    options: [
      "Tăng độ trễ mạng",
      "Xử lý dữ liệu tại chỗ, giảm thiểu việc gửi dữ liệu thô nhạy cảm lên đám mây",
      "Làm thiết bị nóng hơn",
      "Bắt buộc phải dùng 5G"
    ],
    answer: 1
  },
  {
    id: 154, clo: "CLO4.1", group: "CLO4",
    q: "Theo báo cáo, loại thiết bị nào thường là mục tiêu tấn công nhiều nhất tại Việt Nam?",
    options: [
      "Tủ lạnh thông minh",
      "Camera giám sát và Router",
      "Máy giặt",
      "Đèn thông minh"
    ],
    answer: 1
  },
  {
    id: 155, clo: "CLO4.1", group: "CLO4",
    q: "2FA là viết tắt của thuật ngữ gì trong bảo mật?",
    options: [
      "Two-Factor Authentication (Xác thực hai yếu tố)",
      "Two-Face Attack",
      "Two-Folder Access",
      "Two-Frequency Antenna"
    ],
    answer: 0
  },
  {
    id: 156, clo: "CLO4.1", group: "CLO4",
    q: "Hành động \"Jailbreak\" hoặc \"Root\" thiết bị IoT có rủi ro gì?",
    options: [
      "Làm thiết bị chạy nhanh hơn",
      "Loại bỏ các cơ chế bảo mật của nhà sản xuất, dễ bị tấn công",
      "Tăng thời gian bảo hành",
      "Giúp thiết bị chống nước"
    ],
    answer: 1
  },

  // ==================== CLO4.2 (157 - 169) ====================
  {
    id: 157, clo: "CLO4.2", group: "CLO4",
    q: "Cơ chế \"Secure Boot\" bảo vệ thiết bị IoT như thế nào?",
    options: [
      "Khởi động thiết bị nhanh hơn",
      "Chỉ cho phép chạy các firmware có chữ ký số hợp lệ của nhà sản xuất",
      "Tự động kết nối Wi-Fi khi khởi động",
      "Mã hóa toàn bộ ổ cứng"
    ],
    answer: 1
  },
  {
    id: 158, clo: "CLO4.2", group: "CLO4",
    q: "Lỗ hổng \"Insecure Network Services\" thường dẫn đến nguy cơ gì?",
    options: [
      "Thiết bị bị treo máy",
      "Kẻ tấn công có thể khai thác các cổng mở (open ports) để thực thi mã từ xa",
      "Mất kết nối Bluetooth",
      "Hết pin nhanh"
    ],
    answer: 1
  },
  {
    id: 159, clo: "CLO4.2", group: "CLO4",
    q: "Tấn công \"Man-in-the-Middle\" (MitM) trong IoT thường xảy ra khi nào?",
    options: [
      "Dữ liệu truyền tải không được mã hóa hoặc mã hóa yếu",
      "Thiết bị hết dung lượng lưu trữ",
      "Mất điện đột ngột",
      "Sử dụng mật khẩu quá dài"
    ],
    answer: 0
  },
  {
    id: 160, clo: "CLO4.2", group: "CLO4",
    q: "Một cuộc tấn công SQL Injection vào giao diện quản trị IoT nhằm mục đích gì?",
    options: [
      "Làm hỏng chip xử lý",
      "Thao túng cơ sở dữ liệu để đăng nhập trái phép hoặc trích xuất dữ liệu",
      "Gửi tin nhắn rác",
      "Tăng tốc độ quạt làm mát"
    ],
    answer: 1
  },
  {
    id: 161, clo: "CLO4.2", group: "CLO4",
    q: "\"Anti-rollback\" trong cập nhật firmware có tác dụng gì?",
    options: [
      "Ngăn chặn người dùng quay lại phiên bản firmware cũ chứa lỗ hổng",
      "Tự động sao lưu dữ liệu",
      "Cho phép cài đặt nhiều hệ điều hành",
      "Tăng tốc độ tải về"
    ],
    answer: 0
  },
  {
    id: 162, clo: "CLO4.2", group: "CLO4",
    q: "Tại sao sử dụng các thư viện mã nguồn mở cũ (Outdated Components) lại nguy hiểm?",
    options: [
      "Vì chúng không tương thích với phần cứng mới",
      "Vì chúng có thể chứa các lỗ hổng đã được công bố (CVE) mà tin tặc đã biết cách khai thác",
      "Vì chúng tốn nhiều bộ nhớ",
      "Vì chúng không có giao diện đẹp"
    ],
    answer: 1
  },
  {
    id: 163, clo: "CLO4.2", group: "CLO4",
    q: "Vụ tấn công Jeep Hack (2015) đã chứng minh điều gì?",
    options: [
      "Xe hơi không thể bị hack",
      "Tin tặc có thể điều khiển phương tiện vật lý từ xa qua mạng di động",
      "Chỉ có thể hack khi kết nối dây trực tiếp",
      "Hệ thống giải trí trên xe rất an toàn"
    ],
    answer: 1
  },
  {
    id: 164, clo: "CLO4.2", group: "CLO4",
    q: "Tấn công \"Phishing\" nhắm vào người dùng IoT thường nhằm mục đích gì?",
    options: [
      "Lấy cắp thông tin đăng nhập tài khoản quản lý thiết bị (Cloud account)",
      "Làm hỏng thiết bị vật lý",
      "Chặn sóng Wi-Fi",
      "Tăng dung lượng lưu trữ đám mây"
    ],
    answer: 0
  },
  {
    id: 165, clo: "CLO4.2", group: "CLO4",
    q: "Mã độc Stuxnet lây lan ban đầu qua đường nào?",
    options: [
      "Email lừa đảo",
      "USB (ổ cứng di động)",
      "Wi-Fi công cộng",
      "Tin nhắn SMS"
    ],
    answer: 1
  },
  {
    id: 166, clo: "CLO4.2", group: "CLO4",
    q: "Quy chuẩn QCVN 135:2024/BTTTT yêu cầu gì về mật khẩu mặc định của Camera?",
    options: [
      "Có thể giữ nguyên mãi mãi",
      "Phải yêu cầu người dùng thay đổi ngay khi kích hoạt lần đầu",
      "Phải là \"123456\"",
      "Không cần đặt mật khẩu"
    ],
    answer: 1
  },
  {
    id: 167, clo: "CLO4.2", group: "CLO4",
    q: "\"Vi phân đoạn mạng\" (Micro-segmentation) giúp gì trong bảo mật IoT?",
    options: [
      "Giúp mạng chạy nhanh hơn",
      "Ngăn chặn kẻ tấn công di chuyển ngang (lateral movement) từ thiết bị IoT sang các hệ thống quan trọng khác",
      "Tiết kiệm địa chỉ IP",
      "Giảm chi phí phần cứng"
    ],
    answer: 1
  },
  {
    id: 168, clo: "CLO4.2", group: "CLO4",
    q: "TPM (Trusted Platform Module) là gì?",
    options: [
      "Một phần mềm diệt virus",
      "Một chip bảo mật phần cứng dùng để lưu trữ khóa mã hóa an toàn",
      "Một giao thức mạng",
      "Một loại cảm biến nhiệt độ"
    ],
    answer: 1
  },
  {
    id: 169, clo: "CLO4.2", group: "CLO4",
    q: "Tấn công \"Sleep Deprivation\" (Làm cạn kiệt năng lượng) hoạt động ra sao?",
    options: [
      "Ngắt nguồn điện của thiết bị",
      "Gửi liên tục các yêu cầu giả mạo buộc thiết bị phải xử lý, ngăn không cho thiết bị chuyển sang chế độ ngủ",
      "Làm hỏng pin vật lý",
      "Tắt màn hình thiết bị"
    ],
    answer: 1
  },

  // ==================== CLO4.3 (170 - 181) ====================
  {
    id: 170, clo: "CLO4.3", group: "CLO4",
    q: "Tấn công kênh kề (Side-Channel Attack) loại SPA (Simple Power Analysis) dựa trên nguyên lý nào?",
    options: [
      "Phân tích mã nguồn phần mềm",
      "Quan sát trực quan biểu đồ tiêu thụ điện năng để đoán khóa mật mã",
      "Đo thời gian phản hồi của mạng",
      "Sử dụng sóng vô tuyến để gây nhiễu"
    ],
    answer: 1
  },
  {
    id: 171, clo: "CLO4.3", group: "CLO4",
    q: "Trong tấn công định tuyến \"Sinkhole\", nút độc hại làm gì?",
    options: [
      "Tạo ra một đường hầm bí mật",
      "Quảng bá thông tin định tuyến sai lệch để thu hút mọi luồng dữ liệu về phía nó",
      "Giả mạo nhiều danh tính cùng lúc",
      "Tắt nguồn các nút lân cận"
    ],
    answer: 1
  },
  {
    id: 172, clo: "CLO4.3", group: "CLO4",
    q: "Sự khác biệt chính giữa \"Sinkhole Attack\" và \"Wormhole Attack\" là gì?",
    options: [
      "Sinkhole cần 1 nút, Wormhole cần ít nhất 2 nút tạo đường hầm",
      "Sinkhole tấn công vật lý, Wormhole tấn công mạng",
      "Sinkhole dùng để DDoS, Wormhole dùng để đào tiền ảo",
      "Không có sự khác biệt"
    ],
    answer: 0
  },
  {
    id: 173, clo: "CLO4.3", group: "CLO4",
    q: "Giao diện JTAG/UART trên bo mạch thiết bị IoT thường bị tin tặc khai thác để làm gì?",
    options: [
      "Sạc pin cho thiết bị",
      "Truy cập trực tiếp vào firmware và bộ nhớ để trích xuất dữ liệu hoặc thay đổi cấu hình (Hardware Tampering)",
      "Kết nối màn hình ngoài",
      "Tăng sóng Wi-Fi"
    ],
    answer: 1
  },
  {
    id: 174, clo: "CLO4.3", group: "CLO4",
    q: "\"Sybil Attack\" nguy hiểm đối với các mạng IoT sử dụng cơ chế gì?",
    options: [
      "Cơ chế mã hóa AES",
      "Cơ chế bỏ phiếu (voting) hoặc định tuyến đa đường",
      "Cơ chế nén dữ liệu",
      "Cơ chế cấp nguồn qua Ethernet"
    ],
    answer: 1
  },
  {
    id: 175, clo: "CLO4.3", group: "CLO4",
    q: "Vụ tấn công vào nhà cung cấp camera Verkada lộ ra điểm yếu nào trong quản lý?",
    options: [
      "Lỗ hổng trong thuật toán mã hóa video",
      "Quản lý quyền truy cập tập trung lỏng lẻo (Super Admin account)",
      "Camera bị hỏng phần cứng",
      "Mạng lưới bị cắt cáp quang"
    ],
    answer: 1
  },
  {
    id: 176, clo: "CLO4.3", group: "CLO4",
    q: "Theo QCVN 135:2024/BTTTT, tính năng \"Secure Wipe\" (Xóa dữ liệu an toàn) dùng để làm gì?",
    options: [
      "Xóa bụi bẩn trên ống kính camera",
      "Đảm bảo dữ liệu người dùng không thể khôi phục khi chuyển nhượng hoặc thải bỏ thiết bị",
      "Xóa video cũ để tiết kiệm thẻ nhớ",
      "Xóa virus tự động"
    ],
    answer: 1
  },
  {
    id: 177, clo: "CLO4.3", group: "CLO4",
    q: "Kỹ thuật DPA (Differential Power Analysis) mạnh hơn SPA ở điểm nào?",
    options: [
      "Dùng ít năng lượng hơn",
      "Sử dụng thống kê trên hàng ngàn mẫu đo để tìm mối tương quan, khôi phục khóa ngay cả khi có nhiễu",
      "Thực hiện nhanh hơn",
      "Không cần tiếp xúc vật lý"
    ],
    answer: 1
  },
  {
    id: 178, clo: "CLO4.3", group: "CLO4",
    q: "Tại sao giao thức RPL (IPv6 Routing Protocol for Low-Power and Lossy Networks) lại dễ bị tấn công định tuyến?",
    options: [
      "Vì nó không hỗ trợ IP",
      "Vì nó thường ưu tiên tối ưu hóa năng lượng và hiệu suất hơn là các cơ chế xác thực bảo mật phức tạp",
      "Vì nó chỉ chạy trên cáp đồng",
      "Vì nó do hacker tạo ra"
    ],
    answer: 1
  },
  {
    id: 179, clo: "CLO4.3", group: "CLO4",
    q: "Command Injection khác SQL Injection ở điểm nào?",
    options: [
      "Command Injection tấn công vào hệ điều hành (Shell), SQL Injection tấn công vào cơ sở dữ liệu",
      "Command Injection dùng chuột, SQL Injection dùng bàn phím",
      "Command Injection chỉ xảy ra trên Windows",
      "Không có gì khác nhau"
    ],
    answer: 0
  },
  {
    id: 180, clo: "CLO4.3", group: "CLO4",
    q: "Botnet BadBox 2.0 (2024-2025) nhắm vào loại thiết bị nào là chủ yếu?",
    options: [
      "Máy tính xách tay cao cấp",
      "Android TV Box giá rẻ và Router không rõ nguồn gốc",
      "Máy chủ của chính phủ",
      "Điện thoại iPhone"
    ],
    answer: 1
  },
  {
    id: 181, clo: "CLO4.3", group: "CLO4",
    q: "\"Root of Trust\" (RoT) trong bảo mật phần cứng đảm bảo điều gì?",
    options: [
      "Thiết bị luôn có kết nối Internet",
      "Có một điểm xuất phát tin cậy bất biến (thường là trong chip) để xác thực toàn bộ chuỗi khởi động và phần mềm sau đó",
      "Người dùng có quyền Root thiết bị",
      "Dữ liệu luôn được sao lưu"
    ],
    answer: 1
  },

  // ==================== CLO4.4 (182 - 194) ====================
  {
    id: 182, clo: "CLO4.4", group: "CLO4",
    q: "Chiến lược \"Zero Trust\" áp dụng cho IoT đòi hỏi nguyên tắc cốt lõi nào?",
    options: [
      "Tin tưởng tuyệt đối các thiết bị trong mạng nội bộ (LAN)",
      "\"Không tin bất cứ ai, luôn luôn xác minh\" - Xác thực mọi thiết bị, mọi kết nối dù ở trong hay ngoài mạng",
      "Chỉ tin tưởng thiết bị của hãng nổi tiếng",
      "Không sử dụng tường lửa"
    ],
    answer: 1
  },
  {
    id: 183, clo: "CLO4.4", group: "CLO4",
    q: "Trong bối cảnh QCVN 135:2024, lộ trình bắt buộc tuân thủ đối với thiết bị nhập khẩu là khi nào?",
    options: [
      "Đã áp dụng từ năm 2020",
      "Bắt đầu kiểm định từ 15/02/2025 và bắt buộc hoàn toàn từ 01/01/2026",
      "Chỉ khuyến khích, không bắt buộc",
      "Bắt đầu từ năm 2030"
    ],
    answer: 1
  },
  {
    id: 184, clo: "CLO4.4", group: "CLO4",
    q: "Để chống lại tấn công kênh kề (SCA) về thời gian (Timing Attacks), giải pháp lập trình nào là hiệu quả nhất?",
    options: [
      "Tăng tốc độ CPU",
      "Viết thuật toán thực thi trong thời gian hằng số (Constant-time algorithms) bất kể dữ liệu đầu vào",
      "Thêm lệnh chờ (sleep) ngẫu nhiên",
      "Sử dụng ngôn ngữ Python"
    ],
    answer: 1
  },
  {
    id: 185, clo: "CLO4.4", group: "CLO4",
    q: "\"Defense in Depth\" (Phòng thủ chiều sâu) cho hệ sinh thái IoT bao gồm những lớp nào?",
    options: [
      "Chỉ cần cài phần mềm diệt virus",
      "Kết hợp bảo mật thiết bị (Hardening), bảo mật mạng (Segmentation), bảo mật đám mây và quy trình quản lý",
      "Chỉ cần tường lửa mạnh",
      "Chỉ cần mã hóa dữ liệu"
    ],
    answer: 1
  },
  {
    id: 186, clo: "CLO4.4", group: "CLO4",
    q: "Tại sao tấn công vào chuỗi cung ứng (Supply Chain Attack) như trường hợp sử dụng thư viện Log4j lại gây hậu quả nghiêm trọng cho IoT?",
    options: [
      "Vì thiết bị IoT rất khó cập nhật miếng vá (patch) đồng loạt trên diện rộng",
      "Vì Log4j chỉ chạy trên máy chủ",
      "Vì thiết bị IoT không dùng Java",
      "Vì hacker không thích tấn công phần mềm"
    ],
    answer: 0
  },
  {
    id: 187, clo: "CLO4.4", group: "CLO4",
    q: "Kỹ thuật \"Selective Forwarding\" (Chuyển tiếp chọn lọc) tinh vi hơn \"Blackhole\" ở điểm nào?",
    options: [
      "Nó hủy toàn bộ gói tin nên dễ bị phát hiện",
      "Nó vẫn chuyển tiếp gói tin thường nhưng âm thầm hủy các gói tin quan trọng (như báo động), giúp che giấu hành vi độc hại lâu hơn",
      "Nó tấn công vào lớp vật lý",
      "Nó sử dụng nhiều năng lượng hơn"
    ],
    answer: 1
  },
  {
    id: 188, clo: "CLO4.4", group: "CLO4",
    q: "Deepfake và AI đe dọa an ninh IoT năm 2025 theo cách mới nào?",
    options: [
      "AI tự động lập trình firmware an toàn",
      "Sử dụng dữ liệu hình ảnh/giọng nói thu thập từ IoT bị hack để tạo kịch bản lừa đảo xác thực sinh trắc học",
      "Làm giảm băng thông mạng",
      "Giúp camera chụp ảnh đẹp hơn"
    ],
    answer: 1
  },
  {
    id: 189, clo: "CLO4.4", group: "CLO4",
    q: "Một hệ thống IoT y tế (IoMT) sử dụng hệ điều hành cũ không còn hỗ trợ (như Windows 7) vi phạm nguyên tắc nào trong OWASP Top 10?",
    options: [
      "Weak Passwords",
      "Use of Insecure or Outdated Components",
      "Lack of Physical Hardening",
      "Insecure Data Transfer"
    ],
    answer: 1
  },
  {
    id: 190, clo: "CLO4.4", group: "CLO4",
    q: "Trong kiến trúc bảo mật, tại sao việc \"Xác thực liên tục\" (Continuous Authentication) lại khó triển khai trên IoT thụ động (passive sensors)?",
    options: [
      "Do hạn chế về năng lượng và tài nguyên tính toán",
      "Do cảm biến không có màn hình",
      "Do cảm biến quá nhỏ",
      "Do không có bàn phím"
    ],
    answer: 0
  },
  {
    id: 191, clo: "CLO4.4", group: "CLO4",
    q: "Để ngăn chặn tấn công \"Firmware Implant\", cơ chế nào là quan trọng nhất ở giai đoạn sản xuất?",
    options: [
      "Sử dụng vỏ nhựa cứng",
      "Khóa các cổng debug (JTAG/UART) và thiết lập eFuse (cầu chì điện tử) để ngăn ghi đè bộ nhớ",
      "Dán tem bảo hành",
      "Sơn màu đen cho thiết bị"
    ],
    answer: 1
  },
  {
    id: 192, clo: "CLO4.4", group: "CLO4",
    q: "Ransomware tấn công vào IoT (như DeadBolt nhắm vào NAS) khác với Ransomware trên PC ở điểm nào?",
    options: [
      "Không đòi tiền",
      "Thường nhắm vào việc khóa quyền truy cập thiết bị hoặc xóa dữ liệu firmware thay vì chỉ mã hóa file người dùng",
      "Chỉ tấn công vào ban đêm",
      "Dễ giải mã hơn"
    ],
    answer: 1
  },
  {
    id: 193, clo: "CLO4.4", group: "CLO4",
    q: "Mô hình \"Ransomware-as-a-Service\" (RaaS) ảnh hưởng thế nào đến tình hình an ninh mạng Việt Nam 2024?",
    options: [
      "Giảm số lượng vụ tấn công",
      "Giúp các cuộc tấn công trở nên dễ dàng hơn, mở rộng phạm vi và mức độ nguy hiểm do chuyên môn hóa tội phạm",
      "Chỉ ảnh hưởng đến doanh nghiệp nước ngoài",
      "Giúp doanh nghiệp bảo mật tốt hơn"
    ],
    answer: 1
  },
  {
    id: 194, clo: "CLO4.4", group: "CLO4",
    q: "Yếu tố nào là thách thức lớn nhất trong việc chuẩn hóa bảo mật IoT toàn cầu (Heterogeneity)?",
    options: [
      "Sự đa dạng quá lớn về phần cứng, hệ điều hành và giao thức kết nối khiến không thể áp dụng một giải pháp duy nhất",
      "Giá thành chip quá cao",
      "Thiếu nhân lực IT",
      "Internet quá chậm"
    ],
    answer: 0
  },

  // ==================== CLO5.1 (195 - 205) ====================
  {
    id: 195, clo: "CLO5.1", group: "CLO5",
    q: "Bước đầu tiên quan trọng nhất trong quy trình thiết kế hệ thống IoT là gì?",
    options: [
      "Mua linh kiện phần cứng",
      "Viết mã nguồn firmware",
      "Xác định mục đích và đặc tả yêu cầu",
      "Thiết kế giao diện Dashboard"
    ],
    answer: 2
  },
  {
    id: 196, clo: "CLO5.1", group: "CLO5",
    q: "\"Thực thể Ảo\" (Virtual Entity) trong mô hình miền IoT được hiểu là gì?",
    options: [
      "Một cảm biến vật lý",
      "Đại diện kỹ thuật số của thực thể vật lý trong không gian số",
      "Một robot ảo",
      "Môi trường giả lập trên máy tính"
    ],
    answer: 1
  },
  {
    id: 197, clo: "CLO5.1", group: "CLO5",
    q: "Kiến trúc IoT cơ bản nhất bao gồm bao nhiêu lớp?",
    options: [
      "3 lớp",
      "5 lớp",
      "7 lớp",
      "2 lớp"
    ],
    answer: 0
  },
  {
    id: 198, clo: "CLO5.1", group: "CLO5",
    q: "Vi điều khiển (MCU) nào sau đây tích hợp sẵn Wi-Fi và Bluetooth?",
    options: [
      "Arduino Uno (ATmega328P)",
      "STM32F103",
      "ESP32",
      "PIC16F877A"
    ],
    answer: 2
  },
  {
    id: 199, clo: "CLO5.1", group: "CLO5",
    q: "MQTT là viết tắt của cụm từ gì?",
    options: [
      "Message Queuing Telemetry Transport",
      "Message Query Transmission Type",
      "Mobile Quality Text Transfer",
      "Machine Quest Time Transport"
    ],
    answer: 0
  },
  {
    id: 200, clo: "CLO5.1", group: "CLO5",
    q: "Đơn vị năng lượng thường dùng để đo dung lượng pin cho thiết bị IoT là gì?",
    options: [
      "Watts (W)",
      "Volts (V)",
      "Milliampere-giờ (mAh)",
      "Hertz (Hz)"
    ],
    answer: 2
  },
  {
    id: 201, clo: "CLO5.1", group: "CLO5",
    q: "Khái niệm \"Edge Computing\" (Điện toán Biên) nghĩa là gì?",
    options: [
      "Xử lý dữ liệu hoàn toàn trên Cloud",
      "Xử lý dữ liệu ngay tại vị trí thu thập (thiết bị hoặc gateway)",
      "Xử lý dữ liệu thủ công bởi con người",
      "Xử lý dữ liệu tại trung tâm dữ liệu quốc gia"
    ],
    answer: 1
  },
  {
    id: 202, clo: "CLO5.1", group: "CLO5",
    q: "Để thiết bị IoT giao tiếp xa hàng km mà tiết kiệm pin, công nghệ nào phù hợp nhất?",
    options: [
      "Wi-Fi",
      "Bluetooth",
      "LoRaWAN",
      "NFC"
    ],
    answer: 2
  },
  {
    id: 203, clo: "CLO5.1", group: "CLO5",
    q: "\"Dashboard\" trong hệ thống IoT dùng để làm gì?",
    options: [
      "Lập trình vi điều khiển",
      "Trực quan hóa dữ liệu và giám sát hệ thống",
      "Thiết kế mạch in",
      "Mã hóa dữ liệu"
    ],
    answer: 1
  },
  {
    id: 204, clo: "CLO5.1", group: "CLO5",
    q: "Loại bộ nhớ nào trên ESP32 dùng để lưu trữ dữ liệu khi mất điện (non-volatile)?",
    options: [
      "RAM",
      "Flash",
      "Cache",
      "Register"
    ],
    answer: 1
  },
  {
    id: 205, clo: "CLO5.1", group: "CLO5",
    q: "Giao thức nào sử dụng mô hình Request/Response tương tự HTTP nhưng nhẹ hơn?",
    options: [
      "MQTT",
      "CoAP",
      "FTP",
      "SSH"
    ],
    answer: 1
  },

  // ==================== CLO5.2 (206 - 217) ====================
  {
    id: 206, clo: "CLO5.2", group: "CLO5",
    q: "Tại sao mô hình kiến trúc 5 lớp được ưu tiên hơn mô hình 3 lớp trong các dự án IoT phức tạp?",
    options: [
      "Vì nó rẻ hơn",
      "Vì nó bổ sung lớp Kinh doanh (Business) và Middleware để xử lý dữ liệu lớn và logic nghiệp vụ",
      "Vì nó sử dụng ít băng thông hơn",
      "Vì nó không cần kết nối Internet"
    ],
    answer: 1
  },
  {
    id: 207, clo: "CLO5.2", group: "CLO5",
    q: "Sự khác biệt chính về ứng dụng giữa ESP32 và STM32 là gì?",
    options: [
      "ESP32 mạnh về kết nối không dây, STM32 mạnh về điều khiển công nghiệp và thời gian thực",
      "STM32 có Wi-Fi tích hợp, ESP32 thì không",
      "ESP32 chỉ dùng cho công nghiệp nặng, STM32 dùng cho đồ chơi",
      "Không có sự khác biệt"
    ],
    answer: 0
  },
  {
    id: 208, clo: "CLO5.2", group: "CLO5",
    q: "Trong mô hình Fog Computing, \"Fog Node\" thường nằm ở đâu?",
    options: [
      "Trên cảm biến",
      "Tại trung tâm dữ liệu Cloud",
      "Ở lớp trung gian (Router, Gateway) giữa thiết bị biên và Cloud",
      "Bên ngoài mạng Internet"
    ],
    answer: 2
  },
  {
    id: 209, clo: "CLO5.2", group: "CLO5",
    q: "Tại sao vỏ hộp kim loại (nhôm/thép) lại gây khó khăn cho thiết bị IoT không dây?",
    options: [
      "Vì chúng quá nặng",
      "Vì chúng tạo ra lồng Faraday chắn sóng vô tuyến (RF)",
      "Vì chúng tản nhiệt kém",
      "Vì chúng dễ vỡ"
    ],
    answer: 1
  },
  {
    id: 210, clo: "CLO5.2", group: "CLO5",
    q: "Chế độ \"Deep Sleep\" giúp tiết kiệm năng lượng bằng cách nào?",
    options: [
      "Giảm độ sáng đèn LED",
      "Tắt CPU chính và hầu hết các ngoại vi, chỉ giữ lại RTC",
      "Ngắt kết nối Internet nhưng vẫn chạy CPU hết công suất",
      "Tăng tốc độ xử lý để hoàn thành việc nhanh hơn"
    ],
    answer: 1
  },
  {
    id: 211, clo: "CLO5.2", group: "CLO5",
    q: "Giao thức MQTT chạy trên nền tảng giao thức vận chuyển nào?",
    options: [
      "UDP",
      "TCP",
      "ICMP",
      "HTTP"
    ],
    answer: 1
  },
  {
    id: 212, clo: "CLO5.2", group: "CLO5",
    q: "Pin Lithium Thionyl Chloride (Li-SOCl2) được ưa chuộng cho cảm biến ngoài trời vì lý do gì?",
    options: [
      "Có thể sạc lại nhiều lần",
      "Giá thành rẻ nhất",
      "Dòng tự xả cực thấp và hoạt động tốt ở dải nhiệt độ rộng",
      "Kích thước rất nhỏ"
    ],
    answer: 2,
    pdfAnswer: 1,
    note: "⚠️ Lưu ý đối chiếu file PDF (trang 57): File PDF gốc đang tô vàng vào đáp án \"Giá thành rẻ nhất\", nhưng về mặt kỹ thuật IoT thì pin Li-SOCl2 có giá khá đắt và không sạc được — ưu điểm thực sự khiến nó được dùng cho cảm biến ngoài trời là \"Dòng tự xả cực thấp (<1%/năm) và hoạt động tốt ở dải nhiệt độ rộng (-55°C đến +85°C)\"."
  },
  {
    id: 213, clo: "CLO5.2", group: "CLO5",
    q: "\"Provisioning\" trong IoT là quá trình gì?",
    options: [
      "Nạp năng lượng cho pin",
      "Đăng ký và xác thực thiết bị mới vào hệ thống (cấp ID, chứng chỉ)",
      "Cập nhật phần mềm",
      "Thay thế cảm biến hỏng"
    ],
    answer: 1
  },
  {
    id: 214, clo: "CLO5.2", group: "CLO5",
    q: "Van thở (Vents) trên vỏ hộp thiết bị ngoài trời có tác dụng gì?",
    options: [
      "Để tản nhiệt cho CPU",
      "Cân bằng áp suất để ngăn hơi ẩm bị hút vào trong, đồng thời chặn nước",
      "Để luồn dây điện ra ngoài",
      "Để thu âm thanh"
    ],
    answer: 1
  },
  {
    id: 215, clo: "CLO5.2", group: "CLO5",
    q: "AWS IoT Core sử dụng cơ chế bảo mật nào để xác thực thiết bị?",
    options: [
      "Tài khoản và mật khẩu thông thường",
      "Chứng chỉ số X.509 hai chiều (Mutual TLS)",
      "Địa chỉ MAC",
      "Số điện thoại"
    ],
    answer: 1
  },
  {
    id: 216, clo: "CLO5.2", group: "CLO5",
    q: "PlatformIO khác biệt gì so với Arduino IDE truyền thống?",
    options: [
      "Chỉ hỗ trợ chip ESP32",
      "Không có giao diện đồ họa",
      "Hỗ trợ quản lý thư viện thông minh, debug mạnh mẽ và tích hợp trên VS Code",
      "Phải trả phí sử dụng"
    ],
    answer: 2
  },
  {
    id: 217, clo: "CLO5.2", group: "CLO5",
    q: "Khi nào nên sử dụng Raspberry Pi làm Gateway thay vì vi điều khiển?",
    options: [
      "Khi cần tiết kiệm pin tối đa",
      "Khi hệ thống cần chạy Linux, xử lý đa luồng phức tạp hoặc container (Docker)",
      "Khi chỉ cần đọc 1 cảm biến nhiệt độ",
      "Khi giá thành là yếu tố quan trọng nhất"
    ],
    answer: 1
  },

  // ==================== CLO5.3 (218 - 228) ====================
  {
    id: 218, clo: "CLO5.3", group: "CLO5",
    q: "Trong kiến trúc 5 lớp, lớp nào chịu trách nhiệm chuyển đổi dữ liệu thô thành thông tin có giá trị cho việc ra quyết định?",
    options: [
      "Perception Layer",
      "Network Layer",
      "Business Layer",
      "Middleware Layer"
    ],
    answer: 2
  },
  {
    id: 219, clo: "CLO5.3", group: "CLO5",
    q: "Tại sao CoAP sử dụng UDP lại phù hợp cho mạng lưới cảm biến diện rộng hơn MQTT sử dụng TCP?",
    options: [
      "UDP tin cậy hơn TCP",
      "UDP có overhead (gói tin phụ trợ) nhỏ hơn, giúp tiết kiệm băng thông và năng lượng cho thiết bị hay thức/ngủ",
      "UDP hỗ trợ mã hóa tốt hơn",
      "CoAP không cần địa chỉ IP"
    ],
    answer: 1
  },
  {
    id: 220, clo: "CLO5.3", group: "CLO5",
    q: "Kỹ thuật \"Duty Cycling\" 1% nghĩa là gì?",
    options: [
      "Thiết bị hoạt động liên tục nhưng chỉ dùng 1% công suất",
      "Thiết bị thức 1% thời gian chu kỳ và ngủ 99% thời gian còn lại",
      "Thiết bị chỉ gửi 1% lượng dữ liệu thu được",
      "Pin sẽ hỏng sau 1% thời gian sử dụng"
    ],
    answer: 1
  },
  {
    id: 221, clo: "CLO5.3", group: "CLO5",
    q: "Để bảo mật dữ liệu lưu trữ (Data at Rest) trên Flash của ESP32, giải pháp phần cứng nào được khuyến nghị?",
    options: [
      "Lưu dưới dạng file text ẩn",
      "Sử dụng Flash Encryption với thuật toán AES-XTS và khóa lưu trong eFuse",
      "Đổi đuôi file để hacker không nhận ra",
      "Chỉ lưu dữ liệu trên RAM"
    ],
    answer: 1
  },
  {
    id: 222, clo: "CLO5.3", group: "CLO5",
    q: "Một hệ thống cần phản hồi điều khiển Robot trong thời gian dưới 10ms. Kiến trúc nào phù hợp nhất?",
    options: [
      "Gửi dữ liệu lên AWS Cloud xử lý rồi trả về",
      "Sử dụng Fog Computing tại Gateway cục bộ",
      "Xử lý trực tiếp tại biên (Edge) trên vi điều khiển của Robot",
      "Gửi qua mạng 3G"
    ],
    answer: 2
  },
  {
    id: 223, clo: "CLO5.3", group: "CLO5",
    q: "Vấn đề \"Last Will and Testament\" (LWT) trong MQTT giải quyết tình huống nào?",
    options: [
      "Thiết bị hết pin",
      "Thiết bị gửi di chúc trước khi hỏng",
      "Broker thông báo cho các Subscriber khi thiết bị ngắt kết nối đột ngột",
      "Lưu dữ liệu cuối cùng vào database"
    ],
    answer: 2
  },
  {
    id: 224, clo: "CLO5.3", group: "CLO5",
    q: "Trong quy trình OTA (Update Firmware Over-The-Air), cơ chế \"Rollback\" có tác dụng gì?",
    options: [
      "Quay lại phiên bản firmware cũ nếu bản mới bị lỗi hoặc không khởi động được",
      "Xóa toàn bộ dữ liệu người dùng",
      "Tải lại bản cập nhật từ đầu",
      "Gửi báo cáo lỗi về server"
    ],
    answer: 0
  },
  {
    id: 225, clo: "CLO5.3", group: "CLO5",
    q: "Khi tích hợp cảm biến công nghiệp cũ (Modbus RTU) vào hệ thống IoT hiện đại, Gateway cần thực hiện chức năng gì?",
    options: [
      "Data Mapping (Ánh xạ dữ liệu) từ thanh ghi Modbus sang định dạng JSON/MQTT",
      "Tăng điện áp cho cảm biến",
      "Thay đổi firmware của cảm biến",
      "Kết nối trực tiếp cảm biến vào Wi-Fi"
    ],
    answer: 0
  },
  {
    id: 226, clo: "CLO5.3", group: "CLO5",
    q: "Tại sao không nên lưu Private Key trong mã nguồn (hard-coded) của firmware?",
    options: [
      "Vì nó làm tăng dung lượng file firmware",
      "Vì hacker có thể dịch ngược (reverse engineer) firmware để lấy khóa và giả mạo thiết bị",
      "Vì vi điều khiển không đọc được file text",
      "Vì nó làm chậm quá trình khởi động"
    ],
    answer: 1
  },
  {
    id: 227, clo: "CLO5.3", group: "CLO5",
    q: "Lợi ích chính của việc sử dụng hệ điều hành thời gian thực (FreeRTOS) trên ESP32 so với vòng lặp vô tận (Super Loop) là gì?",
    options: [
      "Chạy được các ứng dụng Windows",
      "Quản lý đa nhiệm (multitasking) và ưu tiên tác vụ (task scheduling) hiệu quả hơn",
      "Không cần viết code",
      "Tiết kiệm bộ nhớ RAM tuyệt đối"
    ],
    answer: 1
  },
  {
    id: 228, clo: "CLO5.3", group: "CLO5",
    q: "Trong thiết kế phần cứng, tại sao cần chú ý đến \"dòng rò\" (leakage current) của tụ điện và LDO khi thiết bị dùng pin?",
    options: [
      "Vì nó gây nóng mạch",
      "Vì nó tiêu tốn năng lượng ngay cả khi thiết bị đang ngủ (Deep Sleep)",
      "Vì nó làm nhiễu sóng Wi-Fi",
      "Vì nó làm tăng giá thành"
    ],
    answer: 1
  },

  // ==================== CLO5.4 (229 - 240) ====================
  {
    id: 229, clo: "CLO5.4", group: "CLO5",
    q: "Một hệ thống giám sát rung động động cơ công nghiệp yêu cầu lấy mẫu 10kHz và phát hiện lỗi ngay lập tức. Giải pháp thiết kế tối ưu nhất là gì?",
    options: [
      "Gửi toàn bộ dữ liệu thô (Raw data) 10kHz qua LoRaWAN về Server",
      "Sử dụng Edge Computing với vi điều khiển mạnh (như STM32 H7/ESP32) để tính toán FFT tại chỗ, chỉ gửi cảnh báo qua MQTT",
      "Lưu dữ liệu vào thẻ nhớ SD và định kỳ người đến lấy",
      "Gửi dữ liệu qua Wi-Fi lên Cloud để tính toán FFT"
    ],
    answer: 1
  },
  {
    id: 230, clo: "CLO5.4", group: "CLO5",
    q: "Tấn công \"Man-in-the-Middle\" (MitM) trong IoT có thể bị ngăn chặn hiệu quả nhất bằng cách nào?",
    options: [
      "Ẩn tên mạng Wi-Fi (SSID Hiding)",
      "Sử dụng mã hóa TLS/SSL với xác thực Certificate Pinning hoặc Mutual Auth",
      "Thay đổi mật khẩu thường xuyên",
      "Sử dụng địa chỉ IP tĩnh"
    ],
    answer: 1
  },
  {
    id: 231, clo: "CLO5.4", group: "CLO5",
    q: "Khi thiết kế mạng LoRaWAN cho một thành phố thông minh (Smart City), yếu tố nào ảnh hưởng lớn nhất đến dung lượng mạng (Capacity)?",
    options: [
      "Số lượng Gateway và việc phân bổ Spreading Factor (SF)",
      "Dung lượng pin của cảm biến",
      "Loại dữ liệu gửi đi",
      "Màu sắc của thiết bị"
    ],
    answer: 0
  },
  {
    id: 232, clo: "CLO5.4", group: "CLO5",
    q: "Tại sao việc sử dụng chip bảo mật chuyên dụng (Secure Element như ATECC608) lại an toàn hơn lưu key trong Flash Encryption của MCU?",
    options: [
      "Vì nó rẻ hơn",
      "Vì nó cung cấp khả năng chống tấn công vật lý (Tamper resistance) và key không bao giờ rời khỏi chip này (kể cả khi vi xử lý chính bị hack)",
      "Vì nó giúp tăng tốc độ Wi-Fi",
      "Vì nó có dung lượng lưu trữ lớn hơn"
    ],
    answer: 1
  },
  {
    id: 233, clo: "CLO5.4", group: "CLO5",
    q: "Trong mô hình 5 lớp, \"Service Discovery\" (Khám phá dịch vụ) thường nằm ở lớp nào và có vai trò gì?",
    options: [
      "Perception Layer - Tìm cảm biến",
      "Middleware Layer - Tự động phát hiện và cấu hình các thiết bị/dịch vụ mới tham gia mạng",
      "Business Layer - Tìm kiếm khách hàng",
      "Network Layer - Tìm địa chỉ IP"
    ],
    answer: 1
  },
  {
    id: 234, clo: "CLO5.4", group: "CLO5",
    q: "Khi lựa chọn anten cho thiết bị IoT vỏ nhựa đặt ngoài trời, loại anten nào cho hiệu suất tốt nhất và ổn định nhất?",
    options: [
      "PCB Antenna (Anten in trên mạch)",
      "Chip Antenna (Anten gốm nhỏ)",
      "External Dipole Antenna (Anten râu bên ngoài) có đầu nối IP67",
      "Dây đồng hàn trực tiếp"
    ],
    answer: 2
  },
  {
    id: 235, clo: "CLO5.4", group: "CLO5",
    q: "Hệ thống phát hiện xâm nhập (IDS) trong IoT Network Layer hoạt động dựa trên nguyên lý nào?",
    options: [
      "Kiểm tra vân tay người dùng",
      "Giám sát lưu lượng mạng (Traffic analysis) để phát hiện các mẫu hành vi bất thường (Anomaly detection)",
      "Quét virus trên từng thiết bị",
      "Chặn tất cả các cổng kết nối"
    ],
    answer: 1
  },
  {
    id: 236, clo: "CLO5.4", group: "CLO5",
    q: "Một thiết bị IoT bị treo (hang) do lỗi phần mềm. Cơ chế phần cứng nào giúp nó tự phục hồi mà không cần con người can thiệp?",
    options: [
      "Nút Reset vật lý",
      "Watchdog Timer (WDT)",
      "Cầu chì",
      "Đèn báo lỗi"
    ],
    answer: 1
  },
  {
    id: 237, clo: "CLO5.4", group: "CLO5",
    q: "Trong thiết kế PCB cho IoT, kỹ thuật \"Ground Pouring\" và \"Via Stitching\" có tác dụng gì chính?",
    options: [
      "Làm đẹp mạch in",
      "Giảm nhiễu điện từ (EMI) và cải thiện tính toàn vẹn tín hiệu (Signal Integrity)",
      "Tiết kiệm dung dịch rửa mạch",
      "Tăng độ dẻo của mạch"
    ],
    answer: 1
  },
  {
    id: 238, clo: "CLO5.4", group: "CLO5",
    q: "Sự khác biệt giữa mô hình dữ liệu \"Time-series\" (Chuỗi thời gian) và mô hình quan hệ (Relational) trong lưu trữ dữ liệu IoT?",
    options: [
      "Time-series tối ưu cho việc ghi và truy vấn dữ liệu theo mốc thời gian (timestamp), phù hợp với dữ liệu cảm biến liên tục",
      "Quan hệ tối ưu cho dữ liệu cảm biến",
      "Time-series không hỗ trợ truy vấn SQL",
      "Quan hệ lưu trữ nhanh hơn Time-series"
    ],
    answer: 0
  },
  {
    id: 239, clo: "CLO5.4", group: "CLO5",
    q: "Tại sao giao thức HTTP/RESTful thường không được khuyến khích cho các thiết bị IoT chạy pin so với MQTT/CoAP?",
    options: [
      "Vì HTTP khó lập trình",
      "Vì HTTP có Header lớn (verbose), không giữ kết nối (stateless), gây tốn băng thông và năng lượng thiết lập lại kết nối TCP mỗi lần gửi",
      "Vì HTTP không bảo mật",
      "Vì Cloud không hỗ trợ HTTP"
    ],
    answer: 1
  },
  {
    id: 240, clo: "CLO5.4", group: "CLO5",
    q: "Trong bối cảnh IIoT (IoT Công nghiệp), chuẩn giao tiếp vật lý nào được ưu tiên để chống nhiễu trên đường dây dài?",
    options: [
      "I2C",
      "RS-485 (Differential signaling)",
      "SPI",
      "UART (TTL)"
    ],
    answer: 1
  }
];
