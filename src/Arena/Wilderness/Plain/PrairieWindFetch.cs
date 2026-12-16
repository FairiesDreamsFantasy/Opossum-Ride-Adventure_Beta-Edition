namespace Opossum.Arena.Wilderness.Plain
{
    public static class PrairieWindFetch
    {
        public static double DavenportGustMultiplier(double timeSeconds, double baseWindMps)
        {
            double w = baseWindMps > 0.0 ? baseWindMps : 0.0;
            double harmonic = 0.14 * System.Math.Sin(0.73 * timeSeconds)
                            + 0.08 * System.Math.Sin(1.91 * timeSeconds + 0.9);
            return w * (1.0 + harmonic);
        }
    }
}
