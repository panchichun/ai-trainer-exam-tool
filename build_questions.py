import json
from pathlib import Path


SOURCE = Path(r"D:\xwechat_files\wxid_onkfbej3r3kx22_b37e\msg\file\2026-05\json(3).txt")
OUT = Path(__file__).with_name("questions.js")


def normalize_item(item, index):
    options = json.loads(item["options"]) if isinstance(item.get("options"), str) else item.get("options", [])
    return {
        "id": index,
        "question": item.get("question", "").strip(),
        "options": [{"key": opt.get("Key", ""), "value": opt.get("Value", "").strip()} for opt in options],
        "answer": item.get("answer", "").strip(),
        "analysis": item.get("analysis", "").strip(),
        "note": item.get("note", "").strip(),
    }


def main():
    raw = json.loads(SOURCE.read_text(encoding="utf-8-sig"))
    questions = [normalize_item(item, i + 1) for i, item in enumerate(raw)]
    payload = json.dumps(questions, ensure_ascii=False, indent=2)
    OUT.write_text("window.QUESTION_BANK = " + payload + ";\n", encoding="utf-8")
    print(f"Wrote {len(questions)} questions to {OUT}")


if __name__ == "__main__":
    main()
