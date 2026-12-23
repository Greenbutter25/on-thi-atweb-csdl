// Ngân hàng trọn bộ 380 câu hỏi trắc nghiệm An toàn Web và Cơ sở dữ liệu (Chương 1 – Chương 7)
window.CHAPTER_META = [
  {
    "id": "Chương 1",
    "chapterNo": 1,
    "part": "Phần I: An toàn Ứng dụng Web",
    "code": "CHƯƠNG 1",
    "title": "TỔNG QUAN VỀ BẢO MẬT ỨNG DỤNG WEB",
    "focus": "HTTP/HTTPS, URL/URI/URN, Session & Cookie, kiến trúc 3 lớp, phòng vệ theo chiều sâu (Defense in Depth), OWASP Top 10 (2013, 2017, 2021).",
    "count": 95
  },
  {
    "id": "Chương 2",
    "chapterNo": 2,
    "part": "Phần I: An toàn Ứng dụng Web",
    "code": "CHƯƠNG 2",
    "title": "CÁC DẠNG TẤN CÔNG LÊN ỨNG DỤNG WEB",
    "focus": "XSS (Stored, Reflected, DOM-based, bộ lọc & escape), CSRF, SQL Injection, tấn công cơ chế xác thực, lỗi logic & thiết kế, tấn công trình duyệt & sự riêng tư (SOP, DNS Rebinding, Tor, DNSSEC).",
    "count": 91
  },
  {
    "id": "Chương 3",
    "chapterNo": 3,
    "part": "Phần I: An toàn Ứng dụng Web",
    "code": "CHƯƠNG 3",
    "title": "BẢO MẬT MÁY CHỦ WEB, ỨNG DỤNG VÀ TRÌNH DUYỆT WEB",
    "focus": "Cấu hình & lỗ hổng máy chủ web (Path Traversal, Buffer Overflow), điều khiển truy nhập (AuthN/AuthZ/Admin), HTTP Basic/Digest, SSO, bảo mật phiên & token, bảo mật CSDL, hệ thống file & trình duyệt.",
    "count": 72
  },
  {
    "id": "Chương 4",
    "chapterNo": 4,
    "part": "Phần I: An toàn Ứng dụng Web",
    "code": "CHƯƠNG 4",
    "title": "BẢO MẬT TRONG PHÁT TRIỂN VÀ TRIỂN KHAI ỨNG DỤNG WEB",
    "focus": "Chi phí sửa lỗi theo vòng đời, hướng tiếp cận toàn diện vs thâm nhập & vá, mô hình bảo mật triển khai, Microsoft SDL, OWASP CLASP, OWASP SAMM, BSIMM.",
    "count": 32
  },
  {
    "id": "Chương 5",
    "chapterNo": 5,
    "part": "Phần II: An toàn Cơ sở dữ liệu",
    "code": "CHƯƠNG 5",
    "title": "TỔNG QUAN VỀ BẢO MẬT CƠ SỞ DỮ LIỆU",
    "focus": "Khái niệm & 3 thuộc tính CIA, mô hình bảo mật 7 lớp, 6 khâu thực hiện bảo mật CSDL, các dạng tấn công (SQLi, tràn bộ đệm, DoS, Trojan CSDL), Top 10 đe dọa Imperva & Top 10 lỗ hổng CSDL thực tế.",
    "count": 30
  },
  {
    "id": "Chương 6",
    "chapterNo": 6,
    "part": "Phần II: An toàn Cơ sở dữ liệu",
    "code": "CHƯƠNG 6",
    "title": "CÁC CƠ CHẾ BẢO MẬT CƠ SỞ DỮ LIỆU",
    "focus": "Xác thực & trao quyền (GRANT/DENY/REVOKE), bảo mật mật khẩu & tài khoản quản trị, mã hóa CSDL (mã hóa đối xứng, ứng dụng vs DBMS, TDE, thiết bị lưu trữ), chuỗi kết nối, tường lửa CSDL, mô hình MySQL/Oracle & đánh giá MiCORE.",
    "count": 30
  },
  {
    "id": "Chương 7",
    "chapterNo": 7,
    "part": "Phần II: An toàn Cơ sở dữ liệu",
    "code": "CHƯƠNG 7",
    "title": "SAO LƯU, KHÔI PHỤC DỰ PHÒNG, KIỂM TOÁN VÀ GIÁM SÁT HOẠT ĐỘNG CSDL",
    "focus": "Các dạng sao lưu (Full, Differential/Incremental, Log, File), 3 mô hình khôi phục (Simple, Full, Bulk_log), an toàn dữ liệu sao lưu, 7 dạng kiểm toán CSDL, công cụ kiểm toán, hệ thống DAM & 5 điều nên/không nên.",
    "count": 30
  }
];

