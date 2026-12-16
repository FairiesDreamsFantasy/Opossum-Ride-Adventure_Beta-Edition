namespace Opossum.Characters.Ducks
{
    public static class WaterfowlBuoyancy
    {
        public static double SubmergedDisplacementVolumeM3(double birdMassKg, double waterDensityKgM3 = 998.2)
        {
            double rho = waterDensityKgM3 > 100.0 ? waterDensityKgM3 : 998.2;
            return (birdMassKg > 0.05 ? birdMassKg : 0.05) / rho;
        }
    }
}
