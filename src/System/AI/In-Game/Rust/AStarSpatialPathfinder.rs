// SPDX-License-Identifier: Apache-2.0
// Opossum Ride Adventure - A* 8-Directional Spatial Pathfinder (Rust)

use std::collections::{HashMap, HashSet};

#[derive(Debug, Clone, Copy, PartialEq, Eq, Hash)]
pub struct GridPt {
    pub x: i32,
    pub z: i32,
}

pub fn compute_astar_path(start: GridPt, goal: GridPt, blocked: &HashSet<GridPt>) -> Vec<GridPt> {
    if start == goal {
        return vec![start];
    }
    let mut open: Vec<GridPt> = vec![start];
    let mut came_from: HashMap<GridPt, GridPt> = HashMap::new();
    let mut g_score: HashMap<GridPt, f64> = HashMap::from([(start, 0.0)]);
    let mut f_score: HashMap<GridPt, f64> = HashMap::from([(
        start,
        (((goal.x - start.x).pow(2) + (goal.z - start.z).pow(2)) as f64).sqrt(),
    )]);

    let dirs = [
        (1, 0, 1.0), (-1, 0, 1.0), (0, 1, 1.0), (0, -1, 1.0),
        (1, 1, std::f64::consts::SQRT_2), (1, -1, std::f64::consts::SQRT_2),
        (-1, 1, std::f64::consts::SQRT_2), (-1, -1, std::f64::consts::SQRT_2),
    ];

    let mut iters = 0;
    while !open.is_empty() && iters < 2500 {
        iters += 1;
        let mut best_idx = 0;
        let mut best_f = f64::INFINITY;
        for (idx, pt) in open.iter().enumerate() {
            let f = *f_score.get(pt).unwrap_or(&f64::INFINITY);
            if f < best_f {
                best_f = f;
                best_idx = idx;
            }
        }
        let current = open.swap_remove(best_idx);
        if current == goal {
            let mut path = vec![current];
            let mut step = current;
            while let Some(&prev) = came_from.get(&step) {
                path.push(prev);
                step = prev;
            }
            path.reverse();
            return path;
        }

        let curr_g = *g_score.get(&current).unwrap_or(&f64::INFINITY);
        for (dx, dz, cost) in dirs {
            let next = GridPt { x: current.x + dx, z: current.z + dz };
            if next != goal && blocked.contains(&next) {
                continue;
            }
            let tentative_g = curr_g + cost;
            if tentative_g < *g_score.get(&next).unwrap_or(&f64::INFINITY) {
                came_from.insert(next, current);
                g_score.insert(next, tentative_g);
                let h = (((goal.x - next.x).pow(2) + (goal.z - next.z).pow(2)) as f64).sqrt();
                f_score.insert(next, tentative_g + h);
                if !open.contains(&next) {
                    open.push(next);
                }
            }
        }
    }

    vec![start, goal]
}
