namespace Opossum.System.Input
{
    public static class HidAxisMapper
    {
        public static double MapStickAxis(double rawValue, double deadzone = 0.12, double gamma = 1.6)
        {
            double clamped = rawValue < -1.0 ? -1.0 : (rawValue > 1.0 ? 1.0 : rawValue);
            double absVal = System.Math.Abs(clamped);
            double dz = deadzone < 0.0 ? 0.0 : (deadzone > 0.85 ? 0.85 : deadzone);
            if (absVal <= dz) return 0.0;
            double normalized = (absVal - dz) / (1.0 - dz);
            double curved = System.Math.Pow(normalized, gamma > 0.2 ? gamma : 1.0);
            return clamped < 0.0 ? -curved : curved;
        }
    }
}
