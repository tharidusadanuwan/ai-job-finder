import fitz  # PyMuPDF


# ============================================================
# EXTRACT TEXT FROM PDF
# ============================================================

def extract_text_from_pdf(file_bytes):

    text = ""

    # ========================================================
    # OPEN PDF FROM BYTES
    # ========================================================

    pdf_document = fitz.open(
        stream=file_bytes,
        filetype="pdf"
    )

    try:

        # ====================================================
        # EXTRACT TEXT FROM EVERY PAGE
        # ====================================================

        for page in pdf_document:

            text += page.get_text()

    finally:

        # ====================================================
        # CLOSE PDF
        # ====================================================

        pdf_document.close()

    return text