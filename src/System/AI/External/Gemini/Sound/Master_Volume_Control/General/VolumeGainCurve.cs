namespace Gemini.Sound.MasterVolumeControl
{
    public static class WeberFechnerGainLaw
    {
        public static double LinearFromSlider(double normalizedSlider, double minDb = -60.0)
        {
            double s = normalizedSlider < 0.0 ? 0.0 : (normalizedSlider > 1.0 ? 1.0 : normalizedSlider);
            if (s <= 1e-4) return 0.0;
            double db = minDb * (1.0 - s);
            return System.Math.Pow(10.0, db / 20.0);
        }

        public static double DecibelsFromLinear(double linearGain)
        {
            if (linearGain <= 1e-9) return -180.0;
            return 20.0 * System.Math.Log10(linearGain);
        }
    }
}
