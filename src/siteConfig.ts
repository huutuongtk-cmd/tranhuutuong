export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface TrustSignal {
  label: string;
  description: string;
}

export interface PillarItem {
  number: string;
  title: string;
  description: string;
}

export interface CaseStudyItem {
  number: string;
  title: string;
  category: string;
  status: 'Đang chạy thử' | 'Đang vận hành';
  problem: string;
  approach: string;
  result: string;
  /** TODO nội bộ (không render lên giao diện công khai). */
  metricTodo?: string;
  diagramSteps: string[];
}

export interface TimelineItem {
  period: string;
  description: string;
}

export interface GardenSlice {
  title: string;
  description: string;
}

export const siteConfig = {
  meta: {
    siteName: 'Trần Hữu Tường',
    title: 'Trần Hữu Tường — AI Thực Chiến & Tự Động Hóa Hệ Thống',
    description:
      'Tôi giúp cá nhân và hộ kinh doanh nhỏ ứng dụng AI và tự động hóa một cách thực tế — biến quy trình rườm rà thành hệ thống gọn nhẹ để làm việc hiệu quả hơn và sống tự chủ hơn.',
    location: 'Cần Thơ, Việt Nam',
  },

  /**
   * Thay các giá trị dạng [...] bằng thông tin thật trước khi xuất bản.
   * Các liên kết còn ở dạng placeholder sẽ tự động rơi về #lien-he khi hiển thị
   * để tránh tạo đường dẫn lỗi (404).
   */
  contact: {
    zaloUrl: '[LINK_ZALO]',
    email: '[EMAIL]',
    socials: [
      { label: 'LinkedIn', href: '[LINK_LINKEDIN]' },
      { label: 'Facebook', href: '[LINK_FACEBOOK]' },
      { label: 'GitHub', href: '[LINK_GITHUB]' },
    ] satisfies SocialLink[],
  },

  navLinks: [
    { label: 'Cách làm', href: '#cach-lam' },
    { label: 'Hệ thống', href: '#he-thong' },
    { label: 'Về tôi', href: '#ve-toi' },
  ] satisfies NavLink[],

  hero: {
    eyebrow: 'TRẦN HỮU TƯỜNG · AI THỰC CHIẾN & TỰ ĐỘNG HÓA HỆ THỐNG',
    headline:
      'Biến quy trình rườm rà thành hệ thống gọn nhẹ — để làm việc hiệu quả hơn và sống tự chủ hơn.',
    subheadline:
      'Tôi là Trần Hữu Tường. Sau gần 10 năm làm dữ liệu và vận hành thị trường tại khu vực Đông Nam Á, tôi xây dựng các công cụ AI và quy trình tự động hóa thực dụng — giúp bạn tiết kiệm thời gian cho việc lặp lại và giữ lại quyền chủ động cho những việc thật sự quan trọng.',
    primaryCta: 'Trao đổi bài toán của bạn',
    secondaryCta: 'Xem các hệ thống đã dựng',
    portraitNote: 'Khung giữ chỗ Vòng 1 — sẽ thay ảnh ở Vòng 2',
    trustSignals: [
      {
        label: '2012 – 2021',
        description: 'Gần 10 năm vận hành dữ liệu & kiểm toán bán lẻ tại Nielsen',
      },
      {
        label: 'Multi-Agent & Hybrid',
        description: 'Thiết kế quy trình AI tự động, tối ưu chi phí vận hành',
      },
      {
        label: 'Thực chiến, không màu mè',
        description: 'Giải quyết việc thật của cá nhân & cửa hàng nhỏ',
      },
    ] satisfies TrustSignal[],
  },

  pillars: {
    eyebrow: 'CÁCH TIẾP CẬN',
    title: 'Cách tôi tiếp cận AI và xây dựng hệ thống',
    intro:
      'Công nghệ thay đổi từng tuần, nhưng bài toán cốt lõi của công việc thường không đổi: làm sao để bớt rối, bớt sai sót và bớt phụ thuộc vào trí nhớ thủ công. Tôi làm việc dựa trên 3 nguyên tắc.',
    items: [
      {
        number: '01',
        title: 'Bắt đầu từ quy trình thật, không bắt đầu từ công cụ',
        description:
          'Trước khi viết một dòng lệnh hay chọn một mô hình AI, tôi tách nhỏ công việc hiện tại để tìm đúng chỗ đang tắc. Khi quy trình rõ ràng, công cụ mới phát huy tác dụng — không có chuyện mua thêm phần mềm để tạo thêm việc.',
      },
      {
        number: '02',
        title: 'Gọn nhẹ, thực dụng và kiểm soát được chi phí',
        description:
          'Không phải bài toán nào cũng cần hạ tầng đắt đỏ hay máy móc cấu hình cao. Tôi ưu tiên kiến trúc lai giữa công cụ đám mây và xử lý ngay trên máy cá nhân thông thường, sao cho cá nhân hoặc cửa hàng nhỏ vẫn vận hành bền bỉ và chủ động được chi phí hàng tháng.',
      },
      {
        number: '03',
        title: 'Tự động hóa để giành lại sự tự chủ',
        description:
          'Mục tiêu của hệ thống không phải để chạy nhanh hơn trong một guồng quay kiệt sức. Mục tiêu là giải phóng thời gian từ những khâu lặp đi lặp lại, để người chủ dành năng lượng cho quyết định quan trọng, gia đình và những giá trị sống mình chọn.',
      },
    ] satisfies PillarItem[],
  },

  caseStudies: {
    eyebrow: 'HỆ THỐNG THỰC CHIẾN',
    title: 'Một vài hệ thống tôi đang xây dựng và vận hành',
    intro:
      'Thay vì liệt kê tính năng của công cụ, đây là cách tôi dùng tư duy hệ thống và AI để tháo gỡ những bài toán cụ thể.',
    items: [
      {
        number: '01',
        title: 'Số hóa sổ bán hàng & đọc hóa đơn bằng AI cho cửa hàng bán lẻ',
        category: 'Hộ kinh doanh · OCR & Web App',
        status: 'Đang chạy thử',
        problem:
          'Chủ cửa hàng điện nước tại địa phương mất nhiều thời gian ghi chép sổ tay, nhập lại hóa đơn giấy từ nhà cung cấp và đối soát hàng bán ra mỗi ngày — dễ nhầm số liệu, khó tra cứu nhanh khi cần kiểm kê hoặc báo giá.',
        approach:
          'Xây dựng ứng dụng web gọn nhẹ có tích hợp nhận diện hóa đơn bằng AI (OCR), tự động trích xuất thông tin hàng hóa – đơn giá – số lượng về định dạng chuẩn để chủ cửa hàng kiểm tra và lưu vào sổ bán hàng.',
        result:
          'Giúp cắt giảm đáng kể thao tác nhập tay lặp lại và gom dữ liệu mua bán về một chỗ dễ tìm.',
        metricTodo: '[Điền số liệu đo lường thật sau giai đoạn chạy thử]',
        diagramSteps: [
          'Hóa đơn giấy',
          'OCR AI',
          'Chuẩn hóa dữ liệu',
          'Sổ bán hàng & Đối soát',
        ],
      },
      {
        number: '02',
        title: 'Dây chuyền AI Agent sản xuất nội dung đa kênh tối ưu chi phí',
        category: 'Tự động hóa · Multi-Agent & Local Pipeline',
        status: 'Đang vận hành',
        problem:
          'Vận hành đều đặn nội dung hình ảnh, âm thanh và video ngắn cho các kênh truyền thông cá nhân (Tỉnh Táo Mỗi Ngày, Nhật ký thuyền trưởng nhí) dễ rơi vào cảnh tốn quá nhiều thời gian dựng thủ công hoặc tốn phí API/cloud cao mỗi tháng.',
        approach:
          'Thiết kế quy trình tự động hóa kết hợp: dùng AI Agent điều phối các bước biên tập và lên lịch (qua n8n, Google Antigravity, các mô-đun kỹ năng riêng), tạo tài nguyên tĩnh trên đám mây, sau đó kết xuất video và xử lý âm thanh ngay trên máy tính cá nhân bằng Python và FFmpeg (chạy trên CPU thông thường, không cần card đồ họa rời).',
        result:
          'Rút gọn khâu sản xuất lặp lại thành luồng công việc rõ ràng, có thể kiểm soát chất lượng từng bước và giữ chi phí công cụ ở mức dễ chịu cho mô hình một người.',
        metricTodo: '[Có thể điền thêm số nội dung/tuần hoặc chi phí tiết kiệm]',
        diagramSteps: [
          'Ý tưởng',
          'AI Agent (n8n / Antigravity)',
          'Tài nguyên Cloud',
          'Render Local (Python/FFmpeg)',
        ],
      },
      {
        number: '03',
        title: 'Hệ thống Bộ não thứ 2 — Quản trị tri thức và học sâu cá nhân',
        category: 'Năng suất cá nhân · Knowledge System',
        status: 'Đang vận hành',
        problem:
          'Đọc nhiều, ghi chép nhiều, thử nghiệm nhiều công cụ AI nhưng kiến thức nằm rải rác khắp nơi — lúc cần giải quyết việc thật hoặc chia sẻ lại cho người khác thì không tìm thấy, không kết nối được ý.',
        approach:
          'Tổ chức kho tri thức cá nhân đồng bộ giữa Google Drive, Obsidian, NotebookLM và AI Agent. Cuối mỗi phiên làm việc hoặc nghiên cứu quan trọng, hệ thống yêu cầu một bước chốt lại theo phương pháp Feynman (giải thích lại ngắn gọn bằng ngôn ngữ dễ hiểu) trước khi lưu chuẩn hóa vào kho.',
        result:
          'Biến ghi chép rời rạc thành tài sản tri thức có thể tái sử dụng ngay — phục vụ trực tiếp cho việc thiết kế quy trình mới, viết bài chia sẻ và hướng dẫn người khác dễ hiểu hơn.',
        diagramSteps: [
          'Nguồn tri thức',
          'Drive / Obsidian / NotebookLM',
          'Đúc kết Feynman',
          'Tái sử dụng',
        ],
      },
    ] satisfies CaseStudyItem[],
  },

  contactBand: {
    eyebrow: 'ĐỒNG HÀNH & LIÊN HỆ',
    title: 'Bạn đang muốn gỡ rối một khâu nào trong công việc?',
    intro: 'Tôi hiện đồng hành theo hai hướng gọn gàng — không dàn trải:',
    tracks: [
      {
        label: '01 · HƯỚNG DẪN 1-1 / NHÓM NHỎ',
        title: 'Hướng dẫn kỹ năng AI thực chiến',
        description:
          'Dành cho người muốn tự tay ứng dụng AI và xây dựng quy trình làm việc cá nhân gọn hơn, hiểu bản chất thay vì chỉ sao chép câu lệnh mẫu.',
      },
      {
        label: '02 · TƯ VẤN & TRIỂN KHAI',
        title: 'Tư vấn & dựng công cụ tự động hóa gọn nhẹ',
        description:
          'Dành cho chủ cửa hàng, hộ kinh doanh hoặc nhóm nhỏ muốn giảm tải khâu nhập liệu, quản lý nội dung hay báo cáo lặp lại.',
      },
    ],
    primaryCta: 'Nhắn trao đổi trực tiếp qua Zalo',
    secondaryCta: 'Gửi email cho tôi',
  },

  about: {
    eyebrow: 'VỀ TÔI',
    title:
      'Tôi là Trần Hữu Tường — người làm hệ thống thích sự rõ ràng, sống chậm vừa đủ để nghĩ sâu và làm việc thật.',
    paragraphs: [
      'Tôi bắt đầu đi làm từ mảng tổ chức sự kiện và đối ngoại (2010–2012), trước khi gắn bó gần 10 năm tại Nielsen (2012–2021). Ở đó, tôi đi từ việc tuyển chọn, quản lý đội ngũ hiện trường khắp Đồng bằng sông Cửu Long, giám sát các dự án kiểm toán trưng bày bán lẻ quy mô từ 5.000 đến hơn 100.000 điểm bán, rồi chuyển sang phân tích dữ liệu, kiểm tra logic bảng hỏi và tự động hóa xử lý sự cố cho khu vực Đông Nam Á.',
      'Môi trường đó dạy tôi một thói quen khó bỏ: đứng trước một đống việc lộn xộn, tôi luôn tìm cách đo được nó, vẽ ra luồng đi của nó và tìm điểm tắc nhỏ nhất để sửa trước.',
      'Khoảng năm 2021, tôi chọn rời nhịp sống đô thị hối hả để chuyển về cuộc sống gần thiên nhiên hơn ở miền Tây, tự tay sắp xếp lại công việc và nhịp sinh hoạt của gia đình. Hiện tại, tôi vận hành công việc độc lập xoay quanh truyền thông số, phát triển công cụ phần mềm nhỏ và tự động hóa bằng AI — song song với việc trực tiếp vận hành mô hình kinh doanh nhỏ tại địa phương.',
    ],
    timelineTitle: 'Hành trình (2010 – nay)',
    timeline: [
      {
        period: '2010 – 2012',
        description:
          'Tổ chức sự kiện, kích hoạt thương hiệu và đối ngoại địa phương (Thế Kỷ).',
      },
      {
        period: '2012 – 2017',
        description:
          'Giám sát dự án nghiên cứu thị trường khu vực Đồng bằng sông Cửu Long (Nielsen).',
      },
      {
        period: '2017 – 2019',
        description:
          'Quản lý dự án quan sát trưng bày và kiểm toán bán lẻ FMCG quy mô lớn (Nielsen).',
      },
      {
        period: '2019 – 2021',
        description:
          'Chuyên viên phân tích dữ liệu, thiết kế logic kiểm tra và xử lý sự cố khu vực Đông Nam Á (Nielsen).',
      },
      {
        period: '2021 – nay',
        description:
          'Xây dựng lối sống tự chủ, phát triển các giải pháp AI thực chiến, quy trình tự động hóa và sản xuất nội dung số độc lập tại Cần Thơ.',
      },
    ] satisfies TimelineItem[],
    gardenTitle: 'Khu vườn sau nhà',
    gardenSlices: [
      {
        title: 'Giáo dục tự chủ',
        description:
          'Đồng hành học tập tại nhà cùng con dựa trên tinh thần an toàn tâm lý, vận động mỗi ngày và tôn trọng khả năng tự quyết.',
      },
      {
        title: 'Kể chuyện thiếu nhi (Nhật ký thuyền trưởng nhí)',
        description:
          'Một góc đam mê cá nhân nơi tôi viết và sản xuất truyện audio cho trẻ em — không giáo điều, tôn trọng thế giới tự nhiên và cảm xúc của trẻ.',
      },
      {
        title: 'Làm mộc & chăm vườn',
        description:
          'Dành thời gian xẻ gỗ, đóng đồ nội thất thủ công và chăm sóc khu vườn măng cụt nhỏ. Làm việc với gỗ hay cây cối nhắc tôi cùng một bài học giống như làm hệ thống: muốn bền thì không thể vội, phải hiểu chất liệu và làm kỹ từng mối ghép.',
      },
    ] satisfies GardenSlice[],
  },
} as const;

export function isPlaceholder(value: string): boolean {
  const trimmed = value.trim();
  return trimmed.length === 0 || (trimmed.startsWith('[') && trimmed.endsWith(']'));
}

export function getSafeHref(value: string, fallback = '#lien-he'): string {
  return isPlaceholder(value) ? fallback : value;
}

export function getEmailHref(email: string, fallback = '#lien-he'): string {
  return isPlaceholder(email) ? fallback : `mailto:${email}`;
}

export function getPlaceholderTitle(value: string): string | undefined {
  return isPlaceholder(value) ? `Cập nhật ${value} trong src/siteConfig.ts` : undefined;
}
