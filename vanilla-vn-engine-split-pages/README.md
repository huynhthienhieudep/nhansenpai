# Visual Novel UI: Menu và Game tách riêng

Project vẫn giữ cấu trúc thư mục chính: `css/`, `js/`, `assets/`.
Hai màn hình hiện là hai trang HTML độc lập:

- `menu.html` dùng `css/menu.css` và `js/menu.js`
- `game.html` dùng `css/game.css` và `js/game.js`

## Main Menu

Menu chỉ có:
- Tên trò chơi (`.menu-title`)
- Tên tác giả bên dưới (`.menu-author`)
- Các nút điều hướng không có viền

Ảnh nền menu được gọi trực tiếp trong `css/menu.css`:

```css
url("../assets/backgrounds/main-menu.jpg")
```

Hãy đặt ảnh của bạn tại `assets/backgrounds/main-menu.jpg`, hoặc sửa đường dẫn này.

## Game / In-story

Game độc lập trong `game.html`. Ảnh nền cảnh được gọi bằng `src`:

```html
<img class="scene-background-image" src="assets/backgrounds/scene.jpg" alt="">
```

Đổi `src` sang đường dẫn ảnh khác nếu cần. Ảnh nhân vật đang dùng:

```html
<img class="story-character-image" src="assets/characters/character.png" alt="">
```

## Âm thanh

Thêm các file:
- `assets/audio/bgm.mp3`
- `assets/audio/button-click.mp3`
- `assets/audio/confirm.mp3`

Âm thanh bắt đầu sau thao tác đầu tiên do giới hạn autoplay của trình duyệt.

## Chạy

Mở `menu.html` qua hosting hoặc localhost. Nút menu sẽ chuyển sang `game.html`.
Không cần npm, Node.js, TypeScript, Vite hay framework.

`css/style.css` và `js/ui.js` cũ được giữ lại để không xóa cấu trúc/tài nguyên cũ; hai trang mới không phụ thuộc vào chúng.
