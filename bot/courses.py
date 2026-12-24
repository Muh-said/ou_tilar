COURSES = [
    {
        "id": "english-general",
        "title": "General English",
        "level": "A1 – C1",
        "duration": "3–6 oy",
        "price": "550 000 so'm/oy",
        "description": "Grammatika, so‘z boyligi va jonli muloqotni tizimli rivojlantirish kursi.",
    },
    {
        "id": "ielts-pro",
        "title": "IELTS Intensive",
        "level": "B2 – C1",
        "duration": "3 oy",
        "price": "750 000 so'm/oy",
        "description": "7.0+ natija uchun Listening, Reading, Writing va Speaking strategiyalari.",
    },
    {
        "id": "russian-speaking",
        "title": "Rus tili (Muloqot)",
        "level": "A1 – B2",
        "duration": "4 oy",
        "price": "500 000 so'm/oy",
        "description": "Kundalik va ishbilarmonlik muloqoti uchun amaliy rus tili kursi.",
    },
    {
        "id": "korean-topik",
        "title": "Koreys tili (TOPIK)",
        "level": "1 – 6 daraja",
        "duration": "4–6 oy",
        "price": "600 000 so'm/oy",
        "description": "Koreyada o‘qish va ishlash uchun TOPIK imtihoniga tayyorlov.",
    },
    {
        "id": "german-goethe",
        "title": "Nemis tili (Goethe)",
        "level": "A1 – B2",
        "duration": "4 oy",
        "price": "650 000 so'm/oy",
        "description": "Germaniyada ta‘lim va Ausbildung dasturlari uchun nemis tili.",
    },
    {
        "id": "arabic-cefr",
        "title": "Arab tili",
        "level": "Boshlang‘ich – B2",
        "duration": "5 oy",
        "price": "550 000 so'm/oy",
        "description": "O‘qish, yozish, grammatika va erkin so‘zlashuv dasturi.",
    },
]


def get_course_by_id(course_id: str) -> dict | None:
    return next((c for c in COURSES if c["id"] == course_id), None)
