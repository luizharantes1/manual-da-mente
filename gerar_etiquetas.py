#!/usr/bin/env python3
"""
╔══════════════════════════════════════════════════════════════╗
║   GERADOR DE ETIQUETAS - COE · Centro de Excelência         ║
║   Notebooks com QR Code + Logo V.COE                        ║
║                                                              ║
║   Como usar:                                                 ║
║   1. pip install reportlab pillow qrcode                     ║
║   2. python gerar_etiquetas.py                               ║
║   3. Abra o PDF gerado e imprima                             ║
╚══════════════════════════════════════════════════════════════╝
"""

# ─── Dependências ─────────────────────────────────────────────────────────────

import qrcode
import qrcode.image.pil
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_LEFT
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Spacer, Image as RLImage,
    Paragraph, Table, TableStyle
)
import io, os, textwrap

# ══════════════════════════════════════════════════════════════════════════════
# ▶ EDITE AQUI — Adicione os notebooks que precisam de etiqueta
# ══════════════════════════════════════════════════════════════════════════════

NOTEBOOKS = [
    # ( Service_Tag,  Hostname,   Modelo           )
    ("G03HX14",  "cwb3793",  "Dell Latitude 3440"),
    ("2QD9B44",  "cwb3972",  "Dell Latitude 3440"),
    ("5RVQH24",  "cwb3918",  "Dell Latitude 3440"),
    # Adicione novas linhas aqui ↓
    # ("XXXXXXX",  "cwbXXXX",  "Dell Latitude XXXX"),
]

# ══════════════════════════════════════════════════════════════════════════════
# ▶ LOGO V.COE — Renderizada como HTML/SVG → PNG via Pillow
# Não depende de arquivo externo. A logo é gerada programaticamente.
# ══════════════════════════════════════════════════════════════════════════════

def gerar_logo_vcoe(width: int = 400, height: int = 160) -> Image.Image:
    """
    Gera a logo V.COE programaticamente usando PIL.
    Reproduz o estilo da marca: V azul + .coe roxo.
    Não precisa de arquivo de imagem externo.
    """
    img = Image.new("RGBA", (width, height), (255, 255, 255, 0))
    d   = ImageDraw.Draw(img)

    try:
        base = "/usr/share/fonts/truetype/dejavu/"
        f_v   = ImageFont.truetype(base + "DejaVuSans-Bold.ttf",   int(height * 0.85))
        f_dot = ImageFont.truetype(base + "DejaVuSans-Bold.ttf",   int(height * 0.72))
        f_coe = ImageFont.truetype(base + "DejaVuSans-Bold.ttf",   int(height * 0.72))
    except:
        f_v = f_dot = f_coe = ImageFont.load_default()

    # Cores da marca V.COE
    AZUL  = (37,  99, 235, 255)   # V   — azul vivo
    ROXO  = (109, 40, 217, 255)   # .coe — roxo

    # Posições
    padding = 8
    d.text((padding, 0),       "V",    font=f_v,   fill=AZUL)
    d.text((padding + 95, 18), ".",    font=f_dot, fill=ROXO)
    d.text((padding + 120, 18),"coe",  font=f_coe, fill=ROXO)

    return img

# ══════════════════════════════════════════════════════════════════════════════
# ▶ QR CODE — Gerado com a lib qrcode (padrão ISO, leitura garantida)
# ══════════════════════════════════════════════════════════════════════════════

def gerar_qr(data: str, size_px: int = 320) -> Image.Image:
    """
    Gera QR Code real e legível via biblioteca qrcode.
    O conteúdo é a Service Tag — o Power Apps vai ler e buscar no SharePoint.
    """
    qr = qrcode.QRCode(
        version=2,
        error_correction=qrcode.constants.ERROR_CORRECT_M,  # 15% de correção
        box_size=10,
        border=2,
    )
    qr.add_data(data)
    qr.make(fit=True)

    qr_img = qr.make_image(
        fill_color=(30, 40, 80),    # azul escuro (não preto puro)
        back_color=(255, 255, 255)
    ).convert("RGBA")

    return qr_img.resize((size_px, size_px), Image.LANCZOS)

# ══════════════════════════════════════════════════════════════════════════════
# ▶ ETIQUETA — Cada etiqueta é uma imagem PIL
# ══════════════════════════════════════════════════════════════════════════════

# Dimensões da etiqueta (alta resolução, ~92mm × 49mm a 300dpi)
W, H   = 1100, 580
RADIUS = 50
MARGIN = 45

