# Security Policy

1. **No secrets in Git**: Never commit `.env`, `.env.local`, `.env.production`, private keys (`*.pem`, `*.key`), API keys, tokens, or real customer data.
2. **Use `.env.example`**: Every app requiring environment variables ships a `.env.example` containing variable names only (empty values).
3. **Backup location**: Real local `.env` files were moved outside this repository to `D:\_env_backup\` during sterilization. Copy them back manually when running locally—`.gitignore` blocks them from being staged.
4. **External folders**:
   - `D:\api_keys` (private key workspace)
   - `D:\whisper_models` (large local model weights)
   - `D:\arsip-belajar\` (standalone learning exercises and unrelated projects)
5. **Key rotation checklist**: If any API key was ever committed to an older Git history (for example `GEMINI_API_KEY`, `AGENTROUTER_API_KEY`, `SWIFTROUTER_API_KEY`, `BLUESMINDS_API_KEY`, `DEEPSEEK_API_KEY`, `MIDTRANS_SERVER_KEY`, `FONNTE_TOKEN`), rotate/regenerate it in its provider dashboard.
