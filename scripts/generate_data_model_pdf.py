"""Genera docs/modelo_de_datos.pdf con el schema de la base de datos.

Basado en PLAN.md §4 + lo que ya está migrado en Fase 0 (tablas Auth.js).
Re-ejecutar este script cuando el schema cambie.
"""

from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import cm
from reportlab.platypus import (
    KeepTogether,
    PageBreak,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "docs" / "modelo_de_datos.pdf"
OUT.parent.mkdir(exist_ok=True)


# -------- estilos ---------------------------------------------------------

styles = getSampleStyleSheet()
SLATE_900 = colors.HexColor("#0f172a")
SLATE_700 = colors.HexColor("#334155")
SLATE_500 = colors.HexColor("#64748b")
SLATE_200 = colors.HexColor("#e2e8f0")
SLATE_100 = colors.HexColor("#f1f5f9")
SLATE_50 = colors.HexColor("#f8fafc")
INDIGO_600 = colors.HexColor("#4f46e5")

title_style = ParagraphStyle(
    "title", parent=styles["Title"], fontSize=24, alignment=TA_LEFT,
    textColor=SLATE_900, spaceAfter=4,
)
subtitle_style = ParagraphStyle(
    "subtitle", parent=styles["Normal"], fontSize=12, textColor=SLATE_700,
    spaceAfter=2,
)
muted_style = ParagraphStyle(
    "muted", parent=styles["Normal"], fontSize=9, textColor=SLATE_500,
    spaceAfter=10,
)
h1 = ParagraphStyle(
    "h1", parent=styles["Heading1"], fontSize=16, textColor=INDIGO_600,
    spaceBefore=18, spaceAfter=8,
)
h2 = ParagraphStyle(
    "h2", parent=styles["Heading2"], fontSize=12, textColor=SLATE_900,
    spaceBefore=10, spaceAfter=4,
)
body = ParagraphStyle(
    "body", parent=styles["Normal"], fontSize=10, textColor=SLATE_900,
    leading=14, spaceAfter=6,
)
small = ParagraphStyle(
    "small", parent=styles["Normal"], fontSize=9, textColor=SLATE_700,
    leading=12, spaceAfter=4,
)
mono = ParagraphStyle(
    "mono", parent=styles["Normal"], fontSize=9, fontName="Courier",
    textColor=SLATE_900, leading=12,
)


def table_header(text: str, status: str | None = None) -> Paragraph:
    if status:
        return Paragraph(
            f"<b>{text}</b> &nbsp;<font color='#64748b' size='8'>· {status}</font>",
            h2,
        )
    return Paragraph(f"<b>{text}</b>", h2)


def schema_table(rows: list[tuple[str, str, str]]) -> Table:
    """Construye una tabla 3-col (columna / tipo / notas)."""
    data = [["Columna", "Tipo", "Notas"]]
    for name, typ, notes in rows:
        data.append([
            Paragraph(f"<font face='Courier'>{name}</font>", small),
            Paragraph(f"<font face='Courier'>{typ}</font>", small),
            Paragraph(notes, small),
        ])
    t = Table(data, colWidths=[4.5 * cm, 3.8 * cm, 8.5 * cm])
    t.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), SLATE_100),
        ("TEXTCOLOR", (0, 0), (-1, 0), SLATE_900),
        ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
        ("FONTSIZE", (0, 0), (-1, 0), 9),
        ("BOTTOMPADDING", (0, 0), (-1, 0), 6),
        ("TOPPADDING", (0, 0), (-1, 0), 6),
        ("BACKGROUND", (0, 1), (-1, -1), colors.white),
        ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, SLATE_50]),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("BOX", (0, 0), (-1, -1), 0.5, SLATE_200),
        ("INNERGRID", (0, 0), (-1, -1), 0.25, SLATE_200),
        ("LEFTPADDING", (0, 0), (-1, -1), 6),
        ("RIGHTPADDING", (0, 0), (-1, -1), 6),
        ("TOPPADDING", (0, 1), (-1, -1), 4),
        ("BOTTOMPADDING", (0, 1), (-1, -1), 4),
    ]))
    return t


def section(title: str, intro: str | None = None) -> list:
    out: list = [Paragraph(title, h1)]
    if intro:
        out.append(Paragraph(intro, body))
    return out


def block(name: str, status: str, intro: str, rows) -> list:
    parts = [table_header(name, status)]
    if intro:
        parts.append(Paragraph(intro, small))
    parts.append(schema_table(rows))
    parts.append(Spacer(1, 0.4 * cm))
    return [KeepTogether(parts)]


