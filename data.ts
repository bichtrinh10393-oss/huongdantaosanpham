
import { Project } from './types';

export const projects: Project[] = [
  // Lớp 3
  {
    id: 'g3-p1',
    grade: 3,
    name: 'Hộp Đựng Bút Rực Rỡ',
    description: 'Tận dụng lõi giấy vệ sinh để làm một chiếc hộp đựng bút cực kỳ đáng yêu.',
    thumbnail: 'https://picsum.photos/seed/penholder/400/300',
    materials: [
      { name: 'Lõi giấy vệ sinh', isRecycled: true, icon: '🧻' },
      { name: 'Giấy màu', isRecycled: false, icon: '📄' },
      { name: 'Keo dán', isRecycled: false, icon: '🧴' },
      { name: 'Bút màu', isRecycled: false, icon: '🖍️' }
    ],
    safetyWarnings: [
      'Hãy cẩn thận khi dùng kéo cắt giấy bạn nhé!',
      'Khi dùng keo dán, hãy chú ý không để keo dính vào mắt.'
    ],
    steps: [
      { id: 1, text: 'Chuẩn bị lõi giấy vệ sinh sạch sẽ.', illustration: '🗑️' },
      { id: 2, text: 'Đo và cắt giấy màu vừa khít với chiều cao của lõi giấy.', isDangerous: true },
      { id: 3, text: 'Dán giấy màu xung quanh lõi giấy thật phẳng.', illustration: '✨' },
      { id: 4, text: 'Cắt một hình tròn từ bìa cứng và dán vào đáy để làm chân đế.', isDangerous: true },
      { id: 5, text: 'Trang trí thêm sticker hoặc vẽ hình em thích lên hộp bút.' }
    ]
  },
  {
    id: 'g3-p2',
    grade: 3,
    name: 'Thước Kẻ Thông Minh',
    description: 'Tự làm chiếc thước kẻ riêng của mình từ bìa các tông cứng.',
    thumbnail: 'https://picsum.photos/seed/ruler/400/300',
    materials: [
      { name: 'Bìa các tông phẳng', isRecycled: true, icon: '📦' },
      { name: 'Thước mẫu', isRecycled: false, icon: '📐' },
      { name: 'Bút mực đen', isRecycled: false, icon: '🖋️' }
    ],
    safetyWarnings: [
      'Cần vạch các vạch đo thật chính xác.',
      'Nhờ người lớn giúp nếu bìa quá cứng không cắt được.'
    ],
    steps: [
      { id: 1, text: 'Cắt một dải bìa các tông dài khoảng 20cm, rộng 3cm.', isDangerous: true },
      { id: 2, text: 'Dùng thước mẫu đặt lên dải bìa vừa cắt.' },
      { id: 3, text: 'Dùng bút mực đen vạch các vạch cm và mm thật chính xác.', illustration: '📏' },
      { id: 4, text: 'Viết số tương ứng dưới mỗi vạch cm.', illustration: '🔢' },
      { id: 5, text: 'Trang trí mặt sau bằng màu sắc em yêu thích.' }
    ]
  },
  {
    id: 'g3-p3',
    grade: 3,
    name: 'Đánh Dấu Trang Hình Thú',
    description: 'Làm những chú kẹp sách đáng yêu để không bao giờ quên trang đang đọc.',
    thumbnail: 'https://picsum.photos/seed/bookmark/400/300',
    materials: [
      { name: 'Giấy thủ công vuông', isRecycled: false, icon: '🟦' },
      { name: 'Bút vẽ', isRecycled: false, icon: '✏️' },
      { name: 'Mắt nhựa (nếu có)', isRecycled: false, icon: '👀' }
    ],
    safetyWarnings: ['Cẩn thận với các cạnh giấy sắc có thể làm xước tay.'],
    steps: [
      { id: 1, text: 'Gấp đôi tờ giấy vuông theo đường chéo để tạo hình tam giác.', illustration: '📐' },
      { id: 2, text: 'Gấp hai góc đáy lên đỉnh tam giác.' },
      { id: 3, text: 'Mở ra và gấp đỉnh lớp giấy phía trước xuống đáy.' },
      { id: 4, text: 'Nhét hai góc vào bên trong túi vừa tạo.', illustration: '🧤' },
      { id: 5, text: 'Vẽ tai, mắt, mũi để tạo hình chú thỏ hoặc mèo dễ thương.' }
    ]
  },
  // Lớp 4
  {
    id: 'g4-p1',
    grade: 4,
    name: 'Chậu Cây Tái Chế',
    description: 'Biến chai nhựa cũ thành những chậu cây xanh mát cho góc học tập.',
    thumbnail: 'https://picsum.photos/seed/pot/400/300',
    materials: [
      { name: 'Chai nhựa rỗng', isRecycled: true, icon: '🍾' },
      { name: 'Dao rọc giấy/Kéo', isRecycled: false, icon: '✂️' },
      { name: 'Màu acrylic', isRecycled: false, icon: '🎨' },
      { name: 'Hạt giống/Cây nhỏ', isRecycled: false, icon: '🌱' }
    ],
    safetyWarnings: [
      'BẮT BUỘC nhờ người lớn hỗ trợ khi dùng dao rọc giấy cắt chai nhựa.',
      'Cẩn thận với các cạnh nhựa sau khi cắt.'
    ],
    steps: [
      { id: 1, text: 'Rửa sạch chai nhựa và bóc nhãn.', illustration: '💧' },
      { id: 2, text: 'Vẽ một đường quanh thân chai ở độ cao em muốn.', illustration: '✏️' },
      { id: 3, text: 'Dùng dao/kéo cắt theo đường đã vẽ.', isDangerous: true },
      { id: 4, text: 'Dùng đinh hơ nóng đục lỗ thoát nước ở đáy chai (Nhờ người lớn làm giúp).', isDangerous: true },
      { id: 5, text: 'Sơn trang trí chậu cây và trồng cây vào thôi!', illustration: '🌿' }
    ]
  },
  {
    id: 'g4-p2',
    grade: 4,
    name: 'Khung Ảnh Kỷ Niệm',
    description: 'Tạo khung ảnh từ bìa và que kem cũ để lưu giữ những khoảnh khắc đẹp.',
    thumbnail: 'https://picsum.photos/seed/frame/400/300',
    materials: [
      { name: 'Que kem cũ', isRecycled: true, icon: '🍦' },
      { name: 'Súng bắn keo/Keo nến', isRecycled: false, icon: '🔫' },
      { name: 'Tấm bìa cứng', isRecycled: true, icon: '📦' }
    ],
    safetyWarnings: [
      'Súng bắn keo rất nóng, hãy nhờ người lớn giám sát.',
      'Tránh để keo dính vào tay.'
    ],
    steps: [
      { id: 1, text: 'Xếp 4 que kem thành hình vuông và dán các góc lại.', isDangerous: true },
      { id: 2, text: 'Dán thêm một lớp que kem thứ hai chồng lên để khung dày hơn.' },
      { id: 3, text: 'Cắt tấm bìa cứng bằng kích thước khung để làm mặt sau.', isDangerous: true },
      { id: 4, text: 'Dán ảnh của em vào giữa tấm bìa.', illustration: '🖼️' },
      { id: 5, text: 'Dán tấm bìa vào mặt sau của khung que kem.' }
    ]
  },
  {
    id: 'g4-p3',
    grade: 4,
    name: 'Bảng Kế Hoạch Tuần',
    description: 'Giúp em quản lý thời gian học tập hiệu quả hơn.',
    thumbnail: 'https://picsum.photos/seed/planner/400/300',
    materials: [
      { name: 'Bảng bìa lớn', isRecycled: true, icon: '📋' },
      { name: 'Giấy nhớ (Post-it)', isRecycled: false, icon: '📝' },
      { name: 'Băng dính trang trí', isRecycled: false, icon: '🎀' }
    ],
    safetyWarnings: ['Sử dụng thước kẻ để các dòng được thẳng hàng.'],
    steps: [
      { id: 1, text: 'Chia bảng bìa thành 7 cột tương ứng từ Thứ 2 đến Chủ Nhật.', illustration: '📅' },
      { id: 2, text: 'Viết tên các ngày trong tuần ở đầu mỗi cột.' },
      { id: 3, text: 'Dùng băng dính trang trí để ngăn cách các cột.' },
      { id: 4, text: 'Dán các tờ giấy nhớ vào từng cột để ghi chú việc cần làm.' },
      { id: 5, text: 'Treo bảng ở góc học tập của em.' }
    ]
  },
  // Lớp 5
  {
    id: 'g5-p1',
    grade: 5,
    name: 'Mô Hình Ngôi Nhà Xanh',
    description: 'Thiết kế mô hình nhà có vườn cây sử dụng vật liệu tái chế.',
    thumbnail: 'https://picsum.photos/seed/house/400/300',
    materials: [
      { name: 'Vỏ hộp sữa lớn', isRecycled: true, icon: '🥛' },
      { name: 'Giấy xi măng/Giấy màu', isRecycled: true, icon: '🗞️' },
      { name: 'Xốp màu/Vải vụn', isRecycled: true, icon: '🧶' }
    ],
    safetyWarnings: [
      'Cẩn thận khi cắt các lỗ làm cửa sổ.',
      'Sử dụng keo dán chắc chắn để mô hình không bị đổ.'
    ],
    steps: [
      { id: 1, text: 'Dùng vỏ hộp sữa làm thân nhà chính.', illustration: '🏢' },
      { id: 2, text: 'Cắt bìa làm mái nhà hình tam giác và dán lên trên.', isDangerous: true },
      { id: 3, text: 'Trổ cửa chính và cửa sổ cho ngôi nhà.', isDangerous: true },
      { id: 4, text: 'Dán giấy màu để làm đẹp tường và mái nhà.', illustration: '🎨' },
      { id: 5, text: 'Làm thêm sân vườn bằng vải vụn và xốp màu xung quanh.' }
    ]
  },
  {
    id: 'g5-p2',
    grade: 5,
    name: 'Quạt Gió Mini',
    description: 'Ứng dụng kỹ thuật lắp ráp để làm một chiếc quạt giấy mát rượi.',
    thumbnail: 'https://picsum.photos/seed/fan/400/300',
    materials: [
      { name: '2 tờ giấy A4 màu', isRecycled: false, icon: '📄' },
      { name: 'Que gỗ/đũa tre', isRecycled: true, icon: '🥢' },
      { name: 'Chỉ buộc/Dây thun', isRecycled: false, icon: '🧵' }
    ],
    safetyWarnings: ['Chú ý các nếp gấp phải đều nhau quạt mới đẹp.'],
    steps: [
      { id: 1, text: 'Gấp nếp quạt (gấp zic-zac) 2 tờ giấy với khoảng cách 1cm.', illustration: '〰️' },
      { id: 2, text: 'Gấp đôi mỗi tờ giấy đã gấp nếp lại.' },
      { id: 3, text: 'Dán hai tờ giấy lại với nhau để tạo hình tròn/bán nguyệt.' },
      { id: 4, text: 'Dán 2 que gỗ vào hai cạnh ngoài cùng làm tay cầm.', isDangerous: true },
      { id: 5, text: 'Dùng dây thun buộc cố định phần que gỗ phía dưới.' }
    ]
  },
  {
    id: 'g5-p3',
    grade: 5,
    name: 'Đèn Bàn Sáng Tạo',
    description: 'Trang trí đèn bàn cũ thành một tác phẩm nghệ thuật độc đáo.',
    thumbnail: 'https://picsum.photos/seed/lamp/400/300',
    materials: [
      { name: 'Đèn bàn cũ/Lọ thủy tinh', isRecycled: true, icon: '🏺' },
      { name: 'Giấy lụa mỏng', isRecycled: false, icon: '📜' },
      { name: 'Dây đèn LED mini', isRecycled: false, icon: '💡' }
    ],
    safetyWarnings: [
      'TUYỆT ĐỐI không chạm vào nguồn điện nếu tay đang ướt.',
      'Nhờ người lớn lắp pin hoặc cắm điện cho đèn.'
    ],
    steps: [
      { id: 1, text: 'Lau sạch lọ thủy tinh hoặc chao đèn cũ.' },
      { id: 2, text: 'Cắt giấy lụa thành các hình hoa lá hoặc ngôi sao.', isDangerous: true },
      { id: 3, text: 'Dán giấy lụa xung quanh lọ thủy tinh bằng hồ loãng.', illustration: '✨' },
      { id: 4, text: 'Cho dây đèn LED vào bên trong lọ.', isDangerous: true },
      { id: 5, text: 'Bật đèn và tận hưởng không gian lung linh của em.', illustration: '🌟' }
    ]
  }
];
