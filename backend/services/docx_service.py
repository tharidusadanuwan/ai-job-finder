from docx import Document
import tempfile

async def extract_docx_text(file):

    contents = await file.read()

    with tempfile.NamedTemporaryFile(
        delete=False,
        suffix=".docx"
    ) as temp:

        temp.write(contents)

        temp_path = temp.name

    doc = Document(temp_path)

    text = ""

    for para in doc.paragraphs:
        text += para.text + "\n"

    return text