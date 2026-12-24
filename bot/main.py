import asyncio
import hashlib
import hmac
import html
import json
import logging
import os
import time
from pathlib import Path
from typing import Any
from urllib.parse import parse_qsl

from aiohttp import web
from aiogram import Bot, Dispatcher, F
from aiogram.filters import Command, CommandStart
from aiogram.types import MenuButtonWebApp, Message, WebAppInfo
from dotenv import load_dotenv

from bot.courses import COURSES, get_course_by_id
from bot.keyboards import main_menu_keyboard
from bot.storage import EnrollmentStore

BASE_DIR = Path(__file__).resolve().parent.parent
WEBAPP_DIR = BASE_DIR / "webapp"

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

load_dotenv(BASE_DIR / ".env", override=False)

BOT_TOKEN = os.getenv("BOT_TOKEN", "").strip()
RENDER_EXTERNAL_HOSTNAME = os.getenv("RENDER_EXTERNAL_HOSTNAME", "").strip()
WEBAPP_URL = (
    f"https://{RENDER_EXTERNAL_HOSTNAME}"
    if RENDER_EXTERNAL_HOSTNAME
    else os.getenv("WEBAPP_URL", "").strip()
    or os.getenv("RENDER_EXTERNAL_URL", "").strip()
    or "http://localhost:8080"
).rstrip("/")
PORT = int(os.getenv("PORT", "8080"))
DB_PATH = os.getenv("DB_PATH", str(BASE_DIR / "ou_tillar.sqlite3"))
ADMIN_IDS = [
    int(value.strip())
    for value in os.getenv("ADMIN_IDS", "").split(",")
    if value.strip().isdigit()
]

store = EnrollmentStore(DB_PATH)
dp = Dispatcher()
bot_instance: Bot | None = None


def validate_telegram_init_data(init_data: str) -> dict[str, Any] | None:
    if not BOT_TOKEN:
        return None
    try:
        pairs = dict(parse_qsl(init_data, keep_blank_values=True))
        received_hash = pairs.pop("hash", "")
        if not received_hash:
            return None
        data_check_string = "\n".join(
            f"{key}={value}" for key, value in sorted(pairs.items())
        )
        secret_key = hmac.new(
            b"WebAppData", BOT_TOKEN.encode("utf-8"), hashlib.sha256
        ).digest()
        calculated_hash = hmac.new(
            secret_key, data_check_string.encode("utf-8"), hashlib.sha256
        ).hexdigest()
        if not hmac.compare_digest(calculated_hash, received_hash):
            return None
        auth_date = int(pairs.get("auth_date", "0"))
        if auth_date <= 0 or time.time() - auth_date > 86400:
            return None
        user = json.loads(pairs.get("user", "{}"))
        if not isinstance(user, dict):
            return None
        user_id = user.get("id")
        if isinstance(user_id, bool) or not isinstance(user_id, int):
            return None
        return user
    except (TypeError, ValueError, json.JSONDecodeError):
        return None


@dp.message(CommandStart())
async def cmd_start(message: Message) -> None:
    await message.answer(
        "Assalomu alaykum! <b>Oriental Universiteti Tillar-2 kafedrasi</b> "
        "rasmiy botiga xush kelibsiz.\n\n"
        "Kafedra haqida ma’lumot olish, yo‘nalishlar va murojaat uchun Mini App’ni oching.",
        reply_markup=main_menu_keyboard(WEBAPP_URL),
        parse_mode="HTML",
    )


@dp.message(Command("courses"))
@dp.message(F.text == "📚 Kurslar")
async def cmd_courses(message: Message) -> None:
    lines = ["<b>Ta’lim yo‘nalishlari:</b>\n"]
    for course in COURSES:
        lines.append(
            f"• <b>{course['title']}</b> ({course['level']}) — {course['price']}"
        )
    await message.answer(
        "\n".join(lines),
        reply_markup=main_menu_keyboard(WEBAPP_URL),
        parse_mode="HTML",
    )


async def handle_index(_request: web.Request) -> web.FileResponse:
    return web.FileResponse(WEBAPP_DIR / "index.html")


