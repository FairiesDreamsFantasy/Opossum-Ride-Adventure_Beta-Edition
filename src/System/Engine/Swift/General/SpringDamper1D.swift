import Foundation

public struct SpringDamper1D {
    public var stiffness: Double
    public var damping: Double

    public init(stiffness: Double, damping: Double) {
        self.stiffness = max(0.0, stiffness)
        self.damping = max(0.0, damping)
    }

    public func step(position: Double, velocity: Double, target: Double, dt: Double) -> (Double, Double) {
        let safeDt = max(0.0, min(0.1, dt))
        let accel = -stiffness * (position - target) - damping * velocity
        let nextVel = velocity + accel * safeDt
        let nextPos = position + nextVel * safeDt
        return (nextPos, nextVel)
    }
}