# -------- contenido -------------------------------------------------------

story: list = []

# portada
story.append(Paragraph("Modelo de Datos", title_style))
story.append(Paragraph("Playground_Programacion", subtitle_style))
story.append(Paragraph(
    "Schema relacional multi-tenant · Postgres 16 · Drizzle ORM", muted_style,
))
story.append(Paragraph(
    "<b>Versión:</b> 0.1 · <b>Fecha:</b> 2026-05-12 · "
    "<b>Estado:</b> borrador, parte ya migrada en Fase 0", small,
))
story.append(Spacer(1, 0.4 * cm))

# overview
story.extend(section(
    "1. Visión general",
    "Modelo relacional con un único schema en Postgres. "
    "<b>Multi-tenant por columna <font face='Courier'>organization_id</font></b> "
    "(todas las tablas de dominio la cargan). En Fase 1 conviene endurecer con "
    "Row-Level Security (RLS) de Postgres para evitar leaks entre organizaciones, "
    "pero la decisión queda abierta — ver §6.",
))
story.append(Paragraph(
    "Las 4 tablas de Auth.js (<font face='Courier'>user / account / session / "
    "verificationToken</font>) ya están creadas y migradas en Fase 0. "
    "Las del dominio (organizaciones, cursos, lecciones, avance) son trabajo de "
    "Fase 1. Todas las tablas deben tener "
    "<font face='Courier'>created_at</font> / "
    "<font face='Courier'>updated_at</font> aunque no se listen explícitamente.",
    body,
))

# Auth tables
story.extend(section(
    "2. Autenticación (Auth.js)",
    "Tablas estándar del DrizzleAdapter de Auth.js. <b>Ya migradas</b> en Fase 0 "
    "(<font face='Courier'>drizzle/0000_init_auth_schema.sql</font>). "
    "La tabla <font face='Courier'>user</font> es la canónica de usuarios — todo "
    "lo demás referencia <font face='Courier'>user.id</font>.",
))

story.extend(block(
    "user", "migrada",
    "Usuario autenticado vía Google OAuth.",
    [
        ("id", "text PK", "uuid generado en cliente (<font face='Courier'>crypto.randomUUID()</font>)"),
        ("name", "text", "nombre que reporta Google"),
        ("email", "text UNIQUE", "email de Google, identificador funcional"),
        ("emailVerified", "timestamp", "lo setea Auth.js tras OAuth"),
        ("image", "text", "URL del avatar"),
    ],
))

story.extend(block(
    "account", "migrada",
    "Vincula un usuario con uno o más providers OAuth.",
    [
        ("userId", "text FK → user.id", "ON DELETE CASCADE"),
        ("type", "text", "<font face='Courier'>oauth | oidc | email</font>"),
        ("provider", "text", "<font face='Courier'>google</font> hoy; podrían sumarse más"),
        ("providerAccountId", "text", "id del usuario en Google"),
        ("access_token / refresh_token / id_token", "text", "tokens emitidos por el provider"),
        ("expires_at", "integer", "epoch de expiración del access token"),
        ("token_type / scope / session_state", "text", "metadata OAuth"),
        ("PRIMARY KEY", "—", "compuesto (provider, providerAccountId)"),
    ],
))

story.extend(block(
    "session", "migrada",
    "Sesión activa del usuario. Estrategia <i>database</i> (no JWT).",
    [
        ("sessionToken", "text PK", "token aleatorio en cookie"),
        ("userId", "text FK → user.id", "ON DELETE CASCADE"),
        ("expires", "timestamp", "fecha de expiración"),
    ],
))

story.extend(block(
    "verificationToken", "migrada",
    "Magic links / verificación de email. No la usamos hoy (OAuth-only) pero el "
    "adapter la exige.",
    [
        ("identifier", "text", "email destino"),
        ("token", "text", "token único"),
        ("expires", "timestamp", "expiración"),
        ("PRIMARY KEY", "—", "compuesto (identifier, token)"),
    ],
))

story.append(PageBreak())

# Tenant
story.extend(section(
    "3. Organizaciones y permisos",
    "Define el <i>tenant</i> y quién es profesor o alumno dentro de él. "
    "Una persona puede ser alumno en una organización y profesor en otra "
    "(por eso el rol está en <font face='Courier'>memberships</font>, no en "
    "<font face='Courier'>user</font>).",
))

