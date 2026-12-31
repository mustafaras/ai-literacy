# AI Literacy — V16
This small project is entirely invented training data; it is not a real organisation’s system and has no live connection to a model.

1. Unzip it and open the project folder in VS Code with File > Open Folder.
2. If your organisation has authorised an agent (Codex or Claude Code), tell it to read AGENTS.md / CLAUDE.md and STATUS.md and to show its plan. "Do not change the source; produce only the stated outputs." Using an agent is not required.
3. If Python is already installed, run `python3 report.py` on macOS/Linux or `py report.py` with the Windows Python launcher, inside the folder. If it is not, ask your IT support to install it. The script needs no network access, packages or API key.
4. Verify the filter and the total independently in Excel: 3 open records, 750 TL, in the order T-102, T-103, T-104. Examine the CSV output and the source hash in check.json.
5. When run again the script refreshes only the two generated files. If the data are invalid it stops; do not treat earlier outputs as current.
6. If you like, try different data in a new training copy. Do not change the original input. Git is not required; keep important versions as separate copies.

Sample prompt: "Read the instruction file and STATUS.md. Look at the structure of the source. Plan first, then output to the allowed area. Run the Python script and explain it. Check the total, the number of records and the order of IDs. Do not send data outside."
