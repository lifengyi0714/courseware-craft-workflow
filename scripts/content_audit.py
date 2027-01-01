#!/usr/bin/env python3
"""
Step 1 免费资料盘点脚本 (content_audit.py)
扫描指定课程资料目录，统计文本字数、页数/段落数与媒体资产，生成 manifest.json 与可读盘点报告。
仅使用 Python 标准库及环境可选解析库（python-pptx / python-docx / pypdf）。
"""

import argparse
import json
import os
from datetime import datetime
from pathlib import Path

MEDIA_EXTS = {
    "image": {".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg", ".bmp"},
    "audio": {".mp3", ".wav", ".m4a", ".ogg", ".aac"},
    "video": {".mp4", ".webm", ".mov", ".m4v"},
}
DOC_EXTS = {".pptx", ".docx", ".pdf", ".md", ".txt"}


def inspect_pptx(path: Path) -> dict:
    try:
        from pptx import Presentation  # type: ignore
    except ImportError:
        return {"status": "parser_unavailable", "note": "未安装 python-pptx，请由 Agent 直接读取"}

    prs = Presentation(str(path))
    slides_info = []
    total_chars = 0
    notes_count = 0
    for idx, slide in enumerate(prs.slides, 1):
        texts = []
        for shape in slide.shapes:
            if getattr(shape, "has_text_frame", False):
                t = shape.text_frame.text.strip()
                if t:
                    texts.append(t)
        notes = ""
        if slide.has_notes_slide and slide.notes_slide.notes_text_frame:
            notes = slide.notes_slide.notes_text_frame.text.strip()
        if notes:
            notes_count += 1
        joined = "\n".join(texts)
        total_chars += len(joined)
        slides_info.append({
            "page": idx,
            "title_preview": texts[0][:60] if texts else "(无文本标题)",
            "char_count": len(joined),
            "has_speaker_notes": bool(notes),
            "notes_char_count": len(notes),
        })
    return {
        "status": "ok",
        "slide_count": len(slides_info),
        "total_chars": total_chars,
        "slides_with_notes": notes_count,
        "pages": slides_info,
    }


def inspect_docx(path: Path) -> dict:
    try:
        import docx  # type: ignore
    except ImportError:
        return {"status": "parser_unavailable", "note": "未安装 python-docx，请由 Agent 直接读取"}

    doc = docx.Document(str(path))
    paras = [p.text.strip() for p in doc.paragraphs if p.text.strip()]
    total_chars = sum(len(p) for p in paras)
    return {
        "status": "ok",
        "paragraph_count": len(paras),
        "table_count": len(doc.tables),
        "total_chars": total_chars,
        "preview": paras[:5],
    }


def inspect_pdf(path: Path) -> dict:
    try:
        from pypdf import PdfReader  # type: ignore
    except ImportError:
        return {"status": "parser_unavailable", "note": "未安装 pypdf，请由 Agent 直接读取"}

    reader = PdfReader(str(path))
    total_chars = 0
    empty_pages = []
    for i, page in enumerate(reader.pages, 1):
        txt = (page.extract_text() or "").strip()
        total_chars += len(txt)
        if not txt:
            empty_pages.append(i)
    return {
        "status": "ok",
        "page_count": len(reader.pages),
        "total_chars": total_chars,
        "possible_scanned_or_image_pages": empty_pages,
    }


def inspect_text(path: Path) -> dict:
    text = path.read_text(encoding="utf-8", errors="ignore")
    lines = [ln.strip() for ln in text.splitlines() if ln.strip()]
    return {
        "status": "ok",
        "line_count": len(lines),
        "total_chars": len(text.strip()),
    }


def scan_directory(source_dir: Path) -> dict:
    documents = []
    media = {"image": [], "audio": [], "video": []}
    other_files = []

    for root, _, files in os.walk(source_dir):
        for fname in sorted(files):
            if fname.startswith("."):
                continue
            fpath = Path(root) / fname
            rel = str(fpath.relative_to(source_dir))
            ext = fpath.suffix.lower()
            size_kb = round(fpath.stat().st_size / 1024, 1)

            if ext in DOC_EXTS:
                if ext == ".pptx":
                    detail = inspect_pptx(fpath)
                elif ext == ".docx":
                    detail = inspect_docx(fpath)
                elif ext == ".pdf":
                    detail = inspect_pdf(fpath)
                else:
                    detail = inspect_text(fpath)
                documents.append({"path": rel, "ext": ext, "size_kb": size_kb, "detail": detail})
            else:
                matched = False
                for mtype, exts in MEDIA_EXTS.items():
                    if ext in exts:
                        media[mtype].append({"path": rel, "size_kb": size_kb})
                        matched = True
                        break
                if not matched:
                    other_files.append({"path": rel, "ext": ext, "size_kb": size_kb})

    return {
        "generated_at": datetime.now().isoformat(timespec="seconds"),
        "source_dir": str(source_dir.resolve()),
        "summary": {
            "document_count": len(documents),
            "image_count": len(media["image"]),
            "audio_count": len(media["audio"]),
            "video_count": len(media["video"]),
            "other_count": len(other_files),
        },
        "documents": documents,
        "media": media,
        "other_files": other_files,
        "chapters": [],
        "audit_gate": {
            "step1_confirmed": False,
            "step2_confirmed": False,
            "step3_sample_confirmed": False,
            "pro_unlocked": False,
        },
    }


def main() -> None:
    parser = argparse.ArgumentParser(description="Step 1 课程原始资料盘点脚本")
    parser.add_argument("source_dir", help="包含原始 PPT/Word/PDF 和媒体文件的目录")
    parser.add_argument("--out", default="manifest.json", help="输出的 manifest.json 路径")
    args = parser.parse_args()

    src = Path(args.source_dir)
    if not src.exists() or not src.is_dir():
        raise SystemExit(f"错误：目录不存在 -> {src}")

    manifest = scan_directory(src)
    out_path = Path(args.out)
    out_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")

    s = manifest["summary"]
    print(f"[OK] 盘点完成，已生成 {out_path}")
    print(
        f"     文档: {s['document_count']} | 图片: {s['image_count']} | "
        f"音频: {s['audio_count']} | 视频: {s['video_count']} | 其他: {s['other_count']}"
    )


if __name__ == "__main__":
    main()