story.extend(block(
    "organizations", "planificada (Fase 1)",
    "Universidad, colegio o curso autónomo. Ej. <i>UCT</i>, <i>Liceo X</i>.",
    [
        ("id", "uuid PK", ""),
        ("name", "text", "nombre visible"),
        ("slug", "text UNIQUE", "slug para URLs (ej. <font face='Courier'>uct</font>)"),
        ("created_at", "timestamp", ""),
    ],
))

story.extend(block(
    "memberships", "planificada (Fase 1)",
    "Vínculo usuario–organización con rol.",
    [
        ("user_id", "uuid FK → user.id", ""),
        ("organization_id", "uuid FK → organizations.id", ""),
        ("role", "enum", "<font face='Courier'>profesor | alumno | admin</font>"),
        ("UNIQUE", "—", "(user_id, organization_id) — un único rol por org"),
    ],
))

# Cursos
story.extend(section(
    "4. Cursos y secciones",
    "Un curso es la asignatura (ej. <i>PCI1118</i>); una sección es la "
    "instancia concreta dictada un semestre (ej. <i>PCI1118-2026-1, Sección 4</i>). "
    "Los alumnos se inscriben a secciones, no a cursos.",
))

story.extend(block(
    "courses", "planificada (Fase 1)",
    "Plantilla de asignatura.",
    [
        ("id", "uuid PK", ""),
        ("organization_id", "uuid FK → organizations.id", ""),
        ("name", "text", "nombre largo (ej. <i>Introducción a la Programación</i>)"),
        ("code", "text", "código corto (ej. <font face='Courier'>PCI1118</font>)"),
        ("year / semester", "int", "año académico, semestre 1 o 2"),
    ],
))

story.extend(block(
    "sections", "planificada (Fase 1)",
    "Instancia concreta de un curso, con un grupo de alumnos.",
    [
        ("id", "uuid PK", ""),
        ("course_id", "uuid FK → courses.id", ""),
        ("name", "text", "ej. <i>Sección 4</i>"),
        ("starts_at / ends_at", "timestamp", "vigencia del semestre"),
    ],
))

story.extend(block(
    "enrollments", "planificada (Fase 1)",
    "Quién está inscrito en qué sección y con qué rol específico.",
    [
        ("section_id", "uuid FK → sections.id", ""),
        ("user_id", "uuid FK → user.id", ""),
        ("role_in_section", "enum", "<font face='Courier'>alumno | ayudante | docente</font>"),
        ("UNIQUE", "—", "(section_id, user_id)"),
    ],
))

story.append(PageBreak())

# Contenido
story.extend(section(
    "5. Contenido educativo",
    "Jerarquía del material. Inspirada en coddy.tech: "
    "<b>journey → module → chapter → lesson → block</b>. "
    "Los <i>journeys</i> son de la organización (no de la sección) para poder "
    "reutilizar contenido entre semestres.",
))

story.extend(block(
    "journeys", "planificada (Fase 1)",
    "Ruta de aprendizaje completa. Ej. <i>Python</i>, <i>JavaScript</i>.",
    [
        ("id", "uuid PK", ""),
        ("organization_id", "uuid FK", ""),
        ("name", "text", ""),
        ("slug", "text UNIQUE", "(organization_id, slug) único"),
    ],
))

story.extend(block(
    "modules", "planificada (Fase 1)",
    "Bloque temático mayor (ej. <i>Fundamentals</i>, <i>OOP</i>).",
    [
        ("id", "uuid PK", ""),
        ("journey_id", "uuid FK", ""),
        ("name", "text", ""),
        ("order", "int", "para ordenar dentro del journey"),
    ],
))

story.extend(block(
    "chapters", "planificada (Fase 1)",
    "Capítulo dentro de un módulo (ej. <i>Variables</i>, <i>Loops</i>).",
    [
        ("id", "uuid PK", ""),
        ("module_id", "uuid FK", ""),
        ("name", "text", ""),
        ("order", "int", ""),
    ],
))

story.extend(block(
    "lessons", "planificada (Fase 1)",
    "Lección individual. Agrupa varios bloques de contenido.",
    [
        ("id", "uuid PK", ""),
        ("chapter_id", "uuid FK", ""),
        ("title", "text", ""),
        ("type", "enum", "<font face='Courier'>standard | quiz | project</font>"),
        ("content_md", "text", "markdown introductorio opcional"),
        ("order", "int", ""),
    ],
))

