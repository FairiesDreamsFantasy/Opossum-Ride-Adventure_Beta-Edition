namespace Gemini.Engine.Physics.Kinematics
{
    public static class TrajectorySolver
    {
        public static double ComputeMaxHeight(double verticalVelocityMps, double gravityMps2 = 9.80665)
        {
            if (verticalVelocityMps <= 0.0 || gravityMps2 <= 0.0) return 0.0;
            return (verticalVelocityMps * verticalVelocityMps) / (2.0 * gravityMps2);
        }

        public static double ComputeFlightTime(double verticalVelocityMps, double startHeightM, double gravityMps2 = 9.80665)
        {
            double g = gravityMps2 > 0.0 ? gravityMps2 : 9.80665;
            double h = startHeightM > 0.0 ? startHeightM : 0.0;
            double disc = verticalVelocityMps * verticalVelocityMps + 2.0 * g * h;
            return (verticalVelocityMps + System.Math.Sqrt(disc)) / g;
        }
    }
}
