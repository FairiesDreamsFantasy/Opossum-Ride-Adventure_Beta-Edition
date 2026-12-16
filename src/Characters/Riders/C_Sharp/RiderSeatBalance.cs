namespace Opossum.Characters.Riders
{
    public static class RiderSeatBalance
    {
        public const double CompactMaxRiderHeightInches = 52.44; // 4 ft 4.44 in

        public static bool IsEligibleForCompactJack(double riderHeightInches)
        {
            return riderHeightInches > 0.0 && riderHeightInches <= CompactMaxRiderHeightInches;
        }

        public static double SaddlePitchTorqueNm(double riderMassKg, double decelMps2, double comHeightM)
        {
            return riderMassKg * decelMps2 * (comHeightM > 0.0 ? comHeightM : 0.35);
        }
    }
}