story.extend(block(
    "blocks", "planificada (Fase 1)",
    "Unidad atómica de interacción dentro de una lección. El "
    "<font face='Courier'>payload_json</font> cambia según el tipo.",
    [
        ("id", "uuid PK", ""),
        ("lesson_id", "uuid FK", ""),
        ("type", "enum", "<font face='Courier'>theory | mcq | code_challenge | project</font>"),
        ("payload_json", "jsonb", "estructura según type — ver abajo"),
        ("order", "int", ""),
        ("points", "int", "XP que otorga al resolverlo"),
    ],
))

story.append(Paragraph("Formas del <font face='Courier'>payload_json</font> según tipo:", small))
payload_data = [
    ["Tipo", "Estructura del payload_json"],
    ["theory", Paragraph("<font face='Courier'>{ markdown: string, code_sample?: string }</font>", mono)],
    ["mcq", Paragraph("<font face='Courier'>{ question: string, options: string[], correct_index: int, explanation?: string }</font>", mono)],
    ["code_challenge", Paragraph("<font face='Courier'>{ statement: string, starter_code: string, language: 'python'|'javascript', tests: TestCase[], hints?: string[] }</font>", mono)],
    ["project", Paragraph("<font face='Courier'>{ statement: string, deliverables: string[], rubric_md?: string }</font>", mono)],
]
pt = Table(payload_data, colWidths=[3.5 * cm, 13.3 * cm])
pt.setStyle(TableStyle([
    ("BACKGROUND", (0, 0), (-1, 0), SLATE_100),
    ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
    ("FONTSIZE", (0, 0), (-1, 0), 9),
    ("BOX", (0, 0), (-1, -1), 0.5, SLATE_200),
    ("INNERGRID", (0, 0), (-1, -1), 0.25, SLATE_200),
    ("VALIGN", (0, 0), (-1, -1), "TOP"),
    ("LEFTPADDING", (0, 0), (-1, -1), 6),
    ("RIGHTPADDING", (0, 0), (-1, -1), 6),
    ("TOPPADDING", (0, 0), (-1, -1), 5),
    ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
    ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, SLATE_50]),
]))
story.append(pt)
story.append(Spacer(1, 0.4 * cm))

story.append(PageBreak())

# Tracking
story.extend(section(
    "6. Avance y tracking del alumno",
    "Aquí vive lo que el docente quiere ver: avance, intentos, tiempo, IP. "
    "Granularidad fina en <font face='Courier'>activity_log</font> "
    "(append-only) y agregados en <font face='Courier'>lesson_progress</font> "
    "y <font face='Courier'>streaks</font>.",
))

story.extend(block(
    "block_attempts", "planificada (Fase 1)",
    "Un intento de resolver un bloque. Hay varios por bloque por alumno "
    "(retries).",
    [
        ("id", "uuid PK", ""),
        ("user_id", "uuid FK", ""),
        ("block_id", "uuid FK", ""),
        ("started_at / finished_at", "timestamp", ""),
        ("success", "boolean", "true si pasó los tests / eligió correcta"),
        ("code_submitted", "text", "snapshot del editor (NULL si no es código)"),
        ("time_spent_ms", "int", "calculado en el cliente con heartbeat"),
        ("ip_address", "inet", "ver §7 — decisión abierta sobre privacidad"),
        ("user_agent", "text", ""),
    ],
))

story.extend(block(
    "lesson_progress", "planificada (Fase 1)",
    "Agregado por lección. Se updea al cerrar bloques.",
    [
        ("user_id", "uuid FK", ""),
        ("lesson_id", "uuid FK", ""),
        ("blocks_completed", "int", ""),
        ("last_activity_at", "timestamp", ""),
        ("PRIMARY KEY", "—", "(user_id, lesson_id)"),
    ],
))

story.extend(block(
    "xp_events", "planificada (Fase 1)",
    "Cada vez que un alumno gana XP. Append-only para poder auditar.",
    [
        ("id", "uuid PK", ""),
        ("user_id", "uuid FK", ""),
        ("amount", "int", "puede ser negativo (penalización)"),
        ("reason", "text", "ej. <font face='Courier'>block_completed</font>"),
        ("ref_block_id", "uuid FK nullable", "bloque de origen, si aplica"),
        ("created_at", "timestamp", ""),
    ],
))

story.extend(block(
    "streaks", "planificada (Fase 1)",
    "Racha actual y récord. Una fila por usuario.",
    [
        ("user_id", "uuid PK FK", ""),
        ("current_streak", "int", "días seguidos con actividad"),
        ("longest_streak", "int", ""),
        ("last_active_date", "date", "para calcular si la racha se rompió"),
    ],
))

