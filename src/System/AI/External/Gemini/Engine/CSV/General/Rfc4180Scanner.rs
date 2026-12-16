/// RFC-4180 CSV field escaping check and record field counter in Rust

pub fn count_csv_fields(record: &str) -> usize {
    if record.is_empty() {
        return 0;
    }
    let mut fields = 1usize;
    let mut in_quotes = false;
    let bytes = record.as_bytes();
    let mut i = 0usize;
    while i < bytes.len() {
        if bytes[i] == b'"' {
            if in_quotes && i + 1 < bytes.len() && bytes[i + 1] == b'"' {
                i += 1;
            } else {
                in_quotes = !in_quotes;
            }
        } else if bytes[i] == b',' && !in_quotes {
            fields += 1;
        }
        i += 1;
    }
    fields
}
