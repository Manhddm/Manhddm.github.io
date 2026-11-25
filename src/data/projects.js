/**
 * Danh sách dự án cá nhân công khai hiển thị trên Trang chủ và trang /projects.
 * Hiện tạm thời để trống theo yêu cầu của chủ sở hữu (chỉ công khai dự án thương mại đã phát hành trong CV /about).
 *
 * Khi sẵn sàng công khai, thêm các object theo cấu trúc Case Study dưới đây:
 * {
 *   id: 'ten-du-an',
 *   title: 'Tên dự án',
 *   genre: 'Thể loại (VD: Puzzle / Casual Mobile)',
 *   period: '2025 – 2026',
 *   status: 'Đã phát hành / Prototype',
 *   problem: 'Vấn đề / Ý tưởng cốt lõi (1-2 câu)...',
 *   role: 'Vai trò của bạn (VD: Solo Developer / Gameplay Programmer)...',
 *   techStack: ['Unity', 'C#', 'UniTask'],
 *   metrics: ['60 FPS trên Android tầm trung', 'Build size ~45 MB'],
 *   image: '/img/projects/ten-du-an.webp', // Ảnh/GIF tỷ lệ 16:9 trong static/img/projects/
 *   links: {
 *     play: 'https://...',   // Link chơi thử / Store (tùy chọn)
 *     github: 'https://...', // Link GitHub (tùy chọn)
 *     video: 'https://...',  // Link video gameplay (tùy chọn)
 *   },
 *   featured: true, // true để ghim tối đa 2 dự án ngay dưới Hero trang chủ
 * }
 */
export const PROJECTS = [];