story.extend(block(
    "activity_log", "planificada (Fase 1)",
    "Granularidad fina: cada click, ejecución, intento. Append-only. "
    "Equivale al <font face='Courier'>historial_lecturas.csv</font> del scraper.",
    [
        ("id", "uuid PK", ""),
        ("user_id", "uuid FK", ""),
        ("event_type", "text", "ej. <font face='Courier'>code_run, mcq_answer, lesson_open</font>"),
        ("payload_json", "jsonb", "datos específicos del evento"),
        ("ip_address", "inet", ""),
        ("created_at", "timestamp", "indexar por (user_id, created_at)"),
    ],
))

story.append(PageBreak())

# Cardinalidades / diagrama
story.extend(section(
    "7. Relaciones (vista jerárquica)",
    "Cardinalidades resumidas. <b>1:N</b> = uno a muchos. "
    "Todas las FKs de dominio cargan implícitamente "
    "<font face='Courier'>organization_id</font> para enforcement multi-tenant.",
))

diagram = """\
organizations
  ├── 1:N memberships ──N:1── user
  ├── 1:N courses
  │      └── 1:N sections
  │             └── 1:N enrollments ──N:1── user
  └── 1:N journeys
         └── 1:N modules
                └── 1:N chapters
                       └── 1:N lessons
                              └── 1:N blocks
                                     ├── 1:N block_attempts ──N:1── user
                                     └── 1:N xp_events ──N:1── user

user
  ├── 1:N session     (Auth.js)
  ├── 1:N account     (Auth.js)
  ├── 1:1 streaks
  └── 1:N activity_log
"""
story.append(Paragraph(
    f"<pre>{diagram}</pre>",
    ParagraphStyle("diagram", parent=mono, fontSize=9, leading=11),
))
story.append(Spacer(1, 0.4 * cm))

# decisiones abiertas
story.extend(section(
    "8. Decisiones abiertas",
    "Conviene cerrarlas <b>antes</b> de empezar las migraciones de Fase 1 — "
    "cambiar la columna de IP de <font face='Courier'>text</font> a "
    "<font face='Courier'>bytea</font> hash después es doloroso.",
))

decisions = [
    ("Multi-tenant enforcement",
     "RLS de Postgres con <font face='Courier'>current_setting('app.org_id')</font> "
     "vs. simplemente <font face='Courier'>WHERE organization_id = ?</font> "
     "en queries. <b>Recomendación:</b> RLS desde día 1, una vez se entiende el patrón "
     "es trivial y previene clases enteras de bugs."),
    ("IP del alumno",
     "Guardar en claro (<font face='Courier'>inet</font>) o hash con sal "
     "(<font face='Courier'>bytea</font>). Si la usa el docente para detectar "
     "cuentas duplicadas, en claro; si es sólo para detección de patrones, hash. "
     "<b>Disclosure obligatorio</b> en términos de uso."),
    ("Borrado de usuarios",
     "Cuando un alumno se va de la org, ¿se borran sus intentos? "
     "GDPR-equivalente sugiere borrado real; pero rompe métricas históricas. "
     "<b>Recomendación:</b> soft-delete del <font face='Courier'>user</font> "
     "y anonimizar (email a null, nombre a 'alumno eliminado')."),
    ("Versionado de contenido",
     "Si el profesor edita una lección después de que alumnos ya la resolvieron, "
     "¿se recalcula su avance? Hoy no hay tabla de versiones. "
     "<b>Recomendación:</b> snapshot del bloque en "
     "<font face='Courier'>block_attempts.payload_snapshot</font> "
     "para que cada intento sea auto-contenido."),
]

for title, text in decisions:
    story.append(Paragraph(f"<b>{title}</b>", small))
    story.append(Paragraph(text, body))


# -------- build -----------------------------------------------------------

def footer(canvas_obj, doc_obj):
    canvas_obj.saveState()
    canvas_obj.setFont("Helvetica", 8)
    canvas_obj.setFillColor(SLATE_500)
    canvas_obj.drawString(2 * cm, 1.2 * cm, "Playground_Programacion · Modelo de datos · v0.1")
    canvas_obj.drawRightString(
        A4[0] - 2 * cm, 1.2 * cm, f"Página {doc_obj.page}",
    )
    canvas_obj.restoreState()


doc = SimpleDocTemplate(
    str(OUT),
    pagesize=A4,
    leftMargin=2 * cm,
    rightMargin=2 * cm,
    topMargin=2 * cm,
    bottomMargin=2 * cm,
    title="Modelo de Datos — Playground_Programacion",
    author="Playground_Programacion",
)
doc.build(story, onFirstPage=footer, onLaterPages=footer)
print(f"Generado: {OUT}")
