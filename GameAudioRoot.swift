import Foundation

public struct GameAudioRoot {
    public static func equalPowerStereoGains(pan: Double) -> (left: Double, right: Double) {
        let clamped = max(-1.0, min(1.0, pan))
        let angle = (clamped + 1.0) * (Double.pi * 0.25)
        return (cos(angle), sin(angle))
    }
}
