/// 36-Color Triangular Slate Stone Path & 12-Inch Edge Divider Cycler in Rust

pub const SLATE_COLOR_COUNT: usize = 36;
pub const EDGE_DIVIDER_INCHES: f64 = 12.0;

pub fn select_slate_color_index(block_index: usize) -> usize {
    block_index % SLATE_COLOR_COUNT
}

pub fn select_edge_divider_hue(divider_index: usize) -> &'static str {
    match divider_index % 3 {
        0 => "Red",
        1 => "Gold",
        _ => "Green",
    }
}
