"""World 1 (Gardens, Orchards, and Farms, Levels 0-40) pacing & unlock rules."""


def world1_level_category(level_num: int) -> str:
    if level_num == 0:
        return "Floor Foyer"
    if 1 <= level_num <= 19:
        return "Gardens, Orchards & Animal Farms"
    if 20 <= level_num <= 31:
        return "Crop Fields"
    if 32 <= level_num <= 40:
        return "Vegetable Fields"
    return "Out of World 1 Bounds"


def unlocks_world2_courtyard(level_num: int, completed: bool) -> bool:
    return completed and level_num == 40