window.DEFAULT_QUESTIONS = [
  {
    "id": 1,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 1,
    "code": "C1-01",
    "question": "Đâu KHÔNG phải là một dạng của Lỗi cấu hình an ninh?",
    "options": [
      "Lưu trữ trên đám mây mở",
      "Cấu hình ngầm định không an toàn hoặc không đầy đủ",
      "HTTP header cấu hình sai",
      "Thông báo lỗi"
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "Theo OWASP Top 10 2017 (mục 1.3), dạng lỗi đúng phải là 'Thông báo lỗi chứa thông tin nhạy cảm'. Bản thân việc có 'Thông báo lỗi' thông thường không phải là lỗi cấu hình an ninh.",
    "answer": 3,
    "topic": "OWASP Top 10 (2013, 2017, 2021)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 2,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 2,
    "code": "C1-02",
    "question": "Kiến trúc logic 3 lớp (3-tier) của ứng dụng web từ trên xuống dưới theo thứ tự bao gồm:",
    "options": [
      "Presentation, Data Access, Business Logic",
      "Data Access, Business Logic, Presentation",
      "Presentation, Business Logic, Data Access",
      "Business Logic, Presentation, Data Access"
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Kiến trúc 3 lớp theo thứ tự từ trên xuống dưới gồm: Lớp trình diễn (Presentation) → Lớp logic nghiệp vụ (Business Logic) → Lớp truy nhập dữ liệu (Data Access).",
    "answer": 2,
    "topic": "Session, Cookie & Kiến trúc 3 lớp",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 3,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 3,
    "code": "C1-03",
    "question": "Các phương thức yêu cầu mà trình duyệt web hỗ trợ bao gồm:",
    "options": [
      "GET, HEAD, DEL",
      "GET, HEAD, POST",
      "GETS, HEADS, POSTS",
      "GETS, HEADS, PUTS"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Ba phương thức yêu cầu phổ biến nhất được các trình duyệt web hỗ trợ là GET, HEAD và POST.",
    "answer": 1,
    "topic": "HTTP/HTTPS & Giao thức Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 4,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 4,
    "code": "C1-04",
    "question": "Mã trạng thái đáp ứng 'cấm truy nhập' và 'lỗi xử lý scripts' trên máy chủ là...",
    "options": [
      "403 và 500",
      "403 và 404",
      "404 và 500",
      "200 và 500"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Mã 403 (Forbidden) là cấm truy nhập; mã 500 (Internal Server Error) là lỗi xử lý scripts trên máy chủ (404 là không tìm thấy, 200 là thành công).",
    "answer": 0,
    "topic": "HTTP/HTTPS & Giao thức Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 5,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 5,
    "code": "C1-05",
    "question": "Đâu là 1 danh mục mới trong top 10 OWASP 2021?",
    "options": [
      "A01:2021-Broken Access Control",
      "A02:2021-Cryptographic Failures",
      "A03:2021-Injection",
      "A04:2021-Insecure Design"
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "A04:2021-Insecure Design (Thiết kế không an toàn) là một trong 3 danh mục hoàn toàn mới được bổ sung vào OWASP Top 10 phiên bản 2021.",
    "answer": 3,
    "topic": "OWASP Top 10 (2013, 2017, 2021)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 6,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 6,
    "code": "C1-06",
    "question": "Nhiều nghiên cứu về tấn công, khai thác cho thấy thời gian trung bình cho phát hiện các vi phạm là khoảng ... ngày.",
    "options": [
      "100",
      "150",
      "200",
      "250"
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Nguyên văn giáo trình mục A10:2017 (Thiếu cơ chế giám sát và ghi log): thời gian trung bình cho phát hiện các vi phạm là khoảng 200 ngày.",
    "answer": 2,
    "topic": "OWASP Top 10 (2013, 2017, 2021)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 7,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 7,
    "code": "C1-07",
    "question": "Một trong các dạng thường gặp của lỗ hổng Rò rỉ dữ liệu nhạy cảm là:",
    "options": [
      "Máy khách web xác thực thông tin tài khoản với máy chủ sử dụng giao thức HTTP.",
      "Máy khách web xác thực thông tin tài khoản với máy chủ sử dụng giao thức HTTPS.",
      "Thăm các trang web sử dụng giao thức HTTPS.",
      "Thăm các trang web sử dụng giao thức HTTP."
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Giao thức HTTP truyền dữ liệu ở dạng rõ (plaintext), không mã hóa, nên gửi thông tin xác thực tài khoản qua HTTP dễ bị nghe lén và rò rỉ dữ liệu nhạy cảm.",
    "answer": 0,
    "topic": "OWASP Top 10 (2013, 2017, 2021)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 8,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 8,
    "code": "C1-08",
    "question": "Lớp bảo mật mạng đảm bảo hạ tầng mạng an toàn cho giao tiếp giữa...",
    "options": [
      "máy chủ web và máy chủ ứng dụng.",
      "máy chủ web và máy chủ CSDL.",
      "máy chủ web và máy chủ DNS.",
      "máy chủ và máy khách web."
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "Theo mục 1.4.3 giáo trình, lớp bảo mật mạng (Network) đảm bảo cung cấp hạ tầng mạng an toàn cho giao tiếp giữa máy chủ và máy khách web.",
    "answer": 3,
    "topic": "Phòng vệ theo chiều sâu (Defense in Depth)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 9,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 9,
    "code": "C1-09",
    "question": "Tấn công khai thác lỗi XXE xảy ra khi một số bộ xử lý tài liệu XML cũ hoặc được cấu hình kém xử lý các tài liệu XML có chứa tham chiếu đến các...",
    "options": [
      "thực thể bên trong.",
      "mã bên ngoài.",
      "mã bên trong.",
      "thực thể bên ngoài."
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "XXE là viết tắt của XML External Entities (thực thể bên ngoài của XML).",
    "answer": 3,
    "topic": "OWASP Top 10 (2013, 2017, 2021)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 10,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 10,
    "code": "C1-10",
    "question": "Giao thức HTTP hoạt động theo phương thức....",
    "options": [
      "request - response.",
      "client server.",
      "requests - responses.",
      "response - request."
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "HTTP hoạt động theo phương thức yêu cầu – đáp ứng (request – response) trong mô hình giao tiếp khách – chủ (client – server).",
    "answer": 0,
    "topic": "HTTP/HTTPS & Giao thức Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 11,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 11,
    "code": "C1-11",
    "question": "Lỗ hổng Injection (Chèn mã) có thể bao gồm các dạng sau:",
    "options": [
      "Buffer overflow, SQL injection, XPath/XQuery injection.",
      "Buffer overflow, C# injection, XPath/XQuery injection.",
      "Buffer overflow, Python injection, XPath/XQuery injection.",
      "Buffer overflow, SQL injection, C++ injection."
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Theo phân loại OWASP Top 10 2017 trong slide Chương 1, các dạng Injection gồm Buffer overflow, SQL injection, XPath/XQuery injection, LDAP và Shell command injection.",
    "answer": 0,
    "topic": "OWASP Top 10 (2013, 2017, 2021)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 12,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 12,
    "code": "C1-12",
    "question": "Web session (phiên làm việc) là một kỹ thuật cho phép tạo ra ứng dụng web ... trên giao thức HTTP...",
    "options": [
      "có trạng thái / không trạng thái",
      "không trạng thái / có trạng thái",
      "có trạng thái / có trạng thái",
      "không trạng thái / không trạng thái"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Session bổ sung tính có trạng thái (stateful) cho ứng dụng web chạy trên nền giao thức HTTP vốn không lưu trạng thái (stateless).",
    "answer": 0,
    "topic": "Session, Cookie & Kiến trúc 3 lớp",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 13,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 13,
    "code": "C1-13",
    "question": "Đâu KHÔNG phải là một thành phần của ứng dụng web?",
    "options": [
      "Web Application Firewall",
      "Web session",
      "Web server",
      "Web client"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "WAF là thiết bị/giải pháp tường lửa bảo vệ bổ sung bên ngoài, không thuộc các thành phần cấu tạo cơ bản của một ứng dụng web.",
    "answer": 0,
    "topic": "URL, URI, URN & Thành phần Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 14,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 14,
    "code": "C1-14",
    "question": "Đâu là phát biểu đúng về URL và URI?",
    "options": [
      "URI chính xác hơn URL",
      "URL bao hàm URI",
      "URI bao hàm URL",
      "URL lớn hơn URI"
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "URI là tập hợp cha, bao gồm cả URL (định vị tài nguyên) và URN (định danh tên tài nguyên).",
    "answer": 2,
    "topic": "URL, URI, URN & Thành phần Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 15,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 15,
    "code": "C1-15",
    "question": "Đâu là thứ tự đúng của các lỗ hổng bảo mật web OWASP 2017?",
    "options": [
      "A1- Injection (Chèn mã), A2- Xác thực và quản lý phiên yếu, A3- Rò rỉ dữ liệu nhạy cảm.",
      "A1- Injection (Chèn mã), A2- Xác thực và quản lý phiên yếu, A3- XSS – Cross-Site Scripting.",
      "A1- Injection (Chèn mã), A2- Xác thực yếu và quản lý phiên yếu, A3- XSS - Cross-Site Scripting.",
      "A1- Injection (Chèn mã), A2- Xác thực yếu và vấn đề trong quản lý phiên, A3- XSS – Cross-Site Scripting."
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Theo OWASP Top 10 2017 chính thức, top 3 là A1- Injection, A2- Xác thực và quản lý phiên yếu, A3- Rò rỉ dữ liệu nhạy cảm (XSS đứng ở vị trí A7).",
    "answer": 0,
    "topic": "OWASP Top 10 (2013, 2017, 2021)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 16,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 16,
    "code": "C1-16",
    "question": "Lỗi Giải tuần tự hoá không an toàn cũng có thể bị sử dụng để thực hiện tấn công, như tấn công phát lại, chèn mã, hoặc...",
    "options": [
      "leo thang đặc quyền.",
      "tấn công phá mã.",
      "chiếm quyền điều khiển.",
      "tấn công DoS."
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Theo mục A08:2017 giáo trình, ngoài thực thi mã từ xa, giải tuần tự hóa không an toàn còn dẫn đến tấn công phát lại, chèn mã hoặc leo thang đặc quyền.",
    "answer": 0,
    "topic": "OWASP Top 10 (2013, 2017, 2021)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 17,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 17,
    "code": "C1-17",
    "question": "Thiếu cơ chế giám sát và ghi log cùng với việc thiếu hoặc có cơ chế phản ứng kém hiệu quả cho phép kẻ tấn công thực hiện tấn công tiếp tục vào các hệ thống, hoặc...",
    "options": [
      "duy trì kiểm soát hệ thống.",
      "bị tấn công phá mã.",
      "bị tấn công chèn mã SQL.",
      "bị tấn công XSS."
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Theo mục A10:2017 giáo trình, việc thiếu giám sát/ghi log giúp kẻ tấn công mở rộng xâm nhập hoặc duy trì kiểm soát hệ thống lâu dài.",
    "answer": 0,
    "topic": "HTTP/HTTPS & Giao thức Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 18,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 18,
    "code": "C1-18",
    "question": "Các ứng dụng sử dụng các thành phần chứa lỗ hổng đã biết có thể gây ra việc mất mát nhiều dữ liệu, hoặc máy chủ có thể bị...",
    "options": [
      "tấn công phá mã.",
      "tấn công chèn mã SQL.",
      "chiếm quyền điều khiển.",
      "leo thang đặc quyền."
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Vì thư viện/framework thường chạy cùng quyền đầy đủ của ứng dụng, nếu bị khai thác có thể dẫn đến mất dữ liệu hoặc chiếm quyền điều khiển máy chủ.",
    "answer": 2,
    "topic": "HTTP/HTTPS & Giao thức Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 19,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 19,
    "code": "C1-19",
    "question": "Nguyên tắc Defence in depth áp dụng vào bảo mật ứng dụng web gồm các lớp bảo mật:",
    "options": [
      "Network, Host, Application",
      "Network, Operating System, Application",
      "Network, LAN, Application",
      "IDS, WAF, IPS"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Phòng vệ nhiều lớp theo chiều sâu cho ứng dụng web gồm 3 lớp từ ngoài vào trong: Mạng (Network), Máy chủ (Host) và Ứng dụng (Application).",
    "answer": 0,
    "topic": "Phòng vệ theo chiều sâu (Defense in Depth)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 20,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 20,
    "code": "C1-20",
    "question": "Lớp bảo mật ứng dụng gồm các phần việc, như...",
    "options": [
      "Tường lửa, cấu hình, xác thực.",
      "Tường lửa, cấu hình, ghi log.",
      "Xác thực, cấu hình, xử lý ngoại lệ.",
      "Xác thực, cấu hình, ghi log."
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "Tường lửa thuộc lớp mạng; lớp ứng dụng bao gồm xác thực/trao quyền, quản lý cấu hình, kiểm tra đầu vào, quản lý phiên, mã hóa, quản lý ngoại lệ và ghi log (đáp án d khớp sát thuật ngữ 'ghi log').",
    "answer": 3,
    "topic": "Phòng vệ theo chiều sâu (Defense in Depth)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 21,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 21,
    "code": "C1-21",
    "question": "HTTP là viết tắt của:",
    "options": [
      "Hybid-Text Transfer Protocol",
      "Hyper-Text Transfer Protocol",
      "Hyper-Text Transmission Protocol",
      "Hybid-Technical Transfer Protocol"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "HTTP viết tắt cho Hyper-Text Transfer Protocol (Giao thức truyền tải siêu văn bản).",
    "answer": 1,
    "topic": "HTTP/HTTPS & Giao thức Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 22,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 22,
    "code": "C1-22",
    "question": "HTTPS là viết tắt của:",
    "options": [
      "Ship HTTP",
      "Secure HTTP",
      "Socket HTTP",
      "Star HTTP"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "HTTPS là Secure HTTP, chạy giao thức HTTP trên lớp mã hóa SSL/TLS.",
    "answer": 1,
    "topic": "HTTP/HTTPS & Giao thức Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 23,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 23,
    "code": "C1-23",
    "question": "HTTP là gì?",
    "options": [
      "giao thức thuộc tầng ứng dụng thuộc bộ giao thức TCP/IP được sử dụng cho truyền siêu văn bản (Hyper-Text) của các ứng dụng web (Web applications)",
      "bộ phần mềm chạy trên máy khách có chức năng tạo yêu cầu, gửi yêu cầu và hiển thị phản hồi kết quả trả về từ máy chủ web.",
      "một chuỗi ký tự cho phép tham chiếu đến một tài nguyên",
      "giao thức thuộc tầng ứng dụng thuộc bộ giao thức TCP/IP được sử dụng cho truyền văn bản (Hyper-Text) của các ứng dụng web (Web applications)"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "HTTP là giao thức tầng ứng dụng dùng để truyền siêu văn bản (Hyper-Text), khác với phương án d chỉ ghi 'văn bản'.",
    "answer": 0,
    "topic": "HTTP/HTTPS & Giao thức Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 24,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 24,
    "code": "C1-24",
    "question": "Cổng dịch vụ chuẩn của HTTP là ... và cổng dịch vụ chuẩn của HTTPS là ...",
    "options": [
      "443/8080",
      "8080/443",
      "80/443",
      "443/80"
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Cổng mặc định chuẩn của HTTP là 80 và của HTTPS là 443.",
    "answer": 2,
    "topic": "HTTP/HTTPS & Giao thức Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 25,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 25,
    "code": "C1-25",
    "question": "Trong quá trình máy khách (Web browser) gửi yêu cầu đến máy chủ (HTTP server) thông qua kết nối mạng, máy khách tạo một yêu cầu (GET request) và gửi xuống tầng HTTP, tiếp theo...?",
    "options": [
      "yêu cầu được đóng gói và chuyển tiếp đến các lớp hạ tầng mạng thông qua các lớp vận chuyển (UDP) và mạng (IP) để đến máy chủ HTTP ở cổng biết trước (Well-known port)",
      "yêu cầu được đóng gói và chuyển tiếp đến các lớp hạ tầng mạng thông qua các lớp vận chuyển (TCP) và mạng (IP) để đến máy chủ HTTP ở cổng biết trước (Well-known port)",
      "yêu cầu được đóng gói và chuyển tiếp đến các lớp hạ tầng mạng thông qua các lớp vận chuyển (TCP) và mạng (ICMP) để đến máy chủ HTTP ở cổng biết trước (Well-known port)",
      "yêu cầu được đóng gói và chuyển tiếp đến các lớp hạ tầng mạng thông qua các lớp vận chuyển (UDP) và mạng (ICMP) để đến máy chủ HTTP ở cổng biết trước (Well-known port)"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "HTTP hoạt động dựa trên giao thức vận chuyển tin cậy TCP và giao thức mạng IP.",
    "answer": 1,
    "topic": "HTTP/HTTPS & Giao thức Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 26,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 26,
    "code": "C1-26",
    "question": "Giao thức HTTP hoạt động theo kiểu ... trong mô hình giao tiếp ...",
    "options": [
      "yêu cầu – đáp ứng (request - response) / khách – chủ (client – server)",
      "khách – chủ (client – server) / yêu cầu – đáp ứng (request - response)",
      "ngang hàng (peer to peer) / yêu cầu – đáp ứng (request - response)",
      "đáp ứng - yêu cầu (response - request) / khách - chủ (client - server)"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Trình duyệt (client) gửi yêu cầu (request) và máy chủ (server) trả về đáp ứng (response).",
    "answer": 0,
    "topic": "HTTP/HTTPS & Giao thức Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 27,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 27,
    "code": "C1-27",
    "question": "Điểm khác biệt chính của HTTP/1.1 so với bản gốc HTTP/1.0 là:",
    "options": [
      "HTTP/1.0 sử dụng một kết nối mới cho một, hoặc nhiều cặp trao đổi yêu cầu / đáp ứng, trong khi HTTP/1.1 sử dụng một kết nối mới cho một cặp trao đổi yêu cầu / đáp ứng.",
      "HTTP/1.0 sử dụng nhiều kết nối mới cho một cặp trao đổi yêu cầu / đáp ứng, trong khi HTTP/1.1 sử dụng một kết nối mới cho một, hoặc nhiều cặp trao đổi yêu cầu / đáp ứng.",
      "HTTP/1.0 sử dụng một kết nối mới cho một cặp trao đổi yêu cầu / đáp ứng, trong khi HTTP/1.1 sử dụng một kết nối mới cho một, hoặc nhiều cặp trao đổi yêu cầu / đáp ứng.",
      "HTTP/1.0 sử dụng một kết nối mới cho một cặp trao đổi yêu cầu / đáp ứng, trong khi HTTP/1.1 sử dụng nhiều kết nối mới cho một, hoặc nhiều cặp trao đổi yêu cầu / đáp ứng."
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "HTTP/1.1 hỗ trợ kết nối bền vững (persistent connection) cho phép tái sử dụng 1 kết nối TCP cho nhiều cặp yêu cầu/đáp ứng.",
    "answer": 2,
    "topic": "HTTP/HTTPS & Giao thức Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 28,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 28,
    "code": "C1-28",
    "question": "Đâu không phải đặc điểm cơ bản của giao thức HTTP?",
    "options": [
      "Không kết nối (Connectionless)",
      "Độc lập với thông tin truyền (Media independent)",
      "Kiểm soát luồng (Flow control)",
      "Không trạng thái (Stateless)"
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "3 đặc điểm cơ bản của HTTP là Không kết nối, Độc lập với thông tin truyền và Không trạng thái; kiểm soát luồng thuộc tầng vận chuyển (TCP).",
    "answer": 2,
    "topic": "HTTP/HTTPS & Giao thức Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 29,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 29,
    "code": "C1-29",
    "question": "Đặc điểm không kết nối (Connectionless) của giao thức HTTP là?",
    "options": [
      "Máy khách và máy chủ HTTP giao tiếp theo kiểu ngang hàng, mà không duy trì kết nối liên tục giữa hai bên",
      "Máy khách và máy chủ HTTP giao tiếp theo kiểu yêu cầu – đáp ứng, mà không duy trì kết nối liên tục giữa hai bên",
      "Máy khách và máy chủ HTTP giao tiếp theo kiểu yêu cầu – đáp ứng, và duy trì kết nối liên tục giữa hai bên",
      "Máy khách và máy chủ HTTP giao tiếp theo kiểu ngang hàng, và duy trì kết nối liên tục giữa hai bên"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Client gửi request rồi ngắt kết nối chờ phản hồi, server xử lý xong gửi response về mà không duy trì kết nối liên tục.",
    "answer": 1,
    "topic": "HTTP/HTTPS & Giao thức Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 30,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 30,
    "code": "C1-30",
    "question": "Đặc điểm độc lập với thông tin truyền (Media independent) của giao thức HTTP là?",
    "options": [
      "bất kỳ loại dữ liệu nào đều có thể truyền thông qua HTTP, với điều kiện cả máy khách và máy chủ biết cách xử lý nội dung của dữ liệu",
      "bất kỳ loại dữ liệu nào đều có thể truyền thông qua HTTP, với điều kiện máy khách biết cách xử lý nội dung của dữ liệu",
      "chỉ một vài loại dữ liệu có thể truyền thông qua HTTP, với điều kiện cả máy khách và máy chủ biết cách xử lý nội dung của dữ liệu",
      "chỉ một vài loại dữ liệu có thể truyền thông qua HTTP, với điều kiện máy chủ biết cách xử lý nội dung của dữ liệu"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "HTTP truyền được mọi kiểu dữ liệu (text, ảnh, video...) miễn cả hai bên khai báo và hiểu kiểu MIME tương ứng.",
    "answer": 0,
    "topic": "HTTP/HTTPS & Giao thức Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 31,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 31,
    "code": "C1-31",
    "question": "Đặc điểm không trạng thái (Stateless) của giao thức HTTP là?",
    "options": [
      "Chỉ có máy khách nhận biết về sự tồn tại của máy chủ trong yêu cầu hiện tại. Sau đó, cả hai đều quên ngay sự tồn tại của nhau.",
      "Chỉ có máy chủ nhận biết về sự tồn tại của máy chủ trong yêu cầu hiện tại. Sau đó, cả hai đều quên ngay sự tồn tại của nhau.",
      "Máy khách và máy chủ nhận biết về sự tồn tại của nhau trong yêu cầu hiện tại và duy trì sự nhận biết này sau khi yêu cầu kết thúc.",
      "Máy khách và máy chủ nhận biết về sự tồn tại của nhau chỉ trong yêu cầu hiện tại. Sau đó, cả hai đều quên ngay sự tồn tại của nhau."
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "HTTP không tự lưu giữ thông tin trạng thái giữa các yêu cầu độc lập.",
    "answer": 3,
    "topic": "HTTP/HTTPS & Giao thức Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 32,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 32,
    "code": "C1-32",
    "question": "Các phương thức mà HTTP hỗ trợ bao gồm:",
    "options": [
      "GET, POST, PUT, DELETE, CONNECT, OPTIONS",
      "GET, HEAD, POST, PUT, DELETE, CONNECT, OPTIONS, TRACE",
      "GET, HEAD, POST, PUT, DELETE, CONNECT, DISCONNECT, OPTIONS, TRACE",
      "GET, HEAD, POST, PUT, DELETE, DISCONNECT, OPTIONS, TRACE"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "8 phương thức chuẩn của HTTP/1.1 là GET, HEAD, POST, PUT, DELETE, CONNECT, OPTIONS, TRACE (không có DISCONNECT).",
    "answer": 1,
    "topic": "HTTP/HTTPS & Giao thức Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 33,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 33,
    "code": "C1-33",
    "question": "Phương thức GET được dùng để:",
    "options": [
      "truy vấn thông tin từ máy chủ sử dụng một địa chỉ web",
      "gửi dữ liệu đến máy chủ",
      "thay thế tất cả các biểu diễn hiện tại của tài nguyên đích bằng nội dung tải lên",
      "thiết lập đường hầm tới máy chủ được xác định bởi một địa chỉ web nhất định"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "GET dùng để yêu cầu/truy vấn tài nguyên từ máy chủ theo địa chỉ URI/URL.",
    "answer": 0,
    "topic": "HTTP/HTTPS & Giao thức Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 34,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 34,
    "code": "C1-34",
    "question": "Phương thức HEAD có chức năng...",
    "options": [
      "tương tự như phương thức GET, nhưng chỉ có dòng trạng thái và phần tiêu đề được chuyển từ máy chủ đến máy khách",
      "tương tự như phương thức GET, nhưng chỉ có dòng trạng thái được chuyển từ máy chủ đến máy khách",
      "tương tự như phương thức GET, nhưng chỉ có phần tiêu đề được chuyển từ máy chủ đến máy khách",
      "tương tự như phương thức GET, nhưng chỉ có dòng trạng thái và phần tiêu đề được chuyển từ máy khách đến máy chủ"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "HEAD hoạt động giống GET nhưng máy chủ chỉ trả về dòng trạng thái và headers, không kèm phần thân (body).",
    "answer": 0,
    "topic": "HTTP/HTTPS & Giao thức Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 35,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 35,
    "code": "C1-35",
    "question": "Phương thức POST được sử dụng để?",
    "options": [
      "gửi dữ liệu đến máy chủ",
      "truy vấn thông tin từ máy chủ sử dụng một địa chỉ web",
      "thay thế tất cả các biểu diễn hiện tại của tài nguyên đích bằng nội dung tải lên",
      "mô tả các tùy chọn truyền thông cho tài nguyên đích."
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "POST dùng để gửi dữ liệu (như form đăng nhập, file tải lên) trong body của request lên máy chủ.",
    "answer": 0,
    "topic": "HTTP/HTTPS & Giao thức Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 36,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 36,
    "code": "C1-36",
    "question": "Phương thức PUT được dùng để:",
    "options": [
      "gửi dữ liệu đến máy chủ",
      "truy vấn thông tin từ máy chủ sử dụng một địa chỉ web",
      "thay thế tất cả các biểu diễn hiện tại của tài nguyên đích bằng nội dung tải lên",
      "mô tả các tùy chọn truyền thông cho tài nguyên đích"
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "PUT dùng để ghi đè/cập nhật toàn bộ tài nguyên tại địa chỉ đích bằng nội dung tải lên.",
    "answer": 2,
    "topic": "HTTP/HTTPS & Giao thức Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 37,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 37,
    "code": "C1-37",
    "question": "Phương thức DELETE được dùng để?",
    "options": [
      "truy vấn thông tin từ máy chủ sử dụng một địa chỉ web",
      "xóa tất cả các biểu diễn hiện tại của tài nguyên nguồn cho bởi một địa chỉ web",
      "xóa tất cả các biểu diễn hiện tại của tài nguyên đích cho bởi một địa chỉ web",
      "thay thế tất cả các biểu diễn hiện tại của tài nguyên đích bằng nội dung tải lên"
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "DELETE yêu cầu máy chủ xóa tài nguyên đích được chỉ định bởi địa chỉ web.",
    "answer": 2,
    "topic": "HTTP/HTTPS & Giao thức Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 38,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 38,
    "code": "C1-38",
    "question": "Phương thức CONNECT được dùng để?",
    "options": [
      "thiết lập đường hầm tới máy chủ được xác định bởi một địa chỉ web nhất định",
      "thực hiện một phép kiểm tra vòng lặp lại (loop-back) theo đường dẫn đến tài nguyên đích",
      "thay thế tất cả các biểu diễn hiện tại của tài nguyên đích bằng nội dung tải lên",
      "gửi dữ liệu đến máy chủ"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "CONNECT thiết lập kết nối đường hầm (tunneling) tới máy chủ đích, thường dùng qua proxy cho HTTPS.",
    "answer": 0,
    "topic": "HTTP/HTTPS & Giao thức Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 39,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 39,
    "code": "C1-39",
    "question": "Phương thức TRACE được dùng để?",
    "options": [
      "xóa tất cả các biểu diễn hiện tại của tài nguyên đích cho bởi một địa chỉ web",
      "thiết lập đường hầm tới máy chủ được xác định bởi một địa chỉ web nhất định",
      "thực hiện một phép kiểm tra vòng lặp lại (loop-back) theo đường dẫn đến tài nguyên đích",
      "truy vấn thông tin từ máy chủ sử dụng một địa chỉ web"
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "TRACE gửi trả nguyên văn yêu cầu để kiểm tra vòng lặp lại (loop-back) phục vụ chẩn đoán đường truyền.",
    "answer": 2,
    "topic": "HTTP/HTTPS & Giao thức Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 40,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 40,
    "code": "C1-40",
    "question": "CGI là viết tắt của:",
    "options": [
      "Control Gateway Interface",
      "Common Gateway Interface",
      "Common Gateway Interaction",
      "Control Gateway Interaction"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "CGI (Common Gateway Interface) là giao diện chuẩn giữa máy chủ web và các chương trình/script xử lý phía máy chủ.",
    "answer": 1,
    "topic": "URL, URI, URN & Thành phần Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 41,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 41,
    "code": "C1-41",
    "question": "Trình duyệt web (Web browser) là?",
    "options": [
      "bộ phần mềm chạy trên máy khách có chức năng tạo yêu cầu, gửi yêu cầu và hiển thị phản hồi kết quả trả về từ máy chủ web",
      "bộ phần cứng chạy trên máy chủ có chức năng tạo yêu cầu, gửi yêu cầu và hiển thị phản hồi kết quả trả về từ máy chủ web",
      "bộ phần mềm chạy trên máy chủ có chức năng tạo yêu cầu, gửi yêu cầu và hiển thị phản hồi kết quả trả về từ máy chủ web",
      "bộ phần cứng chạy trên máy khách có chức năng tạo yêu cầu, gửi yêu cầu và hiển thị phản hồi kết quả trả về từ máy chủ web"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Trình duyệt web là phần mềm hoạt động phía máy khách để gửi request và hiển thị phản hồi cho người dùng.",
    "answer": 0,
    "topic": "URL, URI, URN & Thành phần Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 42,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 42,
    "code": "C1-42",
    "question": "3 phương thức yêu cầu được sử dụng phổ biến hơn cả trong trình duyệt web?",
    "options": [
      "GET",
      "HEAD",
      "TRACE",
      "POST"
    ],
    "answers": [
      0,
      1,
      3
    ],
    "multi": true,
    "explanation": "Trình duyệt web sử dụng phổ biến nhất 3 phương thức GET, HEAD và POST (TRACE dùng gỡ lỗi và thường bị tắt).",
    "answer": 0,
    "topic": "HTTP/HTTPS & Giao thức Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 43,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 43,
    "code": "C1-43",
    "question": "Máy chủ web tiếp nhận (1)... từ trình duyệt web, xử lý (1)... và trả về (2)...",
    "options": [
      "(1) yêu cầu / (2) đáp ứng",
      "(1) đáp ứng / (2) yêu cầu",
      "(1) thỉnh cầu / (2) đáp ứng",
      "(1) đáp ứng / (2) thỉnh cầu"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Máy chủ web nhận yêu cầu (request), xử lý và trả về đáp ứng (response).",
    "answer": 0,
    "topic": "URL, URI, URN & Thành phần Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 44,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 44,
    "code": "C1-44",
    "question": "Nếu trình duyệt web yêu cầu truy nhập các file tĩnh, máy chủ web sẽ?",
    "options": [
      "truy nhập hệ thống file cục bộ, đọc nội dung file và gửi kết quả cho trình duyệt.",
      "chuyển các script cho bộ xử lý script",
      "chuyển các script cho bộ xử lý script và gửi kết quả cho trình duyệt",
      "truy nhập hệ thống file đám mây, đọc nội dung file và gửi kết quả cho trình duyệt."
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Tài nguyên tĩnh (HTML, ảnh, CSS...) được đọc trực tiếp từ hệ thống file cục bộ trên máy chủ rồi gửi thẳng về trình duyệt.",
    "answer": 0,
    "topic": "URL, URI, URN & Thành phần Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 45,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 45,
    "code": "C1-45",
    "question": "Nếu trình duyệt web yêu cầu truy nhập các file script, máy chủ web chuyển các script cho?",
    "options": [
      "người quản trị web",
      "bộ xử lý script",
      "máy khách",
      "cơ sở dữ liệu"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "File script phía máy chủ (PHP, ASP, JSP...) được web server chuyển cho bộ xử lý script (script engine) thực thi.",
    "answer": 1,
    "topic": "URL, URI, URN & Thành phần Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 46,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 46,
    "code": "C1-46",
    "question": "Mã trạng thái đáp ứng 403 của máy chủ web tương đương với lỗi...",
    "options": [
      "cấm truy nhập",
      "không tìm thấy file/dữ liệu",
      "xử lý script trên máy chủ",
      "máy chủ không khả dụng"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Mã 403 (Forbidden) báo người dùng không có quyền / bị cấm truy nhập tài nguyên.",
    "answer": 0,
    "topic": "URL, URI, URN & Thành phần Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 47,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 47,
    "code": "C1-47",
    "question": "Mã trạng thái đáp ứng 2xx của máy chủ web tương đương với:",
    "options": [
      "mã truy cập thành công",
      "mã thông tin",
      "mã chuyển hướng",
      "mã thông báo lỗi trong yêu cầu truy cập",
      "mã do lỗi server"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Nhóm mã 2xx (như 200 OK) biểu thị yêu cầu đã được xử lý thành công.",
    "answer": 0,
    "topic": "URL, URI, URN & Thành phần Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 48,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 48,
    "code": "C1-48",
    "question": "Mã trạng thái đáp ứng 3xx của máy chủ web tương đương với:",
    "options": [
      "Mã truy cập thành công",
      "Mã chuyển hướng",
      "Mã thông báo lỗi trong yêu cầu truy cập",
      "Mã do lỗi server"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Nhóm mã 3xx (như 301, 302) yêu cầu trình duyệt chuyển hướng (redirection) sang địa chỉ mới.",
    "answer": 1,
    "topic": "URL, URI, URN & Thành phần Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 49,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 49,
    "code": "C1-49",
    "question": "Đâu không phải máy chủ web?",
    "options": [
      "Mozilla Apache web server",
      "Microsoft Internet Information Services (IIS)",
      "nginx (NGINX, Inc)",
      "Snort web server"
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "Snort là hệ thống phát hiện và ngăn chặn xâm nhập mạng (IDS/IPS), không phải phần mềm máy chủ web.",
    "answer": 3,
    "topic": "URL, URI, URN & Thành phần Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 50,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 50,
    "code": "C1-50",
    "question": "URL là viết tắt của:",
    "options": [
      "Uniform Resource Location",
      "Unique Resource Locator",
      "Universe Resource Locator",
      "Uniform Resource Locator"
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "URL là viết tắt của Uniform Resource Locator (Bộ định vị tài nguyên thống nhất).",
    "answer": 3,
    "topic": "URL, URI, URN & Thành phần Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 51,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 51,
    "code": "C1-51",
    "question": "URL là:",
    "options": [
      "một chuỗi ký tự cho phép đáp ứng đến một tài nguyên",
      "một chuỗi ký tự dùng để yêu cầu một địa chỉ web hoặc một tên",
      "một chuỗi ký tự dùng để nhận dạng một địa chỉ web hoặc một tên",
      "một chuỗi ký tự cho phép tham chiếu đến một tài nguyên"
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "URL là chuỗi ký tự chỉ rõ vị trí và cho phép tham chiếu đến một tài nguyên trên mạng.",
    "answer": 3,
    "topic": "URL, URI, URN & Thành phần Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 52,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 52,
    "code": "C1-52",
    "question": "URI là viết tắt của:",
    "options": [
      "Uniform Resource Identation",
      "Uniform Resource Identifier",
      "Uniform Resource Intensifier",
      "Uniform Resource Identified"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "URI là viết tắt của Uniform Resource Identifier (Bộ nhận dạng tài nguyên thống nhất).",
    "answer": 1,
    "topic": "URL, URI, URN & Thành phần Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 53,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 53,
    "code": "C1-53",
    "question": "URI là:",
    "options": [
      "một chuỗi ký tự cho phép tham chiếu đến một tài nguyên",
      "một chuỗi ký tự dùng để nhận dạng một địa chỉ web hoặc một tên",
      "một chuỗi ký tự dùng để yêu cầu một địa chỉ web hoặc một tên",
      "một chuỗi ký tự cho phép đáp ứng đến một tài nguyên"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "URI bao gồm cả URL (địa chỉ) và URN (tên) dùng để nhận dạng tài nguyên.",
    "answer": 1,
    "topic": "URL, URI, URN & Thành phần Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 54,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 54,
    "code": "C1-54",
    "question": "URN (Uniform Resource Name) là:",
    "options": [
      "một chuỗi ký tự cho phép tham chiếu đến một tài nguyên",
      "một chuỗi ký tự dùng để nhận dạng tên của tài nguyên",
      "một chuỗi ký tự dùng để yêu cầu một địa chỉ web hoặc một tên",
      "một chuỗi ký tự dùng để yêu cầu tên của tài nguyên"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "URN định danh tên duy nhất của tài nguyên mà không phụ thuộc vị trí vật lý của nó.",
    "answer": 1,
    "topic": "URL, URI, URN & Thành phần Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 55,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 55,
    "code": "C1-55",
    "question": "Web session là?",
    "options": [
      "một kỹ thuật cho phép tạo ra máy chủ web có trạng thái (stateful) vận hành trên giao thức HTTP không trạng thái (stateless)",
      "một kỹ thuật cho phép tạo ra ứng dụng web có trạng thái (stateful) vận hành trên giao thức HTTP không trạng thái (stateless)",
      "một kỹ thuật cho phép tạo ra máy chủ web không trạng thái (stateless) vận hành trên giao thức HTTP có trạng thái (stateful)",
      "một kỹ thuật cho phép tạo ra ứng dụng web không trạng thái (stateless) vận hành trên giao thức HTTP có trạng thái (stateful)"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Web session giúp xây dựng ứng dụng web có trạng thái (stateful) vận hành trên giao thức HTTP không trạng thái (stateless).",
    "answer": 1,
    "topic": "Session, Cookie & Kiến trúc 3 lớp",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 56,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 56,
    "code": "C1-56",
    "question": "Máy chủ web tạo ra và lưu một ... cho mỗi ... theo yêu cầu của máy khách:",
    "options": [
      "trường dữ liệu (data field) / phiên (Session)",
      "chuỗi định danh (ID) / phiên (Session)",
      "phiên (Session) / chuỗi định danh (ID)",
      "phiên (Session) / trường dữ liệu (data field)"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Mỗi phiên làm việc được máy chủ gắn một chuỗi định danh duy nhất (Session ID).",
    "answer": 1,
    "topic": "URL, URI, URN & Thành phần Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 57,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 57,
    "code": "C1-57",
    "question": "Phiên cho phép máy chủ web ... người dùng và ... các yêu cầu HTTP của mỗi người dùng:",
    "options": [
      "lưu trữ / đáp ứng",
      "nhận dạng / đáp ứng",
      "lưu trữ / xâu chuỗi",
      "nhận dạng / xâu chuỗi"
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "Nhờ phiên, máy chủ nhận dạng người dùng và xâu chuỗi các yêu cầu HTTP rời rạc của họ thành một tiến trình liền mạch.",
    "answer": 3,
    "topic": "URL, URI, URN & Thành phần Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 58,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 58,
    "code": "C1-58",
    "question": "Thời gian hoạt động của mỗi phiên tùy thuộc vào:",
    "options": [
      "cấu hình cơ sở dữ liệu",
      "cấu hình trình duyệt web",
      "cấu hình máy chủ web",
      "cấu hình phương thức GET"
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Thời gian sống của phiên (session timeout) được thiết lập ở cấu hình máy chủ web/ứng dụng.",
    "answer": 2,
    "topic": "Session, Cookie & Kiến trúc 3 lớp",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 59,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 59,
    "code": "C1-59",
    "question": "Cookie là?",
    "options": [
      "một mẩu thông tin do website gửi xuống và được lưu trên trình duyệt khi người dùng đăng nhập website",
      "một mẩu thông tin do website gửi xuống và được lưu trên cơ sở dữ liệu khi người dùng thăm website",
      "một mẩu thông tin do website gửi xuống và được lưu trên máy chủ khi người dùng thăm website",
      "một mẩu thông tin do website gửi xuống và được lưu trên trình duyệt khi người dùng thăm website"
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "Cookie được website gửi xuống và lưu tại trình duyệt ngay khi người dùng thăm trang (không bắt buộc phải đăng nhập).",
    "answer": 3,
    "topic": "Session, Cookie & Kiến trúc 3 lớp",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 60,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 60,
    "code": "C1-60",
    "question": "Cookie thường được dùng để:",
    "options": [
      "Lưu thông tin làm việc",
      "Đăng nhập cơ sở dữ liệu",
      "Duy trì trạng thái phiên làm việc",
      "Điều hành phiên"
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Công dụng chính của cookie là lưu Session ID để duy trì trạng thái phiên làm việc.",
    "answer": 2,
    "topic": "Session, Cookie & Kiến trúc 3 lớp",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 61,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 61,
    "code": "C1-61",
    "question": "Các bộ diễn dịch và thực hiện các server script (script engine) có nhiệm vụ:",
    "options": [
      "lưu thông tin phiên làm việc và duy trì trạng thái phiên làm việc.",
      "nạp, dịch và thực hiện từng dòng lệnh script trên máy chủ web",
      "nạp, dịch và thực hiện từng dòng lệnh script trên trình duyệt web",
      "lưu thông tin người dùng và duy trì trạng thái phiên làm việc"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Script engine (PHP engine, ASP.NET...) nạp, dịch và thực thi từng dòng lệnh script trên máy chủ web.",
    "answer": 1,
    "topic": "URL, URI, URN & Thành phần Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 62,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 62,
    "code": "C1-62",
    "question": "Do hầu hết các mô tơ script làm việc theo chế độ ... nên tốc độ thường chậm so với các ứng dụng đã được biên dịch ra mã thực hiện.",
    "options": [
      "kiểm soát (control)",
      "background (ngầm)",
      "thông dịch (interpretation)"
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Chế độ thông dịch dịch và chạy từng dòng lệnh lúc thực thi nên tốc độ chậm hơn mã đã biên dịch sẵn.",
    "answer": 2,
    "topic": "URL, URI, URN & Thành phần Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 63,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 63,
    "code": "C1-63",
    "question": "Các server script là?",
    "options": [
      "các đoạn mã được nhúng vào các trang web HTML để thực hiện các công việc xử lý dữ liệu và trả về kết quả để tạo nội dung cho trang web",
      "các đoạn mã được nhúng vào các trình duyệt để thực hiện các công việc xử lý dữ liệu và trả về kết quả để tạo nội dung cho trang web",
      "các đoạn mã được nhúng vào các trang web HTML để thực hiện các công việc xử lý dữ liệu và trả về kết quả để tạo nội dung cho máy chủ",
      "các đoạn mã được nhúng vào các trình duyệt để thực hiện các công việc xử lý dữ liệu và trả về kết quả để tạo nội dung cho máy chủ"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Server script được nhúng trong trang web để chạy phía máy chủ, xử lý dữ liệu và tạo nội dung trả về cho trang web.",
    "answer": 0,
    "topic": "URL, URI, URN & Thành phần Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 64,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 64,
    "code": "C1-64",
    "question": "Các server script được máy chủ web chuyển cho các ... để dịch và thực hiện. Kết quả thực hiện script được chuyển lại cho ...",
    "options": [
      "máy chủ cơ sở dữ liệu / máy chủ web",
      "mô tơ script / máy chủ web",
      "mô tơ script / máy khách",
      "máy chủ cơ sở dữ liệu / máy khách"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Web server chuyển script sang mô tơ script (script engine) chạy, rồi nhận lại kết quả để đóng gói trả về trình duyệt.",
    "answer": 1,
    "topic": "URL, URI, URN & Thành phần Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 65,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 65,
    "code": "C1-65",
    "question": "Máy chủ cơ sở dữ liệu thường được sử dụng để?",
    "options": [
      "quản trị các cơ sở dữ liệu chứa dữ liệu tạo các trình duyệt web",
      "quản trị các cơ sở dữ liệu chứa dữ liệu tạo các máy chủ web",
      "quản trị các cơ sở dữ liệu chứa dữ liệu tạo các trang web tĩnh",
      "quản trị các cơ sở dữ liệu chứa dữ liệu tạo các trang web động"
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "Trang web động truy xuất dữ liệu theo yêu cầu từ hệ quản trị CSDL trên máy chủ cơ sở dữ liệu.",
    "answer": 3,
    "topic": "URL, URI, URN & Thành phần Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 66,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 66,
    "code": "C1-66",
    "question": "Một trang web động là:",
    "options": [
      "trang web mà nội dung của nó chỉ được tạo ra khi có yêu cầu từ người dùng thông qua máy khách và máy chủ",
      "trang web chỉ thay đổi nội dung khi có tác động chỉnh sửa của người lập trình.",
      "trang web mà nội dung của nó chỉ được tạo ra khi có yêu cầu từ người dùng thông qua máy khách",
      "trang web chỉ thay đổi nội dung khi có tác động chỉnh sửa của người dùng."
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Khác với trang tĩnh có nội dung cố định sẵn, trang web động chỉ được sinh nội dung tại thời điểm người dùng gửi yêu cầu thông qua máy khách.",
    "answer": 2,
    "topic": "URL, URI, URN & Thành phần Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 67,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 67,
    "code": "C1-67",
    "question": "Hạ tầng mạng gồm tất cả các thiết bị ... tạo thành hệ thống truyền thông kết nối máy chủ web với máy khách web:",
    "options": [
      "phần mềm",
      "mạng",
      "phần cứng",
      "lưu lượng"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Hạ tầng mạng gồm tất cả các thiết bị mạng (switch, router, firewall, cáp...) kết nối máy chủ web với máy khách web.",
    "answer": 1,
    "topic": "URL, URI, URN & Thành phần Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 68,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 68,
    "code": "C1-68",
    "question": "Kiến trúc chuẩn của hệ thống ứng dụng web gồm mấy thành phần?",
    "options": [
      "4",
      "5",
      "6",
      "8"
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Theo mục 1.1.3 giáo trình, kiến trúc chuẩn gồm 6 thành phần: Web Browser, Web Server, Application Server, Data, File System và External System.",
    "answer": 2,
    "topic": "URL, URI, URN & Thành phần Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 69,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 69,
    "code": "C1-69",
    "question": "Kiến trúc logic 3 lớp của ứng dụng web gồm:",
    "options": [
      "lớp trình diễn (Presentation Layer – PL/UI), lớp lô gic nghiệp vụ (Business Logic Layer – BLL), lớp truy nhập dữ liệu (Data Access Layer - DAL)",
      "lớp trình diễn (Presentation Layer – PL/UI), lớp lô gic nghiệp vụ (Business Logic Layer – BLL), lớp liên kết dữ liệu (Data Association Layer - DAL)",
      "lớp bản vá (Patch Layer - PL/UI), lớp lô gic nghiệp vụ (Business Logic Layer – BLL), lớp truy nhập dữ liệu (Data Access Layer - DAL)"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Ba lớp chuẩn trong kiến trúc 3 lớp là Presentation Layer (PL/UI), Business Logic Layer (BLL) và Data Access Layer (DAL).",
    "answer": 0,
    "topic": "Session, Cookie & Kiến trúc 3 lớp",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 70,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 70,
    "code": "C1-70",
    "question": "Lớp trình diễn bao gồm các điều khiển (Controls), mẫu (Forms), hình ảnh (Images) và dữ liệu đa phương tiện (Media) có trách nhiệm:",
    "options": [
      "biểu diễn dữ liệu đến người dùng",
      "xử lý dữ liệu theo các quy định có sẵn",
      "truy vấn và xử lý dữ liệu từ kho dữ liệu (Data)"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Lớp trình diễn (Presentation Layer) đảm nhiệm hiển thị giao diện và dữ liệu đến người dùng cuối.",
    "answer": 0,
    "topic": "Session, Cookie & Kiến trúc 3 lớp",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 71,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 71,
    "code": "C1-71",
    "question": "Lớp lô gic nghiệp vụ có thể bao gồm các quy định về an ninh (Security), các quy trình xử lý (Rules), các khâu tính toán (Calculation) và dữ liệu nghiệp vụ (BLL Data), có trách nhiệm:",
    "options": [
      "biểu diễn dữ liệu đến người dùng",
      "xử lý dữ liệu theo các quy định có sẵn",
      "truy vấn và xử lý dữ liệu từ kho dữ liệu (Data)"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Lớp logic nghiệp vụ (BLL) chịu trách nhiệm xử lý dữ liệu theo các quy tắc, quy định nghiệp vụ và an ninh đã thiết lập.",
    "answer": 1,
    "topic": "URL, URI, URN & Thành phần Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 72,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 72,
    "code": "C1-72",
    "question": "Lớp truy nhập dữ liệu gồm các giao diện lập trình cho dữ liệu (Data API) và các thủ tục lưu trữ (Stored Procedures) có trách nhiệm:",
    "options": [
      "biểu diễn dữ liệu đến người dùng",
      "xử lý dữ liệu theo các quy định có sẵn",
      "truy vấn và xử lý dữ liệu từ kho dữ liệu (Data)"
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Lớp truy nhập dữ liệu (DAL) đảm nhiệm việc kết nối, truy vấn và cập nhật dữ liệu từ kho dữ liệu (CSDL).",
    "answer": 2,
    "topic": "Session, Cookie & Kiến trúc 3 lớp",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 73,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 73,
    "code": "C1-73",
    "question": "Nguyên tắc bảo mật ứng dụng web là?",
    "options": [
      "đọc xuống - ghi lên",
      "phòng vệ nhiều lớp theo chiều sâu (Defense in depth)",
      "đọc lên - ghi xuống",
      "phòng vệ nhiều lớp theo chiều sâu (Detect in depth)"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Nguyên tắc bảo mật ứng dụng web tuân theo nguyên tắc phòng vệ nhiều lớp theo chiều sâu (Defense in depth).",
    "answer": 1,
    "topic": "Phòng vệ theo chiều sâu (Defense in Depth)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 74,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 74,
    "code": "C1-74",
    "question": "3 lớp bảo mật ứng dụng web từ ngoài vào trong là?",
    "options": [
      "Lớp bảo mật mạng (Network), Lớp bảo mật máy chủ (Host) và Lớp bảo mật ứng dụng (Application)",
      "Lớp bảo mật máy chủ (Host), Lớp bảo mật mạng (Network) và Lớp bảo mật ứng dụng (Application)",
      "Lớp bảo mật ứng dụng (Application), Lớp bảo mật máy chủ (Host) và Lớp bảo mật mạng (Network)"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Thứ tự bảo vệ từ ngoài vào trong: Lớp mạng (Network) → Lớp máy chủ (Host) → Lớp ứng dụng (Application).",
    "answer": 0,
    "topic": "Phòng vệ theo chiều sâu (Defense in Depth)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 75,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 75,
    "code": "C1-75",
    "question": "Lớp bảo mật mạng (Network) đảm bảo...",
    "options": [
      "cung cấp hạ tầng mạng an toàn cho giao tiếp giữa máy chủ và máy khách",
      "an toàn cho các thành phần nền tảng trong hệ thống",
      "an toàn cho người dùng và dữ liệu của người dùng lưu trong hệ thống ứng dụng web"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Lớp bảo mật mạng bảo vệ hạ tầng truyền thông giữa máy chủ web và máy khách web.",
    "answer": 0,
    "topic": "Phòng vệ theo chiều sâu (Defense in Depth)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 76,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 76,
    "code": "C1-76",
    "question": "Lớp bảo mật máy chủ có nhiệm vụ đảm bảo...",
    "options": [
      "an toàn cho người dùng và dữ liệu của người dùng lưu trong hệ thống ứng dụng web",
      "an toàn cho các thành phần nền tảng trong hệ thống",
      "cung cấp hạ tầng mạng an toàn cho giao tiếp giữa máy chủ và máy khách"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Lớp bảo mật máy chủ (Host) đảm bảo an toàn cho các thành phần nền tảng như hệ điều hành, CSDL và các phần mềm dịch vụ.",
    "answer": 1,
    "topic": "Phòng vệ theo chiều sâu (Defense in Depth)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 77,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 77,
    "code": "C1-77",
    "question": "Lớp bảo mật ứng dụng có trách nhiệm đảm bảo...",
    "options": [
      "an toàn cho người dùng và dữ liệu của người dùng lưu trong hệ thống ứng dụng web",
      "an toàn cho các thành phần nền tảng trong hệ thống",
      "cung cấp hạ tầng mạng an toàn cho giao tiếp giữa máy chủ và máy khách"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Lớp bảo mật ứng dụng (Application) bảo vệ trực tiếp người dùng và dữ liệu người dùng lưu trữ trong hệ thống web.",
    "answer": 0,
    "topic": "Phòng vệ theo chiều sâu (Defense in Depth)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 78,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 78,
    "code": "C1-78",
    "question": "Lớp bảo mật máy chủ gồm:",
    "options": [
      "Bảo mật hệ điều hành",
      "Bảo mật cơ sở dữ liệu",
      "Quản lý phiên làm việc",
      "Bảo mật các phần mềm, dịch vụ trong hệ thống"
    ],
    "answers": [
      0,
      1,
      3
    ],
    "multi": true,
    "explanation": "Theo mục 1.3.1 giáo trình, lớp bảo mật máy chủ (Host) gồm 3 thành phần: Bảo mật hệ điều hành, Bảo mật CSDL, và Bảo mật các phần mềm/dịch vụ (Quản lý phiên thuộc lớp ứng dụng).",
    "answer": 0,
    "topic": "Phòng vệ theo chiều sâu (Defense in Depth)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 79,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 79,
    "code": "C1-79",
    "question": "Chèn mã (Injection - A1) là:",
    "options": [
      "dạng lỗ hổng bảo mật cho phép tin tặc chèn mã vào dữ liệu gửi đến và được thực hiện trên hệ thống nạn nhân",
      "dạng tấn công vào trình duyệt người dùng. Kẻ tấn công chèn mã script (thường là mã javascript) vào các trang web có lỗi...",
      "dạng lỗ hổng thiết lập quyền truy nhập vào các trang không đúng chuẩn...",
      "dạng tấn công người dùng web, lợi dụng cơ chế tự động đăng nhập của một số website..."
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Chèn mã (Injection) là lỗ hổng cho phép tin tặc chèn mã lệnh (SQL, OS command, LDAP...) vào dữ liệu đầu vào để hệ thống nạn nhân thực thi.",
    "answer": 0,
    "topic": "OWASP Top 10 (2013, 2017, 2021)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 80,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 80,
    "code": "C1-80",
    "question": "Xác thực và quản phiên yếu (Broken Authentication and Session Management - A2) hướng tới khâu nào trong các ứng dụng web?",
    "options": [
      "xác thực (authentication) và toàn vẹn (integrity)",
      "bí mật (confidential) và xác thực (authentication)",
      "xác thực (authentication) và trao quyền (authorization)"
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Theo slide Chương 1 (OWASP Top 10), lỗi này liên quan trực tiếp đến khâu xác thực (authentication) và trao quyền (authorization) cùng quản lý phiên.",
    "answer": 2,
    "topic": "OWASP Top 10 (2013, 2017, 2021)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 81,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 81,
    "code": "C1-81",
    "question": "Cross-Site Scripting (XSS - A3) là:",
    "options": [
      "dạng tấn công người dùng web, lợi dụng cơ chế tự động đăng nhập của một số website...",
      "dạng lỗ hổng bảo mật cho phép tin tặc chèn mã vào dữ liệu gửi đến và được thực hiện trên hệ thống nạn nhân",
      "dạng lỗ hổng thiết lập quyền truy nhập vào các trang không đúng chuẩn...",
      "dạng tấn công vào trình duyệt người dùng. Kẻ tấn công chèn mã script (thường là mã javascript) vào các trang web có lỗi. Khi người dùng mở các trang này thì mã script của kẻ tấn công được thực hiện, giúp đánh cắp các thông tin lưu trong trình duyệt người dùng."
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "XSS là tấn công phía trình duyệt bằng cách chèn mã script (thường là JavaScript) vào trang web có lỗ hổng để đánh cắp thông tin lưu trong trình duyệt.",
    "answer": 3,
    "topic": "OWASP Top 10 (2013, 2017, 2021)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 82,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 82,
    "code": "C1-82",
    "question": "Việc tham chiếu các đối tượng, các files cần được thực hiện ... và các thông tin nhạy cảm cần được ...",
    "options": [
      "gián tiếp / che dấu",
      "gián tiếp / công khai",
      "trực tiếp / che dấu",
      "trực tiếp / công khai"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Để phòng chống lỗ hổng IDOR (Tham chiếu đối tượng trực tiếp không an toàn), cần tham chiếu gián tiếp và che giấu các thông tin nhạy cảm.",
    "answer": 0,
    "topic": "OWASP Top 10 (2013, 2017, 2021)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 83,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 83,
    "code": "C1-83",
    "question": "Lỗi cấu hình an ninh (Security Misconfiguration - A5) là:",
    "options": [
      "dạng lỗ hổng bảo mật cho phép tin tặc chèn mã vào dữ liệu gửi đến...",
      "dạng tấn công vào trình duyệt người dùng...",
      "dạng lỗ hổng thiết lập quyền truy nhập vào các trang không đúng chuẩn, cho phép kẻ tấn công có thể truy nhập trái phép vào các trang, các thư mục, hoặc tải và thực hiện các file mã độc trên hệ thống.",
      "dạng tấn công người dùng web, lợi dụng cơ chế tự động đăng nhập..."
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Khớp nguyên văn giáo trình mục Security Misconfiguration: lỗ hổng thiết lập cấu hình/quyền truy nhập không đúng chuẩn khiến tin tặc truy cập trái phép hoặc chạy mã độc.",
    "answer": 2,
    "topic": "OWASP Top 10 (2013, 2017, 2021)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 84,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 84,
    "code": "C1-84",
    "question": "A6 trong OWASP top 10 2013 và 2017 là nguy cơ nào?",
    "options": [
      "Injection (Chèn mã)",
      "Insecure Direct Object References (Tham chiếu các đối tượng trực tiếp không an toàn)",
      "Sensitive Data Exposure (Rò rỉ dữ liệu nhạy cảm)",
      "Security Misconfiguration (Lỗi cấu hình an ninh)"
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Trong OWASP Top 10 2013 và bản dự thảo 2017 RC1 (được dùng trong ngân hàng đề này), A6 là Sensitive Data Exposure. (Lưu ý: ở bản OWASP 2017 chính thức, A6 là Security Misconfiguration và Sensitive Data Exposure lên A3).",
    "answer": 2,
    "topic": "OWASP Top 10 (2013, 2017, 2021)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 85,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 85,
    "code": "C1-85",
    "question": "A9 trong OWASP top 10 2013 và 2017 là nguy cơ nào?",
    "options": [
      "Cross-Site Request Forgery (CSRF) (Lỗi CSRF)",
      "Missing Function Level Access Control (Thiếu kiểm soát truy nhập ở mức tính năng)",
      "Using Components with Known Vulnerabilities (Sử dụng các thành phần chứa lỗ hổng đã biết)",
      "Unvalidated Redirects and Forwards (Tái định hướng và chuyển tiếp không được kiểm tra)"
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Ở cả OWASP Top 10 2013 và 2017, vị trí A9 đều là Using Components with Known Vulnerabilities (Sử dụng các thành phần chứa lỗ hổng đã biết).",
    "answer": 2,
    "topic": "OWASP Top 10 (2013, 2017, 2021)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 86,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 86,
    "code": "C1-86",
    "question": "A4 trong OWASP top 10 2013 là nguy cơ nào?",
    "options": [
      "Insecure Direct Object References (Tham chiếu các đối tượng trực tiếp không an toàn)",
      "Unvalidated Redirects and Forwards (Tái định hướng và chuyển tiếp không được kiểm tra)",
      "Sensitive Data Exposure (Rò rỉ dữ liệu nhạy cảm)",
      "Missing Function Level Access Control (Thiếu kiểm soát truy nhập ở mức tính năng)"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Trong OWASP Top 10 2013, A4 là Insecure Direct Object References (IDOR).",
    "answer": 0,
    "topic": "OWASP Top 10 (2013, 2017, 2021)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 87,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 87,
    "code": "C1-87",
    "question": "A4 trong OWASP top 10 2017 là nguy cơ nào?",
    "options": [
      "Insecure Direct Object References (Tham chiếu các đối tượng trực tiếp không an toàn)",
      "Insufficient Attack Protection (Thiếu các cơ chế bảo vệ)",
      "Broken Access Control (Điều khiển truy nhập yếu)",
      "Underprotected APIs (Các API không được bảo vệ)"
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Theo bản dự thảo OWASP Top 10 2017 RC1 (được dùng để ra bộ câu hỏi này), A4 là Broken Access Control (ở bản 2017 chính thức, A4 là XXE và Broken Access Control là A5).",
    "answer": 2,
    "topic": "OWASP Top 10 (2013, 2017, 2021)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 88,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 88,
    "code": "C1-88",
    "question": "A10 trong OWASP top 10 2017 là nguy cơ nào?",
    "options": [
      "Missing Function Level Access Control (Thiếu kiểm soát truy nhập ở mức tính năng)",
      "Unvalidated Redirects and Forwards (Tái định hướng và chuyển tiếp không được kiểm tra)",
      "Insufficient Attack Protection (Thiếu các cơ chế bảo vệ)",
      "Underprotected APIs (Các API không được bảo vệ)"
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "Theo bản OWASP Top 10 2017 RC1 trong bộ câu hỏi, A10 là Underprotected APIs (ở bản 2017 chính thức, A10 là Insufficient Logging & Monitoring).",
    "answer": 3,
    "topic": "OWASP Top 10 (2013, 2017, 2021)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 89,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 89,
    "code": "C1-89",
    "question": "A10 trong OWASP top 10 2013 là nguy cơ nào?",
    "options": [
      "Underprotected APIs (Các API không được bảo vệ)",
      "Unvalidated Redirects and Forwards (Tái định hướng và chuyển tiếp không được kiểm tra)",
      "Missing Function Level Access Control (Thiếu kiểm soát truy nhập ở mức tính năng)",
      "Insufficient Attack Protection (Thiếu các cơ chế bảo vệ)"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Trong OWASP Top 10 2013, A10 là Unvalidated Redirects and Forwards (Tái định hướng và chuyển tiếp không được kiểm tra).",
    "answer": 1,
    "topic": "OWASP Top 10 (2013, 2017, 2021)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 90,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 90,
    "code": "C1-90",
    "question": "A7 trong OWASP top 10 2013 là nguy cơ nào?",
    "options": [
      "Insufficient Attack Protection (Thiếu các cơ chế bảo vệ)",
      "Broken Access Control (Điều khiển truy nhập yếu)",
      "Missing Function Level Access Control (Thiếu kiểm soát truy nhập ở mức tính năng)",
      "Underprotected APIs (Các API không được bảo vệ)"
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Trong OWASP Top 10 2013, A7 là Missing Function Level Access Control (sau này gộp cùng A4 thành Broken Access Control).",
    "answer": 2,
    "topic": "OWASP Top 10 (2013, 2017, 2021)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 91,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 91,
    "code": "C1-91",
    "question": "A7 trong OWASP top 10 2017 là nguy cơ nào?",
    "options": [
      "Insufficient Attack Protection (Thiếu các cơ chế bảo vệ)",
      "Sensitive Data Exposure (Rò rỉ dữ liệu nhạy cảm)",
      "Missing Function Level Access Control (Thiếu kiểm soát truy nhập ở mức tính năng)",
      "Insecure Direct Object References (Tham chiếu các đối tượng trực tiếp không an toàn)"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Theo bản OWASP Top 10 2017 RC1 dùng trong bộ câu hỏi, A7 là Insufficient Attack Protection (ở bản 2017 chính thức, A7 là XSS).",
    "answer": 0,
    "topic": "OWASP Top 10 (2013, 2017, 2021)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 92,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 92,
    "code": "C1-92",
    "question": "CSRF (Cross-Site Request Forgery - A8) là:",
    "options": [
      "dạng tấn công vào trình duyệt người dùng. Kẻ tấn công chèn mã script...",
      "dạng lỗ hổng bảo mật cho phép tin tặc chèn mã vào dữ liệu gửi đến...",
      "dạng lỗ hổng thiết lập quyền truy nhập vào các trang không đúng chuẩn...",
      "dạng tấn công người dùng web, lợi dụng cơ chế tự động đăng nhập của một số website. Kẻ tấn công lừa người dùng thực hiện các đoạn mã độc, nhúng trong các trang web bình thường trong ngữ cảnh người dùng đang ở trong phiên làm việc với website."
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "CSRF lợi dụng phiên làm việc/tự động đăng nhập sẵn có để lừa trình duyệt nạn nhân gửi yêu cầu trái phép sang website mục tiêu.",
    "answer": 3,
    "topic": "OWASP Top 10 (2013, 2017, 2021)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 93,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 93,
    "code": "C1-93",
    "question": "Các phương pháp tiếp cận bảo mật ứng dụng web bao gồm:",
    "options": [
      "Kiểm tra dữ liệu đầu vào",
      "Giảm thiểu các giao diện có thể bị tấn công",
      "Phòng vệ theo chiều sâu"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "multi": true,
    "explanation": "Cả 3 đều là các phương pháp tiếp cận bảo mật ứng dụng web cơ bản được trình bày ở mục 1.4 giáo trình.",
    "answer": 0,
    "topic": "Phòng vệ theo chiều sâu (Defense in Depth)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 94,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 94,
    "code": "C1-94",
    "question": "Với ứng dụng web, việc kiểm tra dữ liệu đầu vào cần được thực hiện trên:",
    "options": [
      "máy khách",
      "máy chủ",
      "cả 2 đáp án trên"
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Kiểm tra ở máy khách giúp phản hồi nhanh/giảm tải, còn kiểm tra ở máy chủ đảm bảo an ninh thực sự vì kiểm tra ở máy khách có thể bị qua mặt.",
    "answer": 2,
    "topic": "Phòng vệ theo chiều sâu (Defense in Depth)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 95,
    "chapter": "Chương 1",
    "chapterNo": 1,
    "number": 95,
    "code": "C1-95",
    "question": "Nguyên tắc chung của phương pháp 'giảm thiểu các giao diện có thể bị tấn công' là sử dụng các biện pháp ... để hạn chế đến tối thiểu việc người dùng truy nhập trực tiếp các ứng dụng, dịch vụ và hệ thống, nếu không thực sự cần thiết:",
    "options": [
      "lưu trữ",
      "mã hóa",
      "kiểm soát truy nhập",
      "tham chiếu"
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Nguyên văn mục 1.4.2 giáo trình: sử dụng các biện pháp kiểm soát truy nhập để hạn chế tối thiểu truy nhập trực tiếp không cần thiết.",
    "answer": 2,
    "topic": "Phòng vệ theo chiều sâu (Defense in Depth)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 96,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 1,
    "code": "C2-01",
    "question": "Đâu KHÔNG phải là một biện pháp phòng chống các dạng tấn công vào các cơ chế xác thực web?",
    "options": [
      "Sử dụng ngưỡng",
      "Bảo vệ mật khẩu",
      "Bảo vệ cookie của phiên",
      "Bảo vệ trình duyệt"
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "Các biện pháp phòng chống tấn công vào cơ chế xác thực web (mục 2.4.3) gồm: Bảo vệ cookie của phiên, Sử dụng cơ chế xác thực an toàn, Yêu cầu người dùng tham gia & làm phiền người dùng, Sử dụng ngưỡng, Phòng chống phishing và bảo vệ mật khẩu. 'Bảo vệ trình duyệt' thuộc nhóm bảo mật trình duyệt.",
    "answer": 3,
    "topic": "Tấn công Cơ chế Xác thực",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 97,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 2,
    "code": "C2-02",
    "question": "Đâu KHÔNG phải là một dạng tấn công vào logic và thiết kế?",
    "options": [
      "Các lỗi cài đặt hệ thống",
      "Các mẫu thiết kế không an toàn",
      "Lạm dụng lưu trình xử lý (workflows)",
      "Các lỗi cài đặt mã hóa"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Theo mục 2.5 giáo trình, 4 dạng tấn công vào logic và thiết kế gồm: Lạm dụng lưu trình xử lý, Khai thác các lỗi trong chính sách và áp dụng, Các mẫu thiết kế không an toàn, và Các lỗi cài đặt mã hóa.",
    "answer": 0,
    "topic": "Lỗi Logic & Khiếm khuyết Thiết kế",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 98,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 3,
    "code": "C2-03",
    "question": "Thành phần nào trong cây DOM của trang web có thể bị chèn mã XSS?",
    "options": [
      "Thẻ <script>",
      "Các nhánh của cây DOM",
      "Các thuộc tính của DOM",
      "Bản thân cây DOM"
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Tấn công DOM-Based XSS khai thác việc các mã script máy khách sử dụng các đối tượng hoặc thuộc tính của cây DOM (như document.URL, document.location, innerHTML...) để ghi/xử lý dữ liệu không được mã hóa đúng cách.",
    "answer": 2,
    "topic": "Tấn công & Phòng chống XSS",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 99,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 4,
    "code": "C2-04",
    "question": "Hệ thống trong 'Chiếm quyền điều khiển hệ thống' khi kẻ tấn công khai thác lỗi SQLi là...",
    "options": [
      "máy chủ hệ thống web.",
      "hệ thống quản trị cơ sở dữ liệu.",
      "máy chủ cơ sở dữ liệu.",
      "máy chủ host cơ sở dữ liệu."
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Mức độ tấn công cao nhất của SQL Injection trong giáo trình là chiếm quyền điều khiển hệ thống máy chủ cơ sở dữ liệu (ví dụ qua thủ tục hệ thống xp_cmdshell).",
    "answer": 2,
    "topic": "SQL Injection (SQLi)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 100,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 5,
    "code": "C2-05",
    "question": "Các biện pháp thường sử dụng cho phòng chống các dạng tấn công vào logic xử lý của các ứng dụng web bao gồm...",
    "options": [
      "Tạo các test case toàn diện, Ánh xạ chính sách – kiểm soát, Xác minh máy chủ",
      "Yêu cầu viết tài liệu, Ánh xạ chính sách – kiểm soát, Xác minh máy khách",
      "Yêu cầu viết tài liệu, Ánh xạ chính sách – kiểm soát, Xác minh máy chủ",
      "Yêu cầu viết tài liệu, Ánh xạ chính sách – điều khiển, Xác minh máy khách"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Theo mục 2.5 giáo trình, các biện pháp phòng chống tấn công logic xử lý gồm: Yêu cầu viết tài liệu & tạo test case toàn diện, Lập trình an toàn, Ánh xạ chính sách – kiểm soát, và Xác minh máy khách & hướng dẫn thực hiện mã hóa.",
    "answer": 1,
    "topic": "Lỗi Logic & Khiếm khuyết Thiết kế",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 101,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 6,
    "code": "C2-06",
    "question": "Các biện pháp phòng chống tấn công XSS bao gồm:",
    "options": [
      "XSS firewall và XSS escape",
      "XSS filter và XSS escap",
      "XSS filter và XSS escape",
      "XSS firewall và XSS escap"
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Hai biện pháp phòng chống tấn công XSS chính trong mục 2.1.3 giáo trình là Sử dụng bộ lọc XSS (XSS filter) và Thoát khỏi XSS (XSS escape).",
    "answer": 2,
    "topic": "Tấn công & Phòng chống XSS",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 102,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 7,
    "code": "C2-07",
    "question": "Đâu KHÔNG phải là một hành động mà kẻ tấn công có thể thực hiện thông qua tấn công XSS?",
    "options": [
      "Lén lút cấu hình lại tường lửa",
      "Giả mạo hộp đối thoại đăng nhập để đánh cắp mật khẩu",
      "Lén lút cấu hình lại bộ định tuyến nội bộ để bỏ qua tường lửa",
      "Tạo môi trường cho tấn công CSRF"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Theo mục 2.1.1 giáo trình, XSS cho phép 'Lén lút cấu hình lại bộ định tuyến nội bộ để bỏ qua tường lửa của mạng nội bộ', không trực tiếp cấu hình lại tường lửa.",
    "answer": 0,
    "topic": "Tấn công & Phòng chống XSS",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 103,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 8,
    "code": "C2-08",
    "question": "Các dạng tấn công vào các cơ chế xác thực web bao gồm...",
    "options": [
      "Vét cạn, Nghe lén, CSFR.",
      "Nghe lén, XSS, CSFR.",
      "Vét cạn, Nghe lén, XSS.",
      "Vét cạn, CSFR, XSS."
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Theo mục 2.4.1 giáo trình, các dạng tấn công vào cơ chế xác thực gồm: Phát lại chuỗi định danh phiên, Vét cạn, Nghe lén, Khởi tạo lại mật khẩu, và XSS/SQL Injection (các đáp án còn lại viết sai CSFR).",
    "answer": 2,
    "topic": "Tấn công Cơ chế Xác thực",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 104,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 9,
    "code": "C2-09",
    "question": "Đâu KHÔNG phải là một hành động mà kẻ tấn công có thể thực hiện trên hệ thống nạn nhân khi thực hiện tấn công SQLi?",
    "options": [
      "Chiếm quyền điều khiển hệ thống",
      "Chèn, xóa hoặc sửa đổi dữ liệu",
      "Vượt qua khâu xác thực người dùng",
      "Đánh cắp các thông tin trong máy chủ web"
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "SQL Injection tác động vào cơ sở dữ liệu nên hành động đúng phải là 'Đánh cắp các thông tin trong cơ sở dữ liệu', không phải trong máy chủ web.",
    "answer": 3,
    "topic": "SQL Injection (SQLi)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 105,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 10,
    "code": "C2-10",
    "question": "DNSSEC đảm bảo tính toàn vẹn của các phản hồi từ DNS server đến client bổ sung thêm ... vào DNS để ... bằng khả năng nhận dạng chính xác các máy chủ tin cậy.",
    "options": [
      "các hàm mật mã / ngăn chặn đánh cắp thông tin",
      "các hàm mật mã / ngăn chặn giả mạo",
      "các hàm băm / ngăn chặn giả mạo",
      "các hàm giấu tin / ngăn chặn giả mạo"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "DNSSEC bổ sung các hàm mật mã (chữ ký số) vào DNS để xác thực nguồn gốc và ngăn chặn giả mạo phản hồi DNS.",
    "answer": 1,
    "topic": "Trình duyệt & Sự riêng tư (SOP, DNS, Tor, DNSSEC)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 106,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 11,
    "code": "C2-11",
    "question": "Trong mô hình tổng quát phòng chống tấn công XSS, trật tự của các thành phần là...",
    "options": [
      "Web page, XSS filter, XSS escape.",
      "XSS escape, XSS filter, Web page.",
      "Web page, XSS escape, XSS filter.",
      "XSS filter, XSS escape, Web page."
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "Dữ liệu đi qua XSS filter để lọc bỏ mã độc, qua XSS escape để mã hóa ký tự đặc biệt, cuối cùng mới hiển thị trên Web page.",
    "answer": 3,
    "topic": "Tấn công & Phòng chống XSS",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 107,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 12,
    "code": "C2-12",
    "question": "Tại sao việc sử dụng biểu thức chính quy (Regular Expressions) có thể giúp tăng hiệu quả lọc mã tấn công XSS?",
    "options": [
      "giúp lọc mã XSS nhanh hơn",
      "giúp lọc đa luồng hiệu quả hơn",
      "không yêu cầu phải viết mã",
      "giúp lọc được nhiều dạng chuỗi XSS"
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "Biểu thức chính quy cho phép mô tả các mẫu chuỗi linh hoạt, giúp phát hiện và lọc được nhiều biến thể/dạng chuỗi XSS khác nhau.",
    "answer": 3,
    "topic": "Tấn công & Phòng chống XSS",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 108,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 13,
    "code": "C2-13",
    "question": "Một dạng phổ biến trong các dạng tấn công vào logic và thiết kế là khai thác các lỗi trong...",
    "options": [
      "chính sách và quản lý.",
      "hệ điều hành và phần mềm ứng dụng.",
      "phần cứng và phần mềm.",
      "chính sách và áp dụng."
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "Nguyên văn mục 2.5.2.2 giáo trình: 'Khai thác các lỗi trong chính sách và áp dụng'.",
    "answer": 3,
    "topic": "Lỗi Logic & Khiếm khuyết Thiết kế",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 109,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 14,
    "code": "C2-14",
    "question": "Một trong các nguyên nhân của tấn công chèn mã SQL là...",
    "options": [
      "Ứng dụng web sử dụng các câu lệnh SQL động, trong đó có thao tác nối mã SQL với dữ liệu.",
      "Ứng dụng web sử dụng các câu lệnh SQL, trong đó có thao tác nối mã SQL với dữ liệu.",
      "Ứng dụng web sử dụng các câu lệnh SQL tĩnh, trong đó có thao tác nối mã SQL với dữ liệu.",
      "Ứng dụng web sử dụng các câu lệnh SQL động, trong đó có thao tác nối mã SQL với mã web."
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Nguyên nhân cốt lõi của SQLi là ứng dụng tạo câu lệnh SQL động bằng cách nối trực tiếp dữ liệu người dùng với mã SQL gốc.",
    "answer": 0,
    "topic": "SQL Injection (SQLi)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 110,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 15,
    "code": "C2-15",
    "question": "Câu lệnh SQL nào tin tặc thường sử dụng trong tấn công chèn mã SQL để đánh cắp các thông tin trong cơ sở dữ liệu?",
    "options": [
      "INSERT SELECT",
      "UNION SELECT",
      "SELECT UNION",
      "UNION INSERT"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Toán tử UNION SELECT cho phép ghép kết quả truy vấn từ các bảng nhạy cảm khác vào kết quả trả về của ứng dụng.",
    "answer": 1,
    "topic": "SQL Injection (SQLi)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 111,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 16,
    "code": "C2-16",
    "question": "Các dạng tấn công vào trình duyệt web thường đi kèm với việc...",
    "options": [
      "cài đặt và lan truyền của vi rút, sâu.",
      "tài khoản người dùng bị đánh cắp và lạm dụng.",
      "người dùng bị bẫy truy cập vào các trang web độc hại.",
      "cài đặt và lan truyền của các phần mềm độc hại."
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "Nguyên văn mục 2.6.1 giáo trình: các tấn công vào trình duyệt thường đi kèm với việc cài đặt và lan truyền của các phần mềm độc hại (Malware).",
    "answer": 3,
    "topic": "Trình duyệt & Sự riêng tư (SOP, DNS, Tor, DNSSEC)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 112,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 17,
    "code": "C2-17",
    "question": "Hai thành phần trong HTTP Request Headers thường được sử dụng để chèn mã XSS bao gồm...",
    "options": [
      "Referrer và Cookies.",
      "URL và URI.",
      "User-Agent và Cookies.",
      "User-Agent và Referrer."
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "Theo mục 2.1.1.2 giáo trình, trong HTTP Request Headers, hai trường User-Agent và Referrer thường được dùng để chèn mã XSS.",
    "answer": 3,
    "topic": "Tấn công & Phòng chống XSS",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 113,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 18,
    "code": "C2-18",
    "question": "Đâu là một dạng tấn công XSS? (Biến thể 1)",
    "options": [
      "DOM-based/Locale XSS",
      "COM-based/Local XSS",
      "DOM-based/Local XSS",
      "COM-based/Locale XSS"
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Ba loại XSS chuẩn là Stored XSS, Reflected XSS và DOM-based/Local XSS (các đáp án còn lại sai chính tả COM/Locale).",
    "answer": 2,
    "topic": "Tấn công & Phòng chống XSS",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 114,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 19,
    "code": "C2-19",
    "question": "Đâu là một dạng tấn công XSS? (Biến thể 2)",
    "options": [
      "Reflector XSS",
      "Reflect XSS",
      "Reflected XSS",
      "Reflective XSS"
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Reflected XSS là tên tiếng Anh chính xác của dạng tấn công XSS phản chiếu.",
    "answer": 2,
    "topic": "Tấn công & Phòng chống XSS",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 115,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 20,
    "code": "C2-20",
    "question": "Biện pháp phòng chống để giảm rủi ro khi duyệt web 'tạo 1 tài khoản riêng trên máy khách để chạy 1 trình duyệt làm việc với các website cung cấp các dịch vụ quan trọng, như dịch vụ tài chính, ngân hàng và không sử dụng tài khoản này để truy cập các trang thông thường' có tên là...",
    "options": [
      "Duyệt web an toàn",
      "Cô lập trình duyệt",
      "DNSSEC",
      "Tor"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Đây là định nghĩa của biện pháp Cô lập trình duyệt (Browser isolation) giúp tách biệt môi trường duyệt web nhạy cảm.",
    "answer": 1,
    "topic": "Trình duyệt & Sự riêng tư (SOP, DNS, Tor, DNSSEC)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 116,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 21,
    "code": "C2-21",
    "question": "Trong kỹ thuật thoát khỏi XSS, ký tự mở thẻ (<) và đóng thẻ (>) HTML lần lượt được chuyển thành các mã số...",
    "options": [
      "61 và 62",
      "61 và 63",
      "60 và 61",
      "60 và 62"
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "Theo kỹ thuật Character Escaping (mục 2.1.3), ký tự `<` chuyển thành `&#60;` và `>` chuyển thành `&#62;`.",
    "answer": 3,
    "topic": "Tấn công & Phòng chống XSS",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 117,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 22,
    "code": "C2-22",
    "question": "Đâu KHÔNG phải là dạng tấn công XSS bẫy người dùng truy cập một URL có nhúng mã XSS?",
    "options": [
      "Reflected XSS",
      "DOM-based",
      "Local XSS",
      "Stored XSS"
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "Stored XSS lưu sẵn mã độc trong cơ sở dữ liệu website và tự chạy khi người dùng mở trang, không cần bẫy nạn nhân bấm vào một URL chứa mã độc.",
    "answer": 3,
    "topic": "Tấn công & Phòng chống XSS",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 118,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 23,
    "code": "C2-23",
    "question": "Đâu là biện pháp có thể phòng chống tấn công XSS mà vẫn cho phép người dùng nhập các đoạn mã HTML hợp lệ?",
    "options": [
      "XSS filter và XSS escape",
      "XSS firewall",
      "XSS filter",
      "XSS escape"
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "Đối chiếu nguyên văn Slide Chương 2 (Trang 35) và Giáo trình (Mục 2.1.3.2 & 2.1.3.3, trang 37): (1) Bộ lọc XSS (XSS Filter) lọc bỏ các thẻ HTML/CSS/script nên 'gây khó khăn cho người dùng nhập các đoạn văn bản hợp lệ có chứa mã HTML hoặc JavaScript'; (2) Thoát khỏi XSS (XSS Escape) thay thế ký tự đặc biệt (< thành &#60;, > thành &#62;) để biến mã thực thi thành dữ liệu hiển thị thông thường nên 'Ngăn chặn tấn công XSS' mà 'Vẫn cho phép người dùng nhập các đoạn text/mã HTML hợp lệ' (ví dụ chia sẻ đoạn code mẫu trên diễn đàn). Nếu dùng kết hợp cả XSS filter và XSS escape (đáp án a) thì bước XSS filter đầu tiên đã cắt mất thẻ HTML của người dùng.",
    "answer": 3,
    "topic": "Tấn công & Phòng chống XSS",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 119,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 24,
    "code": "C2-24",
    "question": "Đâu là các biện pháp phòng chống để giảm rủi ro khi duyệt web?",
    "options": [
      "Cô lập trình duyệt, Tor, DNSSEC",
      "Cô lập trình duyệt, Torr, DNSSEC",
      "Cô lập trình duyệt, Thor, DNSSEC",
      "Cấu hình giao thức bảo mật SSL/TSL, Tor, DNSSEC"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Đáp án a đúng chính tả tất cả các biện pháp (Tor, DNSSEC); phương án d sai chính tả 'SSL/TSL' (đúng là SSL/TLS).",
    "answer": 0,
    "topic": "Trình duyệt & Sự riêng tư (SOP, DNS, Tor, DNSSEC)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 120,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 25,
    "code": "C2-25",
    "question": "Đâu là một kỹ thuật vượt qua các bộ lọc XSS?",
    "options": [
      "Sử dụng các ký tự mã hóa",
      "Thêm ký tự đặc biệt để tạo mã động",
      "Sử dụng chữ hoa",
      "Đưa script vào dữ liệu"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Tin tặc thường mã hóa payload (Hex, Unicode, URL encoding, HTML entities) để vượt qua các bộ lọc chuỗi XSS cơ bản.",
    "answer": 0,
    "topic": "Tấn công & Phòng chống XSS",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 121,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 26,
    "code": "C2-26",
    "question": "Mã độc XSS nhúng trong trang web chạy trong lòng trình duyệt máy khách với quyền truy nhập của người dùng, có thể truy nhập các thông tin nhạy cảm lưu trong...",
    "options": [
      "hệ thống.",
      "trình duyệt.",
      "máy tính.",
      "máy khách."
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Mã JavaScript XSS chạy trong phạm vi trình duyệt nên có thể truy nhập dữ liệu lưu tại trình duyệt như cookie, session token.",
    "answer": 1,
    "topic": "Tấn công & Phòng chống XSS",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 122,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 27,
    "code": "C2-27",
    "question": "Biện pháp nào hiệu quả nhất để phòng chống tấn công chèn mã SQL trong các biện pháp dưới đây?",
    "options": [
      "Sử dụng công cụ rà quét lỗ hổng SQLi kết hợp với không cho phép thực hiện trực tiếp các câu lệnh SQL trên các bảng dữ liệu.",
      "Sử dụng bộ lọc kiểm tra dữ liệu đầu vào.",
      "Sử dụng thủ tục cơ sở dữ liệu kết hợp với cho phép thực hiện trực tiếp các câu lệnh SQL trên các bảng dữ liệu.",
      "Sử dụng thủ tục cơ sở dữ liệu kết hợp với không cho phép thực hiện trực tiếp các câu lệnh SQL trên các bảng dữ liệu."
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "Dùng Stored Procedures để tách dữ liệu khỏi mã lệnh SQL kết hợp cấm thực thi truy vấn trực tiếp trên bảng là giải pháp triệt để nhất.",
    "answer": 3,
    "topic": "SQL Injection (SQLi)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 123,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 28,
    "code": "C2-28",
    "question": "Stored XSS thường tấn công các dạng website nào?",
    "options": [
      "Các cổng cung cấp thông tin của các cơ quan, doanh nghiệp.",
      "Các diễn đàn chỉ cho phép người quản trị đăng các mẫu tin.",
      "Các diễn đàn cho phép người dùng đăng các mẩu tin và gửi phản hồi.",
      "Các máy tìm kiếm cho phép người dùng nhập từ khóa và tìm thông tin."
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Stored XSS nhắm vào các trang cho phép người dùng gửi và lưu nội dung vào CSDL như diễn đàn, bình luận sản phẩm, mạng xã hội.",
    "answer": 2,
    "topic": "Tấn công & Phòng chống XSS",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 124,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 29,
    "code": "C2-29",
    "question": "Reflected XSS thường tấn công các dạng website nào?",
    "options": [
      "Các cổng cung cấp thông tin của các cơ quan, doanh nghiệp.",
      "Các diễn đàn chỉ cho phép người quản trị đăng các mẫu tin.",
      "Các máy tìm kiếm, hoặc các trang có tính năng tìm kiếm.",
      "Các diễn đàn cho phép người dùng đăng các mẩu tin và gửi phản hồi."
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Trang tìm kiếm thường hiển thị lại ngay từ khóa người dùng vừa nhập, dễ bị khai thác Reflected XSS.",
    "answer": 2,
    "topic": "Tấn công & Phòng chống XSS",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 125,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 30,
    "code": "C2-30",
    "question": "Tấn công DOM-Based XSS liên quan đến việc các mã script máy khách trong một trang web sử dụng các đối tượng của DOM, như...",
    "options": [
      "document.URL và document.location",
      "document.div và document.location",
      "document.URL và document.table",
      "document.URL và document.div"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Nguyên văn slide 2.1.2 Chương 2: các đối tượng DOM điển hình là document.URL và document.location.",
    "answer": 0,
    "topic": "Tấn công & Phòng chống XSS",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 126,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 31,
    "code": "C2-31",
    "question": "Các biện pháp phòng chống tấn công SQLi dựa trên kiểm tra và lọc dữ liệu đầu vào bao gồm...",
    "options": [
      "kiểm tra kích thước và hình thức dữ liệu đầu vào.",
      "kiểm tra nội dung và hình thức dữ liệu đầu vào.",
      "kiểm tra kích thước và định dạng dữ liệu đầu vào.",
      "kiểm tra nội dung và định dạng dữ liệu đầu vào."
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Biện pháp kiểm tra đầu vào phòng chống SQLi yêu cầu kiểm tra kích thước và định dạng dữ liệu, kết hợp lọc ký tự đặc biệt và từ khóa SQL.",
    "answer": 2,
    "topic": "SQL Injection (SQLi)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 127,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 32,
    "code": "C2-32",
    "question": "Tấn công phản chiếu XSS (Reflected XSS) thường xuất hiện khi dữ liệu do người dùng cung cấp được sử dụng bởi scripts trên máy chủ để...",
    "options": [
      "truy cập cơ sở dữ liệu và hiển thị lại ngay cho người dùng.",
      "tạo ra kết quả và lưu trong cơ sở dữ liệu tài khoản người dùng.",
      "tạo ra kết quả và hiển thị lại ngay cho người dùng.",
      "truy cập cơ sở dữ liệu để lấy thông tin gửi cho người dùng."
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Reflected XSS không lưu mã độc vào CSDL mà phản hồi trực tiếp dữ liệu đầu vào ra trang kết quả ngay lập tức.",
    "answer": 2,
    "topic": "Tấn công & Phòng chống XSS",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 128,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 33,
    "code": "C2-33",
    "question": "Mục đích của tấn công XSS - Cross-Site Scripting là:",
    "options": [
      "đánh cắp thông tin lưu trong máy chủ web.",
      "đánh cắp thông tin lưu trong trình duyệt người dùng.",
      "đánh cắp thông tin lưu trong máy khách.",
      "đánh cắp thông tin lưu trong máy chủ cơ sở dữ liệu."
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "XSS nhắm trực tiếp vào trình duyệt người dùng nhằm chiếm đoạt dữ liệu lưu trữ trên đó như cookie, session token.",
    "answer": 1,
    "topic": "Tấn công & Phòng chống XSS",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 129,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 34,
    "code": "C2-34",
    "question": "Sử dụng thủ tục (stored procedures) trong cơ sở dữ liệu có thể ngăn chặn tấn công chèn mã SQL là do thủ tục hỗ trợ...",
    "options": [
      "tham số hóa mã SQL.",
      "kết hợp dữ liệu với mã SQL an toàn.",
      "tách mã SQL khỏi dữ liệu.",
      "tách dữ liệu khỏi mã SQL."
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "Truyền dữ liệu qua tham số của thủ tục giúp tách dữ liệu khỏi mã lệnh SQL nên dữ liệu không thể bị diễn dịch thành lệnh thực thi.",
    "answer": 3,
    "topic": "SQL Injection (SQLi)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 130,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 35,
    "code": "C2-35",
    "question": "Thành phần nào trong thẻ CSS có thể bị chèn mã XSS?",
    "options": [
      "Thành phần URI()",
      "Các thành phần width, height",
      "Bất kỳ thành phần nào",
      "Thành phần URL()"
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "Kẻ tấn công có thể chèn mã JavaScript vào thuộc tính url() trong CSS để kích hoạt XSS trên các trình duyệt có lỗ hổng.",
    "answer": 3,
    "topic": "Tấn công & Phòng chống XSS",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 131,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 36,
    "code": "C2-36",
    "question": "Định tuyến củ hành (Tor) cung cấp tính vô danh và giao tiếp mã hóa trên mạng bằng cách sử dụng ... để chống giám sát, kiểm duyệt mạng và nghe trộm.",
    "options": [
      "nhiều lớp mã hóa và chuyển hướng đầu ra",
      "nhiều lớp tường lửa và chuyển hướng lưu lượng",
      "nhiều lớp mã hóa và chuyển hướng lưu lượng",
      "nhiều lớp tường lửa và chuyển hướng đầu ra"
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Tor bọc gói tin qua nhiều lớp mã hóa và chuyển hướng lưu lượng qua nhiều nút mạng trung gian để ẩn danh người dùng.",
    "answer": 2,
    "topic": "Trình duyệt & Sự riêng tư (SOP, DNS, Tor, DNSSEC)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 132,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 37,
    "code": "C2-37",
    "question": "Chèn mã SQL (SQL Injection) là một kỹ thuật cho phép kẻ tấn công chèn mã SQL vào dữ liệu gửi đến máy chủ và được thực hiện trên...",
    "options": [
      "máy chủ hệ thống.",
      "máy chủ web.",
      "máy chủ cơ sở dữ liệu.",
      "máy chủ ứng dụng."
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Câu lệnh SQL bị chèn sẽ được chuyển qua ứng dụng web và thực thi trực tiếp trên máy chủ cơ sở dữ liệu.",
    "answer": 2,
    "topic": "SQL Injection (SQLi)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 133,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 38,
    "code": "C2-38",
    "question": "Đâu là các thành phần có thể cho phép chèn mã HTML/XSS?",
    "options": [
      "URI Components, Form Fields, DOM",
      "URI Components, DOM, Cookies",
      "URI Components, Form Fields, Cookies",
      "URI Components, From Fields, JSON"
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Theo mục 2.1.1.2 giáo trình, các vị trí chèn mã HTML/XSS gồm URI Components, Form Fields, Cookies, HTTP Request Headers... (phương án d sai chính tả 'From Fields').",
    "answer": 2,
    "topic": "Tấn công & Phòng chống XSS",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 134,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 39,
    "code": "C2-39",
    "question": "CSRF (Cross-Site Request Forgery) là dạng tấn công bẫy nạn nhân tải một...",
    "options": [
      "trang web độc hại.",
      "trang web có chứa yêu cầu độc hại.",
      "trang web có nhúng mã độc.",
      "file có chứa mã độc."
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "CSRF lừa nạn nhân mở trang web có chứa sẵn yêu cầu (request) độc hại để trình duyệt tự động gửi yêu cầu đó kèm cookie phiên sang trang đích.",
    "answer": 1,
    "topic": "Tấn công & Phòng chống CSRF",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 135,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 40,
    "code": "C2-40",
    "question": "Đâu KHÔNG phải là một biện pháp phòng chống tấn công CSRF (Cross-Site Request Forgery)?",
    "options": [
      "Sử dụng 'chuỗi mã hóa'",
      "Sử dụng xác thực CAPTCHA",
      "Sử dụng giao thức OTP/Challenge-Response",
      "Sử dụng 'chuỗi đồng bộ'"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Các biện pháp phòng chống CSRF chuẩn gồm chuỗi đồng bộ (Synchronizer Token), CAPTCHA, OTP/Challenge-Response, ViewState và thư viện chuẩn; không có 'chuỗi mã hóa'.",
    "answer": 0,
    "topic": "Tấn công & Phòng chống CSRF",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 136,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 41,
    "code": "C2-41",
    "question": "Tấn công CSRF sử dụng ... của nạn nhân để thực hiện các thao tác không mong muốn thay mặt họ, như thay đổi địa chỉ email, địa chỉ nhà, thực hiện giao dịch chuyển tiền, mua bán.",
    "options": [
      "thông tin cá nhân và quyền truy nhập",
      "thông tin nhận dạng và quyền truy nhập",
      "thông tin nhận dạng và chứng thư số",
      "thông tin cá nhân và chứng thư số"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "CSRF lợi dụng thông tin nhận dạng phiên đăng nhập (cookie) và quyền truy nhập hợp lệ của nạn nhân để thực hiện hành động trái phép.",
    "answer": 1,
    "topic": "Tấn công & Phòng chống CSRF",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 137,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 42,
    "code": "C2-42",
    "question": "Để đảm bảo hiệu quả lọc tấn công XSS, các bộ lọc dữ liệu đầu vào phải được thực hiện trên...",
    "options": [
      "máy khách.",
      "máy chủ và máy khách.",
      "máy chủ.",
      "máy chủ hoặc máy khách."
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Bộ lọc phía máy khách có thể bị tin tặc tắt hoặc qua mặt dễ dàng, do đó bắt buộc phải thực hiện lọc dữ liệu đầu vào trên máy chủ.",
    "answer": 2,
    "topic": "Tấn công & Phòng chống XSS",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 138,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 43,
    "code": "C2-43",
    "question": "Dạng tấn công XSS nào mà trong đó mã script được nhúng vào nội dung và lưu trữ trong cơ sở dữ liệu của website?",
    "options": [
      "Stored XSS",
      "DOM-based",
      "Local XSS",
      "Reflected XSS"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Stored XSS (XSS lưu trữ) lưu mã độc cố định trong cơ sở dữ liệu website và tự kích hoạt khi người dùng tải nội dung.",
    "answer": 0,
    "topic": "Tấn công & Phòng chống XSS",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 139,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 44,
    "code": "C2-44",
    "question": "Mã độc XSS thường chạy trên...",
    "options": [
      "máy khách web",
      "cả máy khách và máy chủ web",
      "không chạy trên máy khách hoặc máy chủ web",
      "máy chủ web"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "XSS là tấn công phía trình duyệt (client-side), mã script độc hại chạy trực tiếp trên trình duyệt của máy khách web.",
    "answer": 0,
    "topic": "Tấn công & Phòng chống XSS",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 140,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 45,
    "code": "C2-45",
    "question": "Đâu là một công cụ kiểm tra và tấn công SQLi?",
    "options": [
      "SQLmaps",
      "SQLtest",
      "SQLmap",
      "SQLcheck"
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "SQLmap là công cụ mã nguồn mở nổi tiếng chuyên dùng để tự động kiểm tra và khai thác lỗ hổng SQL Injection.",
    "answer": 2,
    "topic": "SQL Injection (SQLi)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 141,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 46,
    "code": "C2-46",
    "question": "XSS có thể được xem là một dạng của chèn mã ...",
    "options": [
      "Shell command",
      "HTML",
      "SQL",
      "LDAP"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "XSS là một dạng tấn công chèn mã HTML/script (HTML Injection & XSS) vào nội dung trang web.",
    "answer": 1,
    "topic": "Tấn công & Phòng chống XSS",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 142,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 47,
    "code": "C2-47",
    "question": "Nhìn chung, mã tấn công HTML/XSS có thể được chèn vào mọi vị trí trong ...",
    "options": [
      "cơ sở dữ liệu",
      "URI",
      "nội dung trang web"
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Theo mục 2.1.1.2 giáo trình, mã tấn công HTML/XSS có thể được chèn vào hầu hết mọi vị trí trong nội dung trang web.",
    "answer": 2,
    "topic": "Tấn công & Phòng chống XSS",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 143,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 48,
    "code": "C2-48",
    "question": "Tấn công XSS thường xuất hiện khi:",
    "options": [
      "trang web không có cookie",
      "trang web cho phép người dùng nhập dữ liệu và sau đó hiển thị dữ liệu lên trang",
      "người dùng quên mật khẩu"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Lỗ hổng XSS nảy sinh khi website tiếp nhận dữ liệu đầu vào từ người dùng và hiển thị lại ra trang mà không lọc/mã hóa đúng cách.",
    "answer": 1,
    "topic": "Tấn công & Phòng chống XSS",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 144,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 49,
    "code": "C2-49",
    "question": "Có thể chia tấn công XSS thành 3 loại chính là?",
    "options": [
      "Stored XSS (XSS lưu trữ)",
      "Virtual XSS (XSS ảo)",
      "Reflect XSS (XSS phản chiếu)",
      "DOM-based/Local XSS (XSS dựa trên DOM hoặc cục bộ)"
    ],
    "answers": [
      0,
      2,
      3
    ],
    "multi": true,
    "explanation": "3 loại XSS chính trong giáo trình là Stored XSS, Reflected (Reflect) XSS và DOM-based/Local XSS (không có Virtual XSS).",
    "answer": 0,
    "topic": "Tấn công & Phòng chống XSS",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 145,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 50,
    "code": "C2-50",
    "question": "Mã Stored XSS thường được nhúng vào trong ... và được lưu trữ trong ...",
    "options": [
      "nội dung của trang web / trình duyệt web",
      "cơ sở dữ liệu của website / nội dung của trang web",
      "nội dung của trang web / cơ sở dữ liệu của website",
      "trình duyệt web / nội dung của trang web"
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Stored XSS được nhúng vào nội dung của trang web (như bài đăng, bình luận) và được lưu trữ trong cơ sở dữ liệu của website.",
    "answer": 2,
    "topic": "Tấn công & Phòng chống XSS",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 146,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 51,
    "code": "C2-51",
    "question": "Các website có nguy cơ cao bị tấn công Stored XSS là:",
    "options": [
      "các diễn đàn cho phép người dùng đăng các bài viết và gửi các phản hồi, các website thương mại điện tử cho phép người dùng thêm nhận xét (comment) về sản phẩm, hoặc các mạng xã hội, các ứng dụng nhắn tin cho phép gửi tin nhắn qua các trang web.",
      "các máy tìm kiếm, hoặc các trang có tính năng tìm kiếm, trong đó mã XSS được nhập vào ô từ khóa tìm kiếm, hoặc vào chuỗi truy vấn trong địa chỉ URL và được thực hiện khi trình duyệt tải kết quả tìm kiếm.",
      "các trang web trên hệ thống file cục bộ của người dùng"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Các nền tảng lưu trữ nội dung do người dùng đóng góp (diễn đàn, comment sản phẩm, mạng xã hội) có nguy cơ cao bị Stored XSS.",
    "answer": 0,
    "topic": "Tấn công & Phòng chống XSS",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 147,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 52,
    "code": "C2-52",
    "question": "Tấn công Reflected XSS thường xuất hiện khi dữ liệu do ... cung cấp được sử dụng bởi script trên máy chủ để tạo ra kết quả và hiển thị lại ngay cho ...",
    "options": [
      "máy chủ web / máy chủ web",
      "người dùng / máy chủ web",
      "máy chủ web / người dùng",
      "người dùng / người dùng"
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "Dữ liệu do người dùng cung cấp được script phía máy chủ xử lý và phản chiếu hiển thị lại ngay cho chính người dùng đó.",
    "answer": 3,
    "topic": "Tấn công & Phòng chống XSS",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 148,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 53,
    "code": "C2-53",
    "question": "Dạng tấn công Reflected XSS thường xuất hiện trên:",
    "options": [
      "các diễn đàn cho phép người dùng đăng các bài viết và gửi các phản hồi...",
      "các máy tìm kiếm, hoặc các trang có tính năng tìm kiếm, trong đó mã XSS được nhập vào ô từ khóa tìm kiếm, hoặc vào chuỗi truy vấn trong địa chỉ URL và được thực hiện khi trình duyệt tải kết quả tìm kiếm.",
      "các trang web trên hệ thống file cục bộ của người dùng."
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Trang tìm kiếm hoặc trang phản hồi trực tiếp tham số trên URL là mục tiêu điển hình của Reflected XSS.",
    "answer": 1,
    "topic": "Tấn công & Phòng chống XSS",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 149,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 54,
    "code": "C2-54",
    "question": "Mô hình DOM thể hiện tài liệu dưới dạng cấu trúc ..., trong đó mỗi thành phần (element) trong tài liệu HTML, XML được xem như một nút (node).",
    "options": [
      "cây ngẫu nhiên",
      "cây phân cấp",
      "cây tuyến tính",
      "cây phi tuyến tính"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Nguyên văn slide 2.1.2: Mô hình DOM biểu diễn tài liệu dưới dạng cấu trúc cây phân cấp (hierarchical tree).",
    "answer": 1,
    "topic": "Tấn công & Phòng chống XSS",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 150,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 55,
    "code": "C2-55",
    "question": "Tấn công DOM-Based XSS liên quan đến:",
    "options": [
      "các máy tìm kiếm, hoặc các trang có tính năng tìm kiếm...",
      "các mã script máy khách trong một trang web sử dụng các đối tượng, hoặc các thuộc tính của đối tượng của cây DOM, như 'document.URL' và 'document.location'",
      "sử dụng các trang web trên hệ thống file cục bộ của người dùng.",
      "các diễn đàn cho phép người dùng đăng các bài viết..."
    ],
    "answers": [
      1,
      2
    ],
    "multi": true,
    "explanation": "Theo slide 2.1.2 Chương 2, DOM-Based XSS liên quan đến script máy khách dùng đối tượng DOM (document.URL, document.location); ngoài ra dạng Local XSS (dựa trên DOM) liên quan đến các trang web trên hệ thống file cục bộ.",
    "answer": 1,
    "topic": "Tấn công & Phòng chống XSS",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 151,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 56,
    "code": "C2-56",
    "question": "Các bộ lọc XSS dữ liệu nhập (XSS filter) phải được thực hiện trên ... do các bộ lọc dữ liệu được nhập trên ... có thể bị vô hiệu hóa dễ dàng.",
    "options": [
      "máy khách / máy chủ",
      "máy chủ / máy khách",
      "máy chủ cơ sở dữ liệu / máy chủ web",
      "trình duyệt web / máy chủ"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Bộ lọc XSS bắt buộc chạy trên máy chủ (server-side) vì bộ lọc ở máy khách (client-side) rất dễ bị vô hiệu hóa.",
    "answer": 1,
    "topic": "Tấn công & Phòng chống XSS",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 152,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 57,
    "code": "C2-57",
    "question": "Nhược điểm của phương pháp sử dụng bộ lọc XSS:",
    "options": [
      "gây khó khăn cho người dùng nhập các đoạn văn bản hợp lệ có chứa mã HTML hoặc JavaScript",
      "không ngăn chặn tương đối hiệu quả tấn công XSS",
      "tốn bộ nhớ máy khách"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Bộ lọc XSS xóa bỏ các thẻ HTML/script nên gây bất tiện khi người dùng thực sự cần nhập mã HTML/JS hợp lệ (như trên diễn đàn lập trình).",
    "answer": 0,
    "topic": "Tấn công & Phòng chống XSS",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 153,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 58,
    "code": "C2-58",
    "question": "Thoát khỏi XSS (XSS escape) là kỹ thuật:",
    "options": [
      "sử dụng các bộ lọc tự tạo hoặc từ thư viện để lọc bỏ các thẻ HTML/CSS/script khỏi dữ liệu nhập từ người dùng",
      "cho phép vô hiệu hóa tấn công XSS bằng cách thay thế các ký tự riêng (Character Escaping) của HTML/script để chuyển các đoạn mã có thể thực hiện thành dữ liệu thông thường.",
      "sử dụng các bộ lọc tự tạo hoặc từ thư viện để lọc bỏ các thẻ HTML/CSS/script khỏi dữ liệu nhập từ máy chủ web",
      "cho phép vô hiệu hóa tấn công XSS bằng cách thay thế các ký tự riêng (Character Escaping) của HTML/script để chuyển các đoạn mã không thể thực hiện thành dữ liệu thông thường."
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Nguyên văn slide 2.1.3: Character Escaping thay thế các ký tự đặc biệt để chuyển các đoạn mã có thể thực thi thành dữ liệu văn bản thông thường.",
    "answer": 1,
    "topic": "Tấn công & Phòng chống XSS",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 154,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 59,
    "code": "C2-59",
    "question": "Các kỹ thuật vượt qua các bộ lọc XSS:",
    "options": [
      "sử dụng XSS Cheat Sheet",
      "tạo các đoạn mã script tinh xảo",
      "mạo danh người dùng"
    ],
    "answers": [
      0,
      1
    ],
    "multi": true,
    "explanation": "Tin tặc tham khảo các bộ payload mẫu (XSS Cheat Sheet) và xây dựng các đoạn mã script tinh xảo (mã hóa, lồng thẻ...) để vượt qua bộ lọc.",
    "answer": 0,
    "topic": "Tấn công & Phòng chống XSS",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 155,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 60,
    "code": "C2-60",
    "question": "Các cách phòng chống CSRF:",
    "options": [
      "Sử dụng 'chuỗi đồng bộ' cho mỗi thao tác quan trọng.",
      "Sử dụng chuỗi xác thực CAPTCHAR",
      "Sử dụng Viewstate (ASP.NET)",
      "Sử dụng thư viện chuẩn để phòng chống CSRF",
      "Sử dụng giao thức OTP/Challenge-Response"
    ],
    "answers": [
      0,
      1,
      2,
      3,
      4
    ],
    "multi": true,
    "explanation": "Theo slide 2.2 Chương 2, cả 5 biện pháp trên đều là các cách phòng chống tấn công CSRF.",
    "answer": 0,
    "topic": "Tấn công & Phòng chống CSRF",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 156,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 61,
    "code": "C2-61",
    "question": "Các thư viện chuẩn để phòng chống CSRF?",
    "options": [
      "HTTP CSRF Guard",
      "OWASP CSRF Guard",
      "PHP CSRF Guard",
      ".Net CSRF Guard"
    ],
    "answers": [
      1,
      2,
      3
    ],
    "multi": true,
    "explanation": "Nguyên văn slide 2.2 Chương 2: 3 thư viện chuẩn chống CSRF gồm OWASP CSRF Guard, PHP CSRF Guard và .Net CSRF Guard.",
    "answer": 1,
    "topic": "Tấn công & Phòng chống CSRF",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 157,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 62,
    "code": "C2-62",
    "question": "Mức độ tấn công cao nhất mà SQL Injection có thể cho phép kẻ tấn công là?",
    "options": [
      "vượt qua các khâu xác thực người dùng",
      "chiếm quyền điều khiển hệ thống máy chủ cơ sở dữ liệu",
      "chèn, sửa đổi, hoặc xóa dữ liệu",
      "đánh cắp các thông tin trong cơ sở dữ liệu"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Trong 4 mức độ hậu quả của SQLi, nghiêm trọng nhất là chiếm quyền điều khiển toàn bộ hệ thống máy chủ cơ sở dữ liệu.",
    "answer": 1,
    "topic": "SQL Injection (SQLi)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 158,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 63,
    "code": "C2-63",
    "question": "Các nguyên nhân của lỗ hổng trong ứng dụng cho phép thực hiện tấn công chèn mã SQL:",
    "options": [
      "Dữ liệu đầu vào từ người dùng hoặc từ các nguồn khác không được kiểm tra hoặc kiểm tra không kỹ lưỡng",
      "Sử dụng các câu lệnh SQL tĩnh trong ứng dụng, trong đó có thao tác nối dữ liệu người dùng với mã lệnh SQL gốc",
      "Dữ liệu đầu ra từ người dùng hoặc từ các nguồn khác không được kiểm tra hoặc kiểm tra không kỹ lưỡng",
      "Sử dụng các câu lệnh SQL động trong ứng dụng, trong đó có thao tác nối dữ liệu người dùng với mã lệnh SQL gốc"
    ],
    "answers": [
      0,
      3
    ],
    "multi": true,
    "explanation": "Theo slide 2.3 Chương 2, 2 nguyên nhân chính của SQLi là không kiểm tra kỹ dữ liệu đầu vào và sử dụng câu lệnh SQL động nối trực tiếp dữ liệu với mã lệnh.",
    "answer": 0,
    "topic": "SQL Injection (SQLi)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 159,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 64,
    "code": "C2-64",
    "question": "Câu lệnh SQL Injection bên dưới thuộc mức độ tấn công nào: `Galaxy S8'; INSERT INTO tbl_administrators (username, password) VALUES ('attacker', 'abc12345');--`",
    "options": [
      "vượt qua các khâu xác thực người dùng",
      "chèn, sửa đổi, hoặc xóa dữ liệu",
      "đánh cắp các thông tin trong cơ sở dữ liệu",
      "chiếm quyền điều khiển hệ thống máy chủ cơ sở dữ liệu"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Câu lệnh dùng `INSERT INTO` để chèn thêm tài khoản quản trị mới vào bảng dữ liệu → thuộc mức độ chèn, sửa đổi, hoặc xóa dữ liệu.",
    "answer": 1,
    "topic": "SQL Injection (SQLi)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 160,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 65,
    "code": "C2-65",
    "question": "Câu lệnh SQL Injection bên dưới thuộc mức độ tấn công nào: `SELECT * FROM tbl_accounts WHERE username='aaaa' OR 1=1--' AND password='aaaa'`",
    "options": [
      "vượt qua các khâu xác thực người dùng",
      "chèn, sửa đổi, hoặc xóa dữ liệu",
      "đánh cắp các thông tin trong cơ sở dữ liệu",
      "chiếm quyền điều khiển hệ thống máy chủ cơ sở dữ liệu"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Mệnh đề `OR 1=1--` làm điều kiện đăng nhập luôn đúng và vô hiệu hóa phần kiểm tra mật khẩu → vượt qua khâu xác thực người dùng.",
    "answer": 0,
    "topic": "SQL Injection (SQLi)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 161,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 66,
    "code": "C2-66",
    "question": "Các biện pháp, kỹ thuật có thể áp dụng để phòng chống SQL Injection?",
    "options": [
      "Các biện pháp phòng chống dựa trên kiểm tra và lọc dữ liệu đầu vào",
      "Bảo vệ cookie của phiên",
      "Sử dụng thủ tục cơ sở dữ liệu (stored procedures) và cơ chế tham số hóa dữ liệu",
      "Các biện pháp phòng chống dựa trên thiết lập quyền truy nhập người dùng CSDL"
    ],
    "answers": [
      0,
      2,
      3
    ],
    "multi": true,
    "explanation": "3 nhóm biện pháp phòng chống SQLi trong giáo trình là a, c, d (Bảo vệ cookie của phiên thuộc phòng chống tấn công xác thực/phiên).",
    "answer": 0,
    "topic": "SQL Injection (SQLi)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 162,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 67,
    "code": "C2-67",
    "question": "Đâu là biện pháp phòng chống SQL Injection dựa trên kiểm tra và lọc dữ liệu đầu vào?",
    "options": [
      "Kiểm tra kích thước và định dạng dữ liệu đầu vào",
      "Kiểm tra tất cả các dữ liệu đầu vào, đặc biệt dữ liệu nhập từ người dùng và từ các nguồn không tin cậy",
      "Đưa tất cả các câu truy vấn (SELECT) và cập nhật, sửa, xóa dữ liệu vào các thủ tục...",
      "Tạo các bộ lọc để lọc bỏ các ký tự đặc biệt (như ', =, --) và các từ khóa của ngôn ngữ SQL (SELECT, INSERT, UPDATE, DELETE, DROP,...) mà kẻ tấn công có thể sử dụng"
    ],
    "answers": [
      0,
      1,
      3
    ],
    "multi": true,
    "explanation": "a, b, d thuộc nhóm kiểm tra và lọc dữ liệu đầu vào (phương án c thuộc nhóm sử dụng thủ tục CSDL).",
    "answer": 0,
    "topic": "SQL Injection (SQLi)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 163,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 68,
    "code": "C2-68",
    "question": "Đâu là biện pháp phòng chống SQL Injection sử dụng thủ tục cơ sở dữ liệu (stored procedures) và cơ chế tham số hóa dữ liệu?",
    "options": [
      "Không sử dụng người dùng có quyền quản trị hệ thống hoặc quản trị cơ sở dữ liệu làm người dùng truy nhập dữ liệu",
      "Đưa tất cả các câu truy vấn (SELECT) và cập nhật, sửa, xóa dữ liệu (INSERT, UPDATE, DELETE) vào các thủ tục. Dữ liệu truyền vào thủ tục thông qua các tham số, giúp tách dữ liệu khỏi mã lệnh SQL...",
      "Hạn chế thực hiện các câu lệnh SQL động trong thủ tục",
      "Sử dụng cơ chế tham số hóa dữ liệu hỗ trợ bởi nhiều ngôn ngữ lập trình web như ASP.NET, PHP và JSP"
    ],
    "answers": [
      1,
      2,
      3
    ],
    "multi": true,
    "explanation": "b, c, d thuộc nhóm Stored Procedures & tham số hóa dữ liệu (a thuộc nhóm thiết lập quyền truy nhập CSDL).",
    "answer": 1,
    "topic": "SQL Injection (SQLi)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 164,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 69,
    "code": "C2-69",
    "question": "Đâu là biện pháp phòng chống SQL Injection dựa trên thiết lập quyền truy nhập người dùng cơ sở dữ liệu?",
    "options": [
      "Không sử dụng người dùng có quyền quản trị hệ thống hoặc quản trị cơ sở dữ liệu làm người dùng truy nhập dữ liệu.",
      "Kiểm tra kích thước và định dạng dữ liệu đầu vào",
      "Cấm hoặc vô hiệu hóa (disable) việc thực hiện các thủ tục hệ thống (các thủ tục cơ sở dữ liệu có sẵn) cho phép can thiệp vào hệ quản trị cơ sở dữ liệu và hệ điều hành nền",
      "Chia nhóm người dùng, chỉ cấp quyền vừa đủ để truy nhập các bảng biểu, thực hiện câu truy vấn và chạy các thủ tục."
    ],
    "answers": [
      0,
      2,
      3
    ],
    "multi": true,
    "explanation": "a, c, d là các biện pháp phân quyền CSDL theo nguyên tắc đặc quyền tối thiểu (b thuộc nhóm lọc đầu vào).",
    "answer": 0,
    "topic": "SQL Injection (SQLi)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 165,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 70,
    "code": "C2-70",
    "question": "Tấn công vào các cơ chế xác thực (Authentication attacks) là các loại tấn công vào khâu:",
    "options": [
      "toàn vẹn thông tin người dùng (User integrity)",
      "xác thực thông tin định danh người dùng (User authentication)",
      "trao quyền cho người dùng (User authorization)",
      "bí mật người dùng (User confidential)"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Authentication attacks nhắm trực tiếp vào khâu xác thực thông tin định danh người dùng (User authentication).",
    "answer": 1,
    "topic": "Tấn công Cơ chế Xác thực",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 166,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 71,
    "code": "C2-71",
    "question": "Các dạng tấn công vào cơ chế xác thực?",
    "options": [
      "phát lại chuỗi định danh phiên",
      "vét cạn",
      "nghe lén",
      "khởi tạo lại mật khẩu",
      "XSS/SQL Injection"
    ],
    "answers": [
      0,
      1,
      2,
      3,
      4
    ],
    "multi": true,
    "explanation": "Theo mục 2.4.1 giáo trình, cả 5 dạng trên đều nằm trong danh sách tấn công vào cơ chế xác thực web.",
    "answer": 0,
    "topic": "Tấn công Cơ chế Xác thực",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 167,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 72,
    "code": "C2-72",
    "question": "Mạng nào dễ bị nghe lén hơn do môi trường truyền tín hiệu qua không khí?",
    "options": [
      "WLAN",
      "LAN",
      "WAN"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Mạng không dây WLAN truyền tín hiệu qua sóng vô tuyến trong không gian mở nên dễ bị nghe lén hơn mạng có dây.",
    "answer": 0,
    "topic": "Tấn công Cơ chế Xác thực",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 168,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 73,
    "code": "C2-73",
    "question": "Các biện pháp phòng chống tấn công vào các cơ chế xác thực bao gồm:",
    "options": [
      "Bảo vệ cookie của phiên",
      "Sử dụng các cơ chế xác thực an toàn",
      "Yêu cầu người dùng tham gia và làm phiền người dùng",
      "Sử dụng ngưỡng",
      "Phòng chống phishing và bảo vệ mật khẩu"
    ],
    "answers": [
      0,
      1,
      2,
      3,
      4
    ],
    "multi": true,
    "explanation": "Cả 5 nhóm biện pháp trên đều thuộc mục 2.4.3 giáo trình về phòng chống tấn công vào cơ chế xác thực.",
    "answer": 0,
    "topic": "Tấn công Cơ chế Xác thực",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 169,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 74,
    "code": "C2-74",
    "question": "Các biện pháp bảo vệ cookie cụ thể bao gồm:",
    "options": [
      "Hạn chế việc chuyển cookie qua kênh không mã hóa",
      "Xác định rõ thời gian hết hạn của cookie, đồng thời hạn chế các cookie tồn tại lâu dài",
      "Sử dụng tính năng 'Remember Me', 'Remember Password' một cách hợp lý",
      "Với các tính năng quan trọng, luôn yêu cầu người dùng phải xác thực lại",
      "Với các cookie lưu thông tin định danh, cần được mã hóa bằng các hàm băm có khóa (HMAC)"
    ],
    "answers": [
      0,
      1,
      2,
      3,
      4
    ],
    "multi": true,
    "explanation": "Cả 5 ý trên đều là các biện pháp cụ thể để bảo vệ cookie của phiên trong giáo trình mục 2.4.3.",
    "answer": 0,
    "topic": "Tấn công Cơ chế Xác thực",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 170,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 75,
    "code": "C2-75",
    "question": "Các cơ chế xác thực an toàn có thể áp dụng với các ứng dụng web bao gồm:",
    "options": [
      "Sử dụng mật khẩu dưới dạng mã hóa, chẳng hạn dưới dạng băm",
      "Nên sử dụng các kênh an toàn như SSL/TLS để truyền thông tin xác thực",
      "Sử dụng tính năng 'Remember Me', 'Remember Password' một cách hợp lý",
      "Sử dụng mật khẩu 1 lần (OTP), hoặc giao thức xác thực thách thức – trả lời (Challenge-Response)",
      "Sử dụng giao thức OAuth, OpenID"
    ],
    "answers": [
      0,
      1,
      3,
      4
    ],
    "multi": true,
    "explanation": "Theo slide 2.4.2, a, b, d, e là các cơ chế xác thực an toàn (phương án c thuộc nhóm biện pháp bảo vệ cookie).",
    "answer": 0,
    "topic": "Tấn công Cơ chế Xác thực",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 171,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 76,
    "code": "C2-76",
    "question": "Yêu cầu người dùng tham gia là việc thông báo cho ... về các sự kiện quan trọng, các hành động nhạy cảm có liên quan đến ...",
    "options": [
      "máy chủ / tài khoản người dùng",
      "người dùng / tài khoản của họ",
      "máy chủ / người dùng",
      "máy khách / máy chủ"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Hệ thống gửi thông báo (email/SMS) cho người dùng khi có thao tác nhạy cảm liên quan đến tài khoản của họ (đổi mật khẩu, đăng nhập lạ...).",
    "answer": 1,
    "topic": "Tấn công Cơ chế Xác thực",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 172,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 77,
    "code": "C2-77",
    "question": "Làm phiền người dùng là biện pháp xác thực bổ sung, nhằm đảm bảo ... thực sự được tải từ ... và thông tin được nhập từ ... thực sự, không phải là hệ thống xử lý tự động hay robot.",
    "options": [
      "trình duyệt web / máy khách / người dùng",
      "trình duyệt web / người dùng / máy chủ",
      "trang web / máy chủ / người dùng",
      "cơ sở dữ liệu / máy chủ / người dùng"
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Nguyên văn mục 2.4.3 giáo trình: đảm bảo trang web thực sự được tải từ máy chủ và thông tin được nhập từ người dùng thực sự (ví dụ dùng CAPTCHA).",
    "answer": 2,
    "topic": "Tấn công Cơ chế Xác thực",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 173,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 78,
    "code": "C2-78",
    "question": "Sử dụng ngưỡng (Threshold) là biện pháp hiệu quả để ngăn chặn việc sử dụng quá mức ... hoặc ... các nỗ lực tấn công:",
    "options": [
      "luồng / cảnh báo",
      "tài nguyên / cảnh báo",
      "luồng / ngăn chặn",
      "tài nguyên / ngăn chặn"
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "Nguyên văn mục 2.4.3.4 giáo trình: 'Sử dụng ngưỡng là biện pháp hiệu quả để ngăn chặn việc sử dụng quá mức tài nguyên hoặc ngăn chặn các nỗ lực tấn công.'",
    "answer": 3,
    "topic": "Tấn công Cơ chế Xác thực",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 174,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 79,
    "code": "C2-79",
    "question": "Tấn công lợi dụng các khiếm khuyết thiết kế là dạng tấn công nhằm vào ... của website và thường không dựa vào các ... đã biết trước:",
    "options": [
      "logic xử lý / kỹ thuật",
      "logic / máy chủ",
      "cơ sở dữ liệu / kỹ thuật",
      "máy chủ / thiết kế"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Nguyên văn slide 2.5: các tấn công này nhằm vào logic xử lý của website và thường không dựa vào các kỹ thuật tấn công đã biết trước.",
    "answer": 0,
    "topic": "Lỗi Logic & Khiếm khuyết Thiết kế",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 175,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 80,
    "code": "C2-80",
    "question": "Các dạng tấn công vào khiếm khuyết thiết kế bao gồm:",
    "options": [
      "các lỗi cài đặt hệ mã hóa",
      "XSS/SQL Injection",
      "khai thác các lỗi trong chính sách và áp dụng",
      "lạm dụng lưu trình xử lý",
      "các mẫu thiết kế không an toàn"
    ],
    "answers": [
      0,
      2,
      3,
      4
    ],
    "multi": true,
    "explanation": "4 dạng tấn công vào khiếm khuyết thiết kế gồm a, c, d, e (XSS/SQLi là tấn công chèn mã kỹ thuật, không thuộc nhóm này).",
    "answer": 0,
    "topic": "Lỗi Logic & Khiếm khuyết Thiết kế",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 176,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 81,
    "code": "C2-81",
    "question": "Mẫu thiết kế nào có thể được coi là tạm an toàn nếu bao gồm:",
    "options": [
      "các hành vi mơ hồ, không xác định và bất ngờ",
      "kiểm tra cấp quyền và lọc dữ liệu đầy đủ",
      "trộn lẫn dữ liệu và mã",
      "chuẩn hóa sai và cú pháp đồng nghĩa",
      "tin tưởng vào bên máy khách."
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "4 phương án a, c, d, e đều là các mẫu thiết kế không an toàn; chỉ có 'kiểm tra cấp quyền và lọc dữ liệu đầy đủ' là đảm bảo an toàn.",
    "answer": 1,
    "topic": "Lỗi Logic & Khiếm khuyết Thiết kế",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 177,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 82,
    "code": "C2-82",
    "question": "Việc kiểm tra, hay lọc dữ liệu để phòng chống tấn công khiếm khuyết thiết kế phải được thực hiện trên ...",
    "options": [
      "máy khách",
      "máy chủ",
      "trình duyệt web",
      "cơ sở dữ liệu"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Không bao giờ tin tưởng phía máy khách; việc kiểm tra và lọc dữ liệu bắt buộc phải thực hiện trên máy chủ.",
    "answer": 1,
    "topic": "Lỗi Logic & Khiếm khuyết Thiết kế",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 178,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 83,
    "code": "C2-83",
    "question": "Các lỗi cài đặt hệ mã hóa có thể là:",
    "options": [
      "không tạo được số ngẫu nhiên thực sự trong khi thuật toán mã hóa đòi hỏi sử dụng các số ngẫu nhiên",
      "trộn lẫn dữ liệu và mã",
      "sử dụng các phương pháp, hoặc các giải thuật mã hóa cũ, yếu và chúng dễ dàng bị phá",
      "chuẩn hóa sai và cú pháp đồng nghĩa"
    ],
    "answers": [
      0,
      2
    ],
    "multi": true,
    "explanation": "a và c là các lỗi phổ biến trong cài đặt hệ mã hóa (b và d là các mẫu thiết kế không an toàn).",
    "answer": 0,
    "topic": "Lỗi Logic & Khiếm khuyết Thiết kế",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 179,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 84,
    "code": "C2-84",
    "question": "Việc cài đặt các hệ mã hóa có thể phát sinh một số lỗ hổng bảo mật do các yêu cầu đối với các ... và bản thân ... mã hóa không được đảm bảo chặt chẽ:",
    "options": [
      "tham số / thuật toán",
      "mẫu số / thuật toán",
      "tham số / khóa bí mật",
      "mẫu số / khóa bí mật"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Lỗ hổng mật mã thường phát sinh khi các tham số (số ngẫu nhiên, IV, độ dài khóa...) và bản thân thuật toán mã hóa không được đảm bảo chặt chẽ.",
    "answer": 0,
    "topic": "Lỗi Logic & Khiếm khuyết Thiết kế",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 180,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 85,
    "code": "C2-85",
    "question": "Các biện pháp phòng chống tấn công logic xử lý website:",
    "options": [
      "Yêu cầu viết tài liệu, tạo các test case toàn diện",
      "lập trình an toàn",
      "ánh xạ chính sách - kiểm soát",
      "xác minh máy khách và các hướng dẫn thực hiện mã hóa",
      "Sử dụng thủ tục cơ sở dữ liệu (stored procedures) và cơ chế tham số hóa dữ liệu"
    ],
    "answers": [
      0,
      1,
      2,
      3
    ],
    "multi": true,
    "explanation": "a, b, c, d là 4 nhóm biện pháp phòng chống tấn công logic xử lý trong mục 2.5 giáo trình (e thuộc phòng chống SQL Injection).",
    "answer": 0,
    "topic": "Lỗi Logic & Khiếm khuyết Thiết kế",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 181,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 86,
    "code": "C2-86",
    "question": "Các dạng tấn công vào trình duyệt web và sự riêng tư người dùng bao gồm *(đề gốc ghi nhầm 'sử dụng các phần mềm độc hại')*:",
    "options": [
      "tấn công sử dụng các phần mềm độc hại",
      "tấn công các trình cắm (plugin) của trình duyệt",
      "các vấn đề DNS & nguồn gốc",
      "lọc dữ liệu không đầy đủ",
      "sự riêng tư của người dùng"
    ],
    "answers": [
      0,
      1,
      2,
      4
    ],
    "multi": true,
    "explanation": "Theo mục 2.6.1 giáo trình, 4 dạng tấn công vào trình duyệt và sự riêng tư gồm: phần mềm độc hại, trình cắm (plugin), vấn đề DNS & nguồn gốc, và sự riêng tư người dùng.",
    "answer": 0,
    "topic": "Trình duyệt & Sự riêng tư (SOP, DNS, Tor, DNSSEC)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 182,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 87,
    "code": "C2-87",
    "question": "Chính sách Cùng Nguồn Gốc (Same Origin Policy) của trình duyệt đảm bảo nền tảng an ninh cho mô hình DOM của các ..., trong đó nó ngăn chặn một miền (domain) can thiệp vào một ... khác:",
    "options": [
      "trang web / máy khách",
      "máy chủ web / máy khách",
      "máy chủ web / miền",
      "trang web / miền"
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "Same Origin Policy bảo vệ mô hình DOM của các trang web, ngăn script từ một miền (domain) truy cập/can thiệp vào miền khác.",
    "answer": 3,
    "topic": "Tấn công & Phòng chống XSS",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 183,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 88,
    "code": "C2-88",
    "question": "Dạng tấn công ánh xạ lại DNS cho phép các nội dung từ nhiều ... trở thành từ cùng 1 ... Tin tặc có thể tấn công hệ thống DNS để ánh xạ lại tên miền tin cậy sang địa chỉ IP ... của tin tặc:",
    "options": [
      "máy chủ / máy chủ / máy chủ",
      "nguồn / nguồn / máy chủ",
      "nguồn / máy chủ / máy chủ",
      "nguồn / nguồn / trình duyệt"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Tấn công DNS Rebinding (ánh xạ lại DNS) làm nội dung từ nhiều nguồn trông như từ cùng 1 nguồn bằng cách ánh xạ lại tên miền sang IP máy chủ của tin tặc để qua mặt Same Origin Policy.",
    "answer": 1,
    "topic": "Trình duyệt & Sự riêng tư (SOP, DNS, Tor, DNSSEC)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 184,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 89,
    "code": "C2-89",
    "question": "Các biện pháp phòng chống để giảm rủi ro khi duyệt web bao gồm:",
    "options": [
      "cấu hình giao thức bảo mật SSL/TLS",
      "duyệt web an toàn",
      "cô lập trình duyệt",
      "sử dụng giao thức Tor (The Onion Routing) và DNSSEC (DNS Security Extensions)",
      "Sử dụng cơ chế tham số hóa dữ liệu hỗ trợ bởi nhiều ngôn ngữ lập trình web như ASP.NET, PHP và JSP"
    ],
    "answers": [
      0,
      1,
      2,
      3
    ],
    "multi": true,
    "explanation": "a, b, c, d là các biện pháp giảm rủi ro khi duyệt web (mục 2.6.3); phương án e là biện pháp phòng chống SQL Injection.",
    "answer": 0,
    "topic": "Trình duyệt & Sự riêng tư (SOP, DNS, Tor, DNSSEC)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 185,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 90,
    "code": "C2-90",
    "question": "Khi trình duyệt và máy chủ web trao đổi thông tin thông qua HTTPS (HTTP trên SSL/TLS), tính ... dữ liệu được đảm bảo sử dụng mã hóa, tính ... dữ liệu và nguồn gốc dữ liệu được đảm bảo sử dụng hàm băm có khóa (HMAC):",
    "options": [
      "bí mật / toàn vẹn",
      "toàn vẹn / bí mật",
      "bí mật / xác thực",
      "chống chối bỏ / toàn vẹn"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Trong HTTPS (SSL/TLS), mã hóa đảm bảo tính bí mật (Confidentiality), còn HMAC đảm bảo tính toàn vẹn (Integrity) và xác thực nguồn gốc dữ liệu.",
    "answer": 0,
    "topic": "Trình duyệt & Sự riêng tư (SOP, DNS, Tor, DNSSEC)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 186,
    "chapter": "Chương 2",
    "chapterNo": 2,
    "number": 91,
    "code": "C2-91",
    "question": "DNSSEC bổ sung thêm các hàm mật mã vào DNS để ngăn chặn ... bằng khả năng nhận dạng chính xác các ... tin cậy.",
    "options": [
      "xâm nhập / máy khách",
      "xâm nhập / máy chủ",
      "giả mạo / máy khách",
      "giả mạo / máy chủ"
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "DNSSEC dùng chữ ký số/mật mã để ngăn chặn giả mạo bản ghi DNS nhờ xác thực chính xác các máy chủ DNS tin cậy.",
    "answer": 3,
    "topic": "Trình duyệt & Sự riêng tư (SOP, DNS, Tor, DNSSEC)",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 187,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 1,
    "code": "C3-01",
    "question": "Phiên (Session) là một kỹ thuật được thực hiện bởi..., cho phép ứng dụng web kết nối các yêu cầu truy nhập riêng rẽ của người dùng.",
    "options": [
      "giao thức HTTP",
      "các máy chủ web",
      "các ứng dụng",
      "các ứng dụng web"
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "Theo mục 3.2.2.1 giáo trình, Phiên là kỹ thuật được thực hiện bởi bản thân các ứng dụng web để kết nối các yêu cầu riêng rẽ của người dùng.",
    "answer": 3,
    "topic": "Bảo mật Phiên làm việc & Token",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 188,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 2,
    "code": "C3-02",
    "question": "Đâu là tên một plug-ins an ninh cho trình duyệt web?",
    "options": [
      "HTTPS Anywhere",
      "HTTP Everywhere",
      "HTTP Anywhere",
      "HTTPS Everywhere"
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "Theo mục 3.3.3 giáo trình, HTTPS Everywhere giúp tự động mở website ở chế độ HTTPS nếu trang hỗ trợ.",
    "answer": 3,
    "topic": "Bảo mật Trình duyệt Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 189,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 3,
    "code": "C3-03",
    "question": "Microsoft Account cũng là một hệ thống SSO cho phép người dùng đăng nhập một lần và truy nhập vào nhiều trang web/dịch vụ do Microsoft cung cấp, như Windows PC,...",
    "options": [
      "Skyp, Xbox Live, Teams.",
      "Skype, Xbox Live, Teams.",
      "Skype, Xbox Live, TeamView.",
      "Skype, Xbox, Teams."
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Đáp án đúng chính tả và đúng dịch vụ của Microsoft trong bài giảng là Skype, Xbox Live, Teams.",
    "answer": 1,
    "topic": "Điều khiển truy nhập, HTTP Auth & SSO",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 190,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 4,
    "code": "C3-04",
    "question": "Xác thực người dùng sử dụng thẻ ATM, mã PIN và mã OTP thuộc về bao nhiêu nhóm nhân tố xác thực?",
    "options": [
      "1",
      "3",
      "2,5",
      "2"
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "Mã PIN thuộc nhóm 'Những cái bạn biết'; thẻ ATM và thiết bị/SIM nhận OTP cùng thuộc nhóm 'Bạn có gì' → tổng cộng 2 nhóm nhân tố.",
    "answer": 3,
    "topic": "Điều khiển truy nhập, HTTP Auth & SSO",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 191,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 5,
    "code": "C3-05",
    "question": "Việc thiết lập cấu hình máy chủ web an toàn..., tuy nhiên thường hay gặp lỗi do người quản trị lơ đễnh, chủ quan, thiếu ý thức.",
    "options": [
      "không phải là việc khó",
      "là việc tương đối khó",
      "là việc rất khó",
      "không phải là việc quá khó"
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "Nguyên văn mục 3.1.2 giáo trình: 'thiết lập cấu hình máy chủ web an toàn không phải là việc quá khó...'",
    "answer": 3,
    "topic": "Cấu hình & Lỗ hổng Máy chủ Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 192,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 6,
    "code": "C3-06",
    "question": "Xác thực người dùng sử dụng email, mật khẩu và mã OTP thuộc về bao nhiêu nhóm nhân tố xác thực?",
    "options": [
      "2",
      "3",
      "1",
      "1,5"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Email và mật khẩu cùng thuộc nhóm 'Những cái bạn biết'; mã OTP (qua thiết bị/SIM) thuộc nhóm 'Bạn có gì' → 2 nhóm nhân tố.",
    "answer": 0,
    "topic": "Điều khiển truy nhập, HTTP Auth & SSO",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 193,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 7,
    "code": "C3-07",
    "question": "Đâu là tên viết tắt của máy chủ web của Microsoft?",
    "options": [
      "IIS",
      "INX",
      "III",
      "ISS"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "IIS là viết tắt của Microsoft Internet Information Services.",
    "answer": 0,
    "topic": "Cấu hình & Lỗ hổng Máy chủ Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 194,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 8,
    "code": "C3-08",
    "question": "Các thành phần thường gặp của hệ thống xác thực và trao quyền truy nhập, gồm cơ sở dữ liệu lưu thông tin người dùng, quản lý quyền truy nhập, trang đăng nhập, trang đăng xuất, thành phần kiểm tra trạng thái đăng nhập và quyền truy nhập,...",
    "options": [
      "thành phần kiểm tra và quản lý phiên làm việc.",
      "thành phần kiểm tra và quản lý người dùng.",
      "thành phần quản lý và giám sát phiên làm việc.",
      "thành phần kiểm tra và giám sát phiên làm việc."
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Nguyên văn mục 3.2.1 giáo trình về hệ thống xác thực tự phát triển: thành phần cuối cùng là 'Thành phần kiểm tra và quản lý phiên làm việc'.",
    "answer": 0,
    "topic": "Bảo mật CSDL & Hệ thống File",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 195,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 9,
    "code": "C3-09",
    "question": "Bảo mật hệ thống file không bao gồm hành động nào sau đây?",
    "options": [
      "Sử dụng phương pháp ẩn thông tin",
      "Thiết lập quyền truy nhập phù hợp",
      "Giữ bí mật mã nguồn",
      "Sử dụng các thủ tục trong CSDL"
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "Sử dụng các thủ tục trong CSDL (Stored Procedures) thuộc phần bảo mật cơ sở dữ liệu, không thuộc bảo mật hệ thống file.",
    "answer": 3,
    "topic": "Bảo mật CSDL & Hệ thống File",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 196,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 10,
    "code": "C3-10",
    "question": "Token của phiên làm việc web có thể bị đánh cắp bởi các tấn công như XSS, CSRF...",
    "options": [
      "trên đường truyền mạng.",
      "trên máy chủ proxy.",
      "từ phía máy chủ.",
      "từ phía máy khách."
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "XSS và CSRF thực thi trên trình duyệt người dùng nên thuộc nhóm đánh cắp token từ phía máy khách.",
    "answer": 3,
    "topic": "Bảo mật Phiên làm việc & Token",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 197,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 11,
    "code": "C3-11",
    "question": "Các biện pháp đảm bảo an toàn cho xác thực dựa trên mật khẩu bao gồm:",
    "options": [
      "Đổi mật khẩu định kỳ, Hạn chế dùng lại mật khẩu, Không dùng mật khẩu giống họ tên người dùng.",
      "Đổi mật khẩu định kỳ, Hạn chế dùng mật khẩu, Không dùng mật khẩu giống tên người dùng.",
      "Đổi mật khẩu định kỳ, Hạn chế dùng lại mật khẩu, Không dùng mật khẩu giống tên người dùng.",
      "Đổi mật khẩu 1 lần/tháng, Hạn chế dùng lại mật khẩu, Không dùng mật khẩu giống tên người dùng."
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Khớp nguyên văn mục 3.1.3 slide Chương 3: Đổi mật khẩu định kỳ, Hạn chế dùng lại mật khẩu, Không dùng mật khẩu giống tên người dùng.",
    "answer": 2,
    "topic": "Điều khiển truy nhập, HTTP Auth & SSO",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 198,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 12,
    "code": "C3-12",
    "question": "Đâu KHÔNG phải là một trong nhóm các biện pháp đảm bảo sinh các token phiên làm việc web 'mạnh'?",
    "options": [
      "Sử dụng token được sinh ra với miền giá trị đủ lớn",
      "Token cần được sinh ngẫu nhiên và khó đoán",
      "Token không nên có nghĩa",
      "Token nên phụ thuộc thời gian"
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "Token phụ thuộc thời gian là một điểm yếu (dễ đoán), không phải biện pháp tạo token mạnh (đúng phải là 'không nên phụ thuộc thời gian').",
    "answer": 3,
    "topic": "Bảo mật Phiên làm việc & Token",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 199,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 13,
    "code": "C3-13",
    "question": "Đâu là các cơ chế đảm bảo an toàn xác thực ứng dụng web?",
    "options": [
      "Sử dụng CAPCHAR, Khóa tài khoản không sử dụng, Không sử dụng các tài khoản ngầm định.",
      "Sử dụng CAPTCHA, Khóa tài khoản không sử dụng, Không sử dụng các tài khoản ngầm định.",
      "Sử dụng CAPTCHA, Khóa tài khoản không sử dụng, Không sử dụng các tài khoản với mật khẩu yếu.",
      "Sử dụng CAPTCHA, Khóa tài khoản ít sử dụng, Không sử dụng các tài khoản ngầm định."
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Khớp đúng chính tả CAPTCHA và nội dung mục 3.1.3 trong slide Chương 3.",
    "answer": 1,
    "topic": "Điều khiển truy nhập, HTTP Auth & SSO",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 200,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 14,
    "code": "C3-14",
    "question": "Việc cấu hình thời gian hết hạn một phiên làm việc web sau một khoảng thời gian người dùng không có hoạt động giúp hạn chế dạng tấn công...",
    "options": [
      "clickjacking",
      "session hijacking",
      "session jacking",
      "session DDOS"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Cấu hình session timeout giúp rút ngắn thời gian hiệu lực của token nếu bị lộ, từ đó hạn chế tấn công chiếm phiên (session hijacking).",
    "answer": 1,
    "topic": "Bảo mật Phiên làm việc & Token",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 201,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 15,
    "code": "C3-15",
    "question": "Xác thực là quá trình xác minh tính chân thực của các ... mà người dùng cung cấp.",
    "options": [
      "thông tin nhận dạng",
      "thông tin cá nhân",
      "thông tin tài khoản",
      "thông tin nhận thực"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Nguyên văn mục 3.2.1.1 giáo trình: 'Xác thực là quá trình xác minh tính chân thực của các thông tin nhận dạng mà người dùng cung cấp.'",
    "answer": 0,
    "topic": "Điều khiển truy nhập, HTTP Auth & SSO",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 202,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 16,
    "code": "C3-16",
    "question": "Đâu là chuỗi duyệt đường dẫn cho phép truy cập file chứa danh sách tên người dùng kèm mật khẩu?",
    "options": [
      "../etc/shadow",
      "../../../etc/password",
      "../etc/password",
      "../../../etc/shadow"
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "Trên Linux, file /etc/shadow chứa thông tin mật khẩu (dạng băm); chuỗi ../../../ giúp thoát ra khỏi thư mục web lên thư mục gốc.",
    "answer": 3,
    "topic": "Cấu hình & Lỗ hổng Máy chủ Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 203,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 17,
    "code": "C3-17",
    "question": "Điều khiển truy nhập là quá trình mà trong đó người dùng được ... và ... truy nhập đến các thông tin, các hệ thống và tài nguyên.",
    "options": [
      "nhận dạng và chia quyền",
      "nhận thực và trao quyền",
      "xác nhận và trao quyền",
      "nhận dạng và trao quyền"
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "Nguyên văn mục 3.2.1.1 giáo trình: người dùng được 'nhận dạng và trao quyền' truy cập.",
    "answer": 3,
    "topic": "Điều khiển truy nhập, HTTP Auth & SSO",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 204,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 18,
    "code": "C3-18",
    "question": "Một hệ thống điều khiển truy nhập có thể được cấu thành từ 3 dịch vụ, gồm...",
    "options": [
      "Xác thực, Chia quyền, Quản trị.",
      "Xác thực, Trao quyền, Quản trị.",
      "Nhận thực, Trao quyền, Quản trị.",
      "Xác thực, Trao quyền, Quản lý."
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "3 dịch vụ chuẩn gồm Xác thực (Authentication), Trao quyền (Authorization) và Quản trị (Administration).",
    "answer": 1,
    "topic": "Điều khiển truy nhập, HTTP Auth & SSO",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 205,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 19,
    "code": "C3-19",
    "question": "Nhiều máy chủ web có các tài khoản quản trị ngầm định với mật khẩu yếu hoặc thậm chí không có mật khẩu. Các tài khoản ngầm định thường là...",
    "options": [
      "root/root, admin/(null), user/public.",
      "root/(none), admin/admin, user/user.",
      "root/root, admin/admin, user/public.",
      "root/root, admin/(null), user/(null)."
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Khớp ví dụ các tài khoản quản trị ngầm định phổ biến được nêu trong bài giảng Chương 3.",
    "answer": 0,
    "topic": "Cấu hình & Lỗ hổng Máy chủ Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 206,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 20,
    "code": "C3-20",
    "question": "Liên quan đến bảo mật trình duyệt web, nếu trình cắm không được thiết kế và kiểm thử tốt, nó có thể ... của trình duyệt web.",
    "options": [
      "làm suy giảm hiệu năng vận hành",
      "làm yếu hệ thống an ninh",
      "gây rò rỉ dữ liệu nhạy cảm của người dùng",
      "làm yếu mô hình an ninh"
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "Theo bài giảng Chương 3, trình cắm kém an toàn có thể phá vỡ hoặc làm yếu mô hình an ninh (security model) của trình duyệt.",
    "answer": 3,
    "topic": "Bảo mật Trình duyệt Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 207,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 21,
    "code": "C3-21",
    "question": "Xác thực SSO (Single Sign On) là giải pháp cho phép người dùng ... thông qua ... để truy nhập vào nhiều hệ thống/dịch vụ khác nhau.",
    "options": [
      "đăng nhập một lần / nhiều giao diện xác thực",
      "đăng nhập một lần / một giao diện xác thực",
      "đăng nhập nhiều lần / một giao diện xác thực",
      "đăng nhập nhiều lần / nhiều giao diện xác thực"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "SSO cho phép người dùng đăng nhập một lần qua một giao diện xác thực duy nhất để truy nhập nhiều dịch vụ liên kết.",
    "answer": 1,
    "topic": "Điều khiển truy nhập, HTTP Auth & SSO",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 208,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 22,
    "code": "C3-22",
    "question": "Đâu KHÔNG phải là một trong nhóm các biện pháp bảo vệ token phiên làm việc web trong cả vòng đời?",
    "options": [
      "Cần có các bộ lọc và các cơ chế ngăn chặn các dạng tấn công chèn mã script như XSS và CSRF.",
      "Token cần được trao đổi an toàn sử dụng giao thức HTTPS.",
      "Không nên đưa token của phiên vào URN như một tham số do dễ dàng bị lấy/thay đổi.",
      "Cần thiết lập phạm vi chặt chẽ cho cookie trong miền (domain) và các đường dẫn (path) của nó."
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Bẫy câu chữ: đúng phải là không đưa token vào URL (không phải URN) vì URL dễ bị lộ qua lịch sử, log hoặc Referer.",
    "answer": 2,
    "topic": "Bảo mật Phiên làm việc & Token",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 209,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 23,
    "code": "C3-23",
    "question": "Một trong những định hướng cấu hình máy chủ web an toàn là...",
    "options": [
      "Thiết lập các tham số cấu hình theo các hướng dẫn tăng cường an ninh cho máy chủ và các ứng dụng web.",
      "Thiết lập cấu hình theo các hướng dẫn an ninh cho máy chủ và các ứng dụng web.",
      "Thiết lập các tham số cấu hình theo các hướng dẫn an ninh cho máy chủ và các ứng dụng web.",
      "Thiết lập cấu hình theo các hướng dẫn tăng cường an ninh cho máy chủ và các ứng dụng web."
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Khớp nguyên văn mục 3.1.2 giáo trình về thiết lập các tham số cấu hình theo hướng dẫn tăng cường an ninh.",
    "answer": 0,
    "topic": "Cấu hình & Lỗ hổng Máy chủ Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 210,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 24,
    "code": "C3-24",
    "question": "Ứng dụng web sinh một chuỗi nhận dạng cho mỗi phiên làm việc, được gọi là Session ID hay Token và gửi cho trình duyệt web. Trình duyệt web nhận được Session ID hay Token lưu trong cơ sở dữ liệu của mình dưới dạng một...",
    "options": [
      "Cookie",
      "Token",
      "Cookies",
      "Session ID"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Nguyên văn mục 3.2.2.1 giáo trình: token được gửi và lưu trên trình duyệt dưới dạng một Cookie (số ít).",
    "answer": 0,
    "topic": "Bảo mật CSDL & Hệ thống File",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 211,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 25,
    "code": "C3-25",
    "question": "Mục đích chính của điều khiển truy nhập là để đảm bảo ... của thông tin, hệ thống và các tài nguyên.",
    "options": [
      "Tính bí mật, toàn vẹn và sẵn dùng",
      "Tính bảo mật, toàn vẹn và sẵn dùng",
      "Tính bí mật, toàn vẹn và dễ dùng",
      "Tính bảo mật, toàn vẹn và dễ dùng"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Đảm bảo bộ 3 thuộc tính CIA: bí mật (Confidentiality), toàn vẹn (Integrity) và sẵn dùng (Availability).",
    "answer": 0,
    "topic": "Điều khiển truy nhập, HTTP Auth & SSO",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 212,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 26,
    "code": "C3-26",
    "question": "Đâu KHÔNG phải là một cơ chế đảm bảo an toàn xác thực ứng dụng web?",
    "options": [
      "Không sử dụng tính năng Autocomplete với form đăng nhập.",
      "Không lưu thông tin truy nhập vào mã (hardcoded)",
      "Không lưu mật khẩu ở dạng rõ",
      "Không sử dụng các tài khoản ngầm định: admin, guest, root,..."
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Theo phân mục slide Chương 3 (mục 3.1.3), 'Không lưu mật khẩu ở dạng rõ' nằm ở nhóm 'Đảm bảo an toàn cho xác thực dựa trên mật khẩu', còn 3 ý kia nằm ở nhóm 'Các cơ chế đảm bảo an toàn xác thực ứng dụng web'.",
    "answer": 2,
    "topic": "Điều khiển truy nhập, HTTP Auth & SSO",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 213,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 27,
    "code": "C3-27",
    "question": "Đâu KHÔNG phải là 1 điểm yếu trong các điểm yếu trong quá trình sử dụng token phiên làm việc web? (Biến thể 1)",
    "options": [
      "Rò rỉ token trên mạng",
      "Token bị đánh cắp từ phía máy chủ",
      "Token bị đánh cắp từ phía máy khách",
      "Rò rỉ token trong ghi logs"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Các điểm yếu sử dụng token phiên (mục 3.2.2.2) chỉ liệt kê 'Token bị đánh cắp từ phía máy khách' (XSS, CSRF), không có từ phía máy chủ.",
    "answer": 1,
    "topic": "Bảo mật Phiên làm việc & Token",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 214,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 28,
    "code": "C3-28",
    "question": "Đâu KHÔNG phải là 1 điểm yếu trong các điểm yếu trong quá trình sử dụng token phiên làm việc web? (Biến thể 2)",
    "options": [
      "Lỗ hổng trong ánh xạ token sang phiên",
      "Không giới hạn phạm vi sử dụng cookie",
      "Không giới hạn phạm vi sử dụng token phiên",
      "Lỗ hổng trong kết thúc phiên"
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Tên chuẩn trong slide 3.2.2.2 là 'Không giới hạn phạm vi sử dụng cookie' (domain/path của cookie), không phải 'token phiên'.",
    "answer": 2,
    "topic": "Bảo mật Phiên làm việc & Token",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 215,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 29,
    "code": "C3-29",
    "question": "Các điểm yếu trong sinh token phiên làm việc web bao gồm:",
    "options": [
      "Token phiên kích thước ngắn, Token phiên dễ đoán.",
      "Token phiên có nghĩa, Token phiên dễ đoán.",
      "Token phiên kích thước ngắn, Token phiên đơn giản.",
      "Token phiên có nghĩa, Token phiên đơn giản."
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Slide Chương 3 chia điểm yếu khi sinh token phiên thành 2 loại: Token phiên có nghĩa và Token phiên dễ đoán.",
    "answer": 1,
    "topic": "Bảo mật Phiên làm việc & Token",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 216,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 30,
    "code": "C3-30",
    "question": "Đâu là một dạng thường gặp của lỗ hổng trong kết thúc phiên?",
    "options": [
      "Nhiều ứng dụng web không có tính năng Kết thúc",
      "Nhiều ứng dụng web không có tính năng Đăng nhập",
      "Nhiều ứng dụng web không có tính năng Đăng ký",
      "Nhiều ứng dụng web không có tính năng Đăng xuất"
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "Nhiều ứng dụng web thiếu tính năng Đăng xuất (Log Out/Log Off) hoặc không hủy sạch token khi đăng xuất.",
    "answer": 3,
    "topic": "Bảo mật Phiên làm việc & Token",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 217,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 31,
    "code": "C3-31",
    "question": "Đâu là các lỗ hổng thường gặp trong phần mềm máy chủ web?",
    "options": [
      "Lỗ hổng tràn bộ đệm, lỗ hổng cho phép duyệt đường dẫn, lỗ hổng CMDi.",
      "Lỗ hổng SQLi, lỗ hổng cho phép duyệt đường dẫn, lỗ hổng trong mã hóa và chuẩn hóa.",
      "Lỗ hổng tràn bộ đệm, lỗ hổng cho phép duyệt đường dẫn, lỗ hổng trong mã hóa và chuẩn hóa.",
      "Lỗ hổng tràn bộ đệm, lỗ hổng XSS, lỗ hổng trong mã hóa và chuẩn hóa."
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Mục 3.1.3 giáo trình nêu 3 lỗ hổng điển hình của phần mềm máy chủ web: tràn bộ đệm, duyệt đường dẫn, và lỗi mã hóa/chuẩn hóa.",
    "answer": 2,
    "topic": "Cấu hình & Lỗ hổng Máy chủ Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 218,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 32,
    "code": "C3-32",
    "question": "Hai biện pháp quan trọng đảm bảo an toàn cho xác thực dựa trên mật khẩu bao gồm:",
    "options": [
      "Thiết lập độ dài mật khẩu tối đa, Đảm bảo tính toàn vẹn của mật khẩu.",
      "Thiết lập độ dài mật khẩu tối đa, Đảm bảo độ khó của mật khẩu.",
      "Thiết lập độ dài mật khẩu tối thiểu, Đảm bảo độ khó của mật khẩu.",
      "Thiết lập độ dài mật khẩu tối thiểu, Đảm bảo tính bí mật của mật khẩu."
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Hai yêu cầu nền tảng trong slide 3.1.3 là thiết lập độ dài tối thiểu và đảm bảo độ khó của mật khẩu.",
    "answer": 2,
    "topic": "Điều khiển truy nhập, HTTP Auth & SSO",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 219,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 33,
    "code": "C3-33",
    "question": "Các thành phần chính trong kiến trúc của trình duyệt web gồm...",
    "options": [
      "Browser engine, Render engine, UI Backend.",
      "Browser engine, Rendering engine, UI Backend.",
      "Browser engine, Rendering engine, JavaScript.",
      "Browser engine, Rendering engine, UI Frontend."
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Tên chuẩn các thành phần kiến trúc trình duyệt trong mục 3.3.1 gồm Browser engine, Rendering engine và UI Backend.",
    "answer": 1,
    "topic": "Bảo mật Trình duyệt Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 220,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 34,
    "code": "C3-34",
    "question": "Basic access authentication nên được sử dụng với SSL/TLS để...",
    "options": [
      "đạt được hiệu năng vận hành cao hơn.",
      "truyền thông tin nhạy cảm an toàn.",
      "truyền thông tin đăng nhập an toàn.",
      "bảo mật tài khoản người dùng."
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Nguyên văn slide 3.1.3: nên sử dụng SSL/TLS với Basic access authentication để truyền thông tin đăng nhập an toàn.",
    "answer": 2,
    "topic": "Điều khiển truy nhập, HTTP Auth & SSO",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 221,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 35,
    "code": "C3-35",
    "question": "Điểm khác biệt của Digest access authentication với Basic Access authentication là mật khẩu được mã hóa bằng...",
    "options": [
      "thuật toán RSA.",
      "hàm băm MD5.",
      "hàm băm SHA1.",
      "thuật toán AES."
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Digest access authentication băm mật khẩu bằng MD5 trước khi gửi lên máy chủ, thay vì mã hóa Base64 như Basic.",
    "answer": 1,
    "topic": "Điều khiển truy nhập, HTTP Auth & SSO",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 222,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 36,
    "code": "C3-36",
    "question": "Đâu KHÔNG phải là một phương thức tấn công, đe dọa các trình duyệt web?",
    "options": [
      "Giao tiếp mạng của trình duyệt có thể bị tấn công.",
      "Các trình cắm (plug-in/add-on) của trình duyệt bị tấn công.",
      "Hệ điều hành nền bị tấn công.",
      "Các thành phần của trình duyệt bị tấn công."
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Bẫy câu chữ theo slide Chương 3: phương thức đúng ghi 'Giao tiếp mạng của trình duyệt có thể bị chặn bắt ở bên ngoài máy', còn b, c, d khớp nguyên văn.",
    "answer": 0,
    "topic": "Bảo mật Trình duyệt Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 223,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 37,
    "code": "C3-37",
    "question": "Trong kiến trúc của trình duyệt web, thành phần này là trung gian chuyển các đầu vào từ User Interface đến Rendering Engine:",
    "options": [
      "Browser Engine",
      "UI Backend",
      "JavaScript Interpreter",
      "Networking"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Browser Engine là thành phần trung gian điều phối thao tác giữa Giao diện người dùng (UI) và Mô tơ trình diễn (Rendering Engine).",
    "answer": 0,
    "topic": "Bảo mật Trình duyệt Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 224,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 38,
    "code": "C3-38",
    "question": "Tên truy nhập (username) và mật khẩu (password) là chuẩn thực tế cho xác thực trong các ứng dụng web là do đây là phương pháp xác thực...",
    "options": [
      "đơn giản, rẻ tiền.",
      "dễ dùng và hiệu quả.",
      "đơn giản và hiệu quả.",
      "dễ dùng và an toàn."
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Phương pháp này phổ biến do triển khai đơn giản, chi phí rẻ (không cần thiết bị phần cứng chuyên dụng).",
    "answer": 0,
    "topic": "Điều khiển truy nhập, HTTP Auth & SSO",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 225,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 39,
    "code": "C3-39",
    "question": "Rò rỉ token phiên web có thể xảy ra trong quá trình ghi log của...",
    "options": [
      "trình duyệt, ứng dụng web, máy chủ proxy.",
      "trình duyệt, máy chủ web, tường lửa.",
      "hệ điều hành máy khách, máy chủ web, máy chủ proxy.",
      "trình duyệt, máy chủ web, máy chủ proxy."
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "Nguyên văn mục 3.2.2 giáo trình: log có thể được ghi ở phía trình duyệt, máy chủ web, hoặc máy chủ proxy trung gian.",
    "answer": 3,
    "topic": "Bảo mật Phiên làm việc & Token",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 226,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 40,
    "code": "C3-40",
    "question": "Hai nhược điểm của Basic Access Authentication là:",
    "options": [
      "Mật khẩu truyền trên Internet và Mật khẩu được trao đổi thường xuyên, dễ bị rò rỉ.",
      "Mật khẩu truyền không an toàn và Mật khẩu yếu.",
      "Mật khẩu ngắn và Mật khẩu dễ đoán.",
      "Mật khẩu truyền không an toàn và Mật khẩu được trao đổi thường xuyên, dễ bị rò rỉ."
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "Basic Access Authentication chỉ dùng Base64 (không bảo mật) và phải gửi lại thông tin đăng nhập ở mọi yêu cầu do không có phiên.",
    "answer": 3,
    "topic": "Điều khiển truy nhập, HTTP Auth & SSO",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 227,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 41,
    "code": "C3-41",
    "question": "Để nhận dạng người dùng trong quá trình tạo và duy trì phiên làm việc, máy chủ web sử dụng các thông tin nào từ máy khách web?",
    "options": [
      "Địa chỉ IP máy khách",
      "Địa chỉ IP, hệ điều hành máy khách",
      "Địa chỉ IP, hệ điều hành và trình duyệt máy khách",
      "Địa chỉ IP và trình duyệt máy khách"
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "Nguyên văn mục 3.2.2.1 giáo trình: máy chủ web nhận dạng người dùng thông qua địa chỉ IP máy khách và thông tin trên trình duyệt máy khách.",
    "answer": 3,
    "topic": "Bảo mật Phiên làm việc & Token",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 228,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 42,
    "code": "C3-42",
    "question": "Đâu KHÔNG phải là một phương pháp xác thực ứng dụng web dựa trên mật khẩu?",
    "options": [
      "Đăng nhập một lần",
      "Xác thực của giao thức HTTP",
      "Các hệ xác thực tùy phát triển",
      "Xác thực của giao thức SSL/TLS"
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "3 phương pháp dựa trên mật khẩu gồm HTTP Authentication, SSO và các hệ xác thực tự phát triển; SSL/TLS xác thực bằng chứng chỉ số.",
    "answer": 3,
    "topic": "Điều khiển truy nhập, HTTP Auth & SSO",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 229,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 43,
    "code": "C3-43",
    "question": "Máy chủ nhận dạng người dùng web thông qua địa chỉ IP và thông tin của...",
    "options": [
      "trình duyệt web.",
      "hệ điều hành máy khách.",
      "tài khoản của người dùng.",
      "máy khách web."
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Máy chủ dựa vào địa chỉ IP và thông tin trình duyệt web (1 máy dùng 2 trình duyệt khác nhau có thể tạo 2 phiên riêng).",
    "answer": 0,
    "topic": "Điều khiển truy nhập, HTTP Auth & SSO",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 230,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 44,
    "code": "C3-44",
    "question": "Các điểm yếu, lỗ hổng trong cấu hình máy chủ web bao gồm:",
    "options": [
      "các tài khoản quản trị ngầm định",
      "các nội dung ngầm định",
      "liệt kê nội dung thư mục và các phương thức nguy hiểm",
      "Các điểm yếu trong sinh token phiên"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "multi": true,
    "explanation": "Nguyên văn mục 3.1.1 giáo trình: 4 điểm yếu cấu hình web server gồm tài khoản ngầm định, nội dung ngầm định, liệt kê thư mục và phương thức nguy hiểm (d thuộc quản lý phiên).",
    "answer": 0,
    "topic": "Cấu hình & Lỗ hổng Máy chủ Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 231,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 45,
    "code": "C3-45",
    "question": "Các lỗ hổng thường gặp trong các phần mềm máy chủ web bao gồm:",
    "options": [
      "lỗ hổng tràn bộ đệm",
      "lỗ hổng cho phép duyệt đường dẫn",
      "lỗ hổng trong mã hóa và chuẩn hóa",
      "lỗ hổng lạm dụng lưu trình xử lý"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "multi": true,
    "explanation": "a, b, c là 3 lỗ hổng điển hình trong phần mềm máy chủ web (d thuộc lỗi logic/thiết kế ở Chương 2).",
    "answer": 0,
    "topic": "Cấu hình & Lỗ hổng Máy chủ Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 232,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 46,
    "code": "C3-46",
    "question": "Các lỗ hổng cho phép duyệt đường dẫn (Path traversal vulnerabilities) thường xuất hiện khi các ... thực hiện việc đọc, hoặc ghi vào hệ thống file dựa trên các ... do người dùng cung cấp, nhưng không được kiểm soát chặt chẽ:",
    "options": [
      "máy chủ web / nguồn",
      "ứng dụng web / tham số",
      "máy chủ / tham số",
      "ứng dụng web / nguồn"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Path traversal xảy ra khi ứng dụng web đọc/ghi hệ thống file dựa trên tham số đầu vào từ người dùng mà không kiểm soát chặt chẽ.",
    "answer": 1,
    "topic": "Bảo mật CSDL & Hệ thống File",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 233,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 47,
    "code": "C3-47",
    "question": "Các lỗ hổng cho phép duyệt đường dẫn (Path traversal vulnerabilities) nếu bị khai thác có thể đạt đến hậu quả xấu nhất là?",
    "options": [
      "bị đánh cắp thông tin mật khẩu, log, các dữ liệu nhạy cảm",
      "bị giành quyền kiểm soát cả ứng dụng web và hệ thống máy chủ",
      "bị ghi đè lên các dữ liệu quan trọng"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Hậu quả nghiêm trọng nhất của Path traversal (nhất là khi kết hợp ghi file cấu hình/mã thực thi) là tin tặc giành quyền kiểm soát cả ứng dụng web và hệ thống máy chủ.",
    "answer": 1,
    "topic": "Cấu hình & Lỗ hổng Máy chủ Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 234,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 48,
    "code": "C3-48",
    "question": "Biện pháp giảm thiểu lỗ hổng cho phép duyệt đường dẫn là:",
    "options": [
      "hạn chế cho phép các thao tác đọc, ghi hệ thống file dựa trên tham số từ người dùng.",
      "cô lập trình duyệt",
      "thực hiện các biện pháp kiểm tra, lọc để loại bỏ các chuỗi duyệt đường dẫn kiểu '..\\..\\' hoặc '../../' khỏi tên file",
      "giới hạn việc truy nhập file trong thư mục chỉ định"
    ],
    "answers": [
      0,
      2,
      3
    ],
    "multi": true,
    "explanation": "a, c, d là 3 biện pháp giảm thiểu Path traversal ở phía server (cô lập trình duyệt thuộc bảo mật phía máy khách).",
    "answer": 0,
    "topic": "Cấu hình & Lỗ hổng Máy chủ Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 235,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 49,
    "code": "C3-49",
    "question": "Một hệ thống điều khiển truy nhập có thể được cấu thành từ 3 dịch vụ:",
    "options": [
      "Xác thực (Authentication)",
      "Trao quyền, hoặc cấp quyền (Authorization)",
      "Mã hóa (Encryption)",
      "Quản trị (Administration)"
    ],
    "answers": [
      0,
      1,
      3
    ],
    "multi": true,
    "explanation": "Theo mục 3.2.1.1 giáo trình, 3 dịch vụ của hệ thống điều khiển truy nhập là Xác thực, Trao quyền và Quản trị.",
    "answer": 0,
    "topic": "Điều khiển truy nhập, HTTP Auth & SSO",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 236,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 50,
    "code": "C3-50",
    "question": "Xác thực (Authentication) là:",
    "options": [
      "xác định các tài nguyên mà người dùng được phép truy nhập dựa trên chính sách quản trị tài nguyên của cơ quan, tổ chức và vai trò của người dùng trong hệ thống.",
      "quá trình xác minh tính chân thực của các thông tin nhận dạng mà người dùng cung cấp",
      "dịch vụ cung cấp khả năng thêm, bớt và sửa đổi các thông tin tài khoản người dùng, cũng như quyền truy nhập của người dùng trong hệ thống"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Xác thực là quá trình xác minh tính chân thực của thông tin nhận dạng người dùng cung cấp (a là Trao quyền, c là Quản trị).",
    "answer": 1,
    "topic": "Điều khiển truy nhập, HTTP Auth & SSO",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 237,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 51,
    "code": "C3-51",
    "question": "Trao quyền (Authorization) là:",
    "options": [
      "quá trình xác minh tính chân thực của các thông tin nhận dạng mà người dùng cung cấp",
      "xác định các tài nguyên mà người dùng được phép truy nhập dựa trên chính sách quản trị tài nguyên của cơ quan, tổ chức và vai trò của người dùng trong hệ thống.",
      "dịch vụ cung cấp khả năng thêm, bớt và sửa đổi các thông tin tài khoản người dùng..."
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Trao quyền xác định người dùng đã xác thực được phép truy cập những tài nguyên nào dựa trên chính sách và vai trò.",
    "answer": 1,
    "topic": "Điều khiển truy nhập, HTTP Auth & SSO",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 238,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 52,
    "code": "C3-52",
    "question": "Quản trị (Administration) là:",
    "options": [
      "quá trình xác minh tính chân thực của các thông tin nhận dạng mà người dùng cung cấp",
      "xác định các tài nguyên mà người dùng được phép truy nhập...",
      "dịch vụ cung cấp khả năng thêm, bớt và sửa đổi các thông tin tài khoản người dùng, cũng như quyền truy nhập của người dùng trong hệ thống"
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Quản trị là dịch vụ quản lý vòng đời tài khoản và quyền truy nhập (thêm, bớt, sửa đổi).",
    "answer": 2,
    "topic": "Điều khiển truy nhập, HTTP Auth & SSO",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 239,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 53,
    "code": "C3-53",
    "question": "Đâu là khâu đầu tiên cần thực hiện trong một hệ thống điều khiển truy nhập?",
    "options": [
      "Quản trị (Administration)",
      "Trao quyền (Authorization)",
      "Xác thực (Authentication)",
      "Mã hóa (Encryption)"
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Nguyên văn mục 3.2.1.1 giáo trình: Xác thực (Authentication) là khâu đầu tiên cần thực hiện trước khi trao quyền.",
    "answer": 2,
    "topic": "Điều khiển truy nhập, HTTP Auth & SSO",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 240,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 54,
    "code": "C3-54",
    "question": "Mục đích chính của điều khiển truy nhập là để đảm bảo tính:",
    "options": [
      "bí mật (Confidentiality), toàn vẹn (Integrity), sẵn dùng (Availability)",
      "bảo mật (Confidentiality), toàn vẹn (Integrity), sẵn dùng (Availability)",
      "bí mật (Confidentiality), toàn vẹn (Intelligence), sẵn dùng (Availability)",
      "bí mật (Confidentiality), toàn vẹn (Intelligence), sẵn dùng (Avanced)"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Đảm bảo 3 thuộc tính CIA: bí mật (Confidentiality), toàn vẹn (Integrity), sẵn dùng (Availability).",
    "answer": 0,
    "topic": "Điều khiển truy nhập, HTTP Auth & SSO",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 241,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 55,
    "code": "C3-55",
    "question": "3 nhân tố thông tin nhận dạng người dùng trong quá trình xác thực:",
    "options": [
      "Bạn là ai? (chứng minh nhân dân, bằng lái xe, vân tay,...)",
      "Những cái bạn biết? (tên truy nhập, mật khẩu, số PIN...)",
      "Bạn cần gì? (truy xuất cơ sở dữ liệu, cập nhật file...)",
      "Bạn có gì? (Thẻ ATM, thẻ tín dụng, ...)"
    ],
    "answers": [
      0,
      1,
      3
    ],
    "multi": true,
    "explanation": "3 nhân tố xác thực gồm: Bạn là ai (sinh trắc học/định danh), Những cái bạn biết (mật khẩu/PIN) và Bạn có gì (thẻ/token).",
    "answer": 0,
    "topic": "Điều khiển truy nhập, HTTP Auth & SSO",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 242,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 56,
    "code": "C3-56",
    "question": "2 phương thức xác thực được giao thức HTTP cung cấp:",
    "options": [
      "Basic access authentication",
      "Avanced access authentication",
      "Digest access authentication",
      "Encrypt access authentication"
    ],
    "answers": [
      0,
      2
    ],
    "multi": true,
    "explanation": "Giao thức HTTP tích hợp sẵn 2 phương thức xác thực: Basic access authentication và Digest access authentication.",
    "answer": 0,
    "topic": "Điều khiển truy nhập, HTTP Auth & SSO",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 243,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 57,
    "code": "C3-57",
    "question": "Nhược điểm của Basic access authentication là:",
    "options": [
      "phức tạp, khó thực hiện",
      "mật khẩu truyền không an toàn do mã base64 không đảm bảo tính bí mật, có thể bị giải mã dễ dàng",
      "mật khẩu được gửi từ trình duyệt đến máy chủ thường xuyên, dễ gây lộ, mất mật khẩu",
      "mật khẩu cũng được lưu trữ không an toàn trong cookie của trình duyệt",
      "không tồn tại phiên làm việc nên chỉ có thể đăng nhập mà không thể đăng xuất."
    ],
    "answers": [
      1,
      2,
      4
    ],
    "multi": true,
    "explanation": "Theo slide 3.1.3 Chương 3, Basic access authentication có các nhược điểm b, c, e (lưu ý: trình duyệt lưu trong bộ nhớ phiên/cache của trình duyệt để tự gửi chứ không lưu trong cookie; và nó đơn giản chứ không phức tạp).",
    "answer": 1,
    "topic": "Điều khiển truy nhập, HTTP Auth & SSO",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 244,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 58,
    "code": "C3-58",
    "question": "Điểm khác của Digest access authentication so với Basic access authentication là mật khẩu được mã hóa bằng hàm băm ..., sau đó được đưa vào thông điệp xác thực để gửi lên máy chủ web.",
    "options": [
      "SHA-1",
      "MD5",
      "MD4",
      "AES"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Digest access authentication sử dụng hàm băm MD5 để băm mật khẩu trước khi truyền.",
    "answer": 1,
    "topic": "Cấu hình & Lỗ hổng Máy chủ Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 245,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 59,
    "code": "C3-59",
    "question": "Đăng nhập một lần (Single Sign On - SSO) là giải pháp cho phép người dùng đăng nhập ... lần thông qua một giao diện xác thực để truy nhập vào ... hệ thống, hoặc dịch vụ khác nhau.",
    "options": [
      "nhiều / nhiều",
      "một / một",
      "một / nhiều",
      "nhiều / một"
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "SSO cho phép đăng nhập một lần qua một giao diện duy nhất để truy nhập vào nhiều hệ thống/dịch vụ khác nhau.",
    "answer": 2,
    "topic": "Điều khiển truy nhập, HTTP Auth & SSO",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 246,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 60,
    "code": "C3-60",
    "question": "Có mấy dạng điểm yếu trong quá trình quản lý phiên làm việc của ứng dụng web?",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Theo mục 3.2.2 giáo trình, có 2 nhóm điểm yếu chính trong quản lý phiên: (1) Các điểm yếu trong sinh token phiên và (2) Các điểm yếu trong sử dụng token phiên.",
    "answer": 0,
    "topic": "Bảo mật Phiên làm việc & Token",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 247,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 61,
    "code": "C3-61",
    "question": "Các điểm yếu trong sinh token phiên bao gồm:",
    "options": [
      "Token phiên có nghĩa",
      "Rò rỉ token trên mạng",
      "Token phiên dễ đoán",
      "Lỗ hổng trong ánh xạ token sang phiên"
    ],
    "answers": [
      0,
      2
    ],
    "multi": true,
    "explanation": "2 điểm yếu khi sinh token phiên là Token phiên có nghĩa và Token phiên dễ đoán (b, d thuộc điểm yếu khi sử dụng token).",
    "answer": 0,
    "topic": "Bảo mật Phiên làm việc & Token",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 248,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 62,
    "code": "C3-62",
    "question": "Điểm yếu nào sau đây không thuộc loại token phiên dễ đoán:",
    "options": [
      "Token được che dấu thứ tự",
      "Token phụ thuộc thời gian",
      "Token được tạo sử dụng số ngẫu nhiên yếu.",
      "Token bị đánh cắp từ phía máy khách"
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "Token bị đánh cắp từ phía máy khách thuộc nhóm điểm yếu trong *sử dụng* token phiên, không phải nhóm token dễ đoán.",
    "answer": 3,
    "topic": "Bảo mật Phiên làm việc & Token",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 249,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 63,
    "code": "C3-63",
    "question": "Các điểm yếu trong sử dụng token phiên có thể là:",
    "options": [
      "Rò rỉ token trên mạng, trong ghi log",
      "Lỗ hổng trong ánh xạ token sang phiên, trong kết thúc phiên",
      "Token được che dấu thứ tự",
      "Token bị đánh cắp từ phía máy khách",
      "Không giới hạn phạm vi sử dụng cookie"
    ],
    "answers": [
      0,
      1,
      3,
      4
    ],
    "multi": true,
    "explanation": "a, b, d, e đều là các điểm yếu trong sử dụng token phiên (c thuộc nhóm điểm yếu sinh token phiên dễ đoán).",
    "answer": 0,
    "topic": "Bảo mật Phiên làm việc & Token",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 250,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 64,
    "code": "C3-64",
    "question": "Lỗ hổng trong ánh xạ token sang phiên tồn tại do:",
    "options": [
      "nhiều ứng dụng web cho phép nhiều phiên làm việc được tạo trên cùng một tài khoản người dùng",
      "token bị rò rỉ trong quá trình ghi log của các thành phần trong ứng dụng web",
      "các token được che dấu thứ tự, token phụ thuộc thời gian và token được tạo sử dụng số ngẫu nhiên yếu",
      "ứng dụng tạo các token từ các thành phần có nghĩa như tên người dùng, email, ngày tháng,..."
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Lỗ hổng ánh xạ token sang phiên xảy ra khi ứng dụng cho phép tạo nhiều phiên đồng thời trên cùng một tài khoản hoặc dùng token tĩnh gắn cố định cho tài khoản.",
    "answer": 0,
    "topic": "Bảo mật Phiên làm việc & Token",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 251,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 65,
    "code": "C3-65",
    "question": "Lỗ hổng trong kết thúc phiên tồn tại, không phải do:",
    "options": [
      "nhiều ứng dụng web không có tính năng Đăng xuất (Log Out, hoặc Log Off)",
      "hệ thống có tính năng Đăng xuất, nhưng không đảm bảo hủy token và toàn bộ các tài nguyên khác của phiên",
      "nhiều ứng dụng web cho phép nhiều phiên làm việc được tạo trên cùng một tài khoản người dùng.",
      "hệ thống không đặt thời gian hết hạn cho phiên khi người dùng không có hoạt động trong một khoảng thời gian"
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Phương án c là nguyên nhân của 'Lỗ hổng trong ánh xạ token sang phiên', còn a, b, d thuộc 'Lỗ hổng trong kết thúc phiên'.",
    "answer": 2,
    "topic": "Bảo mật Phiên làm việc & Token",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 252,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 66,
    "code": "C3-66",
    "question": "Biện pháp bảo mật phiên gồm:",
    "options": [
      "sinh các token phiên mạnh",
      "bảo vệ token trong cả vòng đời",
      "ghi log, giám sát và cảnh báo",
      "cô lập trình duyệt"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "multi": true,
    "explanation": "Theo slide 3.2.3 Chương 3, 3 nhóm biện pháp bảo mật phiên là a, b, c (cô lập trình duyệt thuộc bảo mật duyệt web).",
    "answer": 0,
    "topic": "Bảo mật Phiên làm việc & Token",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 253,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 67,
    "code": "C3-67",
    "question": "Các vấn đề liên quan đến bảo mật cơ sở dữ liệu web bao gồm:",
    "options": [
      "Chèn mã SQL (SQL Injection)",
      "các thiết lập quyền truy nhập cơ sở dữ liệu",
      "Các lỗ hổng cho phép duyệt đường dẫn (Path traversal vulnerabilities)",
      "an toàn cho các thủ tục (Stored Procedures)"
    ],
    "answers": [
      0,
      1,
      3
    ],
    "multi": true,
    "explanation": "Theo slide 3.4 Chương 3, bảo mật CSDL web gồm SQLi, thiết lập quyền truy nhập CSDL, an toàn cho Stored Procedures và tham chiếu đối tượng không an toàn (Path traversal thuộc phần mềm máy chủ web/hệ thống file).",
    "answer": 0,
    "topic": "Bảo mật CSDL & Hệ thống File",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 254,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 68,
    "code": "C3-68",
    "question": "Ưu điểm của việc sử dụng thủ tục cơ sở dữ liệu là:",
    "options": [
      "ngăn chặn hiệu quả tấn công chèn mã SQL do dữ liệu người dùng được tách khỏi mã",
      "tăng hiệu năng đáng kể do các thủ tục đã được dịch và lưu trong cơ sở dữ liệu",
      "cho phép hạn chế đến tối thiểu quyền truy nhập trực tiếp của người dùng vào các bảng dữ liệu thông qua việc chỉ thiết lập quyền thực hiện thủ tục"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "multi": true,
    "explanation": "Cả 3 đều là ưu điểm nổi bật của việc sử dụng Stored Procedures trong CSDL.",
    "answer": 0,
    "topic": "Bảo mật CSDL & Hệ thống File",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 255,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 69,
    "code": "C3-69",
    "question": "Các vấn đề liên quan đến bảo mật hệ thống file bao gồm:",
    "options": [
      "thiết lập quyền truy nhập phù hợp",
      "giữ bí mật mã nguồn",
      "sử dụng phương pháp ẩn thông tin",
      "vấn đề liệt kê và duyệt các thư mục",
      "an toàn cho các thủ tục (Stored Procedures)"
    ],
    "answers": [
      0,
      1,
      2,
      3
    ],
    "multi": true,
    "explanation": "a, b, c, d thuộc bảo mật hệ thống file; phương án e thuộc bảo mật cơ sở dữ liệu.",
    "answer": 0,
    "topic": "Bảo mật CSDL & Hệ thống File",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 256,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 70,
    "code": "C3-70",
    "question": "Các vấn đề liên quan đến bảo mật trình duyệt web bao gồm:",
    "options": [
      "các phương thức tấn công trình duyệt web",
      "mục đích tấn công trình duyệt",
      "giữ bí mật mã nguồn",
      "các tính năng cung cấp bởi trình duyệt chứa đựng nhiều nguy cơ bảo mật"
    ],
    "answers": [
      0,
      1,
      3
    ],
    "multi": true,
    "explanation": "a, b, d là các nội dung chính trong phần bảo mật trình duyệt web Chương 3 (giữ bí mật mã nguồn thuộc bảo mật hệ thống file phía server).",
    "answer": 0,
    "topic": "Bảo mật Trình duyệt Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 257,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 71,
    "code": "C3-71",
    "question": "Các biện pháp tăng cường an toàn cho trình duyệt web bao gồm:",
    "options": [
      "cấu hình các thiết lập an ninh và riêng tư",
      "luôn cập nhật trình duyệt, cẩn trọng khi cài trình cắm",
      "đăng ký tiện ích cảnh báo",
      "hệ thống cần có bộ chương trình quét virus",
      "cài đặt plug-in an ninh"
    ],
    "answers": [
      0,
      1,
      2,
      3,
      4
    ],
    "multi": true,
    "explanation": "Theo mục 3.3.3 giáo trình, cả 5 nhóm biện pháp trên đều là biện pháp kỹ thuật tăng cường an toàn cho trình duyệt web.",
    "answer": 0,
    "topic": "Bảo mật Trình duyệt Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 258,
    "chapter": "Chương 3",
    "chapterNo": 3,
    "number": 72,
    "code": "C3-72",
    "question": "Các tiêu chí đánh giá độ bảo mật của trình duyệt:",
    "options": [
      "tần suất cập nhật",
      "số lượng lỗ hổng bị khai thác",
      "tính năng sandbox",
      "khả năng chặn mã độc sử dụng kỹ thuật xã hội",
      "tính bí mật của mã nguồn"
    ],
    "answers": [
      0,
      1,
      2,
      3
    ],
    "multi": true,
    "explanation": "Nguyên văn mục 3.3.4 giáo trình: 4 tiêu chí đánh giá gồm tần suất cập nhật, số lượng lỗ hổng bị khai thác, tính năng sandbox và khả năng chặn mã độc sử dụng kỹ thuật xã hội.",
    "answer": 0,
    "topic": "Bảo mật Trình duyệt Web",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 259,
    "chapter": "Chương 4",
    "chapterNo": 4,
    "number": 1,
    "code": "C4-01",
    "question": "Đâu KHÔNG phải là một mô hình phát triển ứng dụng web an toàn? (Biến thể 1)",
    "options": [
      "MSDL",
      "DSIMM",
      "CLASP",
      "BSIMM"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Các mô hình phát triển ứng dụng web an toàn phổ biến gồm Microsoft SDL (MSDL), OWASP CLASP, OWASP SAMM và BSIMM. Không có DSIMM.",
    "answer": 1,
    "topic": "Microsoft SDL, OWASP CLASP, SAMM & BSIMM",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 260,
    "chapter": "Chương 4",
    "chapterNo": 4,
    "number": 2,
    "code": "C4-02",
    "question": "Đâu KHÔNG phải là một mô hình phát triển ứng dụng web an toàn? (Biến thể 2)",
    "options": [
      "SAMM",
      "CLASP",
      "CLASS",
      "BSIMM"
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Các mô hình chuẩn là SAMM, CLASP, BSIMM; không có mô hình tên CLASS.",
    "answer": 2,
    "topic": "Microsoft SDL, OWASP CLASP, SAMM & BSIMM",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 261,
    "chapter": "Chương 4",
    "chapterNo": 4,
    "number": 3,
    "code": "C4-03",
    "question": "Đâu là các quy trình thành phần đúng của OWASP CLASP?",
    "options": [
      "Views, Best Applications, Activities, Resources, Taxonomy",
      "Views, Best Practices, Activities, Resources, Terms",
      "Views, Best Practices, Activities, Resources, Taxonomy",
      "Views, Best Practices, Real Activities, Resources, Taxonomy"
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Theo mục 4.2.2 giáo trình, 5 thành phần của OWASP CLASP gồm: Views, Best Practices, 24 Activities, Resources và Taxonomy.",
    "answer": 2,
    "topic": "Microsoft SDL, OWASP CLASP, SAMM & BSIMM",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 262,
    "chapter": "Chương 4",
    "chapterNo": 4,
    "number": 4,
    "code": "C4-04",
    "question": "Một số vấn đề bảo mật cần xem xét thực hiện trong định hướng thiết kế ứng dụng web an toàn gồm...",
    "options": [
      "Mã hóa, Quản lý phiên, Xử lý các đầu vào, Quản lý các biến nhớ",
      "Mã hóa, Quản lý phiên, Xử lý các tham số, Quản lý các ngoại lệ",
      "Mật mã, Quản lý khóa, Xử lý các tham số, Quản lý các ngoại lệ",
      "Mật mã, Quản lý khóa, Xử lý các tham số, Quản lý các ngoại lệ"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Khớp các nhóm định hướng thiết kế ứng dụng web an toàn trong Chương 4: Mã hóa, Quản lý phiên, Xử lý các tham số, Quản lý các ngoại lệ.",
    "answer": 1,
    "topic": "Mô hình bảo mật hệ thống Web toàn diện",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 263,
    "chapter": "Chương 4",
    "chapterNo": 4,
    "number": 5,
    "code": "C4-05",
    "question": "Các giải pháp bảo mật nên được thực hiện ở các giai đoạn sớm của vòng đời ứng dụng web là do việc này...",
    "options": [
      "cho phép loại trừ lỗi trong quá trình phát triển và triển khai.",
      "tiết kiệm chi phí khắc phục và triển khai.",
      "cho phép sớm phát hiện lỗi và có thể khắc phục nhanh.",
      "cho hiệu quả cao và tiết kiệm chi phí."
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "Đưa bảo mật vào sớm từ pha yêu cầu/thiết kế giúp đạt hiệu quả cao và tiết kiệm chi phí hơn nhiều so với sửa lỗi ở giai đoạn cuối (ở biến thể đề khác có đáp án 'nhẹ nhàng hơn và tiết kiệm chi phí').",
    "answer": 3,
    "topic": "Chi phí sửa lỗi & Hướng tiếp cận bảo mật",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 264,
    "chapter": "Chương 4",
    "chapterNo": 4,
    "number": 6,
    "code": "C4-06",
    "question": "Đâu KHÔNG phải là một khâu trong giai đoạn phát triển & triển khai ứng dụng web? (Biến thể 1)",
    "options": [
      "Phân tích",
      "Giám sát",
      "Thiết kế",
      "Kiểm thử"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Các khâu phát triển & triển khai gồm Phân tích, Thiết kế, Lập trình, Kiểm thử, Triển khai; Giám sát thuộc giai đoạn vận hành.",
    "answer": 1,
    "topic": "Chi phí sửa lỗi & Hướng tiếp cận bảo mật",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 265,
    "chapter": "Chương 4",
    "chapterNo": 4,
    "number": 7,
    "code": "C4-07",
    "question": "Đâu KHÔNG phải là một khâu trong giai đoạn phát triển & triển khai ứng dụng web? (Biến thể 2)",
    "options": [
      "Lập trình",
      "Kiểm thử",
      "Nâng cấp",
      "Thiết kế"
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Nâng cấp thuộc giai đoạn bảo trì sau khi đã triển khai hệ thống.",
    "answer": 2,
    "topic": "Chi phí sửa lỗi & Hướng tiếp cận bảo mật",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 266,
    "chapter": "Chương 4",
    "chapterNo": 4,
    "number": 8,
    "code": "C4-08",
    "question": "Đâu là thứ tự đúng của các pha trong Microsoft SDL (Security Development Lifecycle)?",
    "options": [
      "Implementation, Release, Response, Verification",
      "Implementation, Verification, Response, Release",
      "Implementation, Release, Verification, Response",
      "Implementation, Verification, Release, Response"
    ],
    "answers": [
      3
    ],
    "multi": false,
    "explanation": "Thứ tự 7 pha đầy đủ của Microsoft SDL: Training → Requirements → Design → Implementation → Verification → Release → Response.",
    "answer": 3,
    "topic": "Microsoft SDL, OWASP CLASP, SAMM & BSIMM",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 267,
    "chapter": "Chương 4",
    "chapterNo": 4,
    "number": 9,
    "code": "C4-09",
    "question": "Trong các pha của Microsoft SDL, 'phân tích, hoặc giảm giao diện tấn công' là một trong các định hướng thuộc pha nào?",
    "options": [
      "Pha Thiết kế",
      "Pha Cài đặt",
      "Pha Xác định yêu cầu",
      "Pha Kiểm tra"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Pha Thiết kế (Design) gồm 3 định hướng: thiết lập yêu cầu thiết kế, phân tích/giảm giao diện tấn công, và mô hình hóa mối đe dọa.",
    "answer": 0,
    "topic": "Microsoft SDL, OWASP CLASP, SAMM & BSIMM",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 268,
    "chapter": "Chương 4",
    "chapterNo": 4,
    "number": 10,
    "code": "C4-10",
    "question": "Đâu KHÔNG phải là một biện pháp bảo mật áp dụng cho dữ liệu truyền nhận giữa trình duyệt và máy chủ web?",
    "options": [
      "Protecting sensitive data",
      "Preventing parameter manipulation",
      "Providing secure configuration",
      "Preventing session hijacking and cookie replay attacks"
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Providing secure configuration là biện pháp áp dụng cho máy chủ web (Web server), không phải cho đường truyền dữ liệu.",
    "answer": 2,
    "topic": "Mô hình bảo mật hệ thống Web toàn diện",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 269,
    "chapter": "Chương 4",
    "chapterNo": 4,
    "number": 11,
    "code": "C4-11",
    "question": "Nhược điểm chính của hướng tiếp cận bảo mật ứng dụng web 'tiếp cận toàn diện' là...",
    "options": [
      "có chi phí lớn và thời gian thực hiện kéo dài.",
      "có độ phức tạp rất cao.",
      "khó có thể phát hiện tất cả các lỗi bảo mật.",
      "khó thực hiện do cần các công cụ kiểm thử xâm nhập đắt tiền."
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Hướng tiếp cận toàn diện tích hợp bảo mật xuyên suốt mọi pha nên giảm thiểu lỗi tốt nhất nhưng tốn thời gian dài và chi phí lớn.",
    "answer": 0,
    "topic": "Chi phí sửa lỗi & Hướng tiếp cận bảo mật",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 270,
    "chapter": "Chương 4",
    "chapterNo": 4,
    "number": 12,
    "code": "C4-12",
    "question": "Việc đánh giá bảo mật ứng dụng web bao gồm việc đánh giá thiết kế và kiến trúc, đánh giá ... và đánh giá việc...",
    "options": [
      "mã nguồn / cấu hình",
      "mã cài đặt / việc cấu hình",
      "mã nguồn / việc triển khai",
      "mã cài đặt / việc triển khai"
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Theo slide Chương 4, đánh giá bảo mật ứng dụng gồm 3 mảng: thiết kế & kiến trúc, đánh giá mã nguồn, và đánh giá việc triển khai.",
    "answer": 2,
    "topic": "Mô hình bảo mật hệ thống Web toàn diện",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 271,
    "chapter": "Chương 4",
    "chapterNo": 4,
    "number": 13,
    "code": "C4-13",
    "question": "Các lỗi được phát hiện và khắc phục ở khâu nào thì đòi hỏi chi phí và độ phức tạp thấp nhất?",
    "options": [
      "Xác định yêu cầu/Thiết kế (Requirements/Design)",
      "Kiểm thử Beta (Beta Testing)",
      "Phát hành (Release)",
      "Kiểm thử mã nguồn (Coding Testing)"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Theo biểu đồ chi phí khắc phục lỗi theo thời điểm (Hình 4.1 giáo trình), phát hiện và sửa lỗi ngay từ pha Xác định yêu cầu/Thiết kế có chi phí và độ phức tạp thấp nhất.",
    "answer": 0,
    "topic": "Chi phí sửa lỗi & Hướng tiếp cận bảo mật",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 272,
    "chapter": "Chương 4",
    "chapterNo": 4,
    "number": 14,
    "code": "C4-14",
    "question": "2 hướng tiếp nhận bảo mật ứng dụng web chính:",
    "options": [
      "hướng 'thâm nhập và vá' (penetrate and patch)",
      "hướng 'vá và thâm nhập' (patch and penetrate)",
      "hướng tiếp cận toàn diện",
      "hướng tiếp cận từ trên xuống"
    ],
    "answers": [
      0,
      2
    ],
    "multi": true,
    "explanation": "Giáo trình mục 4.1 nêu 2 hướng tiếp cận chính: (1) Thâm nhập và vá (penetrate and patch) và (2) Hướng tiếp cận toàn diện.",
    "answer": 0,
    "topic": "Chi phí sửa lỗi & Hướng tiếp cận bảo mật",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 273,
    "chapter": "Chương 4",
    "chapterNo": 4,
    "number": 15,
    "code": "C4-15",
    "question": "Hướng tiếp cận bảo mật ứng dụng web 'thâm nhập và vá' (penetrate and patch) tương tự hướng tiếp cận:",
    "options": [
      "hộp đen",
      "hộp trắng",
      "hộp xám"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Nguyên văn Chương 4 giáo trình: hướng 'thâm nhập và vá' tương tự hướng tiếp cận hộp đen (black-box), thực hiện nhanh nhưng khó phát hiện hết lỗi.",
    "answer": 0,
    "topic": "Chi phí sửa lỗi & Hướng tiếp cận bảo mật",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 274,
    "chapter": "Chương 4",
    "chapterNo": 4,
    "number": 16,
    "code": "C4-16",
    "question": "Nhược điểm của hướng tiếp cận toàn diện là:",
    "options": [
      "thời gian thực hiện dài và chi phí lớn",
      "khó có thể phát hiện tất cả các lỗi bảo mật",
      "khắc phục lỗi phần mềm ở giai đoạn cuối của quy trình phát triển phần mềm thường phức tạp và tốn kém",
      "không thể hạn chế đến tối thiểu các lỗi bảo mật"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Hạn chế của hướng tiếp cận toàn diện là thời gian thực hiện dài và chi phí lớn (phương án b và c là nhược điểm của hướng 'thâm nhập và vá').",
    "answer": 0,
    "topic": "Chi phí sửa lỗi & Hướng tiếp cận bảo mật",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 275,
    "chapter": "Chương 4",
    "chapterNo": 4,
    "number": 17,
    "code": "C4-17",
    "question": "Với hướng tiếp cận toàn diện, trong mô hình hệ thống ứng dụng web, biện pháp bảo mật nào cần được xác định và áp dụng phù hợp với trình duyệt (Browser)?",
    "options": [
      "xác thực người dùng (Authenticating users)",
      "Bảo vệ dữ liệu nhạy cảm (Protecting sensitive data)",
      "Ngăn chặn việc xử lý tham số (Preventing parameter manipulation)",
      "Thực hiện cấu hình an toàn (Providing secure configuration)"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Theo mô hình bảo mật toàn diện (mục 4.1.2.1), biện pháp gắn với trình duyệt (Browser) là Xác thực người dùng (Authenticating users).",
    "answer": 0,
    "topic": "Mô hình bảo mật hệ thống Web toàn diện",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 276,
    "chapter": "Chương 4",
    "chapterNo": 4,
    "number": 18,
    "code": "C4-18",
    "question": "Với hướng tiếp cận toàn diện, trong mô hình hệ thống ứng dụng web, biện pháp bảo mật nào cần được xác định và áp dụng phù hợp với dữ liệu truyền nhận giữa trình duyệt (Browser) và máy chủ web (Web server)?",
    "options": [
      "Bảo vệ dữ liệu nhạy cảm (Protecting sensitive data)",
      "Ngăn chặn tấn công chiếm phiên làm việc và tái sử dụng cookie (Preventing session hijacking and cookie replay attacks)",
      "Ngăn chặn việc xử lý tham số (Preventing parameter manipulation)",
      "Kiểm tra dữ liệu đầu vào (Validating input)",
      "Xử lý các ngoại lệ (Handling exceptions)"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "multi": true,
    "explanation": "Trên đường truyền giữa Browser và Web server cần: Bảo vệ dữ liệu nhạy cảm, Ngăn chặn chiếm phiên/tái sử dụng cookie, và Ngăn chặn thao túng tham số (d, e thuộc Web server).",
    "answer": 0,
    "topic": "Mô hình bảo mật hệ thống Web toàn diện",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 277,
    "chapter": "Chương 4",
    "chapterNo": 4,
    "number": 19,
    "code": "C4-19",
    "question": "Với hướng tiếp cận toàn diện, trong mô hình hệ thống ứng dụng web, biện pháp bảo mật nào cần được xác định và áp dụng phù hợp với máy chủ web (Web server)?",
    "options": [
      "Thực hiện cấu hình an toàn (Providing secure configuration)",
      "Bảo vệ dữ liệu nhạy cảm (Protecting sensitive data)",
      "Kiểm tra dữ liệu đầu vào (Validating input)",
      "Cấp quyền người dùng (Authorising users)",
      "Xử lý các ngoại lệ (Handling exceptions)"
    ],
    "answers": [
      0,
      2,
      3,
      4
    ],
    "multi": true,
    "explanation": "Máy chủ web cần: Cấu hình an toàn, Kiểm tra đầu vào, Cấp quyền người dùng và Xử lý ngoại lệ (Bảo vệ dữ liệu nhạy cảm thuộc phần truyền nhận).",
    "answer": 0,
    "topic": "Mô hình bảo mật hệ thống Web toàn diện",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 278,
    "chapter": "Chương 4",
    "chapterNo": 4,
    "number": 20,
    "code": "C4-20",
    "question": "Với hướng tiếp cận toàn diện, trong mô hình hệ thống ứng dụng web, biện pháp bảo mật nào cần được xác định và áp dụng phù hợp với máy chủ ứng dụng (Application server)?",
    "options": [
      "Xác thực và cấp quyền cho người dùng luồng đến (Authenticating and authorising upstream identities)",
      "Bảo vệ dữ liệu nhạy cảm (Protecting sensitive data)",
      "Mã hóa hoặc băm dữ liệu nhạy cảm (Encrypting or hashing sensitive data)",
      "Kiểm toán và ghi log các hoạt động và các giao dịch (Auditing and logging activity and transactions)",
      "Xử lý các ngoại lệ (Handling exceptions)"
    ],
    "answers": [
      0,
      3
    ],
    "multi": true,
    "explanation": "Theo mục 4.1.2.1 giáo trình, với máy chủ ứng dụng (Application server) gồm: Xác thực & cấp quyền luồng đến (upstream identities) và Kiểm toán & ghi log hoạt động/giao dịch.",
    "answer": 0,
    "topic": "Mô hình bảo mật hệ thống Web toàn diện",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 279,
    "chapter": "Chương 4",
    "chapterNo": 4,
    "number": 21,
    "code": "C4-21",
    "question": "Với hướng tiếp cận toàn diện, trong mô hình hệ thống ứng dụng web, biện pháp bảo mật nào cần được xác định và áp dụng phù hợp với dữ liệu truyền nhận giữa máy chủ ứng dụng (Application server) và máy chủ cơ sở dữ liệu (Database server)?",
    "options": [
      "Xác thực và cấp quyền cho người dùng luồng đến (Authenticating and authorising upstream identities)",
      "Bảo vệ dữ liệu nhạy cảm (Protecting sensitive data)",
      "Mã hóa hoặc băm dữ liệu nhạy cảm (Encrypting or hashing sensitive data)",
      "Xử lý các ngoại lệ (Handling exceptions)"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Nguyên văn mục 4.1.2.1 giáo trình: với dữ liệu truyền nhận giữa máy chủ ứng dụng và máy chủ CSDL là Bảo vệ dữ liệu nhạy cảm (Protecting sensitive data).",
    "answer": 1,
    "topic": "Mô hình bảo mật hệ thống Web toàn diện",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 280,
    "chapter": "Chương 4",
    "chapterNo": 4,
    "number": 22,
    "code": "C4-22",
    "question": "Với hướng tiếp cận toàn diện, trong mô hình hệ thống ứng dụng web, biện pháp bảo mật nào cần được xác định và áp dụng phù hợp với máy chủ cơ sở dữ liệu (Database server)?",
    "options": [
      "Mã hóa hoặc băm dữ liệu nhạy cảm (Encrypting or hashing sensitive data)",
      "Bảo vệ dữ liệu nhạy cảm (Protecting sensitive data)",
      "Kiểm toán và ghi log các hoạt động và các giao dịch (Auditing and logging activity and transactions)",
      "Cấp quyền người dùng (Authorising users)"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Nguyên văn mục 4.1.2.1 giáo trình: với máy chủ cơ sở dữ liệu (Database server) là Mã hóa hoặc băm dữ liệu nhạy cảm (Encrypting or hashing sensitive data).",
    "answer": 0,
    "topic": "Mô hình bảo mật hệ thống Web toàn diện",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 281,
    "chapter": "Chương 4",
    "chapterNo": 4,
    "number": 23,
    "code": "C4-23",
    "question": "Pha Xác định yêu cầu (Requirements) trong Microsoft SDL gồm 3 định hướng là:",
    "options": [
      "thiết lập các yêu cầu bảo mật và riêng tư",
      "thực hiện đánh giá rủi ro về bảo mật và riêng tư",
      "tạo ngưỡng chất lượng, hay ngưỡng lỗi",
      "sử dụng mô hình mối đe dọa"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "multi": true,
    "explanation": "Theo mục 4.2.1 giáo trình, Pha Xác định yêu cầu gồm a, b, c (sử dụng mô hình mối đe dọa thuộc Pha Thiết kế).",
    "answer": 0,
    "topic": "Microsoft SDL, OWASP CLASP, SAMM & BSIMM",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 282,
    "chapter": "Chương 4",
    "chapterNo": 4,
    "number": 24,
    "code": "C4-24",
    "question": "Pha Thiết kế (Designs) trong Microsoft SDL gồm 3 định hướng là:",
    "options": [
      "thiết lập các yêu cầu thiết kế",
      "tạo ngưỡng chất lượng, hay ngưỡng lỗi",
      "phân tích, hoặc giảm giao diện tấn công",
      "sử dụng mô hình mối đe dọa"
    ],
    "answers": [
      0,
      2,
      3
    ],
    "multi": true,
    "explanation": "Pha Thiết kế gồm: thiết lập yêu cầu thiết kế, phân tích/giảm giao diện tấn công, và sử dụng mô hình mối đe dọa (tạo ngưỡng chất lượng thuộc Pha Xác định yêu cầu).",
    "answer": 0,
    "topic": "Microsoft SDL, OWASP CLASP, SAMM & BSIMM",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 283,
    "chapter": "Chương 4",
    "chapterNo": 4,
    "number": 25,
    "code": "C4-25",
    "question": "Pha Cài đặt (Implementation) trong Microsoft SDL gồm 3 định hướng là:",
    "options": [
      "sử dụng các công cụ được phê duyệt, hay chấp thuận",
      "hạn chế sử dụng các hàm không an toàn",
      "thực hiện phân tích động",
      "thực hiện phân tích tĩnh mã"
    ],
    "answers": [
      0,
      1,
      3
    ],
    "multi": true,
    "explanation": "Theo mục 4.2.1 giáo trình, Pha Cài đặt gồm: dùng công cụ được phê duyệt, hạn chế hàm không an toàn và phân tích tĩnh mã (phân tích động thuộc Pha Kiểm tra).",
    "answer": 0,
    "topic": "Microsoft SDL, OWASP CLASP, SAMM & BSIMM",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 284,
    "chapter": "Chương 4",
    "chapterNo": 4,
    "number": 26,
    "code": "C4-26",
    "question": "Pha Kiểm tra (Testing) trong Microsoft SDL gồm 3 định hướng là:",
    "options": [
      "thực hiện phân tích động",
      "kiểm thử xâm nhập",
      "đánh giá bề mặt tấn công",
      "thực hiện phân tích tĩnh mã"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "multi": true,
    "explanation": "Theo mục 4.2.1 giáo trình, Pha Kiểm tra gồm: phân tích động, kiểm thử xâm nhập (fuzzing/pentest) và đánh giá bề mặt tấn công.",
    "answer": 0,
    "topic": "Microsoft SDL, OWASP CLASP, SAMM & BSIMM",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 285,
    "chapter": "Chương 4",
    "chapterNo": 4,
    "number": 27,
    "code": "C4-27",
    "question": "Pha Phát hành (Release) trong Microsoft SDL gồm 3 định hướng là:",
    "options": [
      "tạo kế hoạch phản ứng sự cố",
      "đánh giá bề mặt tấn công",
      "thực hiện đánh giá an ninh lần cuối",
      "chứng nhận phát hành và lưu trữ"
    ],
    "answers": [
      0,
      2,
      3
    ],
    "multi": true,
    "explanation": "Theo mục 4.2.1 giáo trình, Pha Phát hành gồm: tạo kế hoạch phản ứng sự cố, đánh giá an ninh lần cuối, và chứng nhận phát hành & lưu trữ.",
    "answer": 0,
    "topic": "Microsoft SDL, OWASP CLASP, SAMM & BSIMM",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 286,
    "chapter": "Chương 4",
    "chapterNo": 4,
    "number": 28,
    "code": "C4-28",
    "question": "Mô hình SAMM chia vấn đề bảo mật ứng dụng thành 4 thành phần nghiệp vụ chính (Core business functions) là:",
    "options": [
      "Governance (Quản trị)",
      "Construction (Xây dựng)",
      "Implementation (Cài đặt)",
      "Verification (Kiểm tra)",
      "Deployment (Triển khai)"
    ],
    "answers": [
      0,
      1,
      3,
      4
    ],
    "multi": true,
    "explanation": "Theo mục 4.2.3 giáo trình, 4 nghiệp vụ chính của OWASP SAMM là Governance, Construction, Verification và Deployment.",
    "answer": 0,
    "topic": "Microsoft SDL, OWASP CLASP, SAMM & BSIMM",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 287,
    "chapter": "Chương 4",
    "chapterNo": 4,
    "number": 29,
    "code": "C4-29",
    "question": "Nghiệp vụ Governance (Quản trị) trong mô hình OWASP SAMM gồm các nghiệp vụ con nào?",
    "options": [
      "Strategy & Metrics (Chiến lược và Đo kiểm)",
      "Policy & Compliance (Chính sách và Tuân thủ)",
      "Secure Architecture (Kiến trúc bảo mật)",
      "Education & Guidance (Giáo dục và Hướng dẫn)"
    ],
    "answers": [
      0,
      1,
      3
    ],
    "multi": true,
    "explanation": "Governance gồm 3 nghiệp vụ con: Strategy & Metrics, Policy & Compliance, và Education & Guidance (Secure Architecture thuộc Construction).",
    "answer": 0,
    "topic": "Microsoft SDL, OWASP CLASP, SAMM & BSIMM",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 288,
    "chapter": "Chương 4",
    "chapterNo": 4,
    "number": 30,
    "code": "C4-30",
    "question": "Nghiệp vụ Verification (Kiểm tra) trong mô hình OWASP SAMM gồm các nghiệp vụ con nào?",
    "options": [
      "Design Review (Đánh giá thiết kế)",
      "Code Review (Đánh giá mã)",
      "Security Testing (Kiểm thử bảo mật)",
      "Vulnerability Management (Quản lý lỗ hổng)"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "multi": true,
    "explanation": "Verification gồm 3 nghiệp vụ con: Design Review, Code Review và Security Testing (Vulnerability Management thuộc Deployment).",
    "answer": 0,
    "topic": "Microsoft SDL, OWASP CLASP, SAMM & BSIMM",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 289,
    "chapter": "Chương 4",
    "chapterNo": 4,
    "number": 31,
    "code": "C4-31",
    "question": "Nghiệp vụ Deployment (Triển khai) trong mô hình OWASP SAMM gồm các nghiệp vụ con nào?",
    "options": [
      "Vulnerability Management (Quản lý lỗ hổng)",
      "Environment Hardening (Gia cố môi trường)",
      "Operational Enablement (Kích hoạt vận hành)",
      "Security Testing (Kiểm thử bảo mật)"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "multi": true,
    "explanation": "Deployment gồm 3 nghiệp vụ con: Vulnerability Management, Environment Hardening và Operational Enablement.",
    "answer": 0,
    "topic": "Microsoft SDL, OWASP CLASP, SAMM & BSIMM",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 290,
    "chapter": "Chương 4",
    "chapterNo": 4,
    "number": 32,
    "code": "C4-32",
    "question": "SAMM là viết tắt của:",
    "options": [
      "Software Assurance Machine Model",
      "Software Assurance Maturity Model",
      "Software Avanced Maturity Model",
      "Software Availability Maturity Model"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "SAMM là viết tắt của Software Assurance Maturity Model (Mô hình trưởng thành đảm bảo an toàn phần mềm).",
    "answer": 1,
    "topic": "Microsoft SDL, OWASP CLASP, SAMM & BSIMM",
    "part": "Phần I: An toàn Ứng dụng Web"
  },
  {
    "id": 291,
    "chapter": "Chương 5",
    "chapterNo": 5,
    "number": 1,
    "code": "C5-01",
    "question": "Mục đích chính của bảo mật cơ sở dữ liệu là đảm bảo 3 thuộc tính cơ bản nào?",
    "options": [
      "Tính bí mật, tính toàn vẹn và tính sẵn dùng",
      "Tính bí mật, tính ẩn danh và tính sẵn dùng",
      "Tính bảo mật, tính toàn vẹn và tính dễ dùng",
      "Tính toàn vẹn, tính chống chối bỏ và tính khả mở"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Theo mục 5.2 giáo trình, mục đích của bảo mật CSDL là đảm bảo 3 thuộc tính CIA: Tính bí mật (Confidentiality), Tính toàn vẹn (Integrity) và Tính sẵn dùng (Availability).",
    "answer": 0,
    "topic": "Khái niệm CIA, Mô hình 7 lớp & 6 khâu bảo mật",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 292,
    "chapter": "Chương 5",
    "chapterNo": 5,
    "number": 2,
    "code": "C5-02",
    "question": "Trong bảo mật CSDL, thuộc tính 'Tính bí mật' (Confidentiality) đảm bảo điều gì?",
    "options": [
      "Dữ liệu luôn sẵn sàng đáp ứng nhanh cho người dùng hợp pháp",
      "Chỉ người dùng có thẩm quyền mới có thể truy cập và thực hiện các thao tác trên CSDL",
      "Dữ liệu không bị sai lệch về mặt cấu trúc bảng",
      "Mọi người dùng đều có thể xem nhưng không thể sửa dữ liệu"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Theo mục 5.2.1 giáo trình, tính bí mật đảm bảo chỉ người dùng có thẩm quyền mới có thể truy cập và thao tác trên CSDL, thông qua xác thực, trao quyền, bảo vệ vật lý, tường lửa, mã hóa...",
    "answer": 1,
    "topic": "Khái niệm CIA, Mô hình 7 lớp & 6 khâu bảo mật",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 293,
    "chapter": "Chương 5",
    "chapterNo": 5,
    "number": 3,
    "code": "C5-03",
    "question": "Trong bảo mật CSDL, thuộc tính 'Tính toàn vẹn' (Integrity) liên quan đến các yếu tố nào sau đây?",
    "options": [
      "Tính hợp lệ của dữ liệu",
      "Tính nhất quán của dữ liệu",
      "Tính chính xác của dữ liệu",
      "Tốc độ truy vấn dữ liệu"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "multi": true,
    "explanation": "Theo mục 5.2.2 giáo trình, tính toàn vẹn đảm bảo dữ liệu chỉ được sửa đổi bởi người có thẩm quyền và liên quan đến tính hợp lệ, tính nhất quán và tính chính xác của dữ liệu.",
    "answer": 0,
    "topic": "Khái niệm CIA, Mô hình 7 lớp & 6 khâu bảo mật",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 294,
    "chapter": "Chương 5",
    "chapterNo": 5,
    "number": 4,
    "code": "C5-04",
    "question": "Tính toàn vẹn của dữ liệu trong CSDL thường được đảm bảo nhờ các cơ chế nào?",
    "options": [
      "Các ràng buộc dữ liệu (constraints), các phép kiểm tra và các cơ chế xử lý dữ liệu trong CSDL",
      "Tường lửa mạng và VPN",
      "Mã hóa đường truyền SSL/TLS",
      "Chỉ dùng mật khẩu đăng nhập mạnh"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Nguyên văn mục 5.2.2 giáo trình: Tính toàn vẹn có thể được đảm bảo bởi các ràng buộc dữ liệu (constraints), các phép kiểm tra và các cơ chế xử lý dữ liệu trong CSDL.",
    "answer": 0,
    "topic": "Khái niệm CIA, Mô hình 7 lớp & 6 khâu bảo mật",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 295,
    "chapter": "Chương 5",
    "chapterNo": 5,
    "number": 5,
    "code": "C5-05",
    "question": "Mô hình bảo mật cơ sở dữ liệu tổng quát (mục 5.3.2 giáo trình) bao gồm mấy lớp bảo mật?",
    "options": [
      "3 lớp",
      "5 lớp",
      "7 lớp",
      "9 lớp"
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Mô hình bảo mật CSDL tổng quát gồm 7 lớp: Con người (People), Ứng dụng (Applications), Mạng (Network), Hệ điều hành (OS), Hệ quản trị CSDL (DBMS), File dữ liệu (Data files) và Dữ liệu (Data).",
    "answer": 2,
    "topic": "Khái niệm CIA, Mô hình 7 lớp & 6 khâu bảo mật",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 296,
    "chapter": "Chương 5",
    "chapterNo": 5,
    "number": 6,
    "code": "C5-06",
    "question": "Thứ tự đúng từ ngoài vào trong của 7 lớp trong mô hình bảo mật cơ sở dữ liệu tổng quát là:",
    "options": [
      "Con người → Ứng dụng → Mạng → Hệ điều hành → DBMS → File dữ liệu → Dữ liệu",
      "Mạng → Con người → Ứng dụng → Hệ điều hành → DBMS → File dữ liệu → Dữ liệu",
      "Con người → Mạng → Ứng dụng → Hệ điều hành → File dữ liệu → DBMS → Dữ liệu",
      "Ứng dụng → Mạng → Con người → Hệ điều hành → DBMS → File dữ liệu → Dữ liệu"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Nguyên văn mục 5.3.2 giáo trình: 7 lớp bảo mật CSDL từ ngoài vào trong gồm People → Applications → Network → Operating system → DBMS → Data files → Data.",
    "answer": 0,
    "topic": "Khái niệm CIA, Mô hình 7 lớp & 6 khâu bảo mật",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 297,
    "chapter": "Chương 5",
    "chapterNo": 5,
    "number": 7,
    "code": "C5-07",
    "question": "Phương pháp thực hiện bảo mật cơ sở dữ liệu (Hình 5.18 giáo trình) gồm các khâu nào?",
    "options": [
      "Identification (Nhận dạng rủi ro) và Assessment (Đánh giá rủi ro)",
      "Design (Thiết kế các kiểm soát) và Implementation (Áp dụng các kiểm soát)",
      "Evaluation (Đánh giá hiệu quả áp dụng) và Auditing (Kiểm toán)",
      "Penetration (Thâm nhập) và Patching (Vá lỗi)"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "multi": true,
    "explanation": "Theo mục 5.3.2 giáo trình, 6 khâu thực hiện bảo mật CSDL gồm: Identification, Assessment, Design, Implementation, Evaluation và Auditing (kết quả Kiểm toán dùng làm phản hồi điều chỉnh).",
    "answer": 0,
    "topic": "Khái niệm CIA, Mô hình 7 lớp & 6 khâu bảo mật",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 298,
    "chapter": "Chương 5",
    "chapterNo": 5,
    "number": 8,
    "code": "C5-08",
    "question": "Trong quy trình 6 khâu thực hiện bảo mật CSDL, kết quả của khâu nào được sử dụng làm phản hồi để điều chỉnh các khâu trước đó?",
    "options": [
      "Nhận dạng rủi ro (Identification)",
      "Áp dụng kiểm soát (Implementation)",
      "Kiểm toán (Auditing)",
      "Thiết kế kiểm soát (Design)"
    ],
    "answers": [
      2
    ],
    "multi": false,
    "explanation": "Nguyên văn mục 5.3.2 giáo trình: 'Kết quả khâu Kiểm toán được sử dụng làm phản hồi để thực hiện các điều chỉnh phù hợp với các khâu trước đó.'",
    "answer": 2,
    "topic": "Khái niệm CIA, Mô hình 7 lớp & 6 khâu bảo mật",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 299,
    "chapter": "Chương 5",
    "chapterNo": 5,
    "number": 9,
    "code": "C5-09",
    "question": "Các biện pháp bảo mật thuộc 'Lớp bảo mật Con người' (People) trong CSDL bao gồm:",
    "options": [
      "Hạn chế truy cập vật lý đến phần cứng hệ thống và các tài liệu",
      "Nhận dạng và xác thực người dùng (ID card, PIN, mật khẩu, sinh trắc học)",
      "Đào tạo người quản trị, người dùng về bảo mật và thiết lập chính sách/thủ tục an ninh",
      "Cấu hình tường lửa và VPN"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "multi": true,
    "explanation": "Theo mục 5.3.3 giáo trình, a, b, c thuộc Lớp bảo mật Con người; tường lửa và VPN thuộc Lớp bảo mật Mạng.",
    "answer": 0,
    "topic": "Khái niệm CIA, Mô hình 7 lớp & 6 khâu bảo mật",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 300,
    "chapter": "Chương 5",
    "chapterNo": 5,
    "number": 10,
    "code": "C5-10",
    "question": "Các biện pháp thuộc 'Lớp bảo mật Ứng dụng' trong mô hình bảo mật CSDL bao gồm:",
    "options": [
      "Xác thực người dùng truy nhập ứng dụng",
      "Áp dụng chính xác quy trình xử lý công việc",
      "Sử dụng cơ chế đăng nhập một lần (SSO) cho nhiều ứng dụng/website liên kết",
      "Giám sát quyền truy cập file dữ liệu trên ổ đĩa"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "multi": true,
    "explanation": "Theo slide 5.4 Chương 5, Lớp bảo mật Ứng dụng gồm: xác thực người dùng, áp dụng đúng quy trình xử lý, và sử dụng SSO (d thuộc Lớp bảo mật File dữ liệu).",
    "answer": 0,
    "topic": "Khái niệm CIA, Mô hình 7 lớp & 6 khâu bảo mật",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 301,
    "chapter": "Chương 5",
    "chapterNo": 5,
    "number": 11,
    "code": "C5-11",
    "question": "Lớp bảo mật Mạng trong mô hình bảo mật CSDL bao gồm các biện pháp nào?",
    "options": [
      "Sử dụng tường lửa để ngăn chặn xâm nhập trái phép",
      "Sử dụng VPN để bảo mật thông tin/dữ liệu trên đường truyền",
      "Sử dụng xác thực",
      "Đặt ràng buộc dữ liệu (constraints) trong bảng"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "multi": true,
    "explanation": "Theo slide 5.4 Chương 5, Lớp bảo mật Mạng gồm tường lửa, VPN và xác thực (ràng buộc dữ liệu thuộc Lớp bảo mật Dữ liệu).",
    "answer": 0,
    "topic": "Khái niệm CIA, Mô hình 7 lớp & 6 khâu bảo mật",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 302,
    "chapter": "Chương 5",
    "chapterNo": 5,
    "number": 12,
    "code": "C5-12",
    "question": "Lớp bảo mật Hệ điều hành trong bảo mật CSDL bao gồm các biện pháp nào?",
    "options": [
      "Xác thực người dùng và phát hiện xâm nhập",
      "Áp dụng chính sách quản lý mật khẩu chặt chẽ",
      "Quản lý vấn đề tài khoản người dùng",
      "Sử dụng ràng buộc toàn vẹn khóa ngoại"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "multi": true,
    "explanation": "Theo slide 5.4 Chương 5, Lớp bảo mật Hệ điều hành gồm: Xác thực người dùng, Phát hiện xâm nhập, Chính sách mật khẩu chặt chẽ và Vấn đề tài khoản người dùng.",
    "answer": 0,
    "topic": "Khái niệm CIA, Mô hình 7 lớp & 6 khâu bảo mật",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 303,
    "chapter": "Chương 5",
    "chapterNo": 5,
    "number": 13,
    "code": "C5-13",
    "question": "Lớp bảo mật File dữ liệu (Data files) tập trung vào 2 vấn đề chính nào?",
    "options": [
      "Quyền truy cập file và Giám sát truy cập file",
      "Mã hóa cột và Ràng buộc dữ liệu",
      "Tường lửa và VPN",
      "Xác thực SSO và Chính sách mật khẩu"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Nguyên văn mục 5.3.3 giáo trình: Lớp bảo mật File dữ liệu gồm 'Quyền truy cập file' và 'Giám sát truy cập file'.",
    "answer": 0,
    "topic": "Khái niệm CIA, Mô hình 7 lớp & 6 khâu bảo mật",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 304,
    "chapter": "Chương 5",
    "chapterNo": 5,
    "number": 14,
    "code": "C5-14",
    "question": "Lớp bảo mật Dữ liệu (Data) trong mô hình 7 lớp bảo mật CSDL bao gồm:",
    "options": [
      "Kiểm tra dữ liệu",
      "Các ràng buộc dữ liệu",
      "Mã hóa dữ liệu",
      "Phát hiện xâm nhập mạng (IDS)"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "multi": true,
    "explanation": "Nguyên văn mục 5.3.3 giáo trình: Lớp bảo mật Dữ liệu gồm 3 biện pháp: Kiểm tra dữ liệu, Các ràng buộc dữ liệu và Mã hóa dữ liệu.",
    "answer": 0,
    "topic": "Khái niệm CIA, Mô hình 7 lớp & 6 khâu bảo mật",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 305,
    "chapter": "Chương 5",
    "chapterNo": 5,
    "number": 15,
    "code": "C5-15",
    "question": "Theo giáo trình (mục 5.4.1), 4 dạng tấn công phổ biến lên cơ sở dữ liệu bao gồm:",
    "options": [
      "Chèn mã SQL, tràn bộ đệm, từ chối dịch vụ (DoS) và trojan trên CSDL",
      "Chèn mã SQL, XSS, CSRF và nghe lén",
      "Tràn bộ đệm, phishing, clickjacking và trojan",
      "Từ chối dịch vụ, XSS, DNS rebinding và trojan"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Nguyên văn mục 5.4.1 giáo trình: 'Các dạng tấn công phổ biến lên cơ sở dữ liệu bao gồm: tấn công chèn mã SQL, tấn công tràn bộ đệm, tấn công từ chối dịch vụ và trojan trên cơ sở dữ liệu.'",
    "answer": 0,
    "topic": "Các dạng tấn công lên CSDL",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 306,
    "chapter": "Chương 5",
    "chapterNo": 5,
    "number": 16,
    "code": "C5-16",
    "question": "Trong các đe dọa hàng đầu đối với bảo mật CSDL theo Imperva 2015, đe dọa đứng vị trí số 1 là gì?",
    "options": [
      "Input Injection (Chèn mã đầu vào)",
      "Excessive and Unused Privileges (Đặc quyền quá mức hoặc không sử dụng)",
      "Denial of Service (Từ chối dịch vụ)",
      "Weak Audit Trail (Log kiểm toán yếu)"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Theo danh sách Top 10 đe dọa bảo mật CSDL (Imperva 2015) ở mục 5.3, vị trí số 1 là Excessive and Unused Privileges (Đặc quyền quá mức hoặc không sử dụng).",
    "answer": 1,
    "topic": "Top 10 đe dọa Imperva & Lỗ hổng CSDL",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 307,
    "chapter": "Chương 5",
    "chapterNo": 5,
    "number": 17,
    "code": "C5-17",
    "question": "Sâu Slammer (Sapphire) năm 2003 đã khai thác lỗ hổng nào để gây tấn công từ chối dịch vụ (DoS) lên 75.000 máy chủ Microsoft SQL Server 2000 chỉ trong 10 phút?",
    "options": [
      "Lỗi chèn mã SQL (SQL Injection)",
      "Lỗi tràn bộ đệm (Buffer Overflow)",
      "Lỗi mật khẩu mặc định",
      "Lỗi giải tuần tự hóa"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Theo mục 5.4 giáo trình, sâu Slammer (Sapphire) khai thác lỗi tràn bộ đệm trong MS SQL Server 2000 gây ngập lụt lưu lượng mạng toàn cầu.",
    "answer": 1,
    "topic": "Các dạng tấn công lên CSDL",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 308,
    "chapter": "Chương 5",
    "chapterNo": 5,
    "number": 18,
    "code": "C5-18",
    "question": "Các biện pháp phòng chống tấn công từ chối dịch vụ (DoS) vào cơ sở dữ liệu bao gồm:",
    "options": [
      "Cấu hình máy chủ và CSDL chặt chẽ, vô hiệu hóa tài khoản/tính năng không dùng",
      "Đặt giới hạn (threshold) sử dụng tài nguyên cho mỗi người dùng",
      "Cập nhật các bản vá và giám sát hoạt động của CSDL",
      "Sử dụng tường lửa cho ứng dụng web và tường lửa cho CSDL"
    ],
    "answers": [
      0,
      1,
      2,
      3
    ],
    "multi": true,
    "explanation": "Theo slide 5.5.3 Chương 5, cả 4 nhóm biện pháp trên đều dùng để phòng chống tấn công DoS vào cơ sở dữ liệu.",
    "answer": 0,
    "topic": "Các dạng tấn công lên CSDL",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 309,
    "chapter": "Chương 5",
    "chapterNo": 5,
    "number": 19,
    "code": "C5-19",
    "question": "Biện pháp 'Đặt giới hạn (threshold) sử dụng tài nguyên' để chống DoS CSDL bao gồm việc giới hạn các thông số nào?",
    "options": [
      "Số lượng câu truy vấn/phút và thời gian hết hạn (timeout) với câu truy vấn lớn",
      "Ngưỡng sử dụng bộ nhớ và CPU",
      "Số người dùng CSDL có thể đăng nhập và truy vấn đồng thời",
      "Số lượng bảng tối đa được tạo trong suốt vòng đời dự án"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "multi": true,
    "explanation": "Theo mục 5.4 giáo trình, cần đặt ngưỡng cho số truy vấn/phút, timeout truy vấn lớn, mức CPU/RAM và số kết nối đồng thời.",
    "answer": 0,
    "topic": "Các dạng tấn công lên CSDL",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 310,
    "chapter": "Chương 5",
    "chapterNo": 5,
    "number": 20,
    "code": "C5-20",
    "question": "Trong mô hình sử dụng tường lửa/proxy cho CSDL để phòng chống DoS và lọc truy vấn độc hại, ví dụ công cụ được nêu trong giáo trình là:",
    "options": [
      "GreenSQL proxy",
      "Snort IDS",
      "Wireshark",
      "Nessus"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Giáo trình (Hình 5.20) nêu ví dụ mô hình GreenSQL proxy làm tường lửa lọc truy vấn cơ sở dữ liệu.",
    "answer": 0,
    "topic": "Các dạng tấn công lên CSDL",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 311,
    "chapter": "Chương 5",
    "chapterNo": 5,
    "number": 21,
    "code": "C5-21",
    "question": "Trojan trên cơ sở dữ liệu thường khai thác cơ chế điều khiển truy nhập nào để thay đổi quyền truy nhập mà chủ thể không hay biết?",
    "options": [
      "Điều khiển truy nhập bắt buộc (MAC)",
      "Điều khiển truy nhập tùy quyền (DAC)",
      "Điều khiển truy nhập theo thuộc tính (ABAC)",
      "Điều khiển truy nhập vật lý"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Nguyên văn slide 5.5.4 Chương 5: 'Trojans thường khai thác cơ chế điều khiển truy nhập tùy quyền (DAC) để thay đổi quyền truy nhập, cho phép tin tặc truy nhập các đối tượng mà chủ thể không hay biết.'",
    "answer": 1,
    "topic": "Các dạng tấn công lên CSDL",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 312,
    "chapter": "Chương 5",
    "chapterNo": 5,
    "number": 22,
    "code": "C5-22",
    "question": "Để phòng chống Trojan trên cơ sở dữ liệu hiệu quả, giáo trình khuyến nghị kết hợp 2 biện pháp chính nào?",
    "options": [
      "Kiểm soát việc tạo và sửa các thủ tục & Giám sát việc thực hiện các thủ tục trên CSDL",
      "Cài phần mềm diệt virus trên trình duyệt & Đổi mật khẩu hàng ngày",
      "Chỉ dùng giao thức HTTPS & Bật CAPTCHA",
      "Tắt toàn bộ cơ chế ghi log & Dùng tài khoản quản trị cho ứng dụng"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Nguyên văn mục 5.4 giáo trình: phòng chống Trojan CSDL cần kết hợp (1) kiểm soát việc tạo/sửa thủ tục và (2) giám sát việc thực hiện các thủ tục, hàm trên CSDL.",
    "answer": 0,
    "topic": "Các dạng tấn công lên CSDL",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 313,
    "chapter": "Chương 5",
    "chapterNo": 5,
    "number": 23,
    "code": "C5-23",
    "question": "Trong biện pháp kiểm soát tạo/sửa thủ tục để phòng chống Trojan trên CSDL, quy trình an toàn là:",
    "options": [
      "Cho phép người dùng thao tác dữ liệu tự do sửa thủ tục trực tiếp trên máy chủ sản xuất (production server)",
      "Tạo, sửa và kiểm thử kỹ thủ tục trên máy chủ phát triển (development server), sau đó triển khai lên máy chủ sản xuất bằng tài khoản quản trị",
      "Lấy trực tiếp mã SQL từ Internet đưa lên máy chủ sản xuất cho nhanh",
      "Không cần lưu phiên bản mã nguồn các thủ tục và hàm"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Theo mục 5.4 giáo trình, phải cấm người dùng thường tạo/sửa thủ tục trên production server; mọi thủ tục cần phát triển, kiểm thử trên development server và lưu phiên bản mã nguồn.",
    "answer": 1,
    "topic": "Các dạng tấn công lên CSDL",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 314,
    "chapter": "Chương 5",
    "chapterNo": 5,
    "number": 24,
    "code": "C5-24",
    "question": "Vì sao cần cấm hoặc hạn chế quyền thực hiện các thủ tục mở rộng / thủ tục hệ thống trong CSDL?",
    "options": [
      "Vì chúng làm giảm dung lượng đĩa cứng",
      "Vì chúng chứa các đoạn mã có thể can thiệp sâu vào CSDL, máy chủ CSDL và hệ điều hành",
      "Vì chúng không hỗ trợ câu lệnh SELECT",
      "Vì chúng bắt buộc phải chạy qua trình duyệt web"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Nguyên văn mục 5.4 giáo trình: các thủ tục mở rộng/hệ thống có thể can thiệp sâu vào DBMS và hệ điều hành nền (dễ bị lợi dụng để chiếm quyền hệ thống).",
    "answer": 1,
    "topic": "Khái niệm CIA, Mô hình 7 lớp & 6 khâu bảo mật",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 315,
    "chapter": "Chương 5",
    "chapterNo": 5,
    "number": 25,
    "code": "C5-25",
    "question": "Trong Top 10 lỗ hổng CSDL trên thực tế (mục 5.6), lỗi trong mô đun `MDSYS.RESET_INPROG_INDEX` của Oracle 11g R2 là ví dụ điển hình cho lỗ hổng nào?",
    "options": [
      "Từ chối dịch vụ (DoS)",
      "Leo thang đặc quyền (Privilege Escalation)",
      "Không mã hóa dữ liệu (Unencrypted Data)",
      "Lỗi cấu hình ngầm định"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Theo slide 5.6 Chương 5, lỗi trong MDSYS.RESET_INPROG_INDEX của Oracle 11g R2 cho phép người dùng thường (quyền PUBLIC) kích hoạt trigger để tự cấp quyền DBA (leo thang đặc quyền).",
    "answer": 1,
    "topic": "Top 10 đe dọa Imperva & Lỗ hổng CSDL",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 316,
    "chapter": "Chương 5",
    "chapterNo": 5,
    "number": 26,
    "code": "C5-26",
    "question": "Trong ví dụ về cấu hình DBMS bị lỗi ở giáo trình (Hình 5.27), tham số `TRUST_ALLCLNTS = YES` trong IBM DB2 gây ra rủi ro gì?",
    "options": [
      "Tự động xóa toàn bộ file log kiểm toán",
      "Tất cả các máy khách kết nối đến đều được xem là tin cậy",
      "Tắt toàn bộ cơ chế sao lưu tự động",
      "Lưu mật khẩu ra màn hình đăng nhập"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Nguyên văn giáo trình mục Quản lý cấu hình lỗi: tham số TRUST_ALLCLNTS đặt ngầm định là YES trong IBM DB2 khiến mọi máy khách kết nối đến đều được coi là tin cậy.",
    "answer": 1,
    "topic": "Khái niệm CIA, Mô hình 7 lớp & 6 khâu bảo mật",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 317,
    "chapter": "Chương 5",
    "chapterNo": 5,
    "number": 27,
    "code": "C5-27",
    "question": "Lỗi trong `Tivoli DB2 monitoring agent` của IBM DB2 LUW 9.7 được nêu trong mục 5.6 là ví dụ cho dạng tấn công nào?",
    "options": [
      "Tấn công từ chối dịch vụ (Denial of Service - DoS)",
      "Tấn công chèn mã SQL",
      "Tấn công nghe lén mật khẩu",
      "Tấn công Trojan"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Theo slide 5.6 Chương 5, lỗi trong Tivoli DB2 monitoring agent của IBM DB2 LUW 9.7 cho phép tin tặc thực hiện tấn công DoS vào CSDL.",
    "answer": 0,
    "topic": "Các dạng tấn công lên CSDL",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 318,
    "chapter": "Chương 5",
    "chapterNo": 5,
    "number": 28,
    "code": "C5-28",
    "question": "Để khắc phục lỗ hổng 'Không mã hóa dữ liệu' (Unencrypted Data - mục 5.6) đối với dữ liệu đang LƯU TRỮ (data at rest), các giải pháp được khuyến nghị là:",
    "options": [
      "Mã hóa hệ thống file",
      "Mã hóa dữ liệu kiểu trong suốt (TDE)",
      "Sử dụng SSL/TLS",
      "Sử dụng Kerberos"
    ],
    "answers": [
      0,
      1
    ],
    "multi": true,
    "explanation": "Theo slide 5.6 Chương 5, dữ liệu lưu trữ dùng Mã hóa hệ thống file hoặc TDE; còn SSL/TLS, Kerberos, Oracle ASO dùng để bảo vệ dữ liệu trên đường truyền.",
    "answer": 0,
    "topic": "Khái niệm CIA, Mô hình 7 lớp & 6 khâu bảo mật",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 319,
    "chapter": "Chương 5",
    "chapterNo": 5,
    "number": 29,
    "code": "C5-29",
    "question": "Để bảo vệ dữ liệu CSDL trên ĐƯỜNG TRUYỀN (data in transit) trong mục 5.6, các giao thức/giải pháp được liệt kê gồm:",
    "options": [
      "SSL/TLS",
      "Kerberos",
      "Oracle ASO",
      "Mã hóa hệ thống file"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "multi": true,
    "explanation": "Theo slide 5.6 Chương 5, dữ liệu trên đường truyền được bảo vệ bằng SSL/TLS, Kerberos hoặc Oracle ASO.",
    "answer": 0,
    "topic": "Khái niệm CIA, Mô hình 7 lớp & 6 khâu bảo mật",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 320,
    "chapter": "Chương 5",
    "chapterNo": 5,
    "number": 30,
    "code": "C5-30",
    "question": "Quan điểm về lỗ hổng 'Not Doing Anything' (Không làm gì cả) trong bảo mật CSDL ở mục 5.6 nhấn mạnh điều gì?",
    "options": [
      "Chỉ cần tường lửa mạng bên ngoài là đã đủ an toàn tuyệt đối cho CSDL",
      "Không có lớp bảo vệ đơn lẻ nào đảm bảo an toàn tuyệt đối; việc không làm gì cả có tác hại tương đương hành động phá hoại của tin tặc",
      "CSDL nội bộ không cần vá lỗi định kỳ",
      "Chỉ cần sao lưu dữ liệu là không cần kiểm soát truy cập"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Nguyên văn slide 5.6: Chỉ dựa vào tường lửa bên ngoài là không đủ, không có lớp bảo vệ nào tuyệt đối, và 'Không làm gì cả có tác hại tương đương như hành động phá hoại của tin tặc'.",
    "answer": 1,
    "topic": "Khái niệm CIA, Mô hình 7 lớp & 6 khâu bảo mật",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 321,
    "chapter": "Chương 6",
    "chapterNo": 6,
    "number": 1,
    "code": "C6-01",
    "question": "Điều khiển truy cập vào cơ sở dữ liệu dựa trên 2 dịch vụ cốt lõi nào (mục 6.1.1)?",
    "options": [
      "Xác thực (Authentication) và Trao quyền (Authorization)",
      "Mã hóa (Encryption) và Nén dữ liệu (Compression)",
      "Sao lưu (Backup) và Khôi phục (Recovery)",
      "Ghi log (Logging) và Giám sát (Monitoring)"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Nguyên văn slide 6.1.1 Chương 6: Điều khiển truy cập vào CSDL dựa trên 2 dịch vụ là Xác thực (xác minh thông tin nhận dạng) và Trao quyền (xác định tài nguyên được phép truy nhập).",
    "answer": 0,
    "topic": "Mã hóa CSDL (Ứng dụng, DBMS, TDE & Lưu trữ)",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 322,
    "chapter": "Chương 6",
    "chapterNo": 6,
    "number": 2,
    "code": "C6-02",
    "question": "Nguyên tắc quản lý và sử dụng các tài khoản có quyền quản trị CSDL (DBA) bao gồm:",
    "options": [
      "Nhận dạng danh sách và giám sát chặt chẽ hoạt động của người dùng quản trị CSDL",
      "Hạn chế đến tối thiểu số lượng người dùng có quyền quản trị trên CSDL",
      "Không sử dụng người dùng có quyền quản trị trong các thao tác dữ liệu của ứng dụng",
      "Chia sẻ chung một tài khoản quản trị cho toàn bộ lập trình viên để tiện làm việc"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "multi": true,
    "explanation": "Theo slide 6.1.1 Chương 6, a, b, c là các nguyên tắc bắt buộc khi quản lý tài khoản quản trị CSDL.",
    "answer": 0,
    "topic": "Xác thực, Phân quyền (GRANT/DENY/REVOKE) & Mật khẩu",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 323,
    "chapter": "Chương 6",
    "chapterNo": 6,
    "number": 3,
    "code": "C6-03",
    "question": "Tính bảo mật của kỹ thuật kiểm soát truy cập sử dụng mật khẩu dựa trên 2 yếu tố chính nào?",
    "options": [
      "Độ khó đoán của mật khẩu và Tuổi thọ của mật khẩu",
      "Số lượng bảng dữ liệu và Tốc độ mạng",
      "Tên máy chủ CSDL và Cổng dịch vụ",
      "Thuật toán băm và Dung lượng ổ đĩa"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Nguyên văn giáo trình Chương 6: Tính bảo mật của mật khẩu dựa trên 2 yếu tố là độ khó đoán (phụ thuộc số loại ký tự và độ dài) và tuổi thọ của mật khẩu.",
    "answer": 0,
    "topic": "Xác thực, Phân quyền (GRANT/DENY/REVOKE) & Mật khẩu",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 324,
    "chapter": "Chương 6",
    "chapterNo": 6,
    "number": 4,
    "code": "C6-04",
    "question": "Theo khuyến nghị trong giáo trình Chương 6, một mật khẩu tốt, khó đoán cho truy cập CSDL từ ứng dụng nên đảm bảo tiêu chuẩn nào?",
    "options": [
      "Chỉ cần 6 ký tự chữ thường để dễ nhớ",
      "Đủ 4 loại ký tự (chữ thường, chữ hoa, chữ số, ký tự đặc biệt) và độ dài từ 10–12 ký tự trở lên",
      "Chỉ dùng chữ số và độ dài 8 ký tự",
      "Dùng trùng với tên cơ sở dữ liệu để dễ quản trị"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Nguyên văn giáo trình: mật khẩu tốt cho truy cập CSDL từ ứng dụng nên có đủ 4 loại ký tự và độ dài từ 10–12 ký tự trở lên.",
    "answer": 1,
    "topic": "Xác thực, Phân quyền (GRANT/DENY/REVOKE) & Mật khẩu",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 325,
    "chapter": "Chương 6",
    "chapterNo": 6,
    "number": 5,
    "code": "C6-05",
    "question": "Tại sao việc sử dụng một tài khoản duy nhất (có quyền quản trị) cho cả truy cập dữ liệu từ website và thao tác quản trị là lựa chọn tồi?",
    "options": [
      "Vì hệ quản trị CSDL không cho phép tạo tài khoản quản trị",
      "Vì khi website bị tấn công khai thác (như SQLi), tin tặc sẽ có toàn quyền quản trị CSDL, gây rủi ro rất lớn",
      "Vì làm giảm tốc độ truy vấn SELECT",
      "Vì không thể sao lưu dữ liệu"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Theo giáo trình, cần chia nhiều tài khoản theo vai trò (chỉ đọc, cập nhật, quản trị) để áp dụng nguyên tắc đặc quyền tối thiểu, giảm thiểu thiệt hại khi ứng dụng web bị khai thác.",
    "answer": 1,
    "topic": "Xác thực, Phân quyền (GRANT/DENY/REVOKE) & Mật khẩu",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 326,
    "chapter": "Chương 6",
    "chapterNo": 6,
    "number": 6,
    "code": "C6-06",
    "question": "Trong Microsoft SQL Server, câu lệnh nào dùng để CẤP quyền truy nhập đến một đối tượng CSDL cho người dùng?",
    "options": [
      "GRANT <quyền> ON <đối tượng> TO <người dùng>",
      "DENY <quyền> ON <đối tượng> TO <người dùng>",
      "REVOKE <quyền> ON <đối tượng> FROM <người dùng>",
      "ALLOW <quyền> ON <đối tượng> TO <người dùng>"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Theo slide 6.2 Chương 6, lệnh GRANT dùng để cấp quyền truy nhập đến đối tượng cho người dùng.",
    "answer": 0,
    "topic": "Xác thực, Phân quyền (GRANT/DENY/REVOKE) & Mật khẩu",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 327,
    "chapter": "Chương 6",
    "chapterNo": 6,
    "number": 7,
    "code": "C6-07",
    "question": "Trong Microsoft SQL Server, sự khác nhau giữa lệnh `DENY` và lệnh `REVOKE` là gì?",
    "options": [
      "DENY hủy quyền đã cấp trước đó; REVOKE cấm vĩnh viễn không cho kế thừa quyền",
      "DENY chủ động từ chối (cấm) truy nhập đến đối tượng; REVOKE hủy bỏ trạng thái quyền (do GRANT hoặc DENY tạo ra trước đó)",
      "DENY chỉ dùng cho bảng; REVOKE chỉ dùng cho thủ tục",
      "Hai lệnh có tác dụng hoàn toàn giống nhau"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Nguyên văn slide 6.2 Chương 6: DENY từ chối truy nhập đến đối tượng cho người dùng; REVOKE hủy quyền truy nhập (do cả GRANT hoặc DENY tạo ra).",
    "answer": 1,
    "topic": "Xác thực, Phân quyền (GRANT/DENY/REVOKE) & Mật khẩu",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 328,
    "chapter": "Chương 6",
    "chapterNo": 6,
    "number": 8,
    "code": "C6-08",
    "question": "Trong bảo mật các đối tượng CSDL (mục 6.2), quyền `EXECUTE` được áp dụng cho các đối tượng nào?",
    "options": [
      "Bảng (Table) và Khung nhìn (View)",
      "Thủ tục (Stored Procedure), Hàm (Function) và Trigger",
      "Chỉ mục (Index) và Khóa ngoại (Foreign Key)",
      "File log giao dịch"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Nguyên văn slide 6.2 Chương 6: Quyền Execute áp dụng với thủ tục, hàm và trigger; còn SELECT, INSERT, UPDATE, DELETE áp dụng với bảng và view.",
    "answer": 1,
    "topic": "Xác thực, Phân quyền (GRANT/DENY/REVOKE) & Mật khẩu",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 329,
    "chapter": "Chương 6",
    "chapterNo": 6,
    "number": 9,
    "code": "C6-09",
    "question": "Hai phương pháp mật mã phổ biến được sử dụng để bảo vệ thông tin trong cơ sở dữ liệu (mục 6.3.1) là:",
    "options": [
      "Mã hóa (Encryption) và Băm (Hashing)",
      "Nén dữ liệu và Chia nhỏ bảng",
      "Che giấu URL và Chuyển hướng cổng",
      "Lập chỉ mục và Phân mảnh"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Theo mục 6.3.1 giáo trình, hai phương pháp phổ biến bảo vệ thông tin trong CSDL là mã hóa (dùng khóa để giải mã lại khi cần) và băm (một chiều, thường dùng cho mật khẩu).",
    "answer": 0,
    "topic": "Mã hóa CSDL (Ứng dụng, DBMS, TDE & Lưu trữ)",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 330,
    "chapter": "Chương 6",
    "chapterNo": 6,
    "number": 10,
    "code": "C6-10",
    "question": "Vì sao các giải thuật mã hóa khóa đối xứng (DES, 3DES, AES, RC2, RC4...) thường được ưu tiên sử dụng để mã hóa dữ liệu trong CSDL?",
    "options": [
      "Vì không cần quản lý khóa bí mật",
      "Vì có kích thước khóa nhỏ và tốc độ mã hóa nhanh",
      "Vì không thể giải mã ngược lại",
      "Vì chỉ hoạt động trên giao thức HTTP"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Nguyên văn mục 6.3.1 giáo trình: các giải thuật mã hóa khóa đối xứng (DES, 3DES, AES...) thường được dùng do kích thước khóa nhỏ và tốc độ mã hóa nhanh.",
    "answer": 1,
    "topic": "Mã hóa CSDL (Ứng dụng, DBMS, TDE & Lưu trữ)",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 331,
    "chapter": "Chương 6",
    "chapterNo": 6,
    "number": 11,
    "code": "C6-11",
    "question": "Dữ liệu trong các bảng cơ sở dữ liệu có thể được mã hóa theo 2 hướng chính nào (mục 6.3.2)?",
    "options": [
      "Dùng các hàm mã hóa/giải mã tích hợp trong CSDL khi ghi/đọc",
      "Thực hiện mã hóa/giải mã dữ liệu tại lớp ứng dụng",
      "Mã hóa trực tiếp trên trình duyệt bằng JavaScript không dùng khóa",
      "Chỉ mã hóa tên cột mà không mã hóa giá trị"
    ],
    "answers": [
      0,
      1
    ],
    "multi": true,
    "explanation": "Theo mục 6.3.2 giáo trình, mã hóa dữ liệu trong bảng có 2 hướng: (1) dùng hàm mã hóa/giải mã của DBMS và (2) thực hiện mã hóa/giải mã tại lớp ứng dụng.",
    "answer": 0,
    "topic": "Mã hóa CSDL (Ứng dụng, DBMS, TDE & Lưu trữ)",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 332,
    "chapter": "Chương 6",
    "chapterNo": 6,
    "number": 12,
    "code": "C6-12",
    "question": "So với việc dùng hàm mã hóa tích hợp trong DBMS phiên bản cũ, ưu điểm của việc mã hóa dữ liệu tại lớp ứng dụng là gì?",
    "options": [
      "Đa số thư viện API của ứng dụng hỗ trợ các hàm mã hóa/giải mã mạnh hơn",
      "Không cần thay đổi mã nguồn ứng dụng",
      "Hoàn toàn trong suốt với lập trình viên",
      "Giảm hoàn toàn nhu cầu bảo vệ khóa mã hóa"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Theo mục 6.3.2 giáo trình, DBMS cũ thường không hỗ trợ hoặc hỗ trợ hạn chế hàm mã hóa, trong khi đa số thư viện API của ứng dụng hỗ trợ các hàm mã hóa/giải mã mạnh.",
    "answer": 0,
    "topic": "Mã hóa CSDL (Ứng dụng, DBMS, TDE & Lưu trữ)",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 333,
    "chapter": "Chương 6",
    "chapterNo": 6,
    "number": 13,
    "code": "C6-13",
    "question": "Công nghệ mã hóa dữ liệu trong suốt `TDE` là viết tắt của cụm từ nào?",
    "options": [
      "Total Database Encryption",
      "Transparent Data Encryption",
      "Trusted Data Encoding",
      "Transport Data Encryption"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "TDE là viết tắt của Transparent Data Encryption (Mã hóa dữ liệu trong suốt).",
    "answer": 1,
    "topic": "Mã hóa CSDL (Ứng dụng, DBMS, TDE & Lưu trữ)",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 334,
    "chapter": "Chương 6",
    "chapterNo": 6,
    "number": 14,
    "code": "C6-14",
    "question": "Cơ chế hoạt động của công nghệ Transparent Data Encryption (TDE) là gì?",
    "options": [
      "Tự động mã hóa từng khối dữ liệu khi ghi vào CSDL và tự động giải mã khi khối được đọc ra từ CSDL",
      "Chỉ mã hóa dữ liệu trên đường truyền giữa trình duyệt và máy chủ web",
      "Yêu cầu người dùng tự nhập khóa giải mã cho từng câu lệnh SELECT",
      "Chỉ mã hóa các file log kiểm toán"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Nguyên văn mục 6.3 giáo trình: TDE tự động mã hóa từng khối dữ liệu khi ghi xuống ổ đĩa CSDL và tự động giải mã khi đọc ra, hoàn toàn trong suốt với người dùng.",
    "answer": 0,
    "topic": "Mã hóa CSDL (Ứng dụng, DBMS, TDE & Lưu trữ)",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 335,
    "chapter": "Chương 6",
    "chapterNo": 6,
    "number": 15,
    "code": "C6-15",
    "question": "Những hệ quản trị cơ sở dữ liệu nào sau đây hỗ trợ công nghệ TDE?",
    "options": [
      "Microsoft SQL Server",
      "Oracle Database Server",
      "MySQL",
      "IBM DB2"
    ],
    "answers": [
      0,
      1,
      2,
      3
    ],
    "multi": true,
    "explanation": "Theo mục 6.3 giáo trình, TDE được hỗ trợ bởi nhiều DBMS lớn gồm MS SQL Server, Oracle Database Server, MySQL và IBM DB2.",
    "answer": 0,
    "topic": "Mã hóa CSDL (Ứng dụng, DBMS, TDE & Lưu trữ)",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 336,
    "chapter": "Chương 6",
    "chapterNo": 6,
    "number": 16,
    "code": "C6-16",
    "question": "Ưu điểm nổi bật nhất của công nghệ TDE (Transparent Data Encryption) là gì?",
    "options": [
      "Không làm tăng tải CPU của máy chủ CSDL",
      "Hoàn toàn trong suốt với người dùng và ứng dụng",
      "Ngăn chặn được cả người dùng hợp pháp hoặc tin tặc đã có quyền truy cập vào CSDL trích xuất dữ liệu",
      "Thay thế hoàn toàn cho cơ chế phân quyền"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Ưu điểm lớn nhất của TDE là hoàn toàn trong suốt với người dùng/ứng dụng (không cần sửa mã nguồn ứng dụng).",
    "answer": 1,
    "topic": "Mã hóa CSDL (Ứng dụng, DBMS, TDE & Lưu trữ)",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 337,
    "chapter": "Chương 6",
    "chapterNo": 6,
    "number": 17,
    "code": "C6-17",
    "question": "Nhược điểm lớn của công nghệ TDE là gì?",
    "options": [
      "Làm tăng tải máy chủ cơ sở dữ liệu",
      "Nếu người dùng hoặc tin tặc có thể truy cập hợp lệ vào CSDL, hắn vẫn có thể trích xuất dữ liệu theo cách thông thường (TDE không chống được đánh cắp qua truy vấn hợp lệ)",
      "Bắt buộc phải viết lại toàn bộ các câu lệnh SQL",
      "Không hoạt động trên hệ điều hành Windows"
    ],
    "answers": [
      0,
      1
    ],
    "multi": true,
    "explanation": "Nguyên văn slide 6.3 Chương 6: TDE làm tăng tải máy chủ CSDL và không bảo vệ được dữ liệu nếu tin tặc đã có quyền truy cập vào CSDL để truy vấn bình thường.",
    "answer": 0,
    "topic": "Mã hóa CSDL (Ứng dụng, DBMS, TDE & Lưu trữ)",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 338,
    "chapter": "Chương 6",
    "chapterNo": 6,
    "number": 18,
    "code": "C6-18",
    "question": "Khi sử dụng thiết bị lưu trữ đặc biệt (HDD, RAID) có hỗ trợ sẵn mã hóa phần cứng để lưu CSDL, nhược điểm chính giống với TDE là gì?",
    "options": [
      "Không thể sao lưu dữ liệu ra bên ngoài",
      "Nếu người dùng hoặc tin tặc truy cập được vào CSDL thì vẫn trích xuất được dữ liệu theo cách thông thường",
      "Dữ liệu bị mất khi khởi động lại máy chủ",
      "Chỉ hỗ trợ bảng dữ liệu dưới 1 GB"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Nguyên văn slide 6.3 Chương 6: mã hóa ở tầng thiết bị lưu trữ chỉ chống mất cắp ổ đĩa vật lý; nếu tin tặc truy cập được qua DBMS thì dữ liệu vẫn tự động giải mã và bị trích xuất bình thường.",
    "answer": 1,
    "topic": "Mã hóa CSDL (Ứng dụng, DBMS, TDE & Lưu trữ)",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 339,
    "chapter": "Chương 6",
    "chapterNo": 6,
    "number": 19,
    "code": "C6-19",
    "question": "Vì sao cần mã hóa chuỗi kết nối cơ sở dữ liệu (Database Connection String) trong các file cấu hình ứng dụng?",
    "options": [
      "Để tăng tốc độ truy vấn SQL",
      "Vì chuỗi kết nối thường lưu dạng văn bản rõ chứa thông tin nhạy cảm như địa chỉ IP máy chủ, tên truy cập và mật khẩu CSDL",
      "Vì DBMS không đọc được chuỗi kết nối dạng văn bản rõ",
      "Để giảm kích thước file cấu hình"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Nguyên văn mục 6.4 giáo trình: hầu hết chuỗi kết nối lưu dạng text chứa IP server, UID, PWD nên rất dễ bị tin tặc lạm dụng nếu không mã hóa.",
    "answer": 1,
    "topic": "Mã hóa CSDL (Ứng dụng, DBMS, TDE & Lưu trữ)",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 340,
    "chapter": "Chương 6",
    "chapterNo": 6,
    "number": 20,
    "code": "C6-20",
    "question": "Nhiệm vụ chính của Tường lửa cơ sở dữ liệu (Database Firewall) đặt giữa người dùng/ứng dụng và máy chủ CSDL là gì?",
    "options": [
      "Tự động sao lưu cơ sở dữ liệu hàng ngày",
      "Giám sát, phân tích các câu lệnh SQL gửi đến CSDL dựa trên tập luật/chính sách; chuyển tiếp lệnh hợp lệ và ngăn chặn/cảnh báo/ghi log lệnh độc hại",
      "Thay thế hoàn toàn hệ quản trị cơ sở dữ liệu",
      "Cấp phát địa chỉ IP cho máy khách"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Nguyên văn mục 6.4 giáo trình: Tường lửa CSDL lọc các truy vấn dựa trên tập luật/chính sách, cho qua lệnh hợp lệ và chặn/cảnh báo/ghi log các lệnh độc hại.",
    "answer": 1,
    "topic": "Chuỗi kết nối, Tường lửa CSDL, MySQL/Oracle & MiCORE",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 341,
    "chapter": "Chương 6",
    "chapterNo": 6,
    "number": 21,
    "code": "C6-21",
    "question": "Mô hình bảo mật của MySQL (mục 6.5.2.2 giáo trình) gồm 4 nhóm biện pháp chính nào?",
    "options": [
      "Authentication (Xác thực), Authorization (Trao quyền), Encryption (Mã hóa), Firewall & Auditing (Tường lửa và kiểm toán)",
      "Authentication, Backup, Recovery, Replication",
      "Network, Host, Application, Browser",
      "Governance, Construction, Verification, Deployment"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Nguyên văn mục 6.5.2.2 giáo trình: Mô hình bảo mật của MySQL gồm 4 nhóm: Authentication, Authorization, Encryption và Firewall & Auditing.",
    "answer": 0,
    "topic": "Mã hóa CSDL (Ứng dụng, DBMS, TDE & Lưu trữ)",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 342,
    "chapter": "Chương 6",
    "chapterNo": 6,
    "number": 22,
    "code": "C6-22",
    "question": "MySQL hỗ trợ những phương pháp xác thực người dùng nào?",
    "options": [
      "Xác thực dựa trên hệ điều hành (Windows Active Directory, Linux/LDAP)",
      "Xác thực cung cấp bởi bản thân MySQL",
      "Xác thực Custom (phương pháp riêng/đặc thù)",
      "Chỉ hỗ trợ duy nhất xác thực bằng vân tay"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "multi": true,
    "explanation": "Theo mục 6.5.2.2 giáo trình, MySQL hỗ trợ xác thực qua HĐH (AD/LDAP), xác thực nội tại của MySQL và xác thực Custom.",
    "answer": 0,
    "topic": "Chuỗi kết nối, Tường lửa CSDL, MySQL/Oracle & MiCORE",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 343,
    "chapter": "Chương 6",
    "chapterNo": 6,
    "number": 23,
    "code": "C6-23",
    "question": "Trong mô hình bảo mật của MySQL, nhóm 'Encryption (Mã hóa)' hỗ trợ các cơ chế nào?",
    "options": [
      "SSL/TLS",
      "Public Key và Private Key (Khóa công khai / khóa bí mật)",
      "Digital Signatures (Chữ ký số) và TDE",
      "Chỉ hỗ trợ mã hóa Base64"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "multi": true,
    "explanation": "Theo slide 6.5.3 và giáo trình mục 6.5.2.2, MySQL hỗ trợ SSL/TLS, mã hóa khóa bí mật/công khai, chữ ký số và TDE.",
    "answer": 0,
    "topic": "Mã hóa CSDL (Ứng dụng, DBMS, TDE & Lưu trữ)",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 344,
    "chapter": "Chương 6",
    "chapterNo": 6,
    "number": 24,
    "code": "C6-24",
    "question": "Trong hệ sinh thái bảo mật của Oracle, công cụ `Oracle Data Masking` dùng để làm gì?",
    "options": [
      "Mã hóa toàn bộ file sao lưu đẩy lên đám mây",
      "Đặt mặt nạ che dữ liệu nhạy cảm (như mức lương) trong môi trường phát triển/kiểm thử để giảm nguy cơ rò rỉ dữ liệu từ nhóm phát triển",
      "Ngăn chặn tấn công DoS ở lớp mạng",
      "Tự động vá lỗi hệ điều hành"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Nguyên văn mục 6.5 giáo trình (Hình 6.19): Oracle Data Masking che (mask) dữ liệu nhạy cảm trong môi trường phát triển để giảm nguy cơ rò rỉ.",
    "answer": 1,
    "topic": "Mã hóa CSDL (Ứng dụng, DBMS, TDE & Lưu trữ)",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 345,
    "chapter": "Chương 6",
    "chapterNo": 6,
    "number": 25,
    "code": "C6-25",
    "question": "Cơ chế `Oracle Database Vault` giải quyết bài toán bảo mật nào?",
    "options": [
      "Tăng tốc độ ghi đĩa cho CSDL",
      "Phân tách nhiệm vụ và điều khiển nhằm hạn chế quyền truy cập của người dùng đặc quyền (kể cả DBA cũng không xem được dữ liệu tài chính nhạy cảm)",
      "Tạo mật khẩu ngẫu nhiên cho người dùng web",
      "Tự động chuyển đổi câu lệnh SQL thành thủ tục"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Nguyên văn giáo trình (Hình 6.20): Oracle Database Vault phân tách nhiệm vụ để hạn chế quyền truy cập dữ liệu nhạy cảm ngay cả với người quản trị CSDL (DBA).",
    "answer": 1,
    "topic": "Chuỗi kết nối, Tường lửa CSDL, MySQL/Oracle & MiCORE",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 346,
    "chapter": "Chương 6",
    "chapterNo": 6,
    "number": 26,
    "code": "C6-26",
    "question": "Mô hình `Oracle Secure Backup` thực hiện chức năng gì?",
    "options": [
      "Mã hóa dữ liệu sao lưu và lưu ra băng từ hoặc đẩy lên đám mây",
      "Kiểm tra lỗ hổng XSS trên giao diện web",
      "Lọc gói tin tường lửa lớp mạng",
      "Che giấu địa chỉ IP máy chủ CSDL"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Nguyên văn giáo trình (Hình 6.18): Oracle Secure Backup mã hóa dữ liệu sao lưu trước khi lưu ra băng từ hoặc đẩy lên đám mây.",
    "answer": 0,
    "topic": "Mã hóa CSDL (Ứng dụng, DBMS, TDE & Lưu trữ)",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 347,
    "chapter": "Chương 6",
    "chapterNo": 6,
    "number": 27,
    "code": "C6-27",
    "question": "Trong các giải pháp bảo mật hạ tầng dữ liệu trọng yếu được giới thiệu ở Chương 6, `IBM Guardium` là mô hình đại diện cho giải pháp gì?",
    "options": [
      "Giải pháp bảo mật và giám sát hạ tầng dữ liệu trọng yếu",
      "Phần mềm trình duyệt web an toàn",
      "Hệ điều hành nguồn mở cho máy chủ web",
      "Công cụ tạo biểu thức chính quy chống XSS"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Hình 6.23 giáo trình giới thiệu IBM Guardium là mô hình thực hiện bảo mật hạ tầng dữ liệu trọng yếu.",
    "answer": 0,
    "topic": "Xác thực, Phân quyền (GRANT/DENY/REVOKE) & Mật khẩu",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 348,
    "chapter": "Chương 6",
    "chapterNo": 6,
    "number": 28,
    "code": "C6-28",
    "question": "Theo quy trình kiểm tra, đánh giá bảo mật CSDL của MiCORE Solutions (mục 6.6.2), bước `Database user accounts` kiểm tra những nội dung nào?",
    "options": [
      "Các tài khoản ngầm định không sử dụng đã được vô hiệu hóa chưa",
      "Các tài khoản dùng mật khẩu ngầm định từ nhà cung cấp",
      "Các vai trò, đặc quyền trong kiểm soát truy cập và hồ sơ người dùng",
      "Tốc độ đường truyền Internet của công ty"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "multi": true,
    "explanation": "Theo mục 6.6.2 giáo trình, kiểm tra tài khoản CSDL gồm rà soát tài khoản ngầm định, mật khẩu ngầm định, vai trò/đặc quyền, tuân thủ chính sách tài khoản và quản trị hồ sơ người dùng.",
    "answer": 0,
    "topic": "Chuỗi kết nối, Tường lửa CSDL, MySQL/Oracle & MiCORE",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 349,
    "chapter": "Chương 6",
    "chapterNo": 6,
    "number": 29,
    "code": "C6-29",
    "question": "Bước `Password policies` trong đánh giá bảo mật CSDL của MiCORE Solutions kiểm tra các thuộc tính nào của mật khẩu?",
    "options": [
      "Lịch sử mật khẩu (history)",
      "Độ dài mật khẩu (length)",
      "Tuổi thọ mật khẩu (age/lifetime) và khóa mật khẩu (lockout)",
      "Ngôn ngữ lập trình viết ứng dụng web"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "multi": true,
    "explanation": "Nguyên văn mục 6.6.2 giáo trình: kiểm tra chính sách mật khẩu mạnh và các thuộc tính gồm lịch sử, độ dài, tuổi thọ và khóa mật khẩu.",
    "answer": 0,
    "topic": "Chuỗi kết nối, Tường lửa CSDL, MySQL/Oracle & MiCORE",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 350,
    "chapter": "Chương 6",
    "chapterNo": 6,
    "number": 30,
    "code": "C6-30",
    "question": "Ngoài tài khoản người dùng và chính sách mật khẩu, quy trình đánh giá bảo mật CSDL của MiCORE Solutions còn kiểm tra các hạng mục nào?",
    "options": [
      "Thủ tục kiểm toán CSDL (Database auditing procedures) và Thủ tục vận hành (Operational procedures)",
      "Di chuyển và làm mới dữ liệu (Data migration and refresh)",
      "Cấu hình CSDL (Database configuration), Bản vá bảo mật (Security patches) và Kiểm soát truy cập (Access control)",
      "Thiết kế giao diện CSS của trang chủ website"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "multi": true,
    "explanation": "Theo mục 6.6.2 giáo trình, 6 hạng mục còn lại của MiCORE Solutions là auditing procedures, operational procedures, data migration/refresh, database configuration, security patches và access control.",
    "answer": 0,
    "topic": "Chuỗi kết nối, Tường lửa CSDL, MySQL/Oracle & MiCORE",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 351,
    "chapter": "Chương 7",
    "chapterNo": 7,
    "number": 1,
    "code": "C7-01",
    "question": "Vai trò chính của sao lưu (Database backup) và khôi phục dự phòng CSDL (Database recovery) là gì?",
    "options": [
      "Đảm bảo tính bí mật và ẩn danh cho người dùng",
      "Chủ động đối phó sự cố nhằm đảm bảo tính sẵn dùng (Availability) và tính toàn vẹn (Integrity) của CSDL",
      "Ngăn chặn trực tiếp tấn công XSS và CSRF",
      "Tăng tốc độ thực thi câu lệnh SQL"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Nguyên văn slide 7.1.1 Chương 7: Sao lưu và khôi phục là khâu chủ động đối phó sự cố nhằm đảm bảo tính sẵn dùng và toàn vẹn cho CSDL.",
    "answer": 1,
    "topic": "Các dạng Sao lưu & 3 Mô hình Khôi phục CSDL",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 352,
    "chapter": "Chương 7",
    "chapterNo": 7,
    "number": 2,
    "code": "C7-02",
    "question": "Khi lập lịch chu kỳ sao lưu CSDL định kỳ, người quản trị cần cân nhắc các yếu tố nào?",
    "options": [
      "Yêu cầu đảm bảo an toàn dữ liệu",
      "Khả năng lưu trữ của phương tiện sao lưu dữ liệu",
      "Tải lên hệ thống khi thực hiện sao lưu",
      "Kết hợp giữa sao lưu tại chỗ (on-site) và sao lưu ngoài hiện trường (off-site)"
    ],
    "answers": [
      0,
      1,
      2,
      3
    ],
    "multi": true,
    "explanation": "Theo slide 7.1.1 Chương 7, cả 4 yếu tố trên đều cần được xem xét khi xây dựng chu kỳ và chiến lược sao lưu CSDL.",
    "answer": 0,
    "topic": "Các dạng Sao lưu & 3 Mô hình Khôi phục CSDL",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 353,
    "chapter": "Chương 7",
    "chapterNo": 7,
    "number": 3,
    "code": "C7-03",
    "question": "Các sự cố phương tiện lưu trữ (Media failures) đối với CSDL bao gồm những hỏng hóc nào?",
    "options": [
      "Hỏng hóc đĩa cứng, hệ thống RAID, băng từ hoặc phương tiện lưu trữ khác",
      "Người dùng nhập sai mật khẩu 3 lần",
      "Lỗi câu lệnh CSS trên trình duyệt",
      "Lỗi cấu hình DNSSEC"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Nguyên văn slide 7.1.1 Chương 7: Media failures gồm các hỏng hóc đối với đĩa cứng, RAID, băng từ hoặc thiết bị lưu trữ khác, có thể làm hỏng/mất một phần hoặc toàn bộ CSDL.",
    "answer": 0,
    "topic": "Các dạng Sao lưu & 3 Mô hình Khôi phục CSDL",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 354,
    "chapter": "Chương 7",
    "chapterNo": 7,
    "number": 4,
    "code": "C7-04",
    "question": "Trong SQL Server, 3 dạng sao lưu cơ bản (mục 7.1.2) bao gồm:",
    "options": [
      "Sao lưu CSDL (Database backup), Sao lưu log giao dịch (Transaction log backup) và Sao lưu các files (File backup)",
      "Sao lưu hệ điều hành, Sao lưu trình duyệt và Sao lưu tường lửa",
      "Sao lưu mật khẩu, Sao lưu cookie và Sao lưu session",
      "Sao lưu bảng, Sao lưu cột và Sao lưu khóa ngoại"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Nguyên văn slide 7.1.2 Chương 7: 3 dạng sao lưu trong SQL Server là Database backup, Transaction log backup và File backup.",
    "answer": 0,
    "topic": "Các dạng Sao lưu & 3 Mô hình Khôi phục CSDL",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 355,
    "chapter": "Chương 7",
    "chapterNo": 7,
    "number": 5,
    "code": "C7-05",
    "question": "Đặc điểm của 'Sao lưu toàn bộ' (Full backup) là gì?",
    "options": [
      "Chỉ sao lưu phần dữ liệu thay đổi kể từ lần sao lưu gần nhất",
      "Sao lưu toàn bộ dữ liệu tại thời điểm CSDL đang hoạt động; thường dùng ở lần sao lưu đầu tiên nhưng tốn nhiều thời gian và dung lượng đĩa",
      "Không thể dùng để khôi phục CSDL độc lập",
      "Chỉ sao lưu file log giao dịch"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Theo slide 7.1.2 Chương 7, Full backup sao lưu toàn bộ dữ liệu tại thời điểm chạy, thường dùng đầu tiên, nhược điểm là tốn nhiều thời gian và dung lượng lưu trữ.",
    "answer": 1,
    "topic": "Các dạng Sao lưu & 3 Mô hình Khôi phục CSDL",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 356,
    "chapter": "Chương 7",
    "chapterNo": 7,
    "number": 6,
    "code": "C7-06",
    "question": "Ưu điểm và nhược điểm của 'Sao lưu phần thay đổi' (Incremental/Differential backup) so với Full backup là gì?",
    "options": [
      "Ưu điểm: thời gian sao lưu ngắn, tốn ít dung lượng đĩa; Nhược điểm: thời gian khôi phục có thể dài hơn",
      "Ưu điểm: thời gian khôi phục nhanh nhất; Nhược điểm: tốn dung lượng đĩa gấp đôi Full backup",
      "Ưu điểm: không cần bản Full backup trước đó; Nhược điểm: không hỗ trợ khôi phục dữ liệu",
      "Không có ưu điểm nào so với Full backup"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Nguyên văn slide 7.1.2 Chương 7: Sao lưu phần thay đổi nhanh và ít tốn đĩa hơn, nhưng khôi phục có thể lâu hơn vì một dòng dữ liệu có thể được cập nhật nhiều lần qua các bản sao lưu.",
    "answer": 0,
    "topic": "Các dạng Sao lưu & 3 Mô hình Khôi phục CSDL",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 357,
    "chapter": "Chương 7",
    "chapterNo": 7,
    "number": 7,
    "code": "C7-07",
    "question": "Tại sao cần sao lưu file log giao dịch (Transaction log backup) định kỳ kèm theo sao lưu CSDL?",
    "options": [
      "Hỗ trợ khả năng khôi phục theo thời điểm (point-in-time recovery)",
      "Khống chế kích thước của file log giao dịch",
      "Thay thế hoàn toàn cho mật khẩu đăng nhập CSDL",
      "Mã hóa toàn bộ bảng dữ liệu"
    ],
    "answers": [
      0,
      1
    ],
    "multi": true,
    "explanation": "Nguyên văn slide 7.1.2 Chương 7: sao lưu log giao dịch định kỳ giúp hỗ trợ khôi phục theo thời điểm và khống chế/cắt gọn kích thước file log.",
    "answer": 0,
    "topic": "Các dạng Sao lưu & 3 Mô hình Khôi phục CSDL",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 358,
    "chapter": "Chương 7",
    "chapterNo": 7,
    "number": 8,
    "code": "C7-08",
    "question": "Sao lưu file (File backup) hỗ trợ 3 kiểu sao lưu nào?",
    "options": [
      "Full (toàn bộ), Partial (một phần) và Differential (phần thay đổi)",
      "Simple, Full và Bulk_log",
      "Basic, Digest và SSO",
      "On-site, Off-site và Cloud"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Nguyên văn slide 7.1.2 Chương 7: File backup hỗ trợ 3 kiểu: Full, Partial và Differential (áp dụng được với cả Full và Partial).",
    "answer": 0,
    "topic": "Các dạng Sao lưu & 3 Mô hình Khôi phục CSDL",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 359,
    "chapter": "Chương 7",
    "chapterNo": 7,
    "number": 9,
    "code": "C7-09",
    "question": "Microsoft SQL Server hỗ trợ 3 mô hình khôi phục (Recovery models) nào?",
    "options": [
      "Simple (Đơn giản), Full (Đầy đủ) và Bulk_log (Log theo khối)",
      "Full, Incremental và Differential",
      "Basic, Digest và Integrated",
      "DAC, MAC và RBAC"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Nguyên văn mục 7.1.2.2 giáo trình: SQL Server hỗ trợ 3 mô hình khôi phục là Simple, Full và Bulk_log.",
    "answer": 0,
    "topic": "Các dạng Sao lưu & 3 Mô hình Khôi phục CSDL",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 360,
    "chapter": "Chương 7",
    "chapterNo": 7,
    "number": 10,
    "code": "C7-10",
    "question": "Đặc điểm của mô hình khôi phục `Simple` (Đơn giản) trong SQL Server là gì?",
    "options": [
      "Ghi log đầy đủ tất cả các thao tác và hỗ trợ khôi phục theo thời điểm",
      "Chỉ ghi log tối thiểu, KHÔNG hỗ trợ sao lưu log, KHÔNG hỗ trợ khôi phục theo trang và theo thời điểm",
      "Hỗ trợ đầy đủ sao lưu log giao dịch như mô hình Full",
      "Bắt buộc phải dùng cho mọi hệ thống ngân hàng"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Nguyên văn mục 7.1.2.2 giáo trình: Mô hình Simple chỉ tạo log tối thiểu nên không hỗ trợ sao lưu log, không hỗ trợ khôi phục theo trang và theo thời điểm (chỉ hỗ trợ khôi phục file thứ cấp chỉ đọc).",
    "answer": 1,
    "topic": "Các dạng Sao lưu & 3 Mô hình Khôi phục CSDL",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 361,
    "chapter": "Chương 7",
    "chapterNo": 7,
    "number": 11,
    "code": "C7-11",
    "question": "Đặc điểm của mô hình khôi phục `Full` (Đầy đủ) trong SQL Server là gì?",
    "options": [
      "Tất cả các thao tác đều được ghi log đầy đủ",
      "Hỗ trợ sao lưu log giao dịch",
      "Hỗ trợ khôi phục theo thời điểm, theo trang và theo file",
      "Không hỗ trợ khôi phục dữ liệu khi hỏng đĩa"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "multi": true,
    "explanation": "Nguyên văn slide 7.1.2 Chương 7: Mô hình Full ghi log đầy đủ mọi thao tác, hỗ trợ sao lưu log và khôi phục theo thời điểm, theo trang, theo file.",
    "answer": 0,
    "topic": "Các dạng Sao lưu & 3 Mô hình Khôi phục CSDL",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 362,
    "chapter": "Chương 7",
    "chapterNo": 7,
    "number": 12,
    "code": "C7-12",
    "question": "Điểm hạn chế của mô hình khôi phục `Bulk_log` (Log theo khối) so với mô hình `Full` là gì?",
    "options": [
      "Không hỗ trợ sao lưu log giao dịch",
      "Không hỗ trợ khôi phục theo thời điểm khi có các thao tác theo mẻ được ghi log tối thiểu",
      "Không thể sao lưu toàn bộ CSDL",
      "Tốc độ xử lý các thao tác theo mẻ chậm hơn rất nhiều"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Nguyên văn slide 7.1.2 Chương 7: Bulk_log hoạt động tương tự Full nhưng một số thao tác theo mẻ được log tối thiểu, do đó không hỗ trợ khôi phục theo thời điểm tại các đoạn log tối thiểu đó.",
    "answer": 1,
    "topic": "Các dạng Sao lưu & 3 Mô hình Khôi phục CSDL",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 363,
    "chapter": "Chương 7",
    "chapterNo": 7,
    "number": 13,
    "code": "C7-13",
    "question": "Các biện pháp đảm bảo an toàn cho dữ liệu sao lưu (mục 7.1.3) bao gồm:",
    "options": [
      "Mã hóa file sao lưu",
      "Mã hóa đường truyền dữ liệu từ hệ thống nguồn đến hệ thống lưu trữ file sao lưu",
      "Sử dụng nhân viên có thể tin cậy khi cần vận chuyển vật lý thiết bị chứa bản sao lưu (ổ đĩa, băng từ)",
      "Lưu file sao lưu công khai trong thư mục gốc của máy chủ web để tiện tải về"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "multi": true,
    "explanation": "Theo giáo trình Chương 7, a, b, c là các biện pháp bảo vệ an toàn dữ liệu sao lưu (lưu công khai trên web server gây rò rỉ nghiêm trọng).",
    "answer": 0,
    "topic": "Các dạng Sao lưu & 3 Mô hình Khôi phục CSDL",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 364,
    "chapter": "Chương 7",
    "chapterNo": 7,
    "number": 14,
    "code": "C7-14",
    "question": "Khôi phục dự phòng CSDL có thể được thực hiện dựa trên các dạng file sao lưu nào (mục 7.1.4)?",
    "options": [
      "Bản sao lưu toàn bộ CSDL",
      "File sao lưu CSDL (File backup)",
      "File log giao dịch CSDL (Transaction log backup)",
      "File cookie của trình duyệt"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "multi": true,
    "explanation": "Nguyên văn mục 7.1.4 giáo trình: khôi phục dự phòng sử dụng bản sao lưu toàn bộ CSDL, file sao lưu CSDL và file log giao dịch CSDL.",
    "answer": 0,
    "topic": "Các dạng Sao lưu & 3 Mô hình Khôi phục CSDL",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 365,
    "chapter": "Chương 7",
    "chapterNo": 7,
    "number": 15,
    "code": "C7-15",
    "question": "Sau khi quá trình khôi phục CSDL báo thành công, bước quan trọng tiếp theo cần thực hiện là gì?",
    "options": [
      "Xóa ngay toàn bộ các bản sao lưu cũ",
      "Thực hiện kiểm tra sau khôi phục để đảm bảo dữ liệu được khôi phục đầy đủ và chính xác",
      "Tắt tính năng ghi log giao dịch",
      "Khởi động lại tường lửa mạng"
    ],
    "answers": [
      1
    ],
    "multi": false,
    "explanation": "Nguyên văn mục 7.1.4 giáo trình: 'Sau quá trình khôi phục thành công, cần kiểm tra sau khôi phục để đảm bảo dữ liệu được khôi phục đầy đủ, chính xác.'",
    "answer": 1,
    "topic": "Các dạng Sao lưu & 3 Mô hình Khôi phục CSDL",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 366,
    "chapter": "Chương 7",
    "chapterNo": 7,
    "number": 16,
    "code": "C7-16",
    "question": "Kiểm toán cơ sở dữ liệu (Database auditing) giúp trả lời câu hỏi cốt lõi nào?",
    "options": [
      "Ai đã thực hiện cái gì trên dữ liệu nào, vào khi nào và bằng cách nào? (Who, what, which, when, how)",
      "Cơ sở dữ liệu có bao nhiêu bảng và tốc độ truy vấn bao nhiêu mili-giây?",
      "Người dùng sử dụng trình duyệt web phiên bản nào?",
      "Chi phí mua bản quyền DBMS là bao nhiêu?"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Nguyên văn mục 7.2.1 giáo trình: Kiểm toán CSDL giúp trả lời 'Ai đã thực hiện cái gì trên dữ liệu nào, vào khi nào và bằng cách nào?'.",
    "answer": 0,
    "topic": "An toàn bản sao lưu & 7 dạng Kiểm toán CSDL",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 367,
    "chapter": "Chương 7",
    "chapterNo": 7,
    "number": 17,
    "code": "C7-17",
    "question": "Mối quan hệ giữa 'Giám sát' và 'Kiểm toán cơ sở dữ liệu' là gì?",
    "options": [
      "Giám sát là khâu bắt buộc nhằm thu thập dữ liệu thường xuyên trong suốt quá trình hoạt động để phục vụ việc phân tích, kiểm toán định kỳ",
      "Có kiểm toán thì không cần giám sát",
      "Giám sát chỉ thực hiện sau khi hệ thống đã bị tấn công",
      "Hai hoạt động hoàn toàn độc lập và không liên quan nhau"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Nguyên văn mục 7.2.1 giáo trình: giám sát là khâu bắt buộc thực hiện thường xuyên để thu thập dữ liệu cho việc xem xét, phân tích kiểm toán định kỳ.",
    "answer": 0,
    "topic": "An toàn bản sao lưu & 7 dạng Kiểm toán CSDL",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 368,
    "chapter": "Chương 7",
    "chapterNo": 7,
    "number": 18,
    "code": "C7-18",
    "question": "So sánh mô hình kiểm toán 'tại chỗ' (dùng tính năng sẵn có của DBMS) và mô hình kiểm toán 'tập trung độc lập', phát biểu nào đúng?",
    "options": [
      "Mô hình tại chỗ chỉ phù hợp hệ thống đơn lẻ, cỡ nhỏ/vừa do tính năng hạn chế và độ an toàn thấp; hệ thống lớn cần hệ thống kiểm toán độc lập, tập trung để giảm ảnh hưởng đến máy chủ CSDL",
      "Mô hình tại chỗ an toàn hơn tuyệt đối so với mô hình tập trung",
      "Mô hình tập trung làm tăng nặng tải xử lý lên máy chủ CSDL hơn mô hình tại chỗ",
      "Hệ thống lớn bắt buộc chỉ dùng tính năng log mặc định trên từng máy chủ CSDL"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Theo mục 7.2.1 giáo trình, hệ thống lớn/nhiều máy chủ CSDL cần hệ thống kiểm toán tập trung độc lập để tăng an toàn và giảm ảnh hưởng hiệu năng lên DBMS.",
    "answer": 0,
    "topic": "An toàn bản sao lưu & 7 dạng Kiểm toán CSDL",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 369,
    "chapter": "Chương 7",
    "chapterNo": 7,
    "number": 19,
    "code": "C7-19",
    "question": "7 dạng nội dung kiểm toán CSDL thường dùng (mục 7.2.2) bao gồm những nội dung nào sau đây?",
    "options": [
      "Kiểm toán đăng nhập/đăng xuất và Kiểm toán nguồn sử dụng CSDL",
      "Kiểm toán hoạt động DDL và Kiểm toán lỗi CSDL",
      "Kiểm toán thay đổi mã nguồn thủ tục/hàm/trigger và Kiểm toán thay đổi đặc quyền/thông tin truy cập",
      "Kiểm toán việc thay đổi các dữ liệu nhạy cảm"
    ],
    "answers": [
      0,
      1,
      2,
      3
    ],
    "multi": true,
    "explanation": "Cả 4 nhóm trên gộp đủ đúng 7 dạng kiểm toán CSDL được trình bày tại mục 7.2.2 giáo trình và slide Chương 7.",
    "answer": 0,
    "topic": "An toàn bản sao lưu & 7 dạng Kiểm toán CSDL",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 370,
    "chapter": "Chương 7",
    "chapterNo": 7,
    "number": 20,
    "code": "C7-20",
    "question": "Trong 'Kiểm toán đăng nhập/đăng xuất CSDL', các thông tin cần thu thập bao gồm:",
    "options": [
      "Username và Địa chỉ IP của client",
      "Tên ứng dụng client",
      "Thời gian và Trạng thái (thành công/thất bại)",
      "Toàn bộ mật khẩu dạng rõ của người dùng"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "multi": true,
    "explanation": "Theo slide 7.2.2 Chương 7, 5 thông tin cần thu thập gồm: Username, IP client, Tên ứng dụng client, Thời gian và Trạng thái (không bao giờ ghi mật khẩu dạng rõ vào log).",
    "answer": 0,
    "topic": "An toàn bản sao lưu & 7 dạng Kiểm toán CSDL",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 371,
    "chapter": "Chương 7",
    "chapterNo": 7,
    "number": 21,
    "code": "C7-21",
    "question": "Kiểm toán hoạt động `DDL` (Data Description/Definition Language) nhằm giám sát sự kiện gì?",
    "options": [
      "Việc thay đổi lược đồ (schema) hoặc cấu trúc các bảng trong CSDL",
      "Việc người dùng đăng nhập sai mật khẩu",
      "Việc sao lưu file lên đám mây",
      "Việc truy vấn SELECT thông thường"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Nguyên văn mục 7.2.2 giáo trình: Kiểm toán hoạt động DDL giám sát việc thay đổi lược đồ (schema) hoặc cấu trúc các bảng vì chúng ảnh hưởng lớn đến vận hành và hiệu năng CSDL.",
    "answer": 0,
    "topic": "An toàn bản sao lưu & 7 dạng Kiểm toán CSDL",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 372,
    "chapter": "Chương 7",
    "chapterNo": 7,
    "number": 22,
    "code": "C7-22",
    "question": "Mục đích quan trọng của 'Kiểm toán lỗi cơ sở dữ liệu' là gì?",
    "options": [
      "Phân tích, phát hiện sớm các lỗ hổng hoặc nỗ lực dò tìm/tấn công CSDL (như tin tặc chèn ký tự đặc biệt gây lỗi SQL để dò lỗ hổng SQLi)",
      "Tự động sửa lỗi cú pháp cho lập trình viên",
      "Xóa các bảng dữ liệu bị lỗi",
      "Che giấu hoàn toàn lỗi khỏi người quản trị"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Theo mục 7.2.2 giáo trình, phân tích log lỗi CSDL giúp phát hiện hành vi tin tặc cố tình chèn ký tự đặc biệt gây lỗi cú pháp nhằm dò tìm lỗ hổng SQL Injection.",
    "answer": 0,
    "topic": "An toàn bản sao lưu & 7 dạng Kiểm toán CSDL",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 373,
    "chapter": "Chương 7",
    "chapterNo": 7,
    "number": 23,
    "code": "C7-23",
    "question": "Trong 'Kiểm toán việc thay đổi các dữ liệu nhạy cảm', ngoài thông tin sự kiện, log kiểm toán cần lưu thêm gì và cần lưu ý rủi ro nào?",
    "options": [
      "Cần lưu cả bản ghi trước thay đổi và bản ghi sau thay đổi; cần cân nhắc chỉ bật khi thực sự cần vì có nguy cơ rò rỉ dữ liệu nhạy cảm qua log và phát sinh dung lượng rất lớn",
      "Chỉ cần lưu thời gian xảy ra sự kiện là đủ",
      "Nên bật kiểm toán toàn bộ mọi bảng trong CSDL để càng nhiều log càng tốt",
      "Không cần bảo vệ file log kiểm toán vì file log không chứa dữ liệu thật"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Nguyên văn mục 7.2.2 giáo trình: cần lưu bản ghi trước và sau thay đổi, đồng thời lưu ý nguy cơ rò rỉ dữ liệu nhạy cảm qua chính log kiểm toán và dung lượng log phát sinh lớn.",
    "answer": 0,
    "topic": "An toàn bản sao lưu & 7 dạng Kiểm toán CSDL",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 374,
    "chapter": "Chương 7",
    "chapterNo": 7,
    "number": 24,
    "code": "C7-24",
    "question": "Vì sao cần thực hiện 'Kiểm toán hệ thống kiểm toán' (mục 7.2.3)?",
    "options": [
      "Vì dữ liệu kiểm toán chứa nhiều thông tin nhạy cảm nên cần giám sát chính quá trình sử dụng và thay đổi dữ liệu kiểm toán đó",
      "Để tăng kích thước file log lên gấp đôi",
      "Để thay thế cho việc sao lưu CSDL",
      "Để cấp quyền xóa log cho người dùng thông thường"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Nguyên văn slide 7.2.3 Chương 7: Dữ liệu kiểm toán chứa nhiều thông tin nhạy cảm (và là mục tiêu xóa dấu vết của tin tặc) nên bản thân nó cũng phải được giám sát.",
    "answer": 0,
    "topic": "An toàn bản sao lưu & 7 dạng Kiểm toán CSDL",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 375,
    "chapter": "Chương 7",
    "chapterNo": 7,
    "number": 25,
    "code": "C7-25",
    "question": "Những công cụ nào sau đây được giới thiệu là công cụ giám sát và kiểm toán CSDL trong slide mục 7.2.4?",
    "options": [
      "ApexSQL Audit và Enforcive",
      "DB Audit và PowerBroker Auditor",
      "Zabbix",
      "SQLmap và Burp Suite"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "multi": true,
    "explanation": "Theo slide 7.2.4 Chương 7, 5 công cụ kiểm toán CSDL được liệt kê là ApexSQL Audit, Enforcive, DB Audit, PowerBroker Auditor và Zabbix (SQLmap là công cụ tấn công SQLi).",
    "answer": 0,
    "topic": "An toàn bản sao lưu & 7 dạng Kiểm toán CSDL",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 376,
    "chapter": "Chương 7",
    "chapterNo": 7,
    "number": 26,
    "code": "C7-26",
    "question": "Theo định nghĩa của Gartner (mục 7.3.1), Giám sát hoạt động cơ sở dữ liệu (`DAM` - Database Activity Monitoring) là gì?",
    "options": [
      "Tập các công cụ hỗ trợ nhận dạng và thông báo về các hành vi gian lận, bất hợp pháp hoặc không mong muốn đến CSDL, với ảnh hưởng tối thiểu đến hoạt động của hệ thống và người dùng",
      "Công cụ tự động nén và sao lưu CSDL ra băng từ",
      "Giao thức mã hóa đường truyền thay thế SSL/TLS",
      "Phần mềm thiết kế lược đồ quan hệ cho CSDL"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Nguyên văn mục 7.3.1 giáo trình theo định nghĩa của Gartner về DAM.",
    "answer": 0,
    "topic": "Công cụ kiểm toán, Hệ thống DAM & Thực hành tốt",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 377,
    "chapter": "Chương 7",
    "chapterNo": 7,
    "number": 27,
    "code": "C7-27",
    "question": "Các tính năng tối thiểu cần có của một hệ thống giám sát hoạt động cơ sở dữ liệu (DAM) bao gồm:",
    "options": [
      "Độc lập giám sát và kiểm toán tất cả hoạt động CSDL, kể cả hoạt động của người quản trị (DBA)",
      "Lưu trữ an toàn dữ liệu thu thập ra một máy chủ bên ngoài CSDL được giám sát",
      "Giám sát, tổng hợp, tương quan hoạt động từ nhiều DBMS và tạo cảnh báo vi phạm chính sách",
      "Yêu cầu cài đặt thêm nhiều trigger vào từng bảng trong CSDL được giám sát"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "multi": true,
    "explanation": "Theo mục 7.3.1 giáo trình, a, b, c là các tính năng tối thiểu của DAM (còn việc cài đối tượng/script vào trong CSDL nằm trong danh sách 'không nên làm').",
    "answer": 0,
    "topic": "Công cụ kiểm toán, Hệ thống DAM & Thực hành tốt",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 378,
    "chapter": "Chương 7",
    "chapterNo": 7,
    "number": 28,
    "code": "C7-28",
    "question": "Trong '5 điều nên làm' đối với giải pháp giám sát hoạt động CSDL (mục 7.3.2), mức tiêu thụ tài nguyên CPU và đĩa khuyến nghị của agent thu thập dữ liệu là bao nhiêu?",
    "options": [
      "Từ 1% đến 3%",
      "Từ 10% đến 20%",
      "Từ 25% đến 30%",
      "Trên 50%"
    ],
    "answers": [
      0
    ],
    "multi": false,
    "explanation": "Nguyên văn mục 7.3.2 giáo trình: 'Nên sử dụng giải pháp dựa trên agent để thu thập dữ liệu giám sát nhằm giảm thiểu ảnh hưởng đến hiệu năng... Mức tiêu thụ tài nguyên CPU và đĩa nên từ 1 đến 3%.'",
    "answer": 0,
    "topic": "Công cụ kiểm toán, Hệ thống DAM & Thực hành tốt",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 379,
    "chapter": "Chương 7",
    "chapterNo": 7,
    "number": 29,
    "code": "C7-29",
    "question": "Các mục thuộc '5 điều nên làm' trong giải pháp giám sát CSDL (mục 7.3.2) bao gồm:",
    "options": [
      "Giám sát liên tục theo thời gian thực lưu lượng SQL cục bộ (và tùy chọn lưu lượng SQL từ mạng)",
      "Phát hành thông báo khởi tạo TCP (TCP reset) cho phiên làm việc bị chặn tương tự mất kết nối mạng",
      "Tiêu thụ băng thông mạng tối thiểu và cung cấp giao diện đồ họa đơn nhất cho xử lý sự cố",
      "Khởi động lại máy chủ CSDL mỗi lần cập nhật luật giám sát"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "multi": true,
    "explanation": "Theo mục 7.3.2 giáo trình, a, b, c nằm trong 5 điều nên làm (không yêu cầu khởi động lại máy chủ nằm trong 5 điều không nên).",
    "answer": 0,
    "topic": "Công cụ kiểm toán, Hệ thống DAM & Thực hành tốt",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  },
  {
    "id": 380,
    "chapter": "Chương 7",
    "chapterNo": 7,
    "number": 30,
    "code": "C7-30",
    "question": "Các mục nào sau đây thuộc '5 điều KHÔNG NÊN làm' trong giải pháp giám sát hoạt động CSDL (mục 7.3.2)?",
    "options": [
      "Không yêu cầu cài đặt bất kỳ đối tượng, script nào trong CSDL giám sát",
      "Không thay đổi file cấu hình, tham số hay bản thân CSDL; không yêu cầu khởi động lại máy chủ (trừ trường hợp đặc biệt)",
      "Không yêu cầu tài khoản người dùng CSDL mới/có sẵn cho việc cài đặt, giám sát hay ngăn chặn",
      "Không ghi vào hệ thống file, trừ khi mất kết nối đến cổng mạng"
    ],
    "answers": [
      0,
      1,
      2,
      3
    ],
    "multi": true,
    "explanation": "Cả 4 phương án gộp đủ trọn vẹn 5 điều không nên làm được trình bày tại mục 7.3.2 giáo trình.",
    "answer": 0,
    "topic": "Công cụ kiểm toán, Hệ thống DAM & Thực hành tốt",
    "part": "Phần II: An toàn Cơ sở dữ liệu"
  }
];
