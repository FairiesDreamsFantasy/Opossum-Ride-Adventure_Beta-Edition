namespace Opossum.Arena.SaltMine
{
    public static class HaliteAcousticDamping
    {
        public static double DrySaltSoundSpeedMps(double tempCelsius)
        {
            return 331.3 + 0.606 * tempCelsius;
        }

        public static double HaliteWallAbsorption(double frequencyHz)
        {
            double f = frequencyHz > 20.0 ? frequencyHz : 20.0;
            double logTerm = System.Math.Log10(f / 125.0);
            double alpha = 0.04 + 0.025 * (logTerm > 0.0 ? logTerm : 0.0);
            return alpha < 0.02 ? 0.02 : (alpha > 0.45 ? 0.45 : alpha);
        }
    }
}
