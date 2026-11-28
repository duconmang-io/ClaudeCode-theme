# duconmang theme cho Claude Code

Giao diện cho ứng dụng Claude (tab Code) theo phong cách [duconmang.io.vn](https://duconmang.io.vn):

- **Nền giấy kẻ caro** 40px, có các vệt và chấm màu xanh, đỏ, cam chạy dọc theo đường lưới.
- **Bảng màu mực và giấy**: chữ `#1D2433` trên nền `#F7F6F2`, màu nhấn xanh `#3157E8`. Chế độ tối dùng nền navy với lưới sáng mờ.
- **Tin nhắn của bạn** trông như một nút mực bo góc. **Trả lời của Claude** là thẻ giấy trắng bo góc, có góc gấp và thanh màu, xoay vòng 4 màu: mực, teal, indigo, amber.
- **Dòng gọi công cụ** dùng font code, viền mảnh.
- Hỗ trợ cả chế độ sáng và tối. Nếu bạn bật "giảm chuyển động" trong hệ điều hành, nền sẽ đứng yên.

![Light](screenshots/duconmang-theme-light.png)
![Dark](screenshots/duconmang-theme-dark.png)

## Yêu cầu

- **Ứng dụng Claude desktop** (tab Code) hoặc ứng dụng di động. Claude Code chạy trong terminal hay trong VS Code **không vẽ theme**, nên ở đó bạn sẽ không thấy gì thay đổi.
- Một bản Claude Code có hỗ trợ mod (function hooks, phiên bản 2.1.330 trở lên). Tính năng này đang ở giai đoạn early access nên có thể thay đổi giữa các bản cập nhật.
- Để cài bằng một lệnh: Claude Code trong terminal. Nếu không có, xem [Cách 2](#cách-2-tải-về-thủ-công).

## Cài đặt

### Cách 1: Một lệnh từ GitHub (khuyên dùng)

Gõ lệnh này ở dấu nhắc của một phiên Claude Code chạy trong terminal:

```
/plugin install duconmang-theme --marketplace duconmang-io/ClaudeCode-theme
```

Khi được hỏi `Add marketplace?`, gõ `y`, rồi nhấn Enter để chọn phạm vi **user**.

Hoặc chạy từ shell (PowerShell, Terminal...):

```powershell
claude plugin install duconmang-theme --marketplace duconmang-io/ClaudeCode-theme
```

Chỉ dùng ứng dụng Claude desktop, không có terminal? Mở một phiên trong tab **Code**, rồi dán tin nhắn này cho Claude:

```
Cài theme Claude Code cho mình: chạy lệnh
claude plugin install duconmang-theme --marketplace duconmang-io/ClaudeCode-theme
Nếu không tìm thấy lệnh claude, dùng file chạy ở đường dẫn trong biến môi trường CLAUDE_CODE_EXECPATH thay cho claude.
```

Claude sẽ chạy lệnh cài giúp bạn. Bạn chỉ cần bấm cho phép khi được hỏi.

### Cách 2: Tải về thủ công

1. Trên GitHub, bấm **Code**, rồi **Download ZIP**.
2. Giải nén vào một thư mục bạn sẽ **giữ lâu dài**, ví dụ `%USERPROFILE%\.claude\mods\duconmang-theme` (Windows) hoặc `~/.claude/mods/duconmang-theme` (macOS / Linux). Ngay bên trong thư mục này phải có `.claude-plugin` và `hooks`. Không để lồng thêm thư mục `ClaudeCode-theme-main`.
3. Mở file `~/.claude/settings.json` (Windows: `%USERPROFILE%\.claude\settings.json`). Nếu chưa có thì tạo mới. Thêm vào mục `env`:

```json
{
  "env": {
    "CLAUDE_CODE_PLUGIN_DIRS": "C:\Users\<tên-bạn>\.claude\mods\duconmang-theme"
  }
}
```

- Trên Windows, dùng `\` trong đường dẫn. Trên macOS / Linux, viết `~/.claude/mods/duconmang-theme`.
- Nếu file đã có mục `env` thì chỉ thêm dòng này vào. Nếu `CLAUDE_CODE_PLUGIN_DIRS` đang trỏ tới một theme khác, hãy thay bằng đường dẫn này. Hai theme không chạy chung được vì theme nào đặt sau sẽ đè lên theme kia.

### Sau khi cài

Thoát hẳn ứng dụng Claude rồi mở lại, hoặc mở một phiên Code mới. Theme chỉ được nạp khi phiên bắt đầu, nên các phiên đang chạy sẽ giữ giao diện cũ.

## Gỡ cài đặt

- Nếu cài theo Cách 1:
  ```powershell
  claude plugin uninstall duconmang-theme@duconmang
  ```
  ```powershell
  claude plugin marketplace remove duconmang
  ```
- Nếu cài theo Cách 2: xóa dòng `CLAUDE_CODE_PLUGIN_DIRS` trong `settings.json`, rồi xóa thư mục theme.

Sau đó mở một phiên mới.

## Tùy chỉnh

- `hooks/register.tsx`: bảng màu, màu bong bóng tin nhắn, hình dạng thẻ trả lời.
- `hooks/scene.ts`: nền caro. Bạn có thể đổi kích thước ô (`CELL`), danh sách vệt màu (`STREAKS`) và chấm chạy (`DOTS`), kèm tốc độ của chúng.

Sửa xong thì mở phiên mới để áp dụng.

## Gặp lỗi?

- **Không thấy gì thay đổi**: kiểm tra bạn đang dùng ứng dụng desktop chứ không phải terminal, và đã mở phiên **mới**.
- **Chữ hoặc thẻ hiện màu mặc định**: ứng dụng sẽ tự bỏ qua kiểu nào có độ tương phản quá thấp. Điều này cũng xảy ra khi bạn bật chế độ tương phản cao hoặc font trợ năng.
- Chạy `claude plugin list` để xem `duconmang-theme` có trạng thái `enabled` hay `loaded` không.

---

## English (short)

A Claude Code theme in the style of duconmang.io.vn: squared paper backdrop with colored signals running along the grid, ink-and-paper palette, folded-corner reply cards. It works in the Claude desktop app (Code tab) and mobile app, not in the terminal.

At the prompt of a terminal session:

```
/plugin install duconmang-theme --marketplace duconmang-io/ClaudeCode-theme
```

Answer `y` to add the marketplace, then press Enter for the user scope. From a shell: `claude plugin install duconmang-theme --marketplace duconmang-io/ClaudeCode-theme`. Desktop app only? Open a session in the **Code** tab and ask Claude to run that command (the bundled CLI's path is in the `CLAUDE_CODE_EXECPATH` environment variable). Restart the app or start a new session afterwards.

Made by **duconmang**, https://duconmang.io.vn
