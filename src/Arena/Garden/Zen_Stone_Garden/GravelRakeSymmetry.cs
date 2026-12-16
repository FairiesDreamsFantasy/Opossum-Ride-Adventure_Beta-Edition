namespace Opossum.Arena.Garden.ZenStoneGarden
{
    public static class GravelRakeSymmetry
    {
        public static double RippleHeight(double x, double z, double rockX, double rockZ, double wavelengthM = 0.45)
        {
            double dx = x - rockX;
            double dz = z - rockZ;
            double r = System.Math.Sqrt(dx * dx + dz * dz);
            double k = (2.0 * System.Math.PI) / (wavelengthM > 0.05 ? wavelengthM : 0.45);
            double envelope = System.Math.Exp(-0.12 * r);
            return 0.025 * envelope * System.Math.Sin(k * r);
        }
    }
}
