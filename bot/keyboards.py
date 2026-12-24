from aiogram.types import KeyboardButton, ReplyKeyboardMarkup, WebAppInfo


def main_menu_keyboard(webapp_url: str) -> ReplyKeyboardMarkup:
    return ReplyKeyboardMarkup(
        keyboard=[
            [
                KeyboardButton(
                    text="🌐 Mini App'ni ochish",
                    web_app=WebAppInfo(url=webapp_url),
                )
            ],
            [KeyboardButton(text="📚 Kurslar")],
        ],
        resize_keyboard=True,
        is_persistent=True,
    )