# Paleta de cores
C_BORDA     = (210, 215, 228, 255)
C_RODAPE    = (185, 190, 200, 255)
C_AZUL_ESC  = (30,  40,  80)
C_AZUL_MED  = (21,  101, 192)
C_CINZA_LBL = (155, 160, 175)
C_LINHA     = (210, 215, 228)
C_BRANCO    = (252, 252, 255)

def fazer_etiqueta(st: str, hn: str, mod: str) -> Image.Image:
    """
    Monta uma etiqueta completa como imagem PIL.
    Layout: Logo (topo esquerdo) | Textos (centro) | QR Code (direita)
    """
    canvas = Image.new("RGBA", (W, H), (0, 0, 0, 0))

    # ── 1. Sombra suave ──────────────────────────────────────────────────────
    sombra = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(sombra).rounded_rectangle(
        [5, 7, W - 5, H - 2], radius=RADIUS, fill=(170, 175, 195, 50)
    )
    canvas = Image.alpha_composite(canvas, sombra.filter(ImageFilter.GaussianBlur(9)))

    # ── 2. Corpo branco com borda ─────────────────────────────────────────────
    corpo = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    dc    = ImageDraw.Draw(corpo)
    dc.rounded_rectangle(
        [2, 2, W - 2, H - 2],
        radius=RADIUS,
        fill=(255, 255, 255, 255),
        outline=C_BORDA,
        width=3
    )

    # ── 3. Rodapé cinza ───────────────────────────────────────────────────────
    rod_y = H - 72
    dc.rounded_rectangle([2, rod_y, W - 2, H - 2], radius=RADIUS, fill=C_RODAPE)
    dc.rectangle([2, rod_y, W - 2, rod_y + RADIUS],  fill=C_RODAPE)  # cobre arredondamento
    canvas = Image.alpha_composite(canvas, corpo)

    # ── 4. Logo V.COE (renderizada, não arquivo) ──────────────────────────────
    logo = gerar_logo_vcoe(width=340, height=100)
    canvas.paste(logo, (MARGIN, MARGIN + 5), logo)

    # ── 5. Divisória vertical ─────────────────────────────────────────────────
    div_x = W // 2 + 25
    draw  = ImageDraw.Draw(canvas)
    draw.line([(div_x, MARGIN + 15), (div_x, rod_y - 20)],
              fill=(218, 222, 235, 160), width=2)

    # ── 6. QR Code ────────────────────────────────────────────────────────────
    qr_sz = 310
    qr    = gerar_qr(st, size_px=qr_sz)
    qr_x  = W - MARGIN - qr_sz + 10
    qr_y  = (rod_y - qr_sz) // 2 - 5
    canvas.paste(qr, (qr_x, qr_y), qr)

    # ── 7. Fontes ─────────────────────────────────────────────────────────────
    try:
        base   = "/usr/share/fonts/truetype/dejavu/"
        f_lbl  = ImageFont.truetype(base + "DejaVuSans.ttf",        22)
        f_val  = ImageFont.truetype(base + "DejaVuSans-Bold.ttf",   30)
        f_st   = ImageFont.truetype(base + "DejaVuSansMono-Bold.ttf", 26)
        f_rod  = ImageFont.truetype(base + "DejaVuSans.ttf",        20)
    except:
        f_lbl = f_val = f_st = f_rod = ImageFont.load_default()

    # ── 8. Textos ─────────────────────────────────────────────────────────────
    draw  = ImageDraw.Draw(canvas)
    tx    = MARGIN
    lw    = div_x - MARGIN - 20   # largura das linhas sublinhadas

    def campo(y, label, valor, fonte_val=f_val, cor_val=C_AZUL_ESC):
        draw.text((tx, y),       label,  font=f_lbl,    fill=C_CINZA_LBL)
        draw.text((tx, y + 26),  valor,  font=fonte_val, fill=cor_val)
        draw.line([(tx, y + 62), (tx + lw, y + 62)], fill=C_LINHA, width=1)

    # Calcula posição Y de início (abaixo da logo + margem)
    y0 = MARGIN + 100 + 30

    campo(y0,       "Hostname:",    hn)
    campo(y0 + 80,  "Modelo:",      mod)
    campo(y0 + 160, "ST:",          st,  fonte_val=f_st, cor_val=C_AZUL_MED)

    # ── 9. Texto do rodapé ────────────────────────────────────────────────────
    draw.text(
        (W // 2, rod_y + 36),
        "Centro de Excelência Votorantim  ·  TI",
        font=f_rod, fill=C_BRANCO, anchor="mm"
    )

    return canvas

# ══════════════════════════════════════════════════════════════════════════════
# ▶ PDF — Monta o documento final com 2 etiquetas por linha
# ══════════════════════════════════════════════════════════════════════════════

def gerar_pdf(notebooks: list, output_path: str) -> None:
    """
    Gera o PDF final com todas as etiquetas, 2 por linha,
    com linha de corte entre as linhas.
    """
    doc = SimpleDocTemplate(
        output_path,
        pagesize=A4,
        leftMargin=10*mm, rightMargin=10*mm,
        topMargin=10*mm, bottomMargin=10*mm,
        title="Etiquetas COE · Notebooks",
        author="Time de TI · COE",
    )

    story = []

    # Cabeçalho minimalista
    story.append(Paragraph(
        "Etiquetas de Controle  ·  Notebooks  ·  COE",
        ParagraphStyle("hdr", fontName="Helvetica-Bold", fontSize=11,
                       textColor=colors.HexColor("#0F2D57"), alignment=TA_CENTER)
    ))
    story.append(Paragraph(
        "Imprima  ·  Recorte na linha tracejada  ·  Cole na tampa do notebook",
        ParagraphStyle("sub", fontName="Helvetica-Oblique", fontSize=8,
                       textColor=colors.HexColor("#AAAAAA"),
                       alignment=TA_CENTER, spaceBefore=3)
    ))
    story.append(Spacer(1, 5*mm))

    # Dimensões de cada etiqueta no PDF
    etiq_w = 90*mm
    etiq_h = etiq_w * (H / W)

    # Agrupa notebooks em pares (2 por linha)
    pares = [notebooks[i:i+2] for i in range(0, len(notebooks), 2)]

    for idx_par, par in enumerate(pares):

        # Linha de corte entre pares (não antes do primeiro)
        if idx_par > 0:
            story.append(Spacer(1, 2*mm))
            story.append(Paragraph(
                "· · · · · · · · · · · · · · · · · · · · · ✂ · · · · · · · · · · · · · · · · · · · · ·",
                ParagraphStyle("cut", fontName="Helvetica", fontSize=7,
                               textColor=colors.HexColor("#CCCCCC"), alignment=TA_CENTER)
            ))
            story.append(Spacer(1, 2*mm))

        # Gera imagens das etiquetas do par
        cells = []
        for nb in par:
            print(f"  Gerando: {nb[1]} | {nb[0]} ...")
            etiq = fazer_etiqueta(*nb)

            # Converte RGBA → RGB com fundo branco
            bg = Image.new("RGB", etiq.size, (255, 255, 255))
            bg.paste(etiq, mask=etiq.split()[3])

            buf = io.BytesIO()
            bg.save(buf, format="PNG", dpi=(300, 300))
            buf.seek(0)

            cells.append(RLImage(buf, width=etiq_w, height=etiq_h))

        # Preenche com espaço se número ímpar
        if len(cells) == 1:
            cells.append(Spacer(etiq_w, etiq_h))

        # Tabela 2 colunas
        t = Table([cells], colWidths=[etiq_w + 4*mm, etiq_w + 4*mm])
        t.setStyle(TableStyle([
            ("ALIGN",         (0, 0), (-1, -1), "CENTER"),
            ("VALIGN",        (0, 0), (-1, -1), "MIDDLE"),
            ("LEFTPADDING",   (0, 0), (-1, -1), 2*mm),
            ("RIGHTPADDING",  (0, 0), (-1, -1), 2*mm),
            ("BOTTOMPADDING", (0, 0), (-1, -1), 2*mm),
        ]))
        story.append(t)

    # Rodapé do PDF
    story.append(Spacer(1, 5*mm))
    story.append(Paragraph(
        f"COE · Time de TI  |  {len(notebooks)} etiqueta(s) gerada(s)",
        ParagraphStyle("ft", fontName="Helvetica", fontSize=7,
                       textColor=colors.HexColor("#CCCCCC"), alignment=TA_CENTER)
    ))

    doc.build(story)
    print(f"\n  PDF salvo em: {output_path}")

# ══════════════════════════════════════════════════════════════════════════════
# ▶ EXECUÇÃO
# ══════════════════════════════════════════════════════════════════════════════

if __name__ == "__main__":
    print("=" * 60)
    print("  GERADOR DE ETIQUETAS — COE")
    print("=" * 60)
    print(f"\n  {len(NOTEBOOKS)} notebook(s) encontrado(s)\n")

    output = "Etiquetas_COE.pdf"

    gerar_pdf(NOTEBOOKS, output)

    print("\n" + "=" * 60)
    print("  CONCLUÍDO!")
    print(f"  Arquivo: {output}")
    print("=" * 60)
