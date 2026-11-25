# Báo cáo Review Repo Blog & Portfolio — `manhddm.github.io`

**Đối tượng review:** Repo `Manhddm.github.io` (Docusaurus `3.10.2`, React 19, GitHub Pages tại `https://manhddm.github.io`)  
**Chủ sở hữu:** Đồng Đức Mạnh (`Manhddm`) — Unity Game Developer  
**Trạng thái:** Chỉ đọc & kiểm tra bản build hiện tại (`npm run build` thành công), **chưa chỉnh sửa code hay nội dung bài viết nào**.

---

## 1. Tổng quan & Điểm mạnh hiện tại

- **Nền tảng kỹ thuật hiện đại, build nhanh và an toàn:**
  - Sử dụng Docusaurus `3.10.2` kết hợp `@docusaurus/faster` và React 19 ([package.json](file:///d:/MANH/BLOG/Manhddm.github.io/package.json)).
  - Quy trình triển khai GitHub Actions ([deploy.yml](file:///d:/MANH/BLOG/Manhddm.github.io/.github/workflows/deploy.yml)) gọn chuẩn với `actions/deploy-pages@v4`.
  - Bật `onBrokenLinks: 'throw'` trong [docusaurus.config.js](file:///d:/MANH/BLOG/Manhddm.github.io/docusaurus.config.js#L24) giúp chặn link nội bộ hỏng ngay lúc build.
- **Giao diện có cá tính và đã xử lý nhiều lỗi thực tế của CSS ([custom.css](file:///d:/MANH/BLOG/Manhddm.github.io/src/css/custom.css), [index.module.css](file:///d:/MANH/BLOG/Manhddm.github.io/src/pages/index.module.css)):**
  - Kế thừa phong cách thẻ bo tròn (*Bounce Card*) và thanh điều hướng nổi (*Floating Glass Pill Navbar*) hỗ trợ đồng bộ Light Mode & Dark Mode.
  - Đã chủ động tránh dùng `backdrop-filter` trên `article` dài để không bị lỗi sọc compositing GPU, bù `top` cho Sidebar/TOC để không bị thanh Navbar nổi che khuất, và mở rộng khung đọc bài blog trên màn hình desktop cho code block C# và bảng so sánh.
  - Hiệu ứng chuyển đổi giữa Pixel Avatar và ảnh thật trên Hero tạo nét riêng thân thiện, dễ nhớ.
- **Hạ tầng tính năng Blog đã đi trước một bước:**
  - Tích hợp sẵn tìm kiếm cục bộ `@easyops-cn/docusaurus-search-local` kèm [docsClientShim.js](file:///d:/MANH/BLOG/Manhddm.github.io/src/shims/docsClientShim.js) xử lý gọn khi tắt `docs: false`.
  - Tích hợp bình luận Giscus ([GiscusComments](file:///d:/MANH/BLOG/Manhddm.github.io/src/components/GiscusComments/index.js) qua [BlogPostItem](file:///d:/MANH/BLOG/Manhddm.github.io/src/theme/BlogPostItem/index.js)), tự động đồng bộ theme sáng/tối theo `useColorMode()`.
  - Đã bật `showReadingTime: true` và RSS/Atom feed (`/blog/rss.xml`, `/blog/atom.xml` kèm XSLT).
- **Chất lượng 2 bài viết kỹ thuật rất đáng khen:**
  - Bám sát tinh thần Feynman trong [AGENTS.md](file:///d:/MANH/BLOG/Manhddm.github.io/AGENTS.md): luôn đi từ vấn đề thực tế (`AudioManager.Instance`, callback + biến cờ trong Coroutine) trước khi gọi tên khái niệm (`Composition Root`, `PlayerLoop`, `SynchronizationContext`, `CancellationToken`).
  - Có chiều sâu thực chiến cao: giải thích đúng *"fake null"* của `UnityEngine.Object` khi kiểm tra qua interface, giới hạn của `[SerializeReference]`, thứ tự `Instantiate` gọi `Awake` trước `Construct`, bẫy rò rỉ nhánh thua trong `UniTask.WhenAny`, bẫy `Object Pooling` với `GetCancellationTokenOnDestroy`, và lý do không dùng `UniTask` thay cho `Update()`.

---

## 2. Đánh giá chi tiết Phần A — Portfolio (Hero Trang chủ, Dự án, Giới thiệu/CV, i18n)

### 2.1. Mâu thuẫn giữa dữ liệu `src/data/projects.js` và giao diện thực tế
- File [projects.js](file:///d:/MANH/BLOG/Manhddm.github.io/src/data/projects.js) đã khai báo sẵn `PROJECTS` (3 dự án: *Match-3 Puzzle Adventure*, *Cyber Arena Survivor*, *Unity Clean Architecture & Toolkit*) và `SKILL_GROUPS` (3 nhóm kỹ năng), **nhưng hiện chưa được import ở bất kỳ trang nào**.
- Trang `/projects` ([src/pages/projects.js](file:///d:/MANH/BLOG/Manhddm.github.io/src/pages/projects.js)) vẫn đang là trang placeholder *"🚧 các dự án đang được tổng hợp và cập nhật..."*.
- Dữ liệu trong `src/data/projects.js` hiện thiếu các mảnh ghép quan trọng nhất với nhà tuyển dụng/Tech Lead:
  - Thiếu **vai trò cụ thể (`role`)** của bạn trong từng dự án.
  - Thiếu **ảnh chụp / GIF gameplay thực tế** (hiện mới dùng `coverGradient` và emoji).
  - Thiếu **kết quả / số liệu định lượng** (FPS mục tiêu, dung lượng build, thời gian phát triển, số level, lượt tải hoặc thành tích Game Jam).
  - Các link `github` đều trỏ chung về `https://github.com/Manhddm`, còn `demo` trỏ vòng về `https://manhddm.github.io/projects`.  
  *(Cần bạn xác nhận lại đâu là dự án thật và bổ sung thông tin thật — tuyệt đối không đưa dữ liệu mẫu hay số liệu tự bịa lên site.)*

### 2.2. Hero Trang chủ ([src/pages/index.js](file:///d:/MANH/BLOG/Manhddm.github.io/src/pages/index.js) & [index.module.css](file:///d:/MANH/BLOG/Manhddm.github.io/src/pages/index.module.css))
- **Thứ tự CTA chưa khớp mục tiêu Portfolio:** Nút nổi bật nhất hiện tại là `"đọc blog →"`, còn `"dự án game"` là nút viền phụ. Đề xuất đổi CTA chính thành **"Dự án game"** (`/projects`), nút phụ 1 là **"Đọc blog"** (`/blog`), nút phụ 2 là **"Về mình / CV"** (`/about`).
- **Thiếu khu vực Dự án nổi bật ngay dưới Hero:** Khách ghé thăm (nhất là HR/Tech Lead) vào trang chủ chưa thấy ngay bất kỳ sản phẩm game nào. Nên bổ sung section **Dự án nổi bật** (1–2 dự án tiêu biểu kèm ảnh/GIF tỷ lệ 16:9, 1 dòng mô tả bài toán/điểm nhấn, thẻ tech stack và nút Chơi thử / Xem chi tiết) nằm ngay giữa Hero và *Bài viết mới nhất*.
- **Tagline Hero hiện tại quá chung chung (`"UNITY GAME DEVELOPER "` — có 1 khoảng trắng dư cuối dòng ở [index.js](file:///d:/MANH/BLOG/Manhddm.github.io/src/pages/index.js#L74)):**  
  Dưới đây là **3 phương án** để bạn chọn (hoặc phối hợp lại):
  1. **Phương án 1 (Nhấn mạnh Kiến trúc & Hiệu năng — hợp định hướng Mid/Senior):**  
     `Unity Game Developer — Xây dựng gameplay mượt mà với Clean Architecture & C# tối ưu hiệu năng`
  2. **Phương án 2 (Ngắn gọn, cân bằng giữa Sản phẩm Game & Kỹ thuật):**  
     `Unity & C# Game Developer — Thiết kế kiến trúc dễ mở rộng, tối ưu từng khung hình`
  3. **Phương án 3 (Tự nhiên, gần gũi, thể hiện chất Builder kiêm người viết chia sẻ):**  
     `Unity Game Developer — Làm game chỉn chu, viết code sạch và chia sẻ thực chiến C#`
- **Hiệu ứng phóng to Avatar quá lớn ([index.module.css](file:///d:/MANH/BLOG/Manhddm.github.io/src/pages/index.module.css#L121-L125)):**  
  `.heroAvatarCard:hover, .heroAvatarCard:active` đang đặt `scale(1.5)`, phóng khung ảnh từ `240px` lên `360px`, dễ đè vào cột chữ trên laptop màn hình nhỏ và gây giật trên thiết bị cảm ứng. Nên hạ về `scale(1.06)`–`scale(1.08)`.
- **Vấn đề hiệu năng & dữ liệu ở `useRecentBlogPosts` ([index.js](file:///d:/MANH/BLOG/Manhddm.github.io/src/pages/index.js#L9-L63)):**
  - Dùng `require.context('../../blog', true, /\.mdx?$/)` khiến Webpack đóng gói **toàn bộ nội dung mọi bài viết** vào bundle JS của trang chủ; khi blog có 20–50 bài, trang chủ sẽ phình to.
  - Thẻ bài viết ở trang chủ chưa hiển thị **thời gian đọc** (`readingTime`) và đang lấy `description` tự cắt (dẫn tới bài UniTask bị cắt lửng *"…chờ tải màn"*). Giải pháp chuẩn: dùng một local plugin nhẹ đọc metadata bài blog khi build (hoặc tạo file JSON metadata gọn).
- **Nhất quán chữ hoa/chữ thường:** Các tiêu đề/nút bấm đang viết thường toàn bộ (`"xin chào, mình là..."`, `"bài viết mới nhất"`, `"mình là ai?"`, `"dự án nổi bật"`) theo style tiếng Anh của template gốc, nhưng đặt cạnh tiếng Việt có dấu và tên riêng viết hoa tạo cảm giác thiếu trang trọng với mục tiêu xây dựng CV/thương hiệu cá nhân. Nên chuẩn hóa viết hoa chữ cái đầu câu tự nhiên (*"Xin chào, mình là..."*, *"Dự án nổi bật"*, *"Bài viết mới nhất"*).

### 2.3. Trang Dự án ([src/pages/projects.js](file:///d:/MANH/BLOG/Manhddm.github.io/src/pages/projects.js))
- Thay trang placeholder bằng danh sách dự án theo đúng cấu trúc Case Study:  
  `Ảnh/GIF gameplay` → `Vấn đề / Ý tưởng` → `Vai trò của mình` → `Công nghệ sử dụng` → `Kết quả / Số liệu thực tế` → `Link Chơi thử / GitHub / Video demo` (chỉ render các nút link có URL thật, ẩn nút thiếu thay vì trỏ về trang chung).

### 2.4. Trang Giới thiệu / CV ([src/pages/about.js](file:///d:/MANH/BLOG/Manhddm.github.io/src/pages/about.js))
- Hiện chỉ có 2 đoạn giới thiệu ngắn và 4 nút mạng xã hội. Đề xuất nâng cấp thành trang **Giới thiệu & Web CV** gọn gàng:
  - Tóm tắt định hướng nghề nghiệp, khu vực làm việc, trạng thái sẵn sàng hợp tác.
  - Nút nổi bật **"📄 Tải CV (PDF)"** (lưu file trong `static/files/`).
  - Khu vực **Liên hệ trực tiếp:** Email (`mailto:` + nút copy nhanh), LinkedIn, GitHub.
  - Khu vực **Kỹ năng nhóm theo mảng** (tận dụng cấu trúc 3 nhóm của `SKILL_GROUPS` sau khi bạn rà soát lại danh sách kỹ năng thật).
  - Khu vực **Kinh nghiệm / Học vấn / Hoạt động nổi bật** (nếu bạn cung cấp thông tin).

### 2.5. Đánh giá & Đề xuất bật Đa ngôn ngữ (`i18n` — Tiếng Anh)
- **Hiện trạng:** [docusaurus.config.js](file:///d:/MANH/BLOG/Manhddm.github.io/docusaurus.config.js#L26-L29) chỉ cấu hình `locales: ['vi']`.
- **Phân tích:**
  - *Lợi ích:* Đa số studio game (cả product quốc tế lẫn outsourcing tại Việt Nam) đọc CV/Portfolio bằng tiếng Anh. Có bản tiếng Anh cho **Trang chủ, Dự án, Giới thiệu/CV** giúp gửi link trực tiếp khi ứng tuyển.
  - *Chi phí/Rủi ro:* `i18n` của Docusaurus nhân đôi toàn bộ route (`/en/...`) và tăng thời gian build. Nếu chưa kịp dịch các bài blog dài sang tiếng Anh, Docusaurus sẽ fallback hiển thị bài tiếng Việt dưới giao diện tiếng Anh — cần chú thích rõ ở `/en/blog` để người đọc quốc tế không hiểu nhầm.
- **2 Phương án đề xuất:**
  - **Phương án i18n-A (Khuyến nghị — Bật Docusaurus `i18n` chuẩn):** Bật `locales: ['vi', 'en']`, thêm dropdown `VI / EN` trên Navbar, dịch đầy đủ **Trang chủ, Dự án (`/en/projects`), Giới thiệu/CV (`/en/about`), Navbar & Footer**; ở `/en/blog` hiển thị banner nhỏ báo các bài viết hiện viết bằng tiếng Việt (và dịch dần các bài đinh về sau).
  - **Phương án i18n-B (Gọn nhẹ, không nhân đôi build):** Giữ site tiếng Việt làm gốc, thêm nút chuyển nội dung `Tiếng Việt / English` ngay trên trang `/about` (và `/projects`) kèm 2 nút tải `CV (Tiếng Việt)` / `Resume (English)`.

---

## 3. Đánh giá chi tiết Phần B — Blog Kỹ thuật

### 3.1. Review Bài 1: [blog/2026-11-12-dependency-injection-trong-unity/index.md](file:///d:/MANH/BLOG/Manhddm.github.io/blog/2026-11-12-dependency-injection-trong-unity/index.md)
- **Tiêu đề:** `"Dependency Injection trong Unity: viết code dễ thay, dễ test"` — Rõ ràng, đúng trọng tâm. Đề xuất nhỏ: viết hoa `"Viết"` sau dấu hai chấm để đồng bộ với Bài 2.
- **Front matter & `{/* truncate */}`:** Đặt `{/* truncate */}` đúng vị trí ngay sau đoạn mở đầu 3 câu. Tuy nhiên **chưa có `description`, `keywords`, `image`**; khi build ra HTML, đoạn trích tự động làm mất phần `<...>` trong `FindAnyObjectByType<...>()` thành `FindAnyObjectByType()`.
- **Cấu trúc & Độ chính xác kỹ thuật:** Rất mạch lạc, đi từ Singleton coupling → khái niệm DI & Inspector injection → Interface → Method injection (`Construct`) → Composition Root (`GameInstaller`) → `Instantiate` runtime → Constructor injection → NUnit test → Anti-patterns & DI Frameworks. Giải thích *"fake null"* và `[SerializeReference]` chuẩn xác.
- **Các điểm đề xuất sửa cụ thể (Trích cũ → Đề xuất mới):**
  1. **Mục 1 (dòng 36) — Diễn đạt còn hơi dài dòng:**
     - *Câu cũ:* `"Khó thay đổi: nếu chỉ thay implementation bên trong AudioManager thì caller không cần sửa. Nhưng nếu thay hẳn AudioManager bằng một service khác, mọi nơi gọi AudioManager.Instance đều phải biết và thay đổi theo."`
     - *Câu mới đề xuất:* `"Khó tráo đổi theo ngữ cảnh: nếu muốn dùng AudioSource nhẹ trên Mobile, FMOD trên PC, hay tắt hẳn âm thanh khi chạy giả lập tự động, bạn không thể hoán đổi linh hoạt khi mọi class đều gọi cứng AudioManager.Instance."`
  2. **Mục 3 & 4 (dòng 67–70 & 100–107) — An toàn null trong `PlayerHealth` và `AudioService`:**
     - *Code cũ (dòng 104–105):*
       ```csharp
       _hp = Mathf.Max(_hp - amount, 0);
       _audio.PlaySfx("hit");
       ```
     - *Vấn đề:* Nếu `PlayerHealth` nằm trong scene thử nghiệm chưa có `GameInstaller`, `_audio` bị `null` tới tận lúc nhân vật trúng đòn mới ném `NullReferenceException` (chưa fail-fast). `AudioService.PlaySfx` cũng chưa kiểm tra `source != null && hitClip != null`.
     - *Đề xuất:* Thêm check fail-fast trong `Start()` của `PlayerHealth` (`if (_audio == null) Debug.LogError($"{nameof(PlayerHealth)}: chưa được gọi Construct()!", this);`) và gọi `_audio?.PlaySfx("hit");`.
  3. **Mục 5 (dòng 159–164) — Bẫy tọa độ/scale khi `Instantiate` dưới `inactiveRoot`:**
     - *Code cũ:*
       ```csharp
       // inactiveRoot là một GameObject đang SetActive(false)
       var player = Instantiate(playerPrefab, inactiveRoot); // chưa active → Awake/OnEnable chưa chạy
       player.Construct(audioService);
       player.transform.SetParent(null);                     // active trong scene → Awake/OnEnable chạy, _audio đã có
       ```
     - *Vấn đề kỹ thuật:* `SetParent(null)` mặc định dùng `worldPositionStays = true`. Nếu `inactiveRoot` đặt lệch `(0,0,0)` hoặc có `scale` khác `(1,1,1)`, vị trí/tỉ lệ của `player` khi đưa ra scene sẽ bị sai lệch; đồng thời cần nói rõ bản thân asset `playerPrefab` phải đang `activeSelf == true`.
     - *Đề xuất:* Ghi chú rõ `inactiveRoot` cần đặt tại `Vector3.zero` với `scale = Vector3.one` (hoặc dùng `Instantiate(playerPrefab, spawnPos, spawnRot, inactiveRoot)`), và giải thích ngắn vì sao không nên tắt trực tiếp `playerPrefab.gameObject.SetActive(false)` (tránh sửa nhầm file `.prefab` gốc trong Editor).
  4. **Mục 7 (dòng 219 & 226) — Cú pháp `Assert.AreEqual`:**
     - Chạy tốt trên Unity Test Framework 1.x (NUnit 3.5), nhưng nếu độc giả dùng UTF 2.x / NUnit mới hơn có thể gặp cảnh báo classic assertion. Nên chú thích nhẹ phiên bản Unity Test Framework hoặc dùng `Assert.That(..., Is.EqualTo(...))` tùy chọn.
  5. **Kết bài:** Thêm 1 đoạn ngắn nối sang Bài 2 (UniTask) để hình thành chuỗi bài xuyên suốt.

### 3.2. Review Bài 2: [blog/2026-11-13-unitask/index.md](file:///d:/MANH/BLOG/Manhddm.github.io/blog/2026-11-13-unitask/index.md)
- **Tiêu đề:** `"Tạm biệt Coroutine: Làm quen với UniTask trong Unity"` — Tự nhiên, rõ vấn đề, thu hút.
- **Lỗi Front matter & Meta Description nghiêm trọng (đã kiểm chứng trên `build/blog/unitask-coroutine/index.html`):**
  - Chưa có `description`, `keywords`, `image` trong front matter; dòng 8–9 ngắt dòng cứng ở cột 120 khiến `<meta name="description">` và `og:description` bị cắt cụt giữa từ:  
    `"Trong quá trình làm game với Unity, rất nhiều việc không diễn ra ngay trong một frame: chờ hiệu ứng nổ xong, chờ tải màn"` (mất chữ *"chơi..."*).
  - Định dạng `authors: [ Manhddm ]` và `tags: [ unity, csharp, architecture, unitask ]` dư khoảng trắng so với Bài 1.
- **Các điểm đề xuất sửa cụ thể (Trích cũ → Đề xuất mới):**
  1. **Mục 1 (dòng 31–142) — Code `GameInitializer` thiếu class `LevelData` & `PlayerProfile`:**
     - *Vấn đề:* Độc giả copy-paste vào Unity sẽ bị lỗi biên dịch `CS0246` vì chưa có khai báo 2 class này.
     - *Đề xuất:* Thêm `public class LevelData { }` và `public class PlayerProfile { }` ở cuối đoạn code đầu tiên.
  2. **Mục 1 (dòng 150–151) — Độ chính xác tuyệt đối về `yield return` trong `try-catch`:**
     - *Câu cũ:* `"Không dùng được try/catch bao quanh yield: C# cấm đặt yield return bên trong khối try-catch."`
     - *Câu mới đề xuất:* `"Không bắt được lỗi bằng try/catch quanh yield: C# cho phép đặt yield return trong try-finally để dọn dẹp, nhưng cấm hoàn toàn việc đặt yield return trong khối try có đi kèm catch (lỗi CS1626)."`
  3. **Mục 1 (dòng 152–154) — Diễn đạt đầy đủ hơn về GC Allocation của Coroutine:**
     - *Câu cũ:* `"Mỗi lần gọi StartCoroutine hay new WaitForSeconds(...) (nếu không tạo sẵn để dùng lại) đều cấp phát object mới trên heap."`
     - *Câu mới đề xuất:* `"Mỗi lần khởi chạy Coroutine, C# phải cấp phát đối tượng state machine (IEnumerator) và lệnh StartCoroutine của Unity lại cấp phát thêm đối tượng Coroutine trên heap — chưa kể new WaitForSeconds(...) nếu không được cache sẵn."`
  4. **Mục 4 (Bảng chuyển đổi — dòng 220–221 & 227):**
     - Hai hàng đầu cùng ghi `yield return null;` dễ gây hiểu nhầm khi đọc lướt → Làm rõ ở cột Ghi chú rằng `UniTask.NextFrame` tương đương sát nhất với `yield return null` (luôn sang frame mới), còn `UniTask.Yield` phụ thuộc pha `PlayerLoopTiming`.
     - Dòng 227 (`SceneManager.LoadSceneAsync("Game").ToUniTask(cancellationToken: token)`): Bổ sung ghi chú quan trọng rằng truyền `token` ở đây chỉ hủy phần **chờ `await`** phía C#, chứ Unity **không hỗ trợ hủy ngang tiến trình nạp Scene đang chạy dở**.
  5. **Mục 5 (`HitFlash` — dòng 325–353) — Nguy cơ kẹt màu đỏ khi gọi `CancelFlash()` từ Object Pool:**
     - *Vấn đề:* `FlashAsync` đổi `spriteRenderer.color = hitColor;` trước khi `await`. Nếu bị hủy (`isCanceled == true`), hàm `return` sớm mà không trả lại `_originalColor`. Khi dùng Object Pool và gọi `CancelFlash()` trong `OnDisable()`, sprite sẽ bị kẹt màu đỏ ở lần tái sử dụng tiếp theo nếu quên reset tay.
     - *Đề xuất:* Đặt `spriteRenderer.color = _originalColor;` ngay bên trong `CancelFlash()` và thêm `private void OnDisable() => CancelFlash();` vào class mẫu.
  6. **Mục 6 (`ApplyWindZoneAsync` — dòng 382–390) — Null check `rb` sau mỗi nhịp chờ:**
     - Trong vòng `while`, thêm `if (rb == null) break;` sau `await UniTask.WaitForFixedUpdate(token);` để tránh lỗi nếu vật thể bị `Destroy` trước khi vùng gió kết thúc.
  7. **Lỗi ngắt dòng cứng trong Markdown tạo khoảng trắng thừa sau `(` và thiếu `>` ở blockquote:**
     - Dòng `175–176` (`( \n overhead)`), `266–267` (`( \n Destroy(gameObject))`), `373–374` (`( \n ForceMode.Force)`) hiển thị thành `( overhead)`, `( Destroy(gameObject))`, `( ForceMode.Force)`.
     - Dòng `206` và `254` nằm trong `blockquote` nhưng thiếu `>` ở đầu dòng. Cần chuẩn hóa lại toàn bộ.

### 3.3. Tính năng Blog & Đề xuất Mở rộng Nội dung
- **Hiện trạng các tính năng Blog:**
  - *Đã có:* Thời gian đọc trên `/blog` (`showReadingTime: true`), RSS/Atom (`/blog/rss.xml`, `/blog/atom.xml`), TOC mặc định (`h2`–`h3`), Giscus bình luận, Tìm kiếm cục bộ.
  - *Cần cải thiện:*
    1. **Tìm kiếm tiếng Việt:** Trong [docusaurus.config.js](file:///d:/MANH/BLOG/Manhddm.github.io/docusaurus.config.js#L104) đang để `language: ['en']`. Cần Việt hóa nhãn/placeholder của thanh tìm kiếm và kiểm tra nút search trên Navbar mobile.
    2. **Xác nhận Giscus:** Kiểm tra repo `Manhddm/manhddm.github.io` trên GitHub đã bật **Discussions** và cài đặt app **giscus** đúng với `repoId`/`categoryId` trong config chưa.
    3. **Hiển thị thời gian đọc ở Trang chủ & Link RSS ở Footer/Blog:** Tăng khả năng khám phá nội dung.
    4. **Chuỗi bài viết (Series) + Bài viết liên quan + Repo Demo mẫu:**
       - Tạo component `<SeriesBox />` nối Bài 1 (DI) → Bài 2 (UniTask) thành chuỗi **"Kiến trúc Unity thực chiến"**.
       - Tự động gợi ý **Bài viết liên quan** cùng tag ở cuối bài (trước khung Giscus).
       - Gắn box liên kết đến 1 GitHub repo demo (ví dụ `Manhddm/unity-architecture-labs`) chứa sẵn script & NUnit test của từng bài.
- **Đề xuất 7 ý tưởng bài viết tiếp theo phù hợp chuyên môn của bạn:**
  1. *Object Pooling trong Unity không chỉ là `SetActive(false)`: Dùng `UnityEngine.Pool` và cách tránh lỗi "rác trạng thái"* (nối trực tiếp ghi chú Pool ở cuối mục 5 bài UniTask).
  2. *Giao tiếp tách rời trong Unity: Đặt lên bàn cân `C# event/Action`, `UnityEvent` và `ScriptableObject Event Channel`*.
  3. *Đi săn GC Allocation trong `Update()`: Đọc Unity Profiler và 6 thủ phạm âm thầm gây giật khung hình*.
  4. *Từ DI thủ công sang VContainer: Tổ chức `LifetimeScope` gọn sạch cho dự án Unity nhiều Scene*.
  5. *Thiết kế State Machine cho Nhân vật & Quái vật: Thoát khỏi rừng `bool`/`if-else` mà không làm phức tạp hóa code*.
  6. *Cân bằng độ khó màn chơi bằng mô phỏng Monte Carlo trong C# (Kinh nghiệm thực tế từ game Match-3)* (gắn trực tiếp blog kỹ thuật với portfolio).
  7. *Dùng `ScriptableObject` đúng cách: Tách Config bất biến và Runtime Data để không bao giờ làm bẩn asset khi bấm Play*.

---

## 4. Đánh giá chi tiết Phần C — Kỹ thuật, SEO, Hiệu năng & UX/Mobile

### 4.1. Ảnh Open Graph (`og:image` / `twitter:image`) đang dùng `.svg`
- [docusaurus.config.js](file:///d:/MANH/BLOG/Manhddm.github.io/docusaurus.config.js#L118) trỏ tới `img/social-card.svg`. Facebook, LinkedIn, Zalo, Discord và X/Twitter **không hiển thị ảnh xem trước dạng SVG**.
- **Đề xuất:** Render sang `static/img/social-card.png` chuẩn `1200x630`, đồng thời viết script nhỏ tự sinh ảnh PNG `1200x630` riêng cho từng bài blog từ tiêu đề và tags.

### 4.2. Link mạng xã hội & Tư vấn hiển thị Facebook cá nhân
- **Facebook (`https://web.facebook.com/dongducmanhyb`):** Xuất hiện ở 4 chỗ ([docusaurus.config.js](file:///d:/MANH/BLOG/Manhddm.github.io/docusaurus.config.js#L184), [authors.yml](file:///d:/MANH/BLOG/Manhddm.github.io/blog/authors.yml#L8), [about.js](file:///d:/MANH/BLOG/Manhddm.github.io/src/pages/about.js#L114), [README.md](file:///d:/MANH/BLOG/Manhddm.github.io/README.md#L39)). Cần đổi `web.facebook.com` → `https://www.facebook.com/dongducmanhyb`.
- **Có nên để Facebook cá nhân trên site nghề nghiệp?**  
  *Khuyến nghị:* Trên trang CV ([about.js](file:///d:/MANH/BLOG/Manhddm.github.io/src/pages/about.js)), nên **bỏ nút Facebook, thay bằng nút Email trực tiếp và nút Tải CV (PDF)** vì nhà tuyển dụng ưu tiên GitHub, LinkedIn và Email. Nếu bạn hay chia sẻ bài viết lên các cộng đồng Unity Việt Nam trên Facebook, chỉ nên giữ link `facebook.com/dongducmanhyb` ở thẻ tác giả bài blog hoặc Footer.
- **LinkedIn (`https://www.linkedin.com/in/m%E1%BA%A1nh-%C4%91%E1%BB%93ng-%C4%91%E1%BB%A9c-b2366b330`):** URL đang bị percent-encode tiếng Việt có dấu rất dài. Bạn nên vào LinkedIn → *Edit public profile & URL* đổi sang slug gọn như `linkedin.com/in/manhddm` rồi cập nhật lại toàn repo.

### 4.3. Kiểm tra SEO kỹ thuật (từ kết quả `build/`)
- **Thiếu `static/robots.txt`:** Trong thư mục `build/` hiện chưa có `robots.txt`. Cần thêm file này với `Sitemap: https://manhddm.github.io/sitemap.xml`.
- **Thiếu `trailingSlash: false`:** Nên khai báo tường minh trong `docusaurus.config.js` để tránh redirect 301 trên GitHub Pages lệch với `<link rel="canonical">`.
- **Hậu tố `<title>` bị lặp chữ "Unity":** `title: 'Manhddm Unity'` khiến tiêu đề bài blog hoặc trang chủ thành `... | Manhddm Unity`. Đề xuất đổi `title` gốc thành `'Manhddm'` hoặc `'Đồng Đức Mạnh'`.
- **JSON-LD & Meta Description:** Khi bổ sung `description` và `keywords` vào front matter mỗi bài viết, structured data `BlogPosting` sẽ có đầy đủ trường `keywords` (hiện đang rỗng `[]`) và mô tả trọn câu.
- **Alt ảnh & Heading:** Tất cả `<img>` hiện có đều đã có `alt`, thứ bậc `h1` → `h2` → `h3` chuẩn ngữ nghĩa.

### 4.4. Tối ưu Ảnh, Tài nguyên thừa, Mobile Layout & Lighthouse
- **LỖI GIAO DIỆN MOBILE NGHIÊM TRỌNG trên Navbar ([custom.css](file:///d:/MANH/BLOG/Manhddm.github.io/src/css/custom.css#L127-L143)):**  
  Trong DOM của Docusaurus, `<NavbarMobileSidebar />` (`position: fixed`) nằm **bên trong** `<nav class="navbar">`. Việc đặt `backdrop-filter: blur(14px)` (và `transform`) trực tiếp lên `.navbar` biến `.navbar` thành *containing block* cho mọi phần tử con `position: fixed`, khiến **menu trượt trên điện thoại bị nhốt và cắt cụt trong thanh viên thuốc cao ~68px thay vì phủ toàn màn hình**.  
  *Cách sửa:* Chuyển `backdrop-filter` sang pseudo-element `.navbar::before` và vô hiệu hóa `transform` khi `.navbar-sidebar--show` đang mở.
- **Ảnh nặng chưa tối ưu kích thước:**
  - `static/img/avatar-real.jpg` có kích thước gốc `960x1280` nặng **`194 KB`** cho khung hiển thị tối đa `240x240`, lại tải ngay từ đầu dù đang ở `opacity: 0` và thiếu thuộc tính `width`/`height`. Chuyển sang **WebP `480x480`** sẽ giảm xuống còn khoảng ~20 KB (tiết kiệm ~90% dung lượng).
  - Tương tự chuyển `static/img/avatar.png` (`460x460`, `10 KB`) sang WebP tối ưu và thêm `loading="lazy"` cho mọi ảnh dưới màn hình đầu tiên.
- **Tài nguyên thừa & `.gitignore`:**
  - `static/images/Frosting.webp` (`30 KB`) và `static/images/FrostingDark.webp` (`30 KB`) từ template cũ không còn được tham chiếu ở đâu.
  - `static/fonts/Althite.woff2` (`34 KB`) và `Rubik.woff2` (`111 KB`) đứng sau `'Lexend'` trong font stack nên gần như không được dùng.
  - Thư mục `.idea/` đang hiện untracked trong `git status` — cần thêm `.idea/` vào `.gitignore`.
- **Độ tương phản màu (WCAG AA / Accessibility) & Motion:**
  - Trong Light Mode, `--color-alt-text: rgba(83, 78, 73, 0.75)` trên nền xanh nhạt `rgb(228, 237, 255)` chỉ đạt độ tương phản **~3.8:1** (dưới chuẩn `4.5:1` cho chữ nhỏ như `.postDate`), dễ bị Lighthouse trừ điểm Accessibility. Cần tăng nhẹ độ đậm của `--color-alt-text` và `--color-primary`.
  - Bổ sung `@media (prefers-reduced-motion: reduce)` cho các hiệu ứng nảy/phóng to.

---

## 5. Danh sách Việc đề xuất & Lộ trình theo Commit/Branch

Mỗi nhóm việc sẽ được triển khai trên **1 branch / commit riêng**, chạy `npm run build` kiểm tra sạch lỗi trước khi chuyển nhóm tiếp theo:

| Nhóm (Branch dự kiến) | Hạng mục công việc | Ưu tiên | Công sức | Thông tin phụ thuộc từ Mạnh |
|---|---|---|---|---|
| **Nhóm 1:** `fix/tech-seo-mobile-perf` | - Sửa lỗi menu Mobile Navbar bị cắt cụt do `backdrop-filter`<br>- Chuyển `social-card.svg` → `social-card.png` (`1200x630`) + ảnh OG riêng cho 2 bài blog<br>- Thêm `static/robots.txt`, `trailingSlash: false`, rút gọn `<title>` gốc<br>- Tối ưu `avatar-real.jpg` & `avatar.png` sang WebP đúng kích thước, thêm `width`/`height`, dọn `Frosting*.webp` thừa & thêm `.idea/` vào `.gitignore`<br>- Sửa độ tương phản WCAG AA, thêm `prefers-reduced-motion`, giảm `scale(1.5)` trên Hero Avatar | **Cao** | ~1.5–2h | Quyết định giữ/gỡ Facebook & URL LinkedIn gọn (nếu đã đổi) |
| **Nhóm 2:** `docs/blog-review-and-frontmatter` | - Bổ sung `description`, `keywords`, `image` cho cả 2 bài blog (hết lỗi cắt chữ *"…chờ tải màn"* & mất `<...>`)<br>- Áp dụng các chỉnh sửa câu chữ, lỗi ngắt dòng ngoặc đơn Markdown, bổ sung class/null-safe/reset Pool cho code mẫu Bài 1 & Bài 2<br>- Chuẩn hóa `blog/tags.yml` | **Cao** | ~1–1.5h | Duyệt các đề xuất sửa câu chữ/code ở mục 3.1 & 3.2 |
| **Nhóm 3:** `feat/portfolio-home-and-projects` | - Hero: cập nhật Tagline đã chọn, đổi CTA chính thành **"Dự án game"**, chuẩn hóa viết hoa tự nhiên<br>- Thay `require.context` bằng nguồn metadata nhẹ có **thời gian đọc**<br>- Thêm section **1–2 Dự án nổi bật** ngay dưới Hero<br>- Hoàn thiện trang `/projects` theo cấu trúc Case Study từ dữ liệu thật | **Cao** | ~2–3h | Chọn Tagline Hero + Dữ liệu/ảnh/số liệu/link dự án thật |
| **Nhóm 4:** `feat/about-cv-page` | - Nâng cấp `/about` thành trang Giới thiệu & Web CV: nút **Tải CV (PDF)**, liên hệ trực tiếp (**Email** có nút copy, LinkedIn, GitHub), **Kỹ năng theo mảng**, Kinh nghiệm / Học vấn | **Trung – Cao** | ~1.5–2h | Email, file CV PDF, danh sách kỹ năng & kinh nghiệm/học vấn thật |
| **Nhóm 5:** `feat/blog-ux-enhancements` | - Việt hóa UI tìm kiếm cục bộ & kiểm tra responsive ô search<br>- Thêm `<SeriesBox />` nối bài DI → UniTask & mục **Bài viết liên quan** cuối bài<br>- Thêm link RSS/Atom ở Footer & `/blog`, hộp link Repo Demo mẫu | **Trung bình** | ~1.5–2h | Xác nhận Giscus Discussions & link repo demo (nếu có) |
| **Nhóm 6:** `feat/i18n-english` | - Bật tiếng Anh theo phương án đã chọn (Docusaurus `i18n` đầy đủ cho Home/Projects/About/Navbar/Footer hoặc chuyển ngữ gọn trên trang CV) | **Thấp – Trung** | ~2–3h (A) / ~1h (B) | Chọn Phương án i18n-A hay i18n-B + bản dịch/CV tiếng Anh (nếu có) |

---

## 6. Danh sách Câu hỏi & Thông tin cần Mạnh bổ sung

Để mình tiến hành sửa chính xác và **không bịa bất kỳ số liệu hay kỹ năng nào**, bạn vui lòng trả lời các mục dưới đây:

1. **Tagline Hero trang chủ:** Bạn chọn **Phương án 1, 2, 3** ở Mục 2.2 hay muốn chỉnh lại theo ý riêng?
2. **Thông tin Dự án thật (`/projects` & Hero):**
   - 3 dự án trong [src/data/projects.js](file:///d:/MANH/BLOG/Manhddm.github.io/src/data/projects.js) (*Match-3 Puzzle Adventure*, *Cyber Arena Survivor*, *Unity Clean Architecture & Toolkit*) có phải là dự án thật của bạn không, hay cần thay bằng danh sách dự án khác? Đâu là **1–2 dự án tiêu biểu nhất** bạn muốn ghim ngay dưới Hero?
   - Với mỗi dự án thật, nhờ bạn cung cấp:
     - **Vai trò của bạn** (Solo Dev / Gameplay Programmer trong team mấy người...)?
     - **Kết quả / Số liệu thực tế** (FPS mục tiêu/thực tế, dung lượng build, thời gian làm, số màn chơi, lượt tải hoặc thành tích)?
     - **Ảnh chụp màn hình hoặc GIF gameplay** (bạn có sẵn file để đưa vào `static/img/projects/` chưa)?
     - **Link thật:** Link GitHub từng dự án (hoặc ghi *"Private Repo"*), link chơi thử (itch.io / WebGL / APK / Store), link video YouTube?
3. **Thông tin Trang Giới thiệu / CV (`/about`):**
   - **Email liên hệ công việc** bạn muốn hiển thị?
   - **File CV (PDF):** Bạn đã có file PDF để đặt vào `static/files/` chưa (tiếng Việt, tiếng Anh hay cả hai)?
   - **Kỹ năng thực tế:** Trong 3 nhóm kỹ năng ở `src/data/projects.js` (ví dụ *Unity 6*, *UI Toolkit*, *URP & Shader Graph*, *Addressables*, *NUnit*, *CI/CD cơ bản*...), bạn muốn **giữ, thêm hay bỏ** mục nào để phản ánh đúng năng lực thật?
   - **Kinh nghiệm / Học vấn / Thành tích:** Bạn có muốn hiển thị các mốc công việc, trường học hoặc Game Jam lên trang `/about` không?
4. **Mạng xã hội:**
   - Bạn có đồng ý **gỡ nút Facebook khỏi trang CV (`/about`)** (thay bằng Email + Tải CV) và chỉ giữ link `www.facebook.com/dongducmanhyb` ở thẻ tác giả bài blog / Footer (hoặc bỏ hẳn)?
   - Bạn có muốn tự đổi slug LinkedIn cho gọn trước rồi gửi mình link mới để cập nhật toàn site không?
5. **Đa ngôn ngữ (`i18n`):** Bạn chọn **Phương án i18n-A** (Docusaurus `i18n` `/en/...` cho Home + Projects + About), **Phương án i18n-B** (chuyển ngữ gọn trên trang CV), hay để Nhóm 6 làm sau cùng?
6. **Blog & Bình luận Giscus:**
   - Bạn có đồng ý toàn bộ các đề xuất chỉnh sửa câu chữ & code cho 2 bài *Dependency Injection* và *UniTask* ở Mục 3.1 – 3.2 không?
   - Repo `Manhddm/manhddm.github.io` trên GitHub đã bật tab **Discussions** và cài app **giscus** khớp với `repoId`/`categoryId` hiện tại chưa?