async def handle_health(_request: web.Request) -> web.Response:
    return web.json_response({"status": "ok", "service": "ou-tillar"})


async def handle_courses(_request: web.Request) -> web.Response:
    return web.json_response(COURSES)


async def handle_config(request: web.Request) -> web.Response:
    init_data = request.headers.get("X-Telegram-Init-Data", "")
    telegram_user = validate_telegram_init_data(init_data) if init_data else None
    return web.json_response(
        {
            "telegram_user": telegram_user,
            "mini_app": WEBAPP_URL.startswith("https://"),
        }
    )


async def handle_enroll(request: web.Request) -> web.Response:
    try:
        data = await request.json()
    except Exception:
        return web.json_response({"error": "Invalid JSON"}, status=400)
    if not isinstance(data, dict):
        return web.json_response({"error": "Invalid payload"}, status=400)

    full_name = str(data.get("full_name", "")).strip()
    phone = str(data.get("phone", "")).strip()
    course_id = str(data.get("course_id", "")).strip()
    fmt = str(data.get("format", "offline")).strip()
    init_data = request.headers.get("X-Telegram-Init-Data", "")

    telegram_user = validate_telegram_init_data(init_data) if init_data else None
    if init_data and telegram_user is None:
        return web.json_response({"error": "Invalid Telegram data"}, status=401)

    if not 1 <= len(full_name) <= 100 or not 5 <= len(phone) <= 20:
        return web.json_response({"error": "Missing or invalid fields"}, status=400)
    course = get_course_by_id(course_id)
    if course is None:
        return web.json_response({"error": "Invalid course"}, status=400)
    if fmt not in {"online", "offline"}:
        return web.json_response({"error": "Invalid format"}, status=400)

    telegram_user_id = telegram_user.get("id") if telegram_user else None
    row_id = store.add_enrollment(
        full_name=full_name,
        phone=phone,
        course_id=course_id,
        fmt=fmt,
        telegram_user_id=telegram_user_id,
    )

    if bot_instance and ADMIN_IDS:
        text = (
            f"📥 <b>Yangi murojaat #{row_id}</b>\n"
            f"👤 Ism: {html.escape(full_name)}\n"
            f"📞 Telefon: {html.escape(phone)}\n"
            f"📚 Yo‘nalish: {html.escape(course['title'])}\n"
            f"💻 Format: {html.escape(fmt)}"
        )
        for admin_id in ADMIN_IDS:
            try:
                await bot_instance.send_message(admin_id, text, parse_mode="HTML")
            except Exception as exc:
                logger.warning("Failed to notify admin %s: %s", admin_id, exc)

    return web.json_response({"ok": True, "id": row_id})


def create_app() -> web.Application:
    app = web.Application(client_max_size=2 * 1024 * 1024)
    app.router.add_get("/", handle_index)
    app.router.add_get("/health", handle_health)
    app.router.add_get("/api/config", handle_config)
    app.router.add_get("/api/courses", handle_courses)
    app.router.add_post("/api/enroll", handle_enroll)
    app.router.add_static("/", WEBAPP_DIR, show_index=False)
    return app


async def main() -> None:
    global bot_instance

    app = create_app()
    runner = web.AppRunner(app)
    await runner.setup()
    await web.TCPSite(runner, "0.0.0.0", PORT).start()
    logger.info("Mini App server started on port %s", PORT)

    if not BOT_TOKEN:
        logger.warning("BOT_TOKEN is empty. Running web server only.")
        await asyncio.Event().wait()
        return

    bot_instance = Bot(token=BOT_TOKEN)
    try:
        if WEBAPP_URL.startswith("https://"):
            await bot_instance.set_chat_menu_button(
                menu_button=MenuButtonWebApp(
                    text="OU Tillar",
                    web_app=WebAppInfo(url=WEBAPP_URL),
                )
            )
        else:
            logger.warning("WEBAPP_URL is not HTTPS; Mini App menu is disabled.")
        await dp.start_polling(bot_instance)
    finally:
        await bot_instance.session.close()
        await runner.cleanup()


if __name__ == "__main__":
    try:
        asyncio.run(main())
    except (KeyboardInterrupt, asyncio.CancelledError):
        logger.info("Stopped.")
