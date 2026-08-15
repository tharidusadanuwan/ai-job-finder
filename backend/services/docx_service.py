from docx import Document

import tempfile
import os


# ============================================================
# EXTRACT TEXT FROM DOCX
# ============================================================

async def extract_docx_text(file):

    # ========================================================
    # READ UPLOADED FILE
    # ========================================================

    contents = await file.read()

    temp_path = None

    try:

        # ====================================================
        # CREATE TEMPORARY DOCX FILE
        # ====================================================

        with tempfile.NamedTemporaryFile(
            delete=False,
            suffix=".docx"
        ) as temp:

            temp.write(contents)

            temp_path = temp.name

        # ====================================================
        # OPEN DOCX
        # ====================================================

        doc = Document(temp_path)

        text = ""

        # ====================================================
        # EXTRACT PARAGRAPHS
        # ====================================================

        for para in doc.paragraphs:

            if para.text.strip():

                text += para.text + "\n"

        # ====================================================
        # EXTRACT TABLE CONTENT
        # ====================================================

        for table in doc.tables:

            for row in table.rows:

                row_text = []

                for cell in row.cells:

                    cell_text = cell.text.strip()

                    if cell_text:

                        row_text.append(cell_text)

                if row_text:

                    text += " | ".join(row_text) + "\n"

        return text

    finally:

        # ====================================================
        # DELETE TEMPORARY FILE
        # ====================================================

        if temp_path and os.path.exists(temp_path):

            os.remove(temp_path)