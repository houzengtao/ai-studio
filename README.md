# AI Studio

**AI Studio** 是以 [OpenCode](https://github.com/anomalyco/opencode)（MIT 授權）為基礎改造的桌面 AI 編程助手，已改用 AI Studio 名稱與 HWZN 標誌，免安裝、開箱即用。

> **直接下載使用 → [Releases · 最新版本](https://github.com/houzengtao/ai-studio/releases/latest)**

## 下載

| 平台 | 檔案 | 說明 |
| --- | --- | --- |
| Windows x64 | `AI-Studio-2.4.4-win-x64-portable.zip` | 解壓後直接執行 `AI Studio.exe`，免安裝 |
| macOS Apple Silicon | `AI-Studio-mac-arm64.dmg` / `.zip` | M1 / M2 / M3 / M4 晶片 |
| macOS Intel | `AI-Studio-mac-x64.dmg` / `.zip` | Intel 晶片 |

下載頁：<https://github.com/houzengtao/ai-studio/releases/latest>

### 首次啟動提示

- **Windows**：若 SmartScreen 提示「Windows 已保護您的電腦」，點「更多資訊」→「仍要執行」。
  - 若解壓後雙擊無反應（常見於用沙盒／商店版解壓工具解壓，目錄被加上 AppContainer 權限）：在終端機執行 `icacls "<解壓目錄>\AI Studio" /grant *S-1-15-2-1:(OI)(CI)(RX)`，或改用 Windows 內建「解壓縮全部」／7-Zip 重新解壓。
- **macOS**：本版為 ad-hoc 簽名、未經 Apple 公證，首次開啟請右鍵 →「打開」；或於終端機執行：

  ```bash
  xattr -dr com.apple.quarantine "/Applications/AI Studio.app"
  ```

## 特點

- 保留 OpenCode 完整的 AI 編程能力：對話、程式碼編輯、終端、檔案操作、多模型供應商
- 模型選擇預設只列出免費模型；可透過「Connect provider → Custom OpenAI-compatible provider」自行添加任何 OpenAI 相容端點（Ollama、vLLM、LM Studio 等）
- 介面與品牌改為 **AI Studio**（視窗標題、圖示、背景圖文字均為 AI Studio / HWZN）
- **已移除自動更新與賬戶登入**，不會自動連網更新，亦無需登入即可使用
- 介面精簡：設定只保留常用項目；主頁「Help」改為「About」，顯示技術支持資訊
  - 技術支持：Tom HOU
  - 網址：<https://blog.hwzngroup.org>
  - 聯繫方式：<houzengtao2021@gmail.com>
- 支援 Windows x64 與 macOS（Apple Silicon / Intel）

## 系統要求

- Windows 10 / 11（x64）
- macOS 13.0 或以上（arm64 或 x64）

## 授權

本項目以 **MIT License** 發佈，詳見 [LICENSE](LICENSE)。

本軟件衍生自 OpenCode（Copyright (c) 2025 opencode，MIT License）；AI Studio 的修改部分同樣以 MIT License 授權。

---

## English

**AI Studio** is a desktop AI coding assistant forked from [OpenCode](https://github.com/anomalyco/opencode) (MIT), rebranded with HWZN identity. Auto-update and account sign-in have been removed.

The model picker lists free models by default, and any OpenAI-compatible endpoint (Ollama, vLLM, LM Studio, …) can be added via **Connect provider → Custom OpenAI-compatible provider**.

Download the ready-to-use builds from the [latest release](https://github.com/houzengtao/ai-studio/releases/latest):

- Windows x64 (portable): `AI-Studio-2.4.4-win-x64-portable.zip` — unzip and run `AI Studio.exe`
- macOS Apple Silicon: `AI-Studio-mac-arm64.dmg` / `.zip`
- macOS Intel: `AI-Studio-mac-x64.dmg` / `.zip`

If the Windows app does not start after extracting with a sandboxed/store unzip tool, run `icacls "<extracted folder>\AI Studio" /grant *S-1-15-2-1:(OI)(CI)(RX)` or re-extract with Windows Explorer / 7-Zip.

The macOS builds are ad-hoc signed and not notarized; right-click → Open on first launch, or run `xattr -dr com.apple.quarantine "/Applications/AI Studio.app"`.

Licensed under the MIT License (see [LICENSE](LICENSE)). Derived from OpenCode, Copyright (c) 2025 opencode.
